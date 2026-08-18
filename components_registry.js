aH = {
            ActionResponder: function(e) {
                let {submissionKey: t} = (0,
                y.useContext)(eO);
                return (0,
                y.createElement)(eG, {
                    ...e,
                    key: t
                })
            },
            AdaptiveView: aQ,
            Button: function({el: e, p: t, mods: r}) {
                let n = t.action("on:press")
                  , a = t.strDict("scribe:press")
                  , o = t.action("on:longpress")
                  , i = t.strDict("scribe:longpress")
                  , l = t.bool("disabled") ?? !1
                  , d = t.action("on:hoverstart")
                  , s = t.action("on:hoverend")
                  , c = t.enum("type")
                  , u = a3()
                  , f = ec()?.Analytics
                  , m = (0,
                y.useRef)(null)
                  , p = (0,
                y.useRef)(!1)
                  , g = (0,
                y.useRef)(null)
                  , h = null != n || null != o
                  , b = () => {
                    if (a) {
                        let e = a4("click", {
                            ...u,
                            ...a
                        });
                        f?.scribe(e)
                    }
                    n && n()
                }
                ;
                return (0,
                y.useEffect)( () => {
                    g.current && (g.current.addEventListener("mousedown", e => {
                        e.stopImmediatePropagation(),
                        e.preventDefault(),
                        h && e.stopImmediatePropagation(),
                        p.current = !1,
                        clearTimeout(m.current ?? 0),
                        m.current = window.setTimeout( () => {
                            p.current = !0,
                            m.current = null
                        }
                        , 500)
                    }
                    ),
                    g.current.addEventListener("mouseup", e => {
                        e.stopImmediatePropagation(),
                        e.preventDefault();
                        if (h && e.stopPropagation(),
                        !l)
                            if (p.current) {
                                if (i) {
                                    let e = a4("longpress", {
                                        ...u,
                                        ...i
                                    });
                                    f?.scribe(e)
                                }
                                o && o()
                            } else
                                b()
                    }
                    ))
                }
                , []),
                (0,
                v.jsx)(j.button, {
                    className: r,
                    ref: g,
                    type: 1 === c ? "submit" : "button",
                    disabled: l,
                    onKeyDown: e => {
                        h && e.stopPropagation(),
                        l || ("Space" === e.code || "Enter" === e.code) && b()
                    }
                    ,
                    onMouseEnter: () => {
                        d && d()
                    }
                    ,
                    onMouseLeave: () => {
                        s && s()
                    }
                    ,
                    children: eM(e)
                })
            },
            ContextMenu: aQ,
            Countdown: function({p: e, mods: t}) {
                let r = e.date("time") ?? new Date
                  , n = e.enum("unit") ?? 0
                  , a = e.bool("animate") ?? !0
                  , [o,i] = (0,
                y.useState)( () => Date.now())
                  , l = aC()
                  , d = (0,
                y.useMemo)( () => new Intl.NumberFormat(l), [l])
                  , s = (0,
                y.useCallback)(e => d.format(e), [d])
                  , c = (0,
                y.useCallback)( (e, t) => new Intl.NumberFormat(l,{
                    style: "unit",
                    unit: t,
                    unitDisplay: "narrow"
                }).format(e), [l]);
                (0,
                y.useEffect)( () => {
                    if (!a || r.getTime() <= Date.now())
                        return;
                    let e = setInterval( () => i(Date.now()), function(e) {
                        switch (e) {
                        case 0:
                        default:
                            return 1e3;
                        case 1:
                            return 5e3;
                        case 2:
                        case 3:
                        case 4:
                        case 5:
                        case 6:
                            return 6e4
                        }
                    }(n));
                    return () => clearInterval(e)
                }
                , [a, r, n]);
                let u = (0,
                y.useMemo)( () => {
                    let e, t, a, i, l, d, u, f, m = r.getTime();
                    if (m - o <= 0)
                        return s(0);
                    let p = (t = Math.floor((e = Math.max(0, m - o) / 1e3) / 604800),
                    a = Math.floor(e / 0x1e187e0),
                    i = Math.floor((e -= 365.25 * a * 86400) / 2630016),
                    l = Math.floor((e -= 30.44 * i * 86400) / 86400),
                    d = Math.floor((e -= 24 * l * 3600) / 3600),
                    u = Math.floor((e -= 3600 * d) / 60),
                    f = Math.floor(e -= 60 * u),
                    {
                        years: a,
                        months: i,
                        weeks: t,
                        days: l,
                        hours: d,
                        minutes: u,
                        seconds: f
                    });
                    switch (n) {
                    case 0:
                        return s(p.seconds);
                    case 1:
                        return s(p.minutes);
                    case 2:
                        return s(p.hours);
                    case 3:
                        return s(p.days);
                    case 4:
                        return s(p.weeks);
                    case 5:
                        return s(p.months);
                    case 6:
                        return s(p.years);
                    case 7:
                        {
                            let e = [p.years ? c(p.years, "year") : "", p.months ? c(p.months, "month") : "", p.days ? c(p.days, "day") : "", p.hours ? c(p.hours, "hour") : "", p.minutes ? c(p.minutes, "minute") : "", p.seconds ? c(p.seconds, "second") : ""].filter(Boolean);
                            return e.length ? e.join(" ") : s(0)
                        }
                    default:
                        return s(0)
                    }
                }
                , [r, o, n, s, c]);
                return (0,
                v.jsx)(j.div, {
                    className: t,
                    children: u
                })
            },
            Cover: function({el: e, p: t, mods: r}) {
                let[n,a] = (0,
                y.useState)(!1)
                  , [o,i] = (0,
                y.useState)(!1)
                  , l = t.element("cover");
                return n && !o && i(!0),
                (0,
                y.useEffect)( () => {
                    if (n)
                        return;
                    let e = setTimeout( () => i(!1), 150);
                    return () => clearTimeout(e)
                }
                , [n]),
                (0,
                v.jsxs)(v.Fragment, {
                    children: [(0,
                    v.jsx)(j.button, {
                        className: r,
                        onClick: e => {
                            e.stopPropagation(),
                            a(!0)
                        }
                        ,
                        type: "button",
                        children: eM(e)
                    }), l && o && (0,
                    v.jsx)(al, {
                        showModal: n,
                        setShowModal: a,
                        fullScreen: !0,
                        children: (0,
                        v.jsx)(a5, {
                            el: l
                        })
                    })]
                })
            },
            DateTime: function({p: e, mods: t}) {
                let r = e.date("time")
                  , n = e.enum("dateStyle") ?? void 0
                  , a = e.enum("timeStyle") ?? void 0
                  , o = e.enum("year") ?? void 0
                  , i = e.enum("month") ?? void 0
                  , l = e.enum("day") ?? void 0
                  , d = e.enum("hour") ?? void 0
                  , s = e.enum("minute") ?? void 0
                  , c = e.enum("second") ?? void 0
                  , u = e.bool ? e.bool("hour12") ?? void 0 : void 0
                  , f = e.str ? e.str("timeZone") ?? void 0 : void 0
                  , m = e.str ? e.str("locale") ?? new Intl.DateTimeFormat().resolvedOptions().locale : void 0
                  , p = void 0 !== o || void 0 !== i || void 0 !== l || void 0 !== d || void 0 !== s || void 0 !== c || void 0 !== u
                  , g = (0,
                y.useMemo)( () => {
                    if (p) {
                        let e = {
                            year: aU(o, "year"),
                            month: aU(i, "month"),
                            day: aU(l, "day"),
                            hour: aU(d, "hour"),
                            minute: aU(s, "minute"),
                            second: aU(c, "second"),
                            hour12: u,
                            timeZone: f
                        };
                        return new Intl.DateTimeFormat(m,e)
                    }
                    {
                        let e = {
                            dateStyle: aN(n),
                            timeStyle: aN(a),
                            timeZone: f,
                            hour12: u
                        };
                        return new Intl.DateTimeFormat(m,e)
                    }
                }
                , [p, o, i, l, d, s, c, u, f, m, n, a])
                  , h = (0,
                y.useMemo)( () => r ? g.format(r) : "", [g, r]);
                return r ? (0,
                v.jsx)(j.div, {
                    className: t,
                    children: h
                }) : (0,
                v.jsx)(j.div, {
                    className: t
                })
            },
            DebugProps: aQ,
            Divider: a0,
            Ellipse: a0,
            Feed: function({p: e, mods: t, el: r}) {
                let[n,a] = (0,
                y.useState)(["init"])
                  , [o,i] = (0,
                y.useState)(!1)
                  , [l,d] = (0,
                y.useState)(null)
                  , s = (0,
                y.useRef)(null)
                  , c = (0,
                y.useRef)(null)
                  , u = e?.url?.("src") ?? "";
                (0,
                y.useEffect)( () => {
                    let e = c.current;
                    if (!e)
                        return;
                    let t = new IntersectionObserver(e => {
                        e[0]?.isIntersecting && !o && l && (i(!0),
                        a(e => [...e, l]))
                    }
                    ,{
                        rootMargin: "200px"
                    });
                    return t.observe(e),
                    () => {
                        t.disconnect()
                    }
                }
                , [l, o]);
                let f = e => {
                    d(e)
                }
                  , m = () => {
                    i(!1)
                }
                ;
                return (0,
                v.jsxs)(j.div, {
                    ref: s,
                    className: t,
                    children: [n.map(e => "" === e ? null : (0,
                    v.jsx)(nZ, {
                        runtime: r.dom.runtime,
                        feedSrc: `${u.startsWith("/") ? "" : "/"}${u}${"init" === e ? "" : `&cursor=${e}`}`,
                        onBottomCursor: f,
                        onLoadComplete: m
                    }, e)), (0,
                    v.jsx)(j.div, {
                        ref: c,
                        style: {
                            height: "10px",
                            width: "100%"
                        }
                    })]
                })
            },
            "Feed.Item": aQ,
            FeedPage: function(e) {
                return (0,
                v.jsx)(aJ, {
                    ...e,
                    desc: "not for render - sth went wrong"
                })
            },
            FocusImage: aZ,
            ForEach: function({el: e, mods: t, p: r}) {
                let n = (r.strList("items") ?? []).map( (t, r) => {
                    let n = `${t}-${r}`;
                    return (0,
                    v.jsx)(eR.Provider, {
                        value: t,
                        children: (0,
                        v.jsx)(j.div, {
                            children: eM(e)
                        })
                    }, n)
                }
                );
                return (0,
                v.jsx)(j.div, {
                    className: `flex ${t}`,
                    children: n
                })
            },
            Form: function({el: e, p: t, mods: r}) {
                let n = ec()
                  , a = t.url("action") ?? ""
                  , o = t.strDict("errors")
                  , i = t.url("validation")
                  , l = t.str("submissionStatus") ?? "pending"
                  , [d,s] = (0,
                y.useState)( () => Object.fromEntries(Object.entries(t.strDict("values") ?? {})))
                  , [c,u] = (0,
                y.useState)()
                  , [f,m] = (0,
                y.useState)()
                  , [p,g] = (0,
                y.useState)(i ? "ongoing" : "pending")
                  , h = eD(e => {
                    t.setStrDict("errors", e)
                }
                )
                  , b = eD(e => {
                    t.setStr("focus", e)
                }
                )
                  , $ = eD(e => {
                    t.setStrDict("values", Object.fromEntries(Object.entries(e).filter( ([e,t]) => null != t)))
                }
                )
                  , w = eD(e => {
                    t.setStr("submissionStatus", e),
                    t.setBool("submitting", "ongoing" === e)
                }
                )
                  , x = e => {
                    g(e),
                    t.setBool("validating", "ongoing" === e)
                }
                  , k = eD(async () => {
                    if ("ongoing" !== l && a) {
                        w("ongoing"),
                        m((eH += 1).toString(36)),
                        u(void 0);
                        let t = e.dom.runtime ?? n?.Runtime;
                        if (t)
                            try {
                                if (!Object.entries(d))
                                    return void w("error");
                                let e = Object.fromEntries(Object.entries(d))
                                  , {ok: r, data: n, reported: o} = await t.net.httpPOST(a, new Map(Object.entries(e)))
                                  , i = null != n && n.byteLength > 0;
                                if (r && i) {
                                    let e = el(t, new Uint8Array(n));
                                    u(e.root.value),
                                    w("success")
                                } else {
                                    let e = r ? "empty_body" : "http_not_ok";
                                    "http_not_ok" === e && o || t.reportError?.(Error(`jetfuel Form submit failed: ${e}`), {
                                        source: "form",
                                        unexpectedUserFacing: !0,
                                        reason: e,
                                        jfAction: eY(a)
                                    }),
                                    w("error")
                                }
                            } catch (e) {
                                t.reportError?.(e, {
                                    source: "form",
                                    unexpectedUserFacing: !0,
                                    reason: "thrown",
                                    jfAction: eY(a)
                                }),
                                w("error")
                            }
                    }
                }
                )
                  , _ = eD( (e, t) => {
                    void 0 === t ? s(t => {
                        let {[e]: r, ...n} = t;
                        return n
                    }
                    ) : s(r => ({
                        ...r,
                        [e]: t
                    })),
                    w("pending"),
                    x("pending"),
                    u(void 0)
                }
                )
                  , C = (0,
                y.useRef)(d);
                (0,
                y.useLayoutEffect)( () => {
                    C.current = d
                }
                , [d]);
                let S = eD( (t, r) => {
                    x("ongoing");
                    let a = e.dom.runtime ?? n?.Runtime;
                    if (a) {
                        let e = Object.fromEntries(Object.entries(t).filter( ([e,t]) => void 0 !== t));
                        a.net.httpPOST(r, new Map(Object.entries(e))).then( ({ok: e, data: r}) => {
                            if (C.current === t)
                                if (e && r) {
                                    let e = JSON.parse(new TextDecoder().decode(r));
                                    0 === Object.keys(e).length ? (h({}),
                                    x("success")) : (h(e),
                                    x("failure"))
                                } else
                                    h({}),
                                    x("success")
                        }
                        ).catch( () => {
                            x("error")
                        }
                        )
                    }
                }
                )
                  , N = (0,
                y.useMemo)( () => eW(S, 500), [S]);
                (0,
                y.useEffect)( () => {
                    i && N(d, i)
                }
                , [N, d, i]);
                let U = (0,
                y.useMemo)( () => i ? "success" === p : !!a && ("pending" === l || "error" === l), [l, p, i, a]);
                return (0,
                y.useEffect)( () => {
                    $(d)
                }
                , [d, $]),
                (0,
                v.jsxs)(eO.Provider, {
                    value: {
                        canSubmit: U,
                        change: _,
                        errors: o,
                        setErrors: h,
                        setFocus: b,
                        submissionKey: f,
                        submissionResult: c,
                        submissionStatus: l,
                        submit: k,
                        validationStatus: p,
                        values: d
                    },
                    children: [(0,
                    v.jsx)(j.div, {
                        className: r,
                        children: eM(e)
                    }), c && (0,
                    v.jsx)(a5, {
                        el: c
                    })]
                })
            },
            "Form.AsYouType": aZ,
            "Form.Group": aQ,
            "Form.Group.Reset": aQ,
            "Form.GroupCounter": aZ,
            "Form.Reset": aQ,
            "Form.Result": a0,
            "Form.Selection": function({mods: e}) {
                let t = (0,
                y.useContext)(eK);
                return t ? (0,
                v.jsx)(j.div, {
                    className: e,
                    children: t.active && (0,
                    v.jsx)(a5, {
                        el: t.active
                    })
                }) : null
            },
            "Form.Submit": function({el: e, mods: t}) {
                let {canSubmit: r, submit: n} = (0,
                y.useContext)(eO)
                  , a = (0,
                y.useCallback)(e => {
                    e.stopPropagation(),
                    r && n && n()
                }
                , [r, n]);
                return (0,
                v.jsx)(j.button, {
                    type: "submit",
                    disabled: !r,
                    onClick: a,
                    className: t,
                    children: eM(e)
                })
            },
            Form2: function({p: e, el: t, mods: r}) {
                let[n,a] = (0,
                y.useState)(!1)
                  , o = e.form("state")
                  , i = o ? `${o[4]}|${Array.from(o[1].entries()).map( ([e,t]) => `${e}=${t}`).join("&")}` : ""
                  , l = eD(function() {
                    let[r] = J(t.dom, e.rawProp("state") ?? void 0);
                    (e => {
                        if (!e)
                            return;
                        let t = e.value;
                        if (t?.[0] !== 30)
                            return;
                        let r = t[1];
                        (2 === r[4] || 4 === r[4]) && W(e.id, r) && e.set([30, r])
                    }
                    )(r)
                });
                (0,
                y.useEffect)(function() {
                    l()
                }, [i, l]);
                let d = async r => {
                    r.preventDefault();
                    let o = e.rawProp("state")
                      , i = e.form("state");
                    if (o && i && 1 !== i[4] && !n) {
                        a(!0);
                        try {
                            await en(t.dom, o, i[0])
                        } finally {
                            a(!1)
                        }
                    }
                }
                ;
                return (0,
                v.jsx)(j.form, {
                    className: `flex flex-col ${r}`,
                    onSubmit: d,
                    children: eM(t)
                })
            },
            GlassMorphicView: aZ,
            Grid: function({p: e, el: t, mods: r}) {
                let n = e.int("gapH") ?? 2
                  , a = e.int("gapV") ?? 2
                  , o = e.int("frozenCols") ?? null
                  , i = eM(t)
                  , l = (0,
                y.useMemo)( () => {
                    if (!i)
                        return 12;
                    let e = 0;
                    return i.forEach(t => {
                        let r = eM(t.props.el)
                          , n = 0;
                        r.forEach(e => {
                            let t = Y(e.props.el).int("columns") ?? 1;
                            n += t
                        }
                        ),
                        e = Math.max(e, n)
                    }
                    ),
                    e || 12
                }
                , [i]);
                return (0,
                v.jsx)(nJ.Provider, {
                    value: {
                        frozenCols: o
                    },
                    children: (0,
                    v.jsx)(j.div, {
                        className: `${r} ${null === o ? "" : "overflow-x-auto"}`,
                        children: (0,
                        v.jsxs)(j.table, {
                            style: {
                                borderSpacing: `${n}px ${a}px`
                            },
                            className: "relative w-full border-separate",
                            children: [(0,
                            v.jsx)(j.colgroup, {
                                children: [...Array(l)].map( (e, t) => (0,
                                v.jsx)(j.col, {
                                    width: `${100 / l}%`
                                }, `grid-col-${t}-${l}`))
                            }), (0,
                            v.jsx)(j.tbody, {
                                children: eM(t)
                            })]
                        })
                    })
                })
            },
            "Grid.Cell": function({p: e, el: t, mods: r}) {
                let n = e.int("columns") ?? 1
                  , a = e.enum("align") ?? 0
                  , {vAlign: o} = (0,
                y.useContext)(nV)
                  , {frozenCols: i} = (0,
                y.useContext)(nJ)
                  , l = (0,
                y.useRef)(null);
                return (0,
                y.useLayoutEffect)( () => {
                    if (!l.current)
                        return;
                    let e = l.current.cellIndex;
                    if (void 0 !== e && null !== i && e < i) {
                        l.current.style.position = "sticky";
                        let e = l.current.getBoundingClientRect().left - (l.current.offsetParent?.getBoundingClientRect().left ?? 0);
                        l.current.style.left = `${e}px`
                    }
                }
                , [i]),
                (0,
                v.jsx)(j.td, {
                    ref: l,
                    colSpan: n,
                    className: `${function(e) {
                        switch (e) {
                        case "top":
                            return "align-top";
                        case "center":
                            return "align-middle";
                        case "baseline":
                            return "align-baseline";
                        case "bottom":
                            return "align-bottom";
                        default:
                            return ""
                        }
                    }(o)} ${function(e) {
                        switch (e) {
                        case "start":
                            return "text-start";
                        case "middle":
                            return "text-center";
                        case "end":
                            return "text-end";
                        default:
                            return ""
                        }
                    }(nq[a])} ${null === i ? "" : "whitespace-nowrap"} ${r}`,
                    children: eM(t)
                })
            },
            "Grid.Row": function({p: e, el: t, mods: r}) {
                let n = e.enum("align") ?? 0;
                return (0,
                v.jsx)(nV.Provider, {
                    value: {
                        vAlign: nY[n]
                    },
                    children: (0,
                    v.jsx)(j.tr, {
                        className: `align-${n} ${r}`,
                        children: eM(t)
                    })
                })
            },
            HScroller: function({el: e, p: t, mods: r}) {
                let n = t.int("gap") ?? 2
                  , a = t.int("initialPos") ?? 0
                  , o = function(e) {
                    let t = [];
                    for (let r of e.children) {
                        let n = e.dom.el(r);
                        void 0 !== n && t.push(n)
                    }
                    return t
                }(e)
                  , i = (0,
                y.useRef)(null)
                  , [l,d] = (0,
                y.useState)(0)
                  , [s,c] = (0,
                y.useState)({
                    scrollWidth: 0,
                    clientWidth: 0
                })
                  , [u,f] = (0,
                y.useState)(!1)
                  , m = (0,
                y.useCallback)( () => {
                    let e = i.current;
                    e && c({
                        scrollWidth: e.scrollWidth,
                        clientWidth: e.clientWidth
                    })
                }
                , []);
                (0,
                y.useEffect)( () => {
                    m()
                }
                , [m, o.length]);
                let p = (0,
                y.useCallback)( (e, t="smooth") => {
                    if (i.current) {
                        let r = Math.max(0, Math.min(e.offsetLeft - i.current.clientWidth / 2 + e.offsetWidth / 2, i.current.scrollWidth - i.current.clientWidth));
                        i.current.scrollTo({
                            left: r,
                            behavior: t
                        })
                    }
                }
                , [])
                  , g = (0,
                y.useCallback)(e => {
                    p(e, "smooth")
                }
                , [p])
                  , h = (0,
                y.useRef)(a);
                (0,
                y.useEffect)( () => {
                    h.current = a
                }
                , [a]),
                (0,
                y.useEffect)( () => {
                    if (i.current && h.current > 0 && h.current < o.length) {
                        let e = i.current.children[h.current];
                        e && p(e, "auto")
                    }
                }
                , [o.length, p]);
                let b = s.clientWidth > 0 && l <= s.scrollWidth - s.clientWidth - 2
                  , $ = e => {
                    g(e.currentTarget)
                }
                ;
                return (0,
                v.jsxs)(j.div, {
                    className: `relative ${r}`,
                    onMouseEnter: () => {
                        m(),
                        f(!0)
                    }
                    ,
                    onMouseLeave: () => {
                        f(!1)
                    }
                    ,
                    children: [(0,
                    v.jsx)(j.div, {
                        className: `absolute top-1/2 left-2 z-10 flex h-full -translate-y-1/2 flex-col justify-center overflow-hidden rounded-full transition-opacity duration-300 ${u && 0 !== l ? "pointer-events-auto opacity-40 hover:opacity-100" : "pointer-events-none opacity-0"}`,
                        children: (0,
                        v.jsx)(j.button, {
                            onClick: () => {
                                if (i.current) {
                                    let e = Math.max(0, i.current.scrollLeft - i.current.clientWidth);
                                    i.current.scrollTo({
                                        left: e,
                                        behavior: "smooth"
                                    })
                                }
                            }
                            ,
                            className: "flex aspect-square h-full max-h-8 items-center justify-center rounded-full bg-black text-white focus:outline-none",
                            type: "button",
                            children: (0,
                            v.jsx)(nQ.A, {
                                className: "jf-element w-1\\/2 h-1\\/2"
                            })
                        })
                    }), (0,
                    v.jsx)(j.div, {
                        ref: i,
                        className: "flex w-full flex-row flex-nowrap overflow-x-auto overflow-y-hidden [-ms-overflow-style:none] [-webkit-overflow-scrolling:touch] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden",
                        onScroll: () => {
                            i.current && (d(i.current.scrollLeft),
                            m())
                        }
                        ,
                        style: {
                            gap: `${n}px`,
                            scrollbarWidth: "none"
                        },
                        children: o.map( (e, t) => (0,
                        v.jsx)(j.div, {
                            className: "cursor-pointer whitespace-nowrap",
                            onClick: $,
                            children: (0,
                            v.jsx)(a5, {
                                el: e
                            })
                        }, e.id?.toString() || `hscroller-item-${t}`))
                    }), (0,
                    v.jsx)(j.div, {
                        className: `absolute top-1/2 right-2 z-10 flex h-full -translate-y-1/2 flex-col justify-center overflow-hidden rounded-full transition-opacity duration-300 ${u && b ? "pointer-events-auto opacity-40 hover:opacity-100" : "pointer-events-none opacity-0"}`,
                        children: (0,
                        v.jsx)(j.button, {
                            onClick: () => {
                                if (i.current) {
                                    let e = Math.min(i.current.scrollWidth - i.current.clientWidth - 2, i.current.scrollLeft + i.current.clientWidth);
                                    i.current.scrollTo({
                                        left: e,
                                        behavior: "smooth"
                                    })
                                }
                            }
                            ,
                            className: "flex aspect-square h-full max-h-8 items-center justify-center rounded-full bg-black text-white focus:outline-none",
                            type: "button",
                            children: (0,
                            v.jsx)(n0.A, {
                                className: "jf-element w-1\\/2 h-1\\/2"
                            })
                        })
                    })]
                })
            },
            HStack: a0,
            Icon: function({p: e, mods: t}) {
                let r = e.enum("key") ?? -1
                  , n = (-1 === r ? void 0 : aF[r]) ?? ""
                  , a = e.int("size") ?? 24
                  , o = aI[n] ?? aA.A;
                return (0,
                v.jsx)(j.span, {
                    className: t,
                    children: (0,
                    v.jsx)(o, {
                        width: a,
                        height: a
                    })
                })
            },
            If: function({el: e, p: t}) {
                let r = t.bool("cond") ?? !1
                  , n = t.element("else") ?? null
                  , a = n ? (0,
                v.jsx)(a5, {
                    el: n
                }) : null;
                return r ? eM(e) : a
            },
            Image: function({p: e, mods: t}) {
                let r = e.str("src") ?? ""
                  , n = e.bool("fill") ?? !0
                  , a = e.str("alt") ?? ""
                  , o = e.f32("ar")
                  , i = e.bool("lazy_loading") ?? !1
                  , l = e.bool("async_decoding") ?? !1
                  , d = `block ${n ? "object-cover" : ""} ${t}`.trim()
                  , s = null != o && o > 0 ? {
                    aspectRatio: `${o} auto`
                } : void 0;
                return (0,
                v.jsx)(j.img, {
                    src: r,
                    alt: a,
                    style: s,
                    ...i && {
                        loading: "lazy"
                    },
                    ...l && {
                        decoding: "async"
                    },
                    className: d
                })
            },
            Input: function({p: e, mods: t}) {
                let r = e.str("name") ?? ""
                  , n = e.str("label") ?? ""
                  , a = e.str("value") ?? ""
                  , o = e.bool("autofocus") ?? !1
                  , i = e.enum("type") ?? 0
                  , {change: l, setFocus: d, values: s} = (0,
                y.useContext)(eO)
                  , c = 9 === i
                  , u = (0,
                y.useCallback)(e => {
                    10 === i ? l(r, e.currentTarget.value) : l(r, eV(i, e.currentTarget.value))
                }
                , [r, l, i]);
                (0,
                y.useEffect)( () => {
                    a && l(r, a)
                }
                , [r, a, l]);
                let f = (0,
                y.useCallback)( () => {
                    d(r)
                }
                , [r, d])
                  , m = (0,
                y.useCallback)( () => {
                    d("")
                }
                , [d])
                  , p = eB(i)
                  , g = s[r] ?? a
                  , h = eX(i)
                  , b = eq(i, g);
                return c ? (0,
                v.jsx)(j.textarea, {
                    autoFocus: o,
                    name: r,
                    onBlur: m,
                    className: `p-2 placeholder:text-gray-500 ${t}`,
                    onChange: u,
                    onFocus: f,
                    placeholder: n,
                    value: g
                }) : (0,
                v.jsx)(j.input, {
                    type: h,
                    autoFocus: o,
                    inputMode: p,
                    name: r,
                    onBlur: m,
                    className: `p-2 placeholder:text-gray-500 ${t}`,
                    onChange: u,
                    onFocus: f,
                    placeholder: n,
                    value: b
                })
            },
            "Input.AsYouType": function({p: e, mods: t}) {
                let r = e.str("value") ?? ""
                  , n = e.str("placeholder") ?? ""
                  , a = e.bool("autofocus") ?? !1
                  , o = e.int("debounceMs") ?? -1
                  , [i,l] = (0,
                y.useState)(r);
                return (0,
                y.useEffect)( () => {
                    o < 0 ? e.setStr("value", i) : setTimeout( () => {
                        e.setStr("value", i)
                    }
                    , o)
                }
                , [i]),
                (0,
                v.jsx)(j.input, {
                    type: "text",
                    autoFocus: a,
                    inputMode: "text",
                    name: "inputAsYouType",
                    className: `p-2 placeholder:text-gray-500 ${t}`,
                    onChange: e => {
                        l(e.currentTarget.value)
                    }
                    ,
                    placeholder: n,
                    value: i
                })
            },
            "Input.Checkbox": function({p: e, el: t, mods: r}) {
                let n = e.str("name") ?? ""
                  , a = e.bool("initial") ? "true" : void 0
                  , o = e.element("selected") ?? null
                  , i = e.bool("submit") ?? !1
                  , {change: l, submit: d, values: s} = (0,
                y.useContext)(eO)
                  , c = "true" === s[n];
                (0,
                y.useEffect)( () => {
                    a && l(n, a)
                }
                , [n, a, l]);
                let u = c ? o && (0,
                v.jsx)(a5, {
                    el: o
                }) : eM(t);
                return (0,
                v.jsx)(j.button, {
                    type: "button",
                    onClick: e => {
                        e.preventDefault(),
                        l(n, c ? void 0 : "true"),
                        i && d()
                    }
                    ,
                    className: r,
                    children: u
                })
            },
            "Input.Code": function({p: e, el: t, mods: r}) {
                let n = e.str("name") ?? ""
                  , a = e.int("length") ?? 6
                  , o = e.bool("autofocus") ?? !1
                  , i = e.bool("autosubmit") ?? !1
                  , {change: l, submit: d, values: s} = (0,
                y.useContext)(eO)
                  , c = s[n] ?? ""
                  , u = (0,
                y.useCallback)(t => {
                    l(n, t),
                    e.setStrDict("code", Object(Array.from(t)))
                }
                , [l, n, e])
                  , f = (0,
                y.useMemo)( () => Array.from({
                    length: a
                }).map( () => (0,
                y.createRef)()), [a]);
                (0,
                y.useEffect)( () => {
                    c.length === a && i ? d() : f[c.length]?.current?.focus()
                }
                , [i, c, f, a, d]);
                let m = (0,
                y.useCallback)( (e, t) => {
                    let r = e.currentTarget.value;
                    u(c.slice(0, t) + r + c.slice(t + 1))
                }
                , [c, u])
                  , p = e => {
                    "Backspace" === e.key && (u(c.slice(0, c.length - 1)),
                    e.preventDefault())
                }
                  , [g,h] = (0,
                y.useState)(0)
                  , [b,$] = (0,
                y.useState)(10)
                  , [w,x] = (0,
                y.useState)(10)
                  , [k,_] = (0,
                y.useState)(0)
                  , C = (0,
                y.useRef)(null);
                return (0,
                y.useEffect)( () => {
                    setTimeout( () => {
                        let e = C.current
                          , t = e?.firstElementChild
                          , r = t?.firstElementChild
                          , n = r?.nextElementSibling;
                        if (e && t && r && n) {
                            let t = e.getBoundingClientRect()
                              , a = r.getBoundingClientRect();
                            h(n.getBoundingClientRect().left - a.right),
                            $(a.width),
                            x(t.width),
                            _(a.left - t.left)
                        }
                    }
                    , 100)
                }
                , []),
                (0,
                v.jsxs)(j.div, {
                    className: `relative ${r}`,
                    ref: C,
                    children: [eM(t), (0,
                    v.jsx)(j.div, {
                        className: "absolute top-0 right-0 bottom-0 left-0 flex flex-row",
                        style: {
                            gap: g,
                            width: w,
                            paddingLeft: k
                        },
                        children: Array.from({
                            length: a
                        }).map( (e, t) => (0,
                        v.jsx)(j.input, {
                            maxLength: a,
                            inputMode: "numeric",
                            onChange: e => m(e, t),
                            autoFocus: o && 0 === t,
                            onKeyDown: p,
                            ref: f[t],
                            value: c[t] ?? "",
                            className: "caret-text min-w-0 bg-transparent text-center text-transparent outline-none",
                            style: {
                                width: b
                            }
                        }, t))
                    })]
                })
            },
            "Input.Multiline": function({p: e, mods: t}) {
                let r = e.str("name") ?? ""
                  , n = e.str("label") ?? ""
                  , a = e.str("value") ?? ""
                  , o = e.bool("autofocus") ?? !1
                  , i = e.enum("type") ?? 0
                  , {change: l, setFocus: d, values: s} = (0,
                y.useContext)(eO)
                  , c = (0,
                y.useCallback)(e => {
                    l(r, eV(i, e.currentTarget.value))
                }
                , [r, l, i]);
                (0,
                y.useEffect)( () => {
                    a && l(r, a)
                }
                , [r, a, l]);
                let u = (0,
                y.useCallback)( () => {
                    d(r)
                }
                , [r, d])
                  , f = (0,
                y.useCallback)( () => {
                    d("")
                }
                , [d])
                  , m = s[r] ?? a
                  , p = eX(i)
                  , g = eB(i)
                  , h = eq(i, m);
                return eL.includes(i) ? (0,
                v.jsx)(j.textarea, {
                    autoFocus: o,
                    name: r,
                    onBlur: f,
                    className: `field-sizing-content w-full p-2 placeholder:text-gray-500 ${t}`,
                    onChange: c,
                    onFocus: u,
                    placeholder: n,
                    value: h,
                    rows: 1
                }) : (0,
                v.jsx)(j.input, {
                    type: p,
                    autoFocus: o,
                    inputMode: g,
                    name: r,
                    onBlur: f,
                    className: `bg-transparent p-2 placeholder:text-gray-500 ${t}`,
                    onChange: c,
                    onFocus: u,
                    placeholder: n,
                    value: h
                })
            },
            "Input.Option": function({p: e, el: t, mods: r}) {
                let n = e.str("value") ?? ""
                  , a = e.element("active")
                  , o = e.element("selected") ?? null
                  , i = (0,
                y.useContext)(eK)
                  , l = i?.value === n
                  , d = (0,
                y.useCallback)( () => {
                    i && (l ? i.select(void 0, null) : i.select(n, a))
                }
                , [i, n, a, l])
                  , s = (0,
                y.useMemo)( () => eM(t), [t])
                  , c = (0,
                y.useMemo)( () => o && (0,
                v.jsx)(a5, {
                    el: o
                }), [o]);
                return (0,
                v.jsx)(j.button, {
                    onClick: d,
                    type: "button",
                    className: r,
                    children: l ? c : s
                })
            },
            "Input.Phone": function({p: e, mods: t}) {
                let r = e.str("name") ?? ""
                  , n = e.str("placeholder") ?? ""
                  , a = e.str("countryCode") ?? "+1"
                  , o = e.strList("allowedCountryCodes")
                  , i = e.bool("countryCodePickerDisabled") ?? !1
                  , l = e.bool("autofocus") ?? !1
                  , {change: d, values: s} = (0,
                y.useContext)(eO)
                  , [c,u] = (0,
                y.useState)( () => s[r] ? s[r].replace(a, "") : "")
                  , f = (0,
                y.useCallback)(e => {
                    u(e.target.value)
                }
                , [])
                  , [m,p] = (0,
                y.useState)( () => eZ.find(e => e.dial_code === a) ?? eJ)
                  , g = (0,
                y.useMemo)( () => ( (e, t) => {
                    let r = e.replace(/\D/g, "")
                      , n = ""
                      , a = 0;
                    for (let e of t) {
                        if (a >= r.length)
                            break;
                        "#" === e || "X" === e ? (n += r[a],
                        a++) : n += e
                    }
                    return n
                }
                )(c, m.pattern), [m.pattern, c])
                  , h = (0,
                y.useMemo)( () => eZ.filter(e => o.includes(e.dial_code)), [o])
                  , b = (0,
                y.useCallback)(e => {
                    let t = h.find(t => t.name === e.currentTarget.value);
                    t && p(t)
                }
                , [h]);
                return (0,
                y.useEffect)( () => {
                    d(r, m.dial_code + c.replace(/\D/g, ""))
                }
                , [d, m, r, c]),
                (0,
                v.jsxs)(j.div, {
                    className: `flex flex-row items-center gap-1 ${t}`,
                    children: [(0,
                    v.jsxs)(j.div, {
                        className: "relative items-end",
                        children: [(0,
                        v.jsx)(j.div, {
                            className: `pe-2 text-blue-500 ${i ? "text-text" : ""}`,
                            children: m.dial_code
                        }), (0,
                        v.jsx)(j.select, {
                            disabled: i,
                            onChange: b,
                            value: m.name,
                            className: "absolute top-0 left-0 h-full w-full opacity-0",
                            children: h.map(e => (0,
                            v.jsxs)(j.option, {
                                value: e.name,
                                children: [e.name, "(", e.dial_code, ")"]
                            }, e.name))
                        })]
                    }), (0,
                    v.jsx)(j.input, {
                        autoFocus: l,
                        inputMode: "tel",
                        maxLength: m.limit,
                        name: r,
                        onChange: f,
                        placeholder: n || m.pattern,
                        className: "grow bg-transparent",
                        value: g
                    })]
                })
            },
            "Input.Reset": aQ,
            "Input.Select": function({p: e, el: t}) {
                let r = e.str("name") ?? ""
                  , n = e.bool("submit") ?? !1
                  , [a,o] = (0,
                y.useState)(null)
                  , {submit: i, values: l, change: d} = (0,
                y.useContext)(eO)
                  , s = l[r]
                  , c = (0,
                y.useCallback)( (e, t) => {
                    d(r, e),
                    o(t),
                    n && setTimeout( () => {
                        i()
                    }
                    , 100)
                }
                , [i, n, d, r]);
                return (0,
                v.jsx)(eK.Provider, {
                    value: {
                        value: s,
                        active: a,
                        select: c
                    },
                    children: eM(t)
                })
            },
            Input2: function({p: e, mods: t, el: r}) {
                let n = e.str("name") ?? ""
                  , a = e.enum("type") ?? 0
                  , o = e.str("regex")
                  , i = (0,
                y.useMemo)( () => {
                    if (!o)
                        return null;
                    try {
                        return RegExp(`^(?:${o})$`)
                    } catch {
                        return null
                    }
                }
                , [o])
                  , l = e.str("autocomplete")
                  , d = e.bool("autofocus") ?? !1
                  , s = e.bool("required") ?? !1
                  , c = e.int("maxLength") ?? 0
                  , u = e.int("minLength") ?? 0
                  , f = e.str("placeholder") ?? ""
                  , m = e.bool("disabled") ?? !1
                  , p = e.form("form")?.[1]?.get(n) ?? ""
                  , g = e.action("asYouType")
                  , h = e.int("asYouTypeDebounceMs") ?? 300
                  , b = e.bool("withLabel") ?? !1
                  , $ = e.str("linkedPasswordField")
                  , w = e.enum("validateOn") ?? 0
                  , x = e.form("form")?.[2]?.get(n)
                  , [k,_] = (0,
                y.useState)(!1)
                  , [C,S] = (0,
                y.useState)(!1)
                  , N = tt(x, p)
                  , [U,E] = (0,
                y.useState)(!1)
                  , A = (0,
                y.useRef)(null)
                  , F = e1(h)
                  , M = (0,
                y.useRef)(0)
                  , I = (0,
                y.useRef)(null)
                  , T = (0,
                y.useRef)(p)
                  , P = (0,
                y.useRef)(null)
                  , R = (0,
                y.useRef)(!0)
                  , D = (0,
                y.useRef)(null)
                  , O = (0,
                y.useRef)(null)
                  , z = (0,
                y.useRef)(null)
                  , X = e.form("form")?.[3] ?? ""
                  , W = (0,
                y.useRef)("");
                (0,
                y.useEffect)(function() {
                    if (X !== n) {
                        W.current === n && (W.current = "");
                        return
                    }
                    W.current === n || (W.current = n,
                    O.current?.contains(document.activeElement) || z.current?.focus())
                }, [X, n]);
                let H = eD(function() {
                    A.current && (clearTimeout(A.current),
                    A.current = null)
                })
                  , Y = eD(function() {
                    if (!g)
                        return;
                    let e = M.current + 1;
                    M.current = e,
                    I.current = e,
                    E(!0);
                    try {
                        g()
                    } finally {
                        R.current && I.current === e && (I.current = null,
                        E(!1))
                    }
                })
                  , q = eD(function(e) {
                    if (!g)
                        return void H();
                    if (e === P.current)
                        return;
                    P.current = e,
                    H();
                    let t = F.current;
                    t <= 0 ? Y() : A.current = setTimeout(function() {
                        A.current = null,
                        Y()
                    }, t)
                });
                (0,
                y.useEffect)(function() {
                    let e = T.current;
                    T.current = p,
                    g && e !== p && p !== P.current && q(p)
                }, [p, g, q]),
                (0,
                y.useEffect)(function() {
                    P.current = null,
                    H()
                }, [n, H]),
                (0,
                y.useEffect)(function() {
                    return () => {
                        R.current = !1,
                        H(),
                        D.current && (clearTimeout(D.current),
                        D.current = null)
                    }
                }, [H]);
                let V = e.formAtomId("form")
                  , J = e1(n)
                  , Z = eD(function() {
                    let e = J.current
                      , t = z.current ?? O.current?.querySelector("input, textarea");
                    return t ? (t.checkValidity(),
                    {
                        name: e,
                        error: t.validity.valid ? void 0 : t.validationMessage
                    }) : {
                        name: e,
                        error: void 0
                    }
                });
                function Q(e) {
                    O.current = e
                }
                (0,
                y.useEffect)(function() {
                    if (V)
                        return L(V, Z),
                        function() {
                            B(V, Z)
                        }
                }, [V, Z]),
                (0,
                y.useEffect)(function() {
                    if (V && s)
                        return K(V, n),
                        function() {
                            G(V, n)
                        }
                }, [V, s, n]);
                let ee = (t, r, n) => {
                    var a, o, i;
                    a = t.value,
                    o = t.validity.valid ? void 0 : t.validationMessage,
                    i = n <= w,
                    e.setForm("form", e => (e[1].set(r, a),
                    o ? i && e[2].set(r, o) : e[2].delete(r),
                    e))
                }
                ;
                function et(t) {
                    D.current && (clearTimeout(D.current),
                    D.current = null),
                    (e.form("form")?.[3] ?? "") !== n && e.setForm("form", e => (e[3] = n,
                    e))
                }
                function er(e) {
                    let t = e.relatedTarget ?? document.activeElement;
                    if (t && O.current?.contains(t) || (D.current && (clearTimeout(D.current),
                    D.current = null),
                    x && N === p))
                        return;
                    let r = () => {
                        D.current = null,
                        z.current && ee(z.current, n, 1)
                    }
                    ;
                    if (1 === w) {
                        D.current = setTimeout(r, 1e3);
                        return
                    }
                    r()
                }
                let en = e => {
                    z.current = e.currentTarget,
                    S(!0)
                }
                  , ea = e => {
                    z.current = e.currentTarget,
                    S(!1)
                }
                  , eo = t => {
                    z.current = t.currentTarget;
                    let r = t.currentTarget.value;
                    if (i && r) {
                        let e = e6(r, i);
                        if (e !== r) {
                            let n = t.currentTarget
                              , a = "TEXTAREA" === n.tagName || e8.has(n.type)
                              , o = a ? n.selectionStart ?? r.length : r.length
                              , l = o - e6(r.slice(0, o), i).length
                              , d = o - l;
                            r = e,
                            n.value = e,
                            a && n.setSelectionRange(d, d)
                        }
                    }
                    r !== T.current && q(r),
                    ee(t.currentTarget, n, 2),
                    $ && "" === r && e.setForm("form", e => (e[1].set($, ""),
                    e[2].delete($),
                    e))
                }
                  , ei = e => {
                    ee(e.currentTarget, n, 0)
                }
                  , el = 9 === a ? j.textarea : j.input
                  , ed = `jf-input-${n}-error`
                  , es = `jf-input-${n}`;
                switch (a) {
                case 0:
                case 12:
                case 2:
                case 5:
                case 6:
                case 11:
                case 3:
                case 14:
                case 1:
                case 9:
                case 4:
                    {
                        let r = "" !== p
                          , i = {
                            "aria-invalid": !!x || void 0,
                            "aria-describedby": x ? ed : void 0
                        }
                          , h = x && (0,
                        v.jsx)(j.span, {
                            id: ed,
                            className: "jf-sr-only",
                            role: "alert",
                            children: x
                        })
                          , y = (14 === a || 1 === a) && (0,
                        v.jsx)(j.button, {
                            type: "button",
                            "aria-label": k ? "Hide password" : "Show password",
                            onMouseDown: e => {
                                e.preventDefault()
                            }
                            ,
                            onClick: () => _(e => !e),
                            className: "jf-password-toggle absolute top-1/2 -translate-y-1/2 text-gray-500 focus:outline-none",
                            children: k ? (0,
                            v.jsx)(e0.A, {
                                className: "size-4 text-gray-500"
                            }) : (0,
                            v.jsx)(eQ.A, {
                                className: "size-4 text-gray-500"
                            })
                        })
                          , w = $ && (0,
                        v.jsx)(j.input, {
                            type: "password",
                            name: $,
                            value: e.form("form")?.[1]?.get($) ?? "",
                            style: to,
                            inert: !0,
                            onChange: e => ee(e.currentTarget, $, 2),
                            onBlur: e => ee(e.currentTarget, $, 1),
                            disabled: m
                        });
                        if (f && b)
                            return (0,
                            v.jsxs)(v.Fragment, {
                                children: [(0,
                                v.jsx)(j.label, {
                                    htmlFor: es,
                                    className: `jf-float-wrapper ${t}`,
                                    "data-has-value": r ? "" : void 0,
                                    "data-error": x ? "" : void 0,
                                    onFocus: et,
                                    onBlur: er,
                                    ref: Q,
                                    children: (0,
                                    v.jsxs)(j.div, {
                                        className: "jf-float-label-container",
                                        "aria-busy": U || void 0,
                                        children: [(0,
                                        v.jsx)(j.span, {
                                            className: "jf-float-label",
                                            children: f
                                        }), (0,
                                        v.jsx)(j.span, {
                                            className: "jf-float-label-placholder",
                                            children: f
                                        }), (0,
                                        v.jsx)(el, {
                                            type: k ? "text" : eX(a),
                                            autoFocus: d,
                                            autoComplete: l ?? ez(a),
                                            inputMode: eB(a),
                                            id: es,
                                            name: n,
                                            className: `jf-float-input${9 === a ? " jf-textarea-reset" : ""}`,
                                            onFocus: en,
                                            onInput: eo,
                                            onBlur: ea,
                                            onInvalid: ei,
                                            value: p ?? "",
                                            required: s,
                                            pattern: o || void 0,
                                            minLength: u || void 0,
                                            maxLength: c || void 0,
                                            disabled: m,
                                            ...i
                                        }), C && c > 0 && (0,
                                        v.jsxs)(j.span, {
                                            className: "jf-float-counter",
                                            "aria-live": "polite",
                                            "aria-atomic": "true",
                                            children: [p.length, " / ", c]
                                        }), U && (0,
                                        v.jsx)(j.div, {
                                            className: "pointer-events-none absolute top-2 right-2",
                                            children: (0,
                                            v.jsx)(e2, {
                                                size: 20
                                            })
                                        }), y, w]
                                    })
                                }), h]
                            });
                        return (0,
                        v.jsxs)(j.div, {
                            className: "jf-input-wrapper",
                            "data-has-value": r ? "" : void 0,
                            "data-error": x ? "" : void 0,
                            onFocus: et,
                            onBlur: er,
                            ref: Q,
                            "aria-busy": U || void 0,
                            children: [(0,
                            v.jsx)(el, {
                                type: k ? "text" : eX(a),
                                autoFocus: d,
                                autoComplete: l ?? ez(a),
                                inputMode: eB(a),
                                name: n,
                                className: `jf-input ${g ? "jf-input-as-you-type" : ""} ${9 === a ? "jf-textarea-reset" : ""} ${t}`,
                                onFocus: en,
                                onInput: eo,
                                onBlur: ea,
                                onInvalid: ei,
                                placeholder: f,
                                "aria-label": f || void 0,
                                value: p ?? "",
                                required: s,
                                pattern: o || void 0,
                                minLength: u || void 0,
                                maxLength: c || void 0,
                                disabled: m,
                                ...i
                            }), U && (0,
                            v.jsx)(j.div, {
                                className: "pointer-events-none absolute top-2 right-2",
                                children: (0,
                                v.jsx)(e2, {
                                    size: 20
                                })
                            }), y, w, h]
                        })
                    }
                case 7:
                    return (0,
                    v.jsx)(tr, {
                        p: e,
                        mods: t,
                        el: r
                    });
                case 8:
                    return (0,
                    v.jsx)(j.input, {
                        type: "hidden",
                        name: n,
                        value: p ?? "",
                        disabled: m
                    });
                case 13:
                case 10:
                    return (0,
                    v.jsx)(ta, {
                        p: e,
                        mods: t,
                        el: r
                    });
                default:
                    return null
                }
            },
            "Input2.Code": function({p: e, mods: t}) {
                let r = e.str("name") ?? ""
                  , n = e.bool("autofocus") ?? !1
                  , a = e.action("onInputCompletion")
                  , o = e.form("form")
                  , i = e.bool("required") ?? !1
                  , l = e.int("length") ?? 6
                  , d = e.bool("disabled") ?? !1
                  , s = o?.[1]?.get(r) ?? ""
                  , [c,u] = (0,
                y.useState)("")
                  , [f,m] = (0,
                y.useState)(!1)
                  , [p,g] = (0,
                y.useState)(0)
                  , h = (0,
                y.useRef)(null)
                  , b = (0,
                y.useRef)(null)
                  , $ = (0,
                y.useRef)([])
                  , w = (0,
                y.useRef)(!1)
                  , x = (0,
                y.useRef)(!1)
                  , k = (0,
                y.useRef)(!1)
                  , _ = (0,
                y.useRef)(0)
                  , C = o?.[3] ?? ""
                  , S = (0,
                y.useRef)("");
                (0,
                y.useEffect)(function() {
                    if (C !== r) {
                        S.current === r && (S.current = "");
                        return
                    }
                    S.current === r || (S.current = r,
                    b.current?.contains(document.activeElement) || h.current?.focus())
                }, [C, r]);
                let N = eD(function() {
                    x.current = !1,
                    _.current = 0,
                    u(""),
                    g(0);
                    let t = e.form("form");
                    if (!t)
                        return;
                    let[n,a,o] = t;
                    a.set(r, ""),
                    o.delete(r),
                    e.setForm("form", e => (e[1] = a,
                    e[2] = o,
                    e))
                });
                (0,
                y.useEffect)(function() {
                    N()
                }, [N]),
                (0,
                y.useEffect)(function() {
                    if ("u" > typeof window)
                        return window.addEventListener("pageshow", e),
                        function() {
                            window.removeEventListener("pageshow", e)
                        }
                        ;
                    function e(e) {
                        e.persisted && N()
                    }
                }, [N]);
                let U = e.formAtomId("form")
                  , E = e1(r)
                  , A = e1(i)
                  , F = e1(l)
                  , M = eD(function() {
                    let t = E.current
                      , r = e.form("form")?.[1]?.get(t) ?? "";
                    return A.current && r.length < F.current ? {
                        name: t,
                        error: e9("valueMissing", h.current)
                    } : {
                        name: t,
                        error: void 0
                    }
                });
                (0,
                y.useEffect)(function() {
                    if (U)
                        return L(U, M),
                        function() {
                            B(U, M)
                        }
                }, [U, M]),
                (0,
                y.useEffect)( () => {
                    if (!w.current) {
                        w.current = !0;
                        return
                    }
                    if (s === c)
                        return;
                    _.current = Math.min(s.length, l);
                    let e = !1;
                    return Promise.resolve().then( () => {
                        e || u(s.slice(0, l))
                    }
                    ),
                    () => {
                        e = !0
                    }
                }
                , [s, l]);
                let I = eD(function() {
                    let e = h.current;
                    e && g(e.selectionStart ?? e.value.length)
                });
                function T(t) {
                    let n = t.value.replace(td, "").slice(0, l);
                    x.current = !0,
                    u(n),
                    g(Math.min(t.selectionStart ?? n.length, n.length)),
                    function(t) {
                        let n = e.form("form");
                        if (!n)
                            return;
                        let o = _.current;
                        _.current = t.length;
                        let[d,s,c] = n;
                        s.set(r, t),
                        i && "" === t && x.current ? c.set(r, e9("valueMissing", h.current)) : c.delete(r),
                        e.setForm("form", e => (e[1] = s,
                        e[2] = c,
                        e)),
                        o < l && t.length === l && a && a()
                    }(n)
                }
                let P = o?.[2]?.get(r)
                  , R = f ? Math.min(p, l - 1) : -1
                  , D = f && p === c.length && c.length < l ? c.length : -1;
                return (0,
                v.jsxs)(j.fieldset, {
                    className: "jf-fieldset-reset",
                    children: [(0,
                    v.jsx)(j.legend, {
                        className: "jf-sr-only",
                        children: "Verification code"
                    }), (0,
                    v.jsxs)(j.div, {
                        className: "jf-code-input-wrapper",
                        ref: b,
                        children: [Array.from({
                            length: l
                        }).map( (e, r) => (0,
                        v.jsxs)(j.div, {
                            ref: e => {
                                $.current[r] = e
                            }
                            ,
                            "aria-hidden": !0,
                            "aria-invalid": !!P || void 0,
                            className: `jf-code-input jf-code-box ${r === R ? "jf-code-box-active" : ""} ${t}`,
                            children: [c[r] ?? "", r === D ? (0,
                            v.jsx)(j.span, {
                                className: "jf-code-caret"
                            }) : null]
                        }, r)), (0,
                        v.jsx)(j.input, {
                            ref: h,
                            className: "jf-code-input-field",
                            type: "text",
                            inputMode: "numeric",
                            autoComplete: "one-time-code",
                            autoFocus: n,
                            maxLength: l,
                            required: i,
                            disabled: d,
                            "aria-label": "Verification code",
                            "aria-invalid": !!P || void 0,
                            value: c,
                            onChange: function(e) {
                                let t = e.target
                                  , r = e.nativeEvent;
                                if (k.current || r.isComposing) {
                                    x.current = !0,
                                    u(t.value),
                                    g(t.selectionStart ?? t.value.length);
                                    return
                                }
                                T(t)
                            },
                            onCompositionStart: function() {
                                k.current = !0
                            },
                            onCompositionEnd: function(e) {
                                k.current = !1,
                                T(e.currentTarget)
                            },
                            onFocus: function() {
                                m(!0),
                                I(),
                                (e.form("form")?.[3] ?? "") !== r && e.setForm("form", e => (e[3] = r,
                                e))
                            },
                            onBlur: function() {
                                m(!1)
                            },
                            onClick: function(e) {
                                let t = e.clientX
                                  , r = $.current
                                  , n = c.length;
                                for (let e = 0; e < l; e++) {
                                    let a = r[e]?.getBoundingClientRect();
                                    if (a && t <= a.right) {
                                        n = e;
                                        break
                                    }
                                }
                                n = Math.min(n, c.length),
                                h.current?.setSelectionRange(n, n),
                                g(n)
                            },
                            onSelect: I,
                            onKeyUp: I
                        })]
                    })]
                })
            },
            "Input2.Passkey": function({el: e, p: t, mods: r}) {
                let n = ec().Runtime
                  , a = t.str("name") ?? ""
                  , o = t.enum("mode") ?? 1
                  , i = t.enum("trigger") ?? 0
                  , l = t.action("onInputCompletion")
                  , d = t.action("onCancel")
                  , s = t.action("onError")
                  , c = 2 === o ? 0 : i
                  , u = t.element("loading")
                  , f = t.element("success")
                  , m = t.element("error")
                  , p = t.str("challenge")
                  , g = null !== t.form("form")
                  , h = t.strDict("webRemotePopupAuth")
                  , [b,$] = (0,
                y.useState)("idle")
                  , [w,x] = (0,
                y.useState)(null)
                  , k = (0,
                y.useMemo)(function() {
                    if (!p)
                        return !1;
                    try {
                        let e = JSON.parse(p);
                        if (0 === o)
                            return function(e) {
                                let t;
                                if ("object" != typeof e || null === e)
                                    return !1;
                                if ("publicKeyCredentialCreationOptions"in e && e.publicKeyCredentialCreationOptions)
                                    t = e.publicKeyCredentialCreationOptions;
                                else {
                                    if (!("challenge"in e) || !("rp"in e) || !("user"in e) || !("pubKeyCredParams"in e))
                                        return !1;
                                    t = e
                                }
                                if ("object" != typeof t || null === t)
                                    return !1;
                                let r = t
                                  , n = r.rp
                                  , a = r.user;
                                if ("string" != typeof r.challenge || !n || "string" != typeof n.name || !a || "string" != typeof a.id || "string" != typeof a.name || "string" != typeof a.displayName || !Array.isArray(r.pubKeyCredParams) || 0 === r.pubKeyCredParams.length)
                                    return !1;
                                let o = tb();
                                if (o?.parseCreationOptionsFromJSON)
                                    return {
                                        kind: "create",
                                        options: o.parseCreationOptionsFromJSON(t)
                                    };
                                let i = Array.isArray(r.excludeCredentials) ? r.excludeCredentials.map(tv).filter(ty) : void 0;
                                return {
                                    kind: "create",
                                    options: {
                                        ...t,
                                        challenge: t$(r.challenge),
                                        user: {
                                            ...a,
                                            id: t$(a.id)
                                        },
                                        excludeCredentials: i
                                    }
                                }
                            }(e);
                        return function(e) {
                            let t;
                            if ("object" != typeof e || null === e)
                                return !1;
                            if ("publicKeyCredentialRequestOptions"in e && e.publicKeyCredentialRequestOptions)
                                t = e.publicKeyCredentialRequestOptions;
                            else {
                                if (!("challenge"in e))
                                    return !1;
                                t = e
                            }
                            if ("object" != typeof t || null === t)
                                return !1;
                            let r = t;
                            if ("string" != typeof r.challenge || "string" != typeof r.rpId)
                                return !1;
                            let n = tb();
                            if (n?.parseRequestOptionsFromJSON)
                                return {
                                    kind: "request",
                                    options: n.parseRequestOptionsFromJSON(t)
                                };
                            let a = Array.isArray(r.allowCredentials) ? r.allowCredentials.map(tv).filter(ty) : void 0;
                            return {
                                kind: "request",
                                options: {
                                    ...t,
                                    challenge: t$(r.challenge),
                                    allowCredentials: a
                                }
                            }
                        }(e)
                    } catch (e) {
                        return th("Failed to parse challenge JSON", e),
                        !1
                    }
                }, [p, o])
                  , _ = `${o}:${a}:${p ?? ""}`
                  , [C] = (0,
                y.useState)(function() {
                    let e = tM;
                    return tM += 1,
                    e
                })
                  , S = (0,
                y.useRef)(null)
                  , N = (0,
                y.useRef)({
                    name: a,
                    mode: o,
                    hasForm: g,
                    challengeContent: k,
                    requestSignature: _,
                    webRemotePopupAuth: h,
                    runtime: n,
                    props: t
                });
                (0,
                y.useEffect)( () => {
                    N.current = {
                        name: a,
                        mode: o,
                        hasForm: g,
                        challengeContent: k,
                        requestSignature: _,
                        webRemotePopupAuth: h,
                        runtime: n,
                        props: t
                    }
                }
                );
                let U = eD(function() {
                    l?.()
                })
                  , E = eD(function() {
                    d?.()
                })
                  , A = eD(function() {
                    s?.()
                })
                  , F = eD(function() {
                    let e = S.current;
                    null === e || (tP(e, C) && (tA?.controller.abort(),
                    tA = null),
                    S.current = null,
                    $("idle"))
                })
                  , M = eD(function() {
                    let e = N.current.webRemotePopupAuth;
                    if (!e)
                        return null;
                    let t = N.current.challengeContent;
                    if (!t || "request" !== t.kind)
                        return null;
                    let r = t.options.rpId;
                    if (!tu(r) || !e)
                        return null;
                    let n = e[r];
                    if (!tu(n))
                        return null;
                    let a = function(e) {
                        let t;
                        try {
                            t = new URL(e)
                        } catch {
                            return null
                        }
                        return "https:" === t.protocol || "http:" === t.protocol && ("localhost" === t.hostname || t.hostname.endsWith(".localhost")) ? t.origin : null
                    }(n);
                    return a ? {
                        bridgeUrl: n,
                        bridgeOrigin: a
                    } : null
                })
                  , I = eD(function() {
                    let e = S.current;
                    null !== e && (tT(e),
                    S.current = null),
                    x(null)
                })
                  , T = eD(function(e) {
                    N.current.hasForm && N.current.props.setForm("form", function(t) {
                        return t[1].set(N.current.name, e),
                        t
                    }),
                    $("success"),
                    I(),
                    tI = !0,
                    U()
                })
                  , P = eD(function(e, t) {
                    $(1 === c || tI ? "idle" : "error"),
                    I(),
                    A()
                })
                  , R = eD(function() {
                    $(1 === c || tI ? "idle" : "error"),
                    I(),
                    E()
                })
                  , D = eD(function() {
                    var e, t;
                    let r = N.current.mode
                      , n = N.current.challengeContent
                      , a = N.current.hasForm;
                    if (!a || !1 === n) {
                        if (2 === r)
                            return;
                        $("error"),
                        A();
                        return
                    }
                    if (t = r,
                    !tb() || "u" < typeof navigator || (0 === t ? "function" != typeof navigator.credentials?.create : "function" != typeof navigator.credentials?.get)) {
                        if (2 === r)
                            return;
                        $("error"),
                        A();
                        return
                    }
                    let o = {
                        ownerId: C,
                        mode: r,
                        priority: function(e) {
                            switch (e) {
                            case 2:
                            default:
                                return 0;
                            case 1:
                                return 1;
                            case 0:
                                return 2
                            }
                        }(r),
                        signature: N.current.requestSignature
                    };
                    if (tA && (tA.ownerId === o.ownerId ? tA.signature === o.signature : tA.signature === o.signature || !(o.priority >= tA.priority)))
                        return;
                    let i = tF;
                    tF += 1;
                    let l = new AbortController;
                    S.current = i,
                    e = {
                        ...o,
                        id: i,
                        controller: l
                    },
                    tA?.controller.abort(),
                    tA = e,
                    $("waiting"),
                    x(null);
                    let d = !1;
                    !async function() {
                        function e() {
                            return S.current === i
                        }
                        function t() {
                            return !!(l.signal.aborted || !tP(i, C)) && (2 !== r && e() && $("idle"),
                            !0)
                        }
                        try {
                            if (2 === r) {
                                let r = await tw();
                                if (t())
                                    return;
                                if (!r) {
                                    e() && $("idle");
                                    return
                                }
                            }
                            let n = await tj(N.current.challengeContent, r, l.signal);
                            if (t())
                                return;
                            if (!n) {
                                if (2 === r) {
                                    e() && $("idle");
                                    return
                                }
                                throw Error("No credential received")
                            }
                            let a = 0 === r ? function(e) {
                                if ("function" != typeof e.toJSON)
                                    throw Error("Input2Passkey: PublicKeyCredential.toJSON is unavailable");
                                let t = e.toJSON();
                                return delete t.rawId,
                                JSON.stringify(t)
                            }(n) : function(e) {
                                let t = e.response;
                                if (!t)
                                    throw Error("Input2Passkey: assertion is missing a response");
                                let r = "function" == typeof e.toJSON ? e.toJSON() : {
                                    id: e.id,
                                    type: e.type,
                                    authenticatorAttachment: e.authenticatorAttachment ?? void 0,
                                    response: {
                                        clientDataJSON: tx(t.clientDataJSON),
                                        authenticatorData: tx(t.authenticatorData),
                                        signature: tx(t.signature),
                                        userHandle: t.userHandle ? tx(t.userHandle) : ""
                                    },
                                    clientExtensionResults: "function" == typeof e.getClientExtensionResults ? e.getClientExtensionResults() : {}
                                };
                                return !r?.response || "object" != typeof r.response || "userHandle"in r.response || (r.response.userHandle = ""),
                                "rawId"in r && delete r.rawId,
                                JSON.stringify(r)
                            }(n);
                            if (t() || !e())
                                return;
                            N.current.props.setForm("form", function(e) {
                                return e[1].set(N.current.name, a),
                                e
                            }),
                            $("success"),
                            tI = !0,
                            U()
                        } catch (n) {
                            if (t())
                                return;
                            if (2 === r) {
                                e() && $("idle"),
                                tR(n) || A();
                                return
                            }
                            if (1 === r && "SecurityError" === tk(n) && e()) {
                                let e = M();
                                if (e) {
                                    let t;
                                    try {
                                        t = function() {
                                            if ("u" > typeof crypto) {
                                                if ("function" == typeof crypto.randomUUID)
                                                    return crypto.randomUUID();
                                                if ("function" == typeof crypto.getRandomValues) {
                                                    let e = new Uint8Array(16);
                                                    crypto.getRandomValues(e);
                                                    let t = "";
                                                    for (let r of e)
                                                        t += r.toString(16).padStart(2, "0");
                                                    return t
                                                }
                                            }
                                            throw Error("[jf:Input2.Passkey] No CSPRNG available; cannot generate bridge request id")
                                        }()
                                    } catch (e) {
                                        $("error"),
                                        A();
                                        return
                                    }
                                    let r = e.bridgeUrl.indexOf("#")
                                      , n = -1 === r ? e.bridgeUrl : e.bridgeUrl.slice(0, r)
                                      , a = `${n}#req_id=${encodeURIComponent(t)}`
                                      , o = window.open(a, "_blank", "popup,width=400,height=500");
                                    if (!o) {
                                        $("error"),
                                        A();
                                        return
                                    }
                                    d = !0,
                                    x({
                                        ...e,
                                        popup: o,
                                        requestId: t
                                    }),
                                    $("popup-bridge");
                                    return
                                }
                            }
                            $(1 === c || tI ? "idle" : "error"),
                            tR(n) ? E() : A()
                        } finally {
                            !d && (tT(i),
                            e() && (S.current = null))
                        }
                    }()
                });
                (0,
                y.useEffect)(function() {
                    if (0 === c) {
                        if (function(e) {
                            if (!e)
                                return !1;
                            if (3 === e[4])
                                return !0;
                            let t = e[2]?.get("message");
                            return "string" == typeof t && t.trim().length > 0
                        }(N.current.props.form("form")))
                            return void !function(e, t, r={}) {
                                let n = `jetfuel Input2.Passkey: ${t}`;
                                e.reportError?.(Error(n), {
                                    source: "Input2.Passkey",
                                    reason: t,
                                    ...r
                                })
                            }(N.current.runtime, "auto_skipped_form_error", {
                                mode: N.current.mode
                            });
                        tI || D()
                    }
                }, [c, g, _, D]),
                (0,
                y.useEffect)(function() {
                    return function() {
                        F()
                    }
                }, [F]);
                let O = eD(function(e) {
                    e.preventDefault(),
                    e.stopPropagation(),
                    D()
                })
                  , L = 1 === c || 0 === c && tI;
                if (2 === o)
                    return null;
                if ("popup-bridge" === b && w)
                    return (0,
                    v.jsxs)(v.Fragment, {
                        children: [(0,
                        v.jsx)(tE, {
                            popup: w.popup,
                            bridgeOrigin: w.bridgeOrigin,
                            rawChallenge: p ?? "",
                            requestId: w.requestId,
                            challengeAction: "verification",
                            onSuccess: T,
                            onError: P,
                            onCancel: R
                        }), u ? (0,
                        v.jsx)(j.div, {
                            className: `jf-passkey-input-wrapper ${r}`,
                            children: (0,
                            v.jsx)(a5, {
                                el: u
                            })
                        }) : null]
                    });
                let B = (e.children?.length ?? 0) > 0;
                return "waiting" === b && u ? (0,
                v.jsx)(j.div, {
                    className: `jf-passkey-input-wrapper ${r}`,
                    children: (0,
                    v.jsx)(a5, {
                        el: u
                    })
                }) : "success" === b && f ? (0,
                v.jsx)(j.div, {
                    className: `jf-passkey-input-wrapper ${r}`,
                    children: (0,
                    v.jsx)(a5, {
                        el: f
                    })
                }) : "error" === b && m && !tI ? (0,
                v.jsx)(j.div, {
                    className: `jf-passkey-input-wrapper ${r}`,
                    children: (0,
                    v.jsx)(a5, {
                        el: m
                    })
                }) : L ? (0,
                v.jsx)(j.button, {
                    className: `jf-passkey-input-trigger ${r}`,
                    disabled: "waiting" === b,
                    onClick: O,
                    type: "button",
                    children: "waiting" === b ? (0,
                    v.jsx)(e2, {
                        size: 20
                    }) : B ? eM(e) : (0,
                    v.jsx)(j.span, {
                        children: function(e) {
                            switch (e) {
                            case 0:
                                return "Create passkey";
                            case 2:
                                return "Use passkey";
                            default:
                                return "Continue with passkey"
                            }
                        }(o)
                    })
                }) : "waiting" === b ? (0,
                v.jsx)(j.div, {
                    className: `jf-passkey-input-wrapper ${r}`,
                    children: (0,
                    v.jsx)(j.div, {
                        className: "jf-passkey-input-wrapper-default",
                        children: (0,
                        v.jsx)(e2, {
                            size: 20
                        })
                    })
                }) : null
            },
            "Input2.Phone": function({p: e, mods: t}) {
                let r = e.str("name") ?? ""
                  , n = e.str("placeholder") ?? ""
                  , a = e.str("countryCode") ?? "+1"
                  , o = e.bool("autofocus") ?? !1
                  , i = e.bool("required") ?? !1
                  , l = e.strList("allowedCountryCodes") ?? []
                  , d = e.bool("countryCodePickerDisabled") ?? !1
                  , s = e.action("onEnter")
                  , c = e.enum("validateOn") ?? 0
                  , u = l.length > 0 ? nM.filter(e => l.includes(e.code)) : nM
                  , f = e.form("form")?.[1]?.get(r) ?? ""
                  , m = e.form("form")?.[2]?.get(r)
                  , p = (0,
                y.useRef)(null)
                  , g = (0,
                y.useRef)(null)
                  , h = (0,
                y.useRef)(null)
                  , b = (0,
                y.useRef)(null)
                  , $ = e.form("form")?.[3] ?? ""
                  , w = (0,
                y.useRef)("");
                (0,
                y.useEffect)(function() {
                    if ($ !== r) {
                        w.current === r && (w.current = "");
                        return
                    }
                    w.current === r || (w.current = r,
                    h.current?.contains(document.activeElement) || g.current?.focus())
                }, [$, r]);
                let x = nM.find(e => e.code === a) ?? nM[0]
                  , [k,_] = (0,
                y.useState)("")
                  , [C,S] = (0,
                y.useState)("")
                  , [N,U] = (0,
                y.useState)(x)
                  , [E,A] = (0,
                y.useState)(!1)
                  , [F,M] = (0,
                y.useState)("")
                  , [I,T] = (0,
                y.useState)(-1)
                  , P = (0,
                y.useRef)([])
                  , R = (0,
                y.useRef)(null)
                  , D = (0,
                y.useRef)(C)
                  , O = (0,
                y.useRef)(N)
                  , z = (0,
                y.useRef)(!1);
                (0,
                y.useEffect)( () => {
                    D.current = C
                }
                , [C]),
                (0,
                y.useEffect)( () => {
                    O.current = N
                }
                , [N]),
                (0,
                y.useEffect)( () => () => {
                    b.current && (clearTimeout(b.current),
                    b.current = null)
                }
                , []);
                let X = e.formAtomId("form")
                  , K = e1(r)
                  , G = e1(i)
                  , W = eD(function() {
                    let e = K.current
                      , t = nT(D.current, O.current.code, G.current);
                    return {
                        name: e,
                        error: t ? e9(t, g.current) : void 0
                    }
                });
                (0,
                y.useEffect)(function() {
                    if (X)
                        return L(X, W),
                        function() {
                            B(X, W)
                        }
                }, [X, W]);
                let[H,Y] = (0,
                y.useState)(null);
                if (f !== H)
                    if (Y(f),
                    f) {
                        let e = u.find(e => f.startsWith(e.code));
                        if (e) {
                            U(e);
                            let t = f.substring(e.code.length).trim();
                            _(t),
                            S(nI(t, e.code))
                        } else
                            _(f),
                            S(f)
                    } else
                        U(u.find(e => e.code === a) ?? x),
                        _(""),
                        S("");
                let q = eD(function(e) {
                    let t = e?.restoreFocus ?? !0;
                    A(!1),
                    M(""),
                    T(-1),
                    t && R.current?.focus()
                });
                (0,
                y.useEffect)( () => {
                    let e = e => {
                        p.current && !p.current.contains(e.target) && q({
                            restoreFocus: !1
                        })
                    }
                    ;
                    return E && document.addEventListener("mousedown", e),
                    () => {
                        document.removeEventListener("mousedown", e)
                    }
                }
                , [E, q]);
                let V = (t, n, a, o) => {
                    let l = t.trim()
                      , d = l.replace(/\D/g, "")
                      , s = "" === d ? "" : l.startsWith("+") ? `+${d}` : `${n}${d}`;
                    Y(s);
                    let u = nT(t, n, i)
                      , f = a <= c
                      , m = o ?? g.current;
                    m?.setCustomValidity(f && "badInput" === u ? e9("badInput") : "");
                    let p = u ? e9(u, m) : void 0;
                    e.setForm("form", e => (e[1].set(r, s),
                    p ? f && e[2].set(r, p) : e[2].delete(r),
                    e))
                }
                  , J = e => {
                    U(e),
                    A(!1),
                    M(""),
                    T(-1),
                    S(nI(k, e.code)),
                    V(k, e.code, 2, g.current ?? void 0),
                    g.current?.focus()
                }
                  , Z = u.filter(e => e.name.toLowerCase().includes(F.toLowerCase()) || e.code.includes(F));
                (0,
                y.useEffect)(function() {
                    if (!E || I < 0)
                        return
                }, [I, E]);
                let Q = `jf-phone-country-listbox-${r}`
                  , ee = I >= 0 && I < Z.length ? `jf-phone-country-option-${r}-${I}` : void 0;
                return (0,
                v.jsxs)(j.label, {
                    className: `jf-phone-input-wrapper ${t}`,
                    "data-error": m ? "" : void 0,
                    htmlFor: `jf-phone-input-${r}`,
                    onFocus: () => {
                        b.current && (clearTimeout(b.current),
                        b.current = null),
                        (e.form("form")?.[3] ?? "") !== r && e.setForm("form", e => (e[3] = r,
                        e))
                    }
                    ,
                    onBlur: e => {
                        let t = e.relatedTarget ?? document.activeElement;
                        if (t && h.current?.contains(t))
                            return;
                        b.current && (clearTimeout(b.current),
                        b.current = null);
                        let r = () => {
                            b.current = null,
                            V(g.current?.value ?? D.current, O.current.code, 1, g.current ?? void 0)
                        }
                        ;
                        if (1 === c) {
                            b.current = setTimeout(r, 1e3);
                            return
                        }
                        r()
                    }
                    ,
                    ref: h,
                    children: [(0,
                    v.jsxs)(j.div, {
                        className: "jf-phone-country-picker",
                        ref: p,
                        children: [(0,
                        v.jsxs)(j.button, {
                            type: "button",
                            ref: R,
                            className: "jf-phone-country-button",
                            "aria-label": `Select country, currently ${N.name} ${N.code}`,
                            "aria-haspopup": "listbox",
                            "aria-controls": E ? Q : void 0,
                            "aria-expanded": E,
                            onClick: () => {
                                if (d)
                                    return;
                                if (E)
                                    return void q({
                                        restoreFocus: !1
                                    });
                                let e = Z.findIndex(e => e.code === N.code);
                                A(!0),
                                T(e >= 0 ? e : 0)
                            }
                            ,
                            disabled: d,
                            children: [(0,
                            v.jsx)(j.span, {
                                "aria-hidden": "true",
                                children: N.flag
                            }), (0,
                            v.jsx)(nP, {
                                code: N.code
                            }), !d && (0,
                            v.jsx)(j.svg, {
                                width: "12",
                                height: "12",
                                viewBox: "0 0 12 12",
                                fill: "none",
                                "aria-hidden": "true",
                                children: (0,
                                v.jsx)("path", {
                                    d: "M3 4.5L6 7.5L9 4.5",
                                    stroke: "currentColor",
                                    strokeWidth: "1.5",
                                    strokeLinecap: "round",
                                    strokeLinejoin: "round"
                                })
                            })]
                        }), E && (0,
                        v.jsxs)(j.div, {
                            className: "jf-phone-dropdown",
                            onKeyDown: e => {
                                switch (e.key) {
                                case "Escape":
                                    e.preventDefault(),
                                    q();
                                    break;
                                case "ArrowDown":
                                    e.preventDefault(),
                                    T(I < Z.length - 1 ? I + 1 : 0);
                                    break;
                                case "ArrowUp":
                                    e.preventDefault(),
                                    T(I > 0 ? I - 1 : Z.length - 1);
                                    break;
                                case "Home":
                                    e.preventDefault(),
                                    T(0);
                                    break;
                                case "End":
                                    e.preventDefault(),
                                    T(Z.length - 1);
                                    break;
                                case "Enter":
                                    {
                                        e.preventDefault();
                                        let t = Z[I];
                                        t && J(t);
                                        break
                                    }
                                case "Tab":
                                    q({
                                        restoreFocus: !1
                                    })
                                }
                            }
                            ,
                            children: [(0,
                            v.jsxs)(j.div, {
                                className: "jf-phone-dropdown-search",
                                children: [(0,
                                v.jsx)(nE.A, {
                                    className: "jf-phone-search-icon",
                                    width: 20,
                                    height: 20,
                                    "aria-hidden": "true"
                                }), (0,
                                v.jsx)(j.input, {
                                    type: "text",
                                    className: "jf-phone-search-input",
                                    placeholder: "Search",
                                    "aria-label": "Search countries",
                                    value: F,
                                    onChange: e => {
                                        M(e.currentTarget.value),
                                        T(-1)
                                    }
                                    ,
                                    autoFocus: !0
                                })]
                            }), (0,
                            v.jsxs)(j.div, {
                                id: Q,
                                className: "jf-phone-dropdown-list",
                                role: "listbox",
                                "aria-activedescendant": ee,
                                children: [Z.map( (e, t) => (0,
                                v.jsxs)(j.button, {
                                    type: "button",
                                    id: `jf-phone-country-option-${r}-${t}`,
                                    role: "option",
                                    "aria-selected": e.code === N.code,
                                    tabIndex: -1,
                                    className: `jf-phone-dropdown-item${t === I ? " jf-phone-dropdown-item--highlighted" : ""}`,
                                    ref: e => {
                                        P.current[t] = e
                                    }
                                    ,
                                    onMouseEnter: () => T(t),
                                    onClick: () => J(e),
                                    children: [(0,
                                    v.jsx)(j.span, {
                                        "aria-hidden": "true",
                                        children: e.flag
                                    }), (0,
                                    v.jsx)(j.span, {
                                        className: "jf-phone-country-name",
                                        children: e.name
                                    }), (0,
                                    v.jsx)(nP, {
                                        code: e.code
                                    })]
                                }, `${e.code}-${e.name}`)), 0 === Z.length && (0,
                                v.jsx)(j.div, {
                                    className: "jf-phone-dropdown-empty",
                                    children: "No countries found"
                                })]
                            })]
                        })]
                    }), (0,
                    v.jsx)(j.div, {
                        className: "jf-phone-input-separator"
                    }), (0,
                    v.jsx)(j.input, {
                        ref: g,
                        type: "tel",
                        autoFocus: o,
                        inputMode: "tel",
                        id: `jf-phone-input-${r}`,
                        name: r,
                        autoComplete: "tel",
                        className: "jf-phone-input",
                        onPaste: () => {
                            z.current = !0
                        }
                        ,
                        onInput: e => {
                            let t = e.currentTarget.value
                              , r = e.nativeEvent.inputType
                              , n = z.current || "insertReplacementText" === r || !r;
                            z.current = !1;
                            let a = function(e, t) {
                                if (!e.startsWith("+"))
                                    return null;
                                let r = e.slice(1).replace(nA, "");
                                if (0 === r.length)
                                    return null;
                                for (let n = Math.min(r.length, 4); n >= 1; n--) {
                                    let a = `+${r.slice(0, n)}`;
                                    if (0 === r.slice(n).length)
                                        continue;
                                    let o = t.find(e => e.code === a);
                                    if (o) {
                                        let t = 0;
                                        for (let r = 1; r < e.length; r++) {
                                            let a = e[r];
                                            if (!a)
                                                break;
                                            if (/\d/.test(a) && (t += 1) === n)
                                                return {
                                                    country: o,
                                                    remaining: e.slice(r + 1)
                                                }
                                        }
                                        return {
                                            country: o,
                                            remaining: ""
                                        }
                                    }
                                }
                                return null
                            }(t, u);
                            if (a) {
                                U(a.country),
                                _(a.remaining),
                                S(nI(a.remaining, a.country.code)),
                                V(a.remaining, a.country.code, 2, e.currentTarget);
                                return
                            }
                            if (n && !t.startsWith("+")) {
                                let r = function(e, t, r) {
                                    let n = e.replace(nA, "");
                                    if (n.length < 7)
                                        return null;
                                    function a(e) {
                                        try {
                                            let r = nU(`+${e}`);
                                            if (!r?.isValid())
                                                return null;
                                            let n = `+${r.countryCallingCode}`
                                              , a = r.country ? nF[r.country] : null
                                              , o = a ? t.find(e => e.code === n && e.name === a) ?? t.find(e => e.code === n) : t.find(e => e.code === n);
                                            if (!o)
                                                return null;
                                            return {
                                                country: o,
                                                nationalNumber: r.nationalNumber
                                            }
                                        } catch {
                                            return null
                                        }
                                    }
                                    let o = a(n);
                                    return o || (r ? a(r.replace(nA, "") + n) : null)
                                }(t, u, N.code);
                                if (r) {
                                    U(r.country),
                                    _(r.nationalNumber),
                                    S(nI(r.nationalNumber, r.country.code)),
                                    V(r.nationalNumber, r.country.code, 2, e.currentTarget);
                                    return
                                }
                            }
                            _(t),
                            S(nI(t, N.code)),
                            V(t, N.code, 2, e.currentTarget)
                        }
                        ,
                        onKeyDown: e => {
                            "Enter" === e.key && s && s()
                        }
                        ,
                        onInvalid: e => {
                            V(e.currentTarget.value, N.code, 0, e.currentTarget)
                        }
                        ,
                        placeholder: n,
                        "aria-label": n || "Phone number",
                        "aria-invalid": !!m || void 0,
                        value: C,
                        required: i
                    })]
                })
            },
            "Input2.PreludeToken": function({p: e, mods: t}) {
                let r = e.str("name") ?? ""
                  , n = e.str("sdkKey") ?? ""
                  , a = e.str("refreshNonce")
                  , o = Math.max(0, e.int("ttlMs") ?? 0)
                  , i = Math.max(0, e.int("retryCount") ?? 0)
                  , l = Math.max(0, e.int("retryDelayMs") ?? 500)
                  , d = e.action("onInputCompletion")
                  , s = e.action("onError")
                  , c = e.form("form")?.[1]?.get(r) ?? ""
                  , u = e1(r)
                  , f = e1(n)
                  , m = JSON.stringify([r, n, a ?? null ?? ""])
                  , p = (0,
                y.useRef)(m)
                  , g = e1(o)
                  , h = e1(i)
                  , b = e1(l)
                  , $ = (0,
                y.useRef)(0)
                  , w = (0,
                y.useRef)(null)
                  , x = (0,
                y.useRef)(null)
                  , k = (0,
                y.useRef)(null)
                  , _ = (0,
                y.useRef)(null)
                  , C = (0,
                y.useRef)(!0)
                  , S = eD(function() {
                    d?.()
                })
                  , N = eD(function() {
                    s?.()
                })
                  , U = eD(function() {
                    k.current && (clearTimeout(k.current),
                    k.current = null)
                })
                  , E = eD(function() {
                    _.current && (clearTimeout(_.current),
                    _.current = null)
                })
                  , A = eD(function() {
                    x.current = null;
                    let t = u.current;
                    t && e.setForm("form", function(e) {
                        return e[1].set(t, ""),
                        e
                    })
                })
                  , F = eD(function(e, t) {
                    return !C.current || $.current !== e || p.current !== t
                });
                function M(e) {
                    w.current?.id === e && (w.current = null)
                }
                async function I(t, r, n) {
                    try {
                        let n = await nD(f.current);
                        if (F(t, r))
                            return;
                        if (!n)
                            throw Error("Input2PreludeToken: Empty token");
                        let a = Date.now();
                        x.current = {
                            key: r,
                            issuedAt: a
                        },
                        e.setForm("form", function(e) {
                            return e[1].set(u.current, n),
                            e
                        }),
                        function(e, t) {
                            U();
                            let r = g.current;
                            if (!r)
                                return;
                            let n = Math.max(0, r - (Date.now() - t));
                            0 === n ? T("ttl") : k.current = setTimeout(function() {
                                C.current && x.current?.key === e && T("ttl")
                            }, n)
                        }(r, a),
                        S(),
                        M(t)
                    } catch {
                        if (F(t, r))
                            return;
                        if (n < h.current) {
                            var a;
                            return void (_.current = setTimeout(function() {
                                _.current = null,
                                I(t, r, n + 1)
                            }, (a = b.current,
                            a * 2 ** n)))
                        }
                        N(),
                        M(t)
                    }
                }
                let T = eD(function(e) {
                    if (!u.current || !f.current) {
                        E(),
                        U(),
                        A();
                        return
                    }
                    E(),
                    U(),
                    A();
                    let t = $.current + 1;
                    $.current = t;
                    let r = p.current;
                    w.current = {
                        id: t,
                        key: r
                    },
                    I(t, r, 0)
                });
                return (0,
                y.useEffect)(function() {
                    p.current = m,
                    T("mount")
                }, [m, T]),
                (0,
                y.useEffect)(function() {
                    if ("u" > typeof window)
                        return window.addEventListener("pageshow", e),
                        function() {
                            window.removeEventListener("pageshow", e)
                        }
                        ;
                    function e(e) {
                        e.persisted && T("pageshow")
                    }
                }, [T]),
                (0,
                y.useEffect)(function() {
                    return function() {
                        C.current = !1,
                        E(),
                        U(),
                        w.current = null
                    }
                }, [E, U]),
                (0,
                v.jsx)(j.input, {
                    type: "hidden",
                    name: r,
                    value: c ?? "",
                    className: t
                })
            },
            "Input2.RemoteAsYouType": function({p: e, el: t}) {
                let r = ec()
                  , n = t?.dom?.runtime ?? r?.Runtime ?? null
                  , [a,o] = (0,
                y.useState)(!1)
                  , [i,l] = (0,
                y.useState)(null)
                  , d = (0,
                y.useRef)("")
                  , s = (0,
                y.useRef)(0)
                  , c = (0,
                y.useRef)(null)
                  , u = (0,
                y.useRef)(!0)
                  , f = (0,
                y.useCallback)(function() {
                    null != c.current && (clearTimeout(c.current),
                    c.current = null)
                }, [])
                  , m = eD(function() {
                    if (!n)
                        return;
                    let {src: t, fieldsJson: r, cacheKey: a} = nO(e);
                    if (!t || a === d.current)
                        return;
                    let i = ++s.current;
                    d.current = a,
                    o(!0);
                    let c = new Map(JSON.parse(r));
                    n.net.httpPOST(t, c).then(function(e) {
                        if (u.current && i === s.current) {
                            if (e.data) {
                                let t = ei(n);
                                t.session().onChunk(new Uint8Array(e.data)),
                                t.root.value && l(t.root.value)
                            }
                            o(!1)
                        }
                    }, function(e) {
                        u.current && i === s.current && o(!1)
                    })
                })
                  , p = eD(function() {
                    let t = e.int("debounceMs") ?? 100;
                    c.current,
                    f(),
                    c.current = setTimeout(function() {
                        c.current = null,
                        m()
                    }, t)
                })
                  , {cacheKey: g} = nO(e)
                  , h = function(e) {
                    let t = e.form("form");
                    if (!t)
                        return !1;
                    let r = e.int("minChars") ?? 2
                      , n = e.strList("onlyFields")
                      , a = t[1];
                    return (n.length > 0 ? n : [...a.keys()]).some(e => (a.get(e) ?? "").length >= r)
                }(e);
                return ((0,
                y.useEffect)(function() {
                    if (n) {
                        if (!h) {
                            f(),
                            d.current = "";
                            let e = !1;
                            return Promise.resolve().then( () => {
                                e || (l(null),
                                o(!1))
                            }
                            ),
                            () => {
                                e = !0
                            }
                        }
                        g === d.current || p()
                    }
                }, [g, h, n, f, p]),
                (0,
                y.useEffect)(function() {
                    return function() {
                        u.current = !1,
                        f()
                    }
                }, [f]),
                r && n) ? a && !i ? e.element("loading") ? (0,
                v.jsx)(a5, {
                    el: e.element("loading")
                }) : (0,
                v.jsx)(j.div, {
                    className: "flex h-full w-full items-center justify-center p-4",
                    children: (0,
                    v.jsx)(e2, {
                        size: 20
                    })
                }) : i ? (0,
                v.jsx)(a5, {
                    el: i
                }) : null : null
            },
            "Input2.SSO": function({p: e, mods: t, el: r}) {
                let n = e.str("name") ?? ""
                  , a = e.enum("provider") ?? 0
                  , o = e.action("onInputCompletion")
                  , i = e.action("onCancel")
                  , l = e.bool("disabled") ?? !1
                  , d = null == a ? null : nH[a]
                  , s = d?.defaultConfig ?? {}
                  , c = e.strDict("providerConfig") ?? {}
                  , u = {
                    ...s,
                    ...c
                }
                  , f = JSON.stringify(Object.entries(u).filter( ([,e]) => void 0 !== e).toSorted( ([e], [t]) => e.localeCompare(t)))
                  , m = l ? {
                    opacity: .5,
                    pointerEvents: "none"
                } : void 0
                  , p = (0,
                y.useRef)(null)
                  , g = (0,
                y.useRef)(null)
                  , h = nz(g, e, u.text ?? "continue_with")
                  , b = (0,
                y.useRef)(null)
                  , $ = eD( () => {
                    i?.()
                }
                )
                  , w = eD(t => {
                    let r = b.current;
                    if (!r)
                        return void $();
                    try {
                        let a = r.mapResponse(t);
                        e.setForm("form", e => (e[1].set(n, a),
                        e)),
                        o?.()
                    } catch {
                        $()
                    }
                }
                )
                  , x = eD(e => {
                    $()
                }
                );
                (0,
                y.useEffect)( () => {
                    if (null == a || !d)
                        return void $();
                    let e = d.create({
                        viewRef: 0 === a ? p : void 0,
                        onResponse: w,
                        onError: x,
                        ...u
                    });
                    b.current = e;
                    let t = e.setup();
                    return () => {
                        t(),
                        b.current = null
                    }
                }
                , [a, f, d, w, x, $]);
                let k = (0,
                y.useCallback)( () => {
                    l || b.current?.start?.()
                }
                , [l]);
                return null != a && d ? 0 === a ? (0,
                v.jsx)(nX, {
                    hitRef: p,
                    chromeRef: g,
                    label: h,
                    mods: t,
                    style: m,
                    children: eM(r)
                }) : (0,
                v.jsx)(j.button, {
                    className: t,
                    type: "button",
                    onClick: k,
                    style: m,
                    children: eM(r)
                }) : null
            },
            Item: function({mods: e}) {
                let t = (0,
                y.useContext)(eR);
                return (0,
                v.jsx)(j.span, {
                    className: e,
                    children: t
                })
            },
            Label: aZ,
            Link: function({el: e, p: t, mods: r}) {
                let {Runtime: n} = ec()
                  , a = t.strDict("scribe:press")
                  , o = a3()
                  , i = ec()?.Analytics
                  , l = t.url("url") ?? ""
                  , d = (0,
                y.useMemo)( () => ao(l), [l])
                  , s = (0,
                y.useCallback)(e => {
                    if (e.stopPropagation(),
                    a) {
                        let e = a4("click", {
                            ...o,
                            ...a
                        });
                        i?.scribe(e)
                    }
                    if (d) {
                        e.preventDefault();
                        let t = ai(l);
                        n.history.push(t)
                    }
                }
                , [i, o, a, l, n, d])
                  , c = !d;
                return (0,
                v.jsx)(j.a, {
                    onClick: s,
                    className: `flex ${r} cursor-pointer`,
                    href: l,
                    target: c ? "_blank" : void 0,
                    rel: c ? "noopener noreferrer" : void 0,
                    children: eM(e)
                })
            },
            List: function({el: e, mods: t}) {
                return (0,
                v.jsx)(j.div, {
                    className: ` ${t}`,
                    children: eM(e, n1)
                })
            },
            List2: function({el: e, p: t, mods: r}) {
                let n = t.str("cursor:top")
                  , a = t.str("cursor:bottom")
                  , [o,i] = (0,
                y.useState)( () => new Set([a || "init"]))
                  , [l,d] = (0,
                y.useState)(!1)
                  , [s,c] = (0,
                y.useState)(a || "init")
                  , [u,f] = (0,
                y.useState)(n || null)
                  , [m,p] = (0,
                y.useState)({})
                  , [g,h] = (0,
                y.useState)(0)
                  , b = (0,
                y.useRef)(null)
                  , $ = (0,
                y.useRef)(null)
                  , w = (0,
                y.useRef)(null)
                  , x = t.url("feed")
                  , k = e1(x)
                  , _ = t.element("header")
                  , C = t.element("footer")
                  , [S,N] = (0,
                y.useState)(x)
                  , [U,E] = (0,
                y.useState)(a)
                  , [A,F] = (0,
                y.useState)(n);
                if (x !== S || a !== U || n !== A) {
                    N(x),
                    E(a),
                    F(n);
                    let e = x ? n2.get(x) : null;
                    if (e)
                        p(e.feedItems),
                        i(e.pages),
                        c(e.bottomCursor),
                        f(e.topCursor),
                        h(e => e + 1);
                    else {
                        let e = a || "init";
                        c(e),
                        f(n || null),
                        i(new Set([e])),
                        p({}),
                        d(!1),
                        h(0)
                    }
                }
                return (0,
                y.useEffect)( () => {
                    if (!k.current || !e.dom.runtime || l || !s || !o.has(s))
                        return;
                    let t = x ? n2.get(x) : null;
                    t?.feedItems[s] || (async () => {
                        let t = k.current
                          , r = `${t}${"init" === s ? "" : `&cursor=${s}`}`;
                        try {
                            d(!0);
                            let n = e.dom.runtime;
                            if (!n)
                                return;
                            let a = ei(n)
                              , i = a.session()
                              , l = await n.net.httpGet(r);
                            if (l.data && i.onChunk(new Uint8Array(l.data)),
                            k.current !== t)
                                return;
                            if (a.root.value) {
                                let e = Y(a.root.value).str("cursor:bottom") || ""
                                  , r = Y(a.root.value).str("cursor:top") || "";
                                if (c(e),
                                r && f(r),
                                p(e => ({
                                    ...e,
                                    [s]: a.root.value
                                })),
                                t) {
                                    let n = {
                                        ...n2.get(t)?.feedItems,
                                        [s]: a.root.value
                                    };
                                    n2.set(t, {
                                        feedItems: n,
                                        pages: new Set(o),
                                        bottomCursor: e,
                                        topCursor: r
                                    })
                                }
                            }
                        } catch {} finally {
                            d(!1)
                        }
                    }
                    )()
                }
                , [o]),
                (0,
                y.useEffect)( () => () => {
                    x && window.scrollY > 0 && n3.set(x, window.scrollY)
                }
                , [x]),
                (0,
                y.useEffect)( () => {
                    let e = () => {
                        x && window.scrollY > 0 && n3.set(x, window.scrollY)
                    }
                    ;
                    return window.addEventListener("scroll", e, {
                        passive: !0
                    }),
                    () => {
                        window.removeEventListener("scroll", e)
                    }
                }
                , [x]),
                (0,
                y.useEffect)( () => {
                    let e = x ? n3.get(x) : null;
                    e && e > 300 && setTimeout( () => {
                        e && e > 300 && window.scrollTo({
                            top: e
                        })
                    }
                    , 0)
                }
                , [x, m]),
                (0,
                y.useEffect)( () => {
                    let e = $.current;
                    if (!e)
                        return;
                    let t = new IntersectionObserver(e => {
                        e[0]?.isIntersecting && !l && s && !o.has(s) && i(e => new Set([...e, s]))
                    }
                    ,{
                        rootMargin: "200px"
                    });
                    return t.observe(e),
                    () => {
                        t.disconnect()
                    }
                }
                , [s, l, o]),
                (0,
                y.useEffect)( () => {
                    let e = w.current;
                    if (!e)
                        return;
                    let t = new IntersectionObserver(e => {
                        e[0]?.isIntersecting && !l && u && o.has(u)
                    }
                    ,{
                        rootMargin: "200px"
                    });
                    return t.observe(e),
                    () => {
                        t.disconnect()
                    }
                }
                , [u, l, o]),
                (0,
                v.jsxs)(j.div, {
                    ref: b,
                    className: r,
                    children: [_ && (0,
                    v.jsx)(a5, {
                        el: _
                    }), (0,
                    v.jsx)(j.div, {
                        className: "list-static-items",
                        children: eM(e, n5)
                    }), (0,
                    v.jsx)(j.div, {
                        className: "list-feed-items",
                        children: Array.from(o).map(e => {
                            let t = m[e];
                            return t ? (0,
                            v.jsx)(j.div, {
                                className: "feed-page",
                                children: eM(t, n5)
                            }, `${e}-${g}`) : (0,
                            v.jsx)(j.div, {}, e)
                        }
                        )
                    }), l && (0,
                    v.jsx)(j.div, {
                        className: "p-4",
                        children: (0,
                        v.jsx)(e2, {
                            size: 20
                        })
                    }), C && (0,
                    v.jsx)(a5, {
                        el: C
                    }), (0,
                    v.jsx)(j.div, {
                        ref: $,
                        style: {
                            height: "10px",
                            width: "100%"
                        }
                    })]
                })
            },
            LoadingProgress: function({p: e, mods: t}) {
                let r = e.int("duration") ?? 3
                  , n = e.action("completion") ?? aT
                  , [a,o] = (0,
                y.useState)(0)
                  , i = (0,
                y.useRef)(null)
                  , l = (0,
                y.useRef)(null)
                  , d = (0,
                y.useRef)(!1);
                return (0,
                y.useEffect)( () => {
                    let e = 1e3 * r
                      , t = r => {
                        null === i.current && (i.current = r);
                        let a = Math.min((r - i.current) / e, 1);
                        o(a),
                        a < 1 ? l.current = requestAnimationFrame(t) : d.current || (d.current = !0,
                        n())
                    }
                    ;
                    return l.current = requestAnimationFrame(t),
                    () => {
                        null !== l.current && cancelAnimationFrame(l.current)
                    }
                }
                , [r, n]),
                (0,
                v.jsx)(j.div, {
                    className: `jf-loading-progress ${t}`,
                    children: (0,
                    v.jsx)(j.div, {
                        className: "jf-loading-progress-bar",
                        style: {
                            transform: `scaleX(${a})`
                        }
                    })
                })
            },
            Markdown: aZ,
            Menu: aZ,
            Nav: function({el: e, p: t, mods: r}) {
                let n = ec()
                  , a = n?.Runtime
                  , o = t.str("to") ?? ""
                  , i = o.startsWith("/") ? o.slice(1) : o
                  , l = t.strDict("scribe:press")
                  , d = a3()
                  , s = n?.Analytics
                  , c = (0,
                y.useRef)(null)
                  , u = (0,
                y.useCallback)( () => {
                    if (l) {
                        let e = a4("click", {
                            ...d,
                            ...l
                        });
                        s?.scribe(e)
                    }
                    i && a && (":back" === i ? a.history.goBack() : ":dismiss" === i ? a.removeCover() : a.history.push(`/i/jf/${i}`))
                }
                , [s, d, l, i, a])
                  , f = (0,
                y.useCallback)(e => {
                    e.stopImmediatePropagation()
                }
                , [])
                  , m = (0,
                y.useCallback)(e => {
                    e.stopPropagation(),
                    u()
                }
                , [u]);
                return ((0,
                y.useEffect)( () => {
                    let e = c.current;
                    if (!e)
                        return;
                    let t = e => {
                        e.stopImmediatePropagation(),
                        e.preventDefault(),
                        f(e)
                    }
                      , r = e => {
                        e.stopImmediatePropagation(),
                        e.preventDefault(),
                        m(e)
                    }
                    ;
                    return e.addEventListener("mousedown", t),
                    e.addEventListener("mouseup", r),
                    () => {
                        e.removeEventListener("mousedown", t),
                        e.removeEventListener("mouseup", r)
                    }
                }
                , [f, m]),
                n && a) ? (0,
                v.jsx)(j.button, {
                    ref: c,
                    className: `flex ${r}`,
                    type: "button",
                    tabIndex: 0,
                    onKeyDown: e => {
                        e.stopPropagation(),
                        ("Space" === e.code || "Enter" === e.code) && u()
                    }
                    ,
                    children: eM(e)
                }) : (0,
                v.jsx)(j.div, {
                    className: r,
                    children: "Can't find runtime"
                })
            },
            Overlay: aQ,
            Page: n9,
            "Page.Section": n9,
            Pager: function({p: e, el: t, mods: r}) {
                let n = e.int("activePage") ?? 0
                  , a = function(e) {
                    let t = [];
                    for (let r of e.children) {
                        let n = e.dom.el(r);
                        void 0 !== n && t.push(n)
                    }
                    return t
                }(t);
                return a ? (0,
                v.jsx)(j.div, {
                    className: r,
                    children: a[n] && (0,
                    v.jsx)(a5, {
                        el: a[n]
                    })
                }) : null
            },
            ParticleChaos: aZ,
            Popover: function({el: e, p: t, mods: r}) {
                let n = ec()
                  , a = n?.Runtime
                  , o = t.element("popover")
                  , i = t.bool("blurBackground") ?? !0
                  , l = (0,
                y.useRef)(null)
                  , d = (0,
                y.useRef)(null);
                (0,
                y.useEffect)( () => {
                    let e = () => {
                        l?.current && d?.current && ad(l.current, d.current)
                    }
                      , t = eW(e, 250);
                    return e(),
                    window.addEventListener("resize", t),
                    () => {
                        window.removeEventListener("resize", t)
                    }
                }
                , []);
                let[s,c] = (0,
                y.useState)(!1);
                (0,
                y.useEffect)( () => {
                    if (!l.current)
                        return;
                    let e = l.current.closest(".content-visibility-auto");
                    if (e) {
                        let t = s ? "visible" : "auto";
                        e.style.setProperty("--popover-active", t)
                    }
                }
                , [s]);
                let u = (0,
                y.useCallback)(e => {
                    e.stopPropagation(),
                    !a || l?.current && d?.current && (ad(l.current, d.current),
                    c(!s),
                    a.addCover( () => {
                        e.stopPropagation(),
                        c(!1)
                    }
                    ))
                }
                , [a, s])
                  , f = (0,
                y.useCallback)( () => {
                    a?.removeCover()
                }
                , [a]);
                return n && a ? (0,
                v.jsxs)(v.Fragment, {
                    children: [s && (0,
                    v.jsx)(j.div, {
                        className: "fixed top-0 left-0 z-10 h-screen w-screen",
                        onClick: f
                    }), (0,
                    v.jsxs)(j.div, {
                        className: "relative",
                        children: [(0,
                        v.jsx)(j.button, {
                            ref: l,
                            type: "button",
                            onClick: u,
                            className: `flex flex-col ${r} h-full w-full`,
                            children: eM(e)
                        }), o && (0,
                        v.jsx)(j.div, {
                            ref: d,
                            className: `absolute z-10 min-w-max rounded-xl drop-shadow-lg ${i ? "backdrop-blur-2xl" : "bg-transparent"} ${s ? "" : "invisible"}`,
                            children: (0,
                            v.jsx)(a5, {
                                el: o
                            })
                        })]
                    })]
                }) : (0,
                v.jsx)(j.div, {
                    children: "Runtime not available"
                })
            },
            Rect: a0,
            RelativeTime: function({p: e, mods: t}) {
                let r = e.date("time") ?? new Date
                  , n = e.enum("relativeStyle") ?? 1
                  , a = e.enum("relativeNumeric") ?? 1
                  , o = e.enum("relativeUnit")
                  , i = !e.bool || (e.bool("animate") ?? !0)
                  , l = e.str ? e.str("locale") ?? void 0 : void 0
                  , [d,s] = (0,
                y.useState)( () => Date.now());
                (0,
                y.useEffect)( () => {
                    if (!i)
                        return;
                    let e = 0;
                    if ((e = void 0 === o ? 36e5 > Math.abs(r.getTime() - d) ? 6e4 : 3e5 : function(e) {
                        switch (e) {
                        case 0:
                            return 1e3;
                        case 1:
                            return 5e3;
                        case 2:
                        default:
                            return 6e4;
                        case 3:
                            return 18e5;
                        case 4:
                            return 108e5;
                        case 5:
                            return 432e5;
                        case 6:
                            return 864e5
                        }
                    }(o ?? 0)) <= 0)
                        return;
                    let t = setInterval( () => s(Date.now()), e);
                    return () => clearInterval(t)
                }
                , [i, o, r, d]);
                let c = (0,
                y.useMemo)( () => {
                    let e = 0 === n ? "long" : 2 === n ? "narrow" : "short";
                    try {
                        return new Intl.RelativeTimeFormat(l,{
                            style: e,
                            numeric: 0 === a ? "always" : "auto"
                        })
                    } catch {
                        return null
                    }
                }
                , [n, a, l])
                  , u = (0,
                y.useMemo)( () => {
                    let e, t = r.getTime() - d;
                    if (3 === n) {
                        let e;
                        return (e = Math.abs(t)) < 6e4 ? `${Math.max(0, Math.floor(e / 1e3))}s` : e < 36e5 ? `${Math.floor(e / 6e4)}m` : e < 864e5 ? `${Math.floor(e / 36e5)}h` : e < 6048e5 ? `${Math.floor(e / 864e5)}d` : e < 2630016e3 ? `${Math.floor(e / 6048e5)}w` : e < 315576e5 ? `${Math.floor(e / 2630016e3)}mo` : `${Math.floor(e / 315576e5)}y`
                    }
                    if (!c)
                        return "";
                    if (void 0 !== o) {
                        let e = Math.floor(t / function(e) {
                            switch (e) {
                            case 0:
                            default:
                                return 1e3;
                            case 1:
                                return 6e4;
                            case 2:
                                return 36e5;
                            case 3:
                                return 864e5;
                            case 4:
                                return 6048e5;
                            case 5:
                                return 2630016e3;
                            case 6:
                                return 315576e5
                            }
                        }(o ?? 0))
                          , r = 0 === o ? "second" : 1 === o ? "minute" : 2 === o ? "hour" : 3 === o ? "day" : 4 === o ? "week" : 5 === o ? "month" : "year";
                        return c.format(e, r)
                    }
                    let a = (e = Math.abs(t)) < 6e4 ? {
                        unit: "second",
                        value: Math.floor(t / 1e3)
                    } : e < 36e5 ? {
                        unit: "minute",
                        value: Math.floor(t / 6e4)
                    } : e < 864e5 ? {
                        unit: "hour",
                        value: Math.floor(t / 36e5)
                    } : e < 6048e5 ? {
                        unit: "day",
                        value: Math.floor(t / 864e5)
                    } : e < 2630016e3 ? {
                        unit: "week",
                        value: Math.floor(t / 6048e5)
                    } : e < 315576e5 ? {
                        unit: "month",
                        value: Math.floor(t / 2630016e3)
                    } : {
                        unit: "year",
                        value: Math.floor(t / 315576e5)
                    };
                    return c.format(a.value, a.unit)
                }
                , [c, n, o, r, d]);
                return (0,
                v.jsx)(j.div, {
                    className: t,
                    children: u
                })
            },
            Remote: function({p: e, el: t}) {
                let r = e.url("src") ?? ""
                  , n = e.int("autoRefreshSeconds") ?? 0
                  , a = eM(t);
                return (0,
                v.jsx)(n7, {
                    url: r,
                    refreshIntervalSeconds: n,
                    ...a.length > 0 ? {
                        placeholder: a
                    } : {}
                })
            },
            RichText: function({p: e, mods: t}) {
                let r = e.richtext("text") ?? []
                  , n = e.int("maxLines")
                  , a = e.bool("showMore")
                  , o = (0,
                y.useRef)(null)
                  , [i,l] = (0,
                y.useState)()
                  , d = ec()
                  , s = d?.Runtime
                  , c = (0,
                y.useMemo)( () => s?.history, [s])
                  , u = (0,
                y.useCallback)( (e, t, r, n) => {
                    if (e.preventDefault(),
                    e.stopPropagation(),
                    !c)
                        return;
                    let a = t;
                    if (!a && r && n)
                        switch (r) {
                        case 2:
                            a = `${aB}/hashtag/${n.replace("#", "")}`;
                            break;
                        case 3:
                            a = `${aB}/${n.replace("@", "")}`;
                            break;
                        case 4:
                            a = `${aB}/search?q=${encodeURIComponent(n)}`
                        }
                    if (a)
                        if (a.startsWith("twitter://jf/")) {
                            let e = a.slice(10);
                            c.push(`/i/${e}`)
                        } else if (a.startsWith(aB)) {
                            let e = a.slice(aB.length);
                            c.push(e)
                        } else if (a.startsWith(aL)) {
                            let e = a.slice(aL.length);
                            c.push(e)
                        } else
                            "u" > typeof window && (window.location.href = a)
                }
                , [c])
                  , f = (0,
                y.useCallback)( () => {
                    o.current && l(o.current.scrollHeight > o.current.clientHeight)
                }
                , [l]);
                if ((0,
                y.useEffect)( () => (f(),
                window.addEventListener("resize", f),
                () => {
                    window.removeEventListener("resize", f)
                }
                ), [f]),
                !d || !s)
                    return (0,
                    v.jsx)(j.div, {
                        className: t,
                        children: "Can't find runtime"
                    });
                let m = !1 === i ? "" : aO(n);
                return (0,
                v.jsxs)(j.div, {
                    className: `flex flex-col overflow-hidden ${t}`,
                    children: [(0,
                    v.jsx)(j.div, {
                        ref: o,
                        className: `flex-col overflow-hidden ${m}`,
                        children: r.map( (e, t) => {
                            if (0 === e[0])
                                return (0,
                                v.jsx)(j.span, {
                                    children: e[1]
                                }, `${t} - ${e[0]}`);
                            if (1 === e[0] && e[2])
                                return (0,
                                v.jsx)(j.span, {
                                    className: "cursor-pointer text-sky-500 hover:underline",
                                    onClick: t => u(t, e[2] || ""),
                                    children: e[1]
                                }, `${t} - ${e[0]}`);
                            if (2 === e[0])
                                return (0,
                                v.jsx)(j.span, {
                                    className: "cursor-pointer text-blue-500 hover:underline",
                                    onClick: t => u(t, "", e[0], e[1]),
                                    children: e[1]
                                }, `${t} - ${e[0]}`);
                            if (3 === e[0])
                                return (0,
                                v.jsx)(j.span, {
                                    className: "cursor-pointer text-blue-500 hover:underline",
                                    onClick: t => u(t, "", e[0], e[1]),
                                    children: e[1]
                                }, `${t} - ${e[0]}`);
                            if (4 === e[0])
                                return (0,
                                v.jsx)(j.span, {
                                    className: "cursor-pointer text-blue-500 hover:underline",
                                    onClick: t => u(t, "", e[0], e[1]),
                                    children: e[1]
                                }, `${t} - ${e[0]}`);
                            else if (5 === e[0])
                                return (0,
                                v.jsx)(j.span, {
                                    className: "font-bold",
                                    children: e[1]
                                }, `${t} - ${e[0]}`);
                            else if (6 === e[0])
                                return (0,
                                v.jsx)(j.span, {
                                    className: "italic",
                                    children: e[1]
                                }, `${t} - ${e[0]}`);
                            else if (255 === e[0])
                                return (0,
                                v.jsx)(j.br, {}, `${t} - ${e[0]}`);
                            else
                                return (0,
                                v.jsx)(j.span, {
                                    children: e[1]
                                }, `${t} - ${e[0]}`)
                        }
                        )
                    }), i && a && (0,
                    v.jsx)(j.button, {
                        type: "button",
                        className: "w-fit text-[rgb(29,155,240)] hover:underline",
                        onClick: () => {
                            l(!1)
                        }
                        ,
                        children: "Show more"
                    })]
                })
            },
            "RichText.Icon": function({p: e, mods: t}) {
                let r = e.enum("key") ?? -1
                  , n = (-1 === r ? void 0 : aF[r]) ?? ""
                  , a = e.int("size") ?? 24
                  , o = e.element("hover") ?? null
                  , i = e.element("tooltip") ?? null
                  , l = e.url("link") ?? ""
                  , [d,s] = (0,
                y.useState)(!1)
                  , [c,u] = (0,
                y.useState)(!1)
                  , [f,m] = (0,
                y.useState)(0)
                  , [p,g] = (0,
                y.useState)(0)
                  , h = ec();
                if (!h || !h.Runtime)
                    return (0,
                    v.jsx)(j.div, {
                        className: t,
                        children: "Can't find runtime"
                    });
                let {Runtime: b} = h
                  , $ = "https://x.com"
                  , w = "https://twitter.com"
                  , x = aI[n] ?? aA.A;
                return (0,
                v.jsxs)(v.Fragment, {
                    children: [(0,
                    v.jsx)(j.span, {
                        className: t,
                        onMouseEnter: e => {
                            s(!0),
                            m(e.clientY),
                            g(e.clientX)
                        }
                        ,
                        onMouseMove: e => {
                            m(e.clientY),
                            g(e.clientX)
                        }
                        ,
                        onMouseLeave: () => {
                            s(!1)
                        }
                        ,
                        onClick: e => {
                            if (u(!c),
                            e.preventDefault(),
                            e.stopPropagation(),
                            l)
                                if (l.startsWith("twitter://jf/")) {
                                    let e = l.slice(10);
                                    b.history.push(`/i/${e}`)
                                } else if (l.startsWith(w)) {
                                    let e = l.slice(w.length);
                                    b.history.push(e)
                                } else if (l.startsWith($)) {
                                    let e = l.slice($.length);
                                    b.history.push(e)
                                } else
                                    window && (window.location.href = l)
                        }
                        ,
                        children: (0,
                        v.jsx)(x, {
                            width: a,
                            height: a,
                            className: "inline-block"
                        })
                    }), o && (0,
                    v.jsx)(aP, {
                        element: (0,
                        v.jsx)(a5, {
                            el: o
                        }),
                        isHovered: d,
                        y: f,
                        x: p
                    }), i && (0,
                    v.jsx)(aR, {
                        element: (0,
                        v.jsx)(a5, {
                            el: i
                        }),
                        isActive: c,
                        y: f,
                        x: p,
                        setIsActive: u
                    })]
                })
            },
            "RichText.Text": function({mods: e, p: t}) {
                let r = ec()
                  , n = t.str("t") ?? ""
                  , a = t.element("hover") ?? null
                  , o = t.element("tooltip") ?? null
                  , i = t.url("link") ?? ""
                  , l = t.action("action") ?? null
                  , d = (0,
                y.useMemo)( () => ao(i), [i])
                  , [s,c] = (0,
                y.useState)(!1)
                  , [u,f] = (0,
                y.useState)(!1)
                  , [m,p] = (0,
                y.useState)(0)
                  , [g,h] = (0,
                y.useState)(0)
                  , b = e => {
                    a && (f(!0),
                    p(e.clientY),
                    h(e.clientX))
                }
                  , $ = e => {
                    a && (p(e.clientY),
                    h(e.clientX))
                }
                  , w = () => {
                    a && f(!1)
                }
                ;
                if (!r || !r.Runtime)
                    return (0,
                    v.jsx)(j.div, {
                        className: e,
                        children: "Can't find runtime"
                    });
                let {Runtime: x} = r
                  , k = e => {
                    if (c(!s),
                    e.stopPropagation(),
                    l && l(),
                    i && d) {
                        e.preventDefault();
                        let t = ai(i);
                        x.history.push(t)
                    }
                }
                  , _ = i && !d;
                return (0,
                v.jsxs)(v.Fragment, {
                    children: [a && (0,
                    v.jsx)(aP, {
                        element: (0,
                        v.jsx)(a5, {
                            el: a
                        }),
                        isHovered: u,
                        y: m,
                        x: g
                    }), o && (0,
                    v.jsx)(aR, {
                        element: (0,
                        v.jsx)(a5, {
                            el: o
                        }),
                        isActive: s,
                        y: m,
                        x: g,
                        setIsActive: c
                    }), i ? (0,
                    v.jsx)(j.a, {
                        className: e,
                        style: l ? {
                            cursor: "pointer"
                        } : void 0,
                        onMouseEnter: b,
                        onMouseMove: $,
                        onMouseLeave: w,
                        onClick: k,
                        href: i,
                        target: _ ? "_blank" : void 0,
                        rel: _ ? "noopener noreferrer" : void 0,
                        children: n
                    }) : (0,
                    v.jsx)(j.span, {
                        className: e,
                        style: l || i ? {
                            cursor: "pointer"
                        } : void 0,
                        onMouseEnter: b,
                        onMouseMove: $,
                        onMouseLeave: w,
                        onClick: k,
                        children: n
                    })]
                })
            },
            "RichText.Time": function({p: e, mods: t}) {
                let r = aC()
                  , n = aX("date")
                  , a = aX("time")
                  , o = aX("prettyDate")
                  , i = aX("dateWithoutYear")
                  , l = aK()
                  , d = e.date("t") ?? new Date
                  , s = e.enum("format") ?? 0
                  , c = e.element("hover") ?? null
                  , u = e.element("tooltip") ?? null
                  , f = e.url("link") ?? ""
                  , m = e.str("customFormat") ?? ""
                  , [p,g] = (0,
                y.useState)(!1)
                  , [h,b] = (0,
                y.useState)(0)
                  , [$,w] = (0,
                y.useState)(0)
                  , [x,k] = (0,
                y.useState)(!1)
                  , _ = 0 === s
                  , [C,S] = (0,
                y.useState)( () => Date.now());
                (0,
                y.useEffect)( () => {
                    if (!_)
                        return;
                    let e = setInterval( () => S(Date.now()), 6e4);
                    return () => clearInterval(e)
                }
                , [_]);
                let N = ec();
                if (!N || !N.Runtime)
                    return (0,
                    v.jsx)(j.div, {
                        className: t,
                        children: "Can't find runtime"
                    });
                let {Runtime: U} = N
                  , E = "https://x.com"
                  , A = "https://twitter.com";
                if (5 === s || 6 === s || 7 === s || 8 === s || 9 === s || 10 === s || 11 === s)
                    return (0,
                    v.jsxs)(v.Fragment, {
                        children: [(0,
                        v.jsx)(aG, {
                            format: s,
                            mods: t,
                            time: d
                        }), c && (0,
                        v.jsx)(aP, {
                            element: (0,
                            v.jsx)(a5, {
                                el: c
                            }),
                            isHovered: p,
                            y: h,
                            x: $
                        })]
                    });
                let F = (C - d.getTime()) / 1e3
                  , M = Math.abs(F)
                  , I = F < 0
                  , T = I ? 1 : -1
                  , P = ( () => {
                    switch (s) {
                    case 2:
                        return n.format(d);
                    case 1:
                        return a.format(d);
                    case 3:
                        return o.format(d);
                    case 0:
                        return ( () => {
                            if (l) {
                                if (M < 60) {
                                    let e = Math.floor(M);
                                    return l.format(T * e, "second")
                                }
                                if (M < 3600) {
                                    let e = Math.floor(M / 60);
                                    return l.format(T * e, "minute")
                                }
                                if (M < 86400) {
                                    let e = Math.floor(M / 3600);
                                    return l.format(T * e, "hour")
                                }
                                if (M < 259200) {
                                    let e = Math.floor(M / 3600 / 24);
                                    return l.format(T * e, "day")
                                }
                            } else {
                                let e = I ? "in " : ""
                                  , t = I ? "" : " ago";
                                if (M < 60)
                                    return "now";
                                if (M < 3600) {
                                    let r = Math.floor(M / 60);
                                    return `${e}${r}m${t}`
                                }
                                if (M < 86400) {
                                    let r = Math.floor(M / 3600);
                                    return `${e}${r}h${t}`
                                }
                                if (M < 259200) {
                                    let r = Math.floor(M / 3600 / 24);
                                    return `${e}${r}d${t}`
                                }
                            }
                            return d.getFullYear() === new Date().getFullYear() ? i.format(d) : n.format(d)
                        }
                        )();
                    case 12:
                        if (!m)
                            return n.format(d);
                        let e = (e, t) => e.toString().padStart(t, "0")
                          , t = {
                            YYYY: d.getFullYear().toString(),
                            YY: d.getFullYear().toString().slice(-2),
                            MMMM: d.toLocaleString(r, {
                                month: "long"
                            }),
                            MMM: d.toLocaleString(r, {
                                month: "short"
                            }),
                            MM: e(d.getMonth() + 1, 2),
                            DD: e(d.getDate(), 2),
                            dddd: d.toLocaleString(r, {
                                weekday: "long"
                            }),
                            ddd: d.toLocaleString(r, {
                                weekday: "short"
                            }),
                            HH: e(d.getHours(), 2),
                            mm: e(d.getMinutes(), 2),
                            ss: e(d.getSeconds(), 2)
                        }
                          , c = m;
                        for (let[e,r] of Object.entries(t))
                            c = c.replace(e, r);
                        return c;
                    default:
                        return ""
                    }
                }
                )();
                return (0,
                v.jsxs)(v.Fragment, {
                    children: [(0,
                    v.jsx)(j.span, {
                        className: t,
                        onMouseEnter: e => {
                            g(!0),
                            b(e.clientY),
                            w(e.clientX)
                        }
                        ,
                        onMouseMove: e => {
                            b(e.clientY),
                            w(e.clientX)
                        }
                        ,
                        onMouseLeave: () => {
                            g(!1)
                        }
                        ,
                        onClick: e => {
                            if (k(!x),
                            e.preventDefault(),
                            e.stopPropagation(),
                            f)
                                if (f.startsWith("twitter://jf/")) {
                                    let e = f.slice(10);
                                    U.history.push(`/i/${e}`)
                                } else if (f.startsWith(A)) {
                                    let e = f.slice(A.length);
                                    U.history.push(e)
                                } else if (f.startsWith(E)) {
                                    let e = f.slice(E.length);
                                    U.history.push(e)
                                } else
                                    window && (window.location.href = f)
                        }
                        ,
                        children: P
                    }), c && (0,
                    v.jsx)(aP, {
                        element: (0,
                        v.jsx)(a5, {
                            el: c
                        }),
                        isHovered: p,
                        y: h,
                        x: $
                    }), u && (0,
                    v.jsx)(aR, {
                        element: (0,
                        v.jsx)(a5, {
                            el: u
                        }),
                        isActive: x,
                        y: h,
                        x: $,
                        setIsActive: k
                    })]
                })
            },
            RichText2: function({el: e, mods: t, p: r}) {
                let n = r.int("maxLines")
                  , a = r.bool("rtl") ?? !1;
                return (0,
                v.jsx)(j.div, {
                    dir: a ? "rtl" : "",
                    className: `inline-flex ${t}`,
                    children: (0,
                    v.jsx)(j.p, {
                        className: `max-w-full ${aO(n)}`,
                        children: eM(e, az)
                    })
                })
            },
            ShareLink: function({p: e, el: t, mods: r}) {
                let n = e.url("url") ?? ""
                  , a = e.enum("target")
                  , o = e.bool("dismissOnClick") ?? !1
                  , i = e.action("on:press")
                  , l = ec()
                  , d = l?.Runtime
                  , s = e.strDict("scribe:press")
                  , c = a3()
                  , u = l?.Analytics
                  , f = (0,
                y.useCallback)(e => {
                    if (!s)
                        return;
                    let t = a4(e, {
                        ...c,
                        ...s
                    });
                    u?.scribe(t)
                }
                , [s, c, u])
                  , m = (0,
                y.useCallback)(e => {
                    try {
                        navigator.share && (navigator.share({
                            url: e
                        }),
                        f("share"))
                    } catch {
                        f("share_error")
                    }
                }
                , [f])
                  , p = (0,
                y.useCallback)(e => {
                    if (e.preventDefault(),
                    e.stopPropagation(),
                    d) {
                        switch (a) {
                        case 0:
                            f("share_via_tweet"),
                            d.history.push({
                                state: {
                                    text: n
                                },
                                pathname: "/compose/post"
                            });
                            break;
                        case 7:
                            f("share_via_dm"),
                            d.history.push({
                                state: {
                                    text: n
                                },
                                pathname: "/messages/compose"
                            });
                            break;
                        case 8:
                        default:
                            m(n);
                            break;
                        case 9:
                            f("copy_link"),
                            navigator.clipboard.writeText(n)
                        }
                        i && i(),
                        o && d.removeCover()
                    }
                }
                , [d, a, n, f, m, o, i]);
                return l && d ? (0,
                v.jsx)(j.div, {
                    className: `flex cursor-pointer ${r}`,
                    onClick: e => p(e),
                    children: eM(t)
                }) : (0,
                v.jsx)(j.div, {
                    className: r,
                    children: "Can't find runtime"
                })
            },
            Sheet: function({el: e, p: t, mods: r}) {
                let[n,a] = (0,
                y.useState)(!1)
                  , o = (0,
                y.useRef)(null)
                  , i = t.element("content");
                return (0,
                v.jsxs)(v.Fragment, {
                    children: [(0,
                    v.jsx)(j.button, {
                        ref: o,
                        className: r,
                        onClick: e => {
                            e.stopPropagation(),
                            a(!0),
                            o.current?.focus()
                        }
                        ,
                        type: "button",
                        children: eM(e)
                    }), i && (0,
                    v.jsx)(al, {
                        showModal: n,
                        setShowModal: a,
                        children: (0,
                        v.jsx)(a5, {
                            el: i
                        })
                    })]
                })
            },
            SignupArkoseSecurityChallenge: a1,
            Space: a0,
            Spinner: function({p: e, mods: t}) {
                let r = e.int("size") ?? 12;
                return (0,
                v.jsx)(e2, {
                    size: r,
                    mods: t
                })
            },
            StoryPager: ({el: e, p: t}) => {
                let r = eM(e)
                  , n = t.int("initialIndex") ?? 0;
                return (0,
                v.jsx)(af, {
                    children: (0,
                    v.jsx)(j.div, {
                        className: "h-full w-full flex justify-center items-center",
                        children: (0,
                        v.jsx)(aw, {
                            initialIndex: n,
                            children: r
                        })
                    })
                })
            }
            ,
            "StoryPager.Element": function({el: e, mods: t}) {
                return (0,
                v.jsx)(j.div, {
                    className: `flex w-full h-full ${t}`,
                    children: eM(e)
                })
            },
            "StoryPager.Story": ({el: e, p: t}) => {
                let r = t.int("index") ?? 0
                  , n = eM(e)
                  , {initializeStoryElements: a, navigateElement: o, navigateStoryWithTransition: i, storyPagerState: l} = am()
                  , d = l.stories[r]
                  , {setTracksFinished: s, tracksFinished: c} = or();
                (0,
                y.useEffect)( () => {
                    if (c) {
                        let e = l.stories[l.activeStory];
                        e && (e.activeElement === e.elements.length - 1 ? i(1) : o(1),
                        s?.(!1))
                    }
                }
                , [o, i, s, l.activeStory, l.stories, c]),
                ac( () => {
                    a(n?.length || 0, r)
                }
                );
                let u = n[d?.activeElement ?? 0]
                  , f = n[(d?.activeElement ?? 0) + 1];
                return n && d ? (0,
                v.jsxs)(j.div, {
                    className: "h-full w-full",
                    children: [(0,
                    v.jsx)(j.div, {
                        className: "z-101 absolute top-0 h-8 flex flex-row gap-1 items-center justify-center py-2 px-4 w-full",
                        children: n.map( (e, t) => (0,
                        v.jsx)(ap, {
                            isActive: t === d?.activeElement,
                            isComplete: t < d?.activeElement
                        }, t))
                    }), u, (0,
                    v.jsx)(ot, {
                        isFocused: !1,
                        children: f
                    })]
                }) : null
            }
            ,
            Text: function({p: e, mods: t}) {
                let r = e.str("t")
                  , n = e.int("numberOfLines")
                  , a = function(e) {
                    switch (e) {
                    case 0:
                    case 2:
                    default:
                        return "";
                    case 1:
                        return "jf-truncate-start";
                    case 3:
                        return "jf-truncate-end"
                    }
                }(e.enum("truncate") ?? 0)
                  , o = a ? "" : aO(n);
                return (0,
                v.jsx)(j.div, {
                    className: `text-text ${t}`,
                    children: (0,
                    v.jsx)(j.p, {
                        className: `${o}${a}`,
                        children: r
                    })
                })
            },
            TiledView: aZ,
            Time: function({p: e, mods: t}) {
                let r = e.date("time") ?? new Date
                  , n = e.enum("format") ?? 0
                  , a = e.str("customFormat") ?? ""
                  , o = aC()
                  , i = aX("date")
                  , l = aX("time")
                  , d = aX("prettyDate")
                  , s = aX("dateWithoutYear")
                  , c = aK()
                  , u = 5 === n || 6 === n || 7 === n || 8 === n || 9 === n || 10 === n || 11 === n
                  , f = 0 === n
                  , [m,p] = (0,
                y.useState)( () => Date.now());
                if ((0,
                y.useEffect)( () => {
                    if (!f)
                        return;
                    let e = setInterval( () => p(Date.now()), 6e4);
                    return () => clearInterval(e)
                }
                , [f]),
                u)
                    return (0,
                    v.jsx)(aW, {
                        format: n,
                        mods: t,
                        time: r
                    });
                let g = (m - r.getTime()) / 1e3
                  , h = ( () => {
                    switch (n) {
                    case 2:
                        return i.format(r);
                    case 1:
                        return l.format(r);
                    case 3:
                        return d.format(r);
                    case 0:
                        if (c) {
                            if (60 > Math.abs(g))
                                return c.format(-Math.floor(g), "second");
                            if (3600 > Math.abs(g))
                                return c.format(-Math.floor(g / 60), "minute");
                            if (86400 > Math.abs(g))
                                return c.format(-Math.floor(g / 3600), "hour");
                            if (259200 > Math.abs(g))
                                return c.format(-Math.floor(g / 3600 / 24), "day")
                        } else {
                            if (g < 120)
                                return "1m";
                            if (g < 3600)
                                return `${Math.floor(g / 60)}m`;
                            if (g < 86400)
                                return `${Math.floor(g / 3600)}h`;
                            if (g < 259200)
                                return `${Math.floor(g / 3600 / 24)}d`
                        }
                        return r.getFullYear() === new Date().getFullYear() ? s.format(r) : i.format(r);
                    case 12:
                        if (!a)
                            return i.format(r);
                        let e = (e, t) => e.toString().padStart(t, "0")
                          , t = {
                            YYYY: r.getFullYear().toString(),
                            YY: r.getFullYear().toString().slice(-2),
                            MMMM: r.toLocaleString(o, {
                                month: "long"
                            }),
                            MMM: r.toLocaleString(o, {
                                month: "short"
                            }),
                            MM: e(r.getMonth() + 1, 2),
                            DD: e(r.getDate(), 2),
                            dddd: r.toLocaleString(o, {
                                weekday: "long"
                            }),
                            ddd: r.toLocaleString(o, {
                                weekday: "short"
                            }),
                            HH: e(r.getHours(), 2),
                            mm: e(r.getMinutes(), 2),
                            ss: e(r.getSeconds(), 2)
                        }
                          , u = a;
                        for (let[e,r] of Object.entries(t))
                            u = u.replace(e, r);
                        return u;
                    default:
                        return ""
                    }
                }
                )();
                return (0,
                v.jsx)(j.div, {
                    className: t,
                    children: h
                })
            },
            Timer: function({el: e, p: t}) {
                var r, n;
                let a, o = t.f32("everySeconds") ?? 1;
                return r = t.action("action") ?? aT,
                n = 1e3 * o,
                a = (0,
                y.useRef)(r),
                (0,
                y.useEffect)( () => {
                    a.current = r
                }
                , [r]),
                (0,
                y.useEffect)( () => {
                    let e = setInterval( () => {
                        a.current()
                    }
                    , n);
                    return () => clearInterval(e)
                }
                , [n]),
                eM(e)
            },
            Toggle: function({p: e, mods: t}) {
                let r = e.action("toggleOnAction")
                  , n = e.action("toggleOffAction")
                  , a = e.bool("isOn") ?? !1
                  , o = e.bool("disabled") ?? !1
                  , [i,l] = (0,
                y.useState)(a)
                  , [d,s] = (0,
                y.useState)(a);
                a !== d && (s(a),
                l(a));
                let c = () => {
                    if (o)
                        return;
                    let e = !i;
                    l(e),
                    e && r ? r() : !e && n && n()
                }
                ;
                return (0,
                v.jsx)(j.button, {
                    type: "button",
                    role: "switch",
                    "aria-checked": i,
                    disabled: o,
                    onClick: c,
                    onKeyDown: e => {
                        o || ("Space" === e.code || "Enter" === e.code) && (e.preventDefault(),
                        c())
                    }
                    ,
                    className: `jf-toggle ${i ? "jf-toggle--on" : "jf-toggle--off"} ${o ? "jf-toggle--disabled" : ""} ${t}`,
                    children: (0,
                    v.jsx)(j.span, {
                        className: "jf-toggle__track",
                        children: (0,
                        v.jsx)(j.span, {
                            className: "jf-toggle__thumb"
                        })
                    })
                })
            },
            TournamentBracket: aZ,
            TriggerAction: function(e) {
                let t = e.p.id("nonce");
                return (0,
                y.createElement)(ak, {
                    ...e,
                    key: t?.toString()
                })
            },
            Video: function({p: e, mods: t}) {
                let r = e.str("src") ?? ""
                  , n = (0,
                y.useRef)(null);
                return (0,
                y.useEffect)( () => {
                    let e = n.current;
                    if (!e)
                        return;
                    let t = new IntersectionObserver(t => {
                        let r = t[0];
                        r && (r.isIntersecting ? e.play().catch(e => void 0) : e.pause())
                    }
                    ,{
                        threshold: .5
                    });
                    return t.observe(e),
                    () => {
                        t.disconnect()
                    }
                }
                , []),
                (0,
                v.jsx)(j.video, {
                    ref: n,
                    src: r,
                    muted: !0,
                    loop: !0,
                    className: `${t} block w-full`
                })
            },
            View: function({el: e, mods: t}) {
                return (0,
                v.jsx)(j.div, {
                    className: `flex ${t}`,
                    children: eM(e)
                })
            },
            VScroller: function({el: e, mods: t}) {
                let r = (0,
                y.useRef)(null)
                  , [n,a] = (0,
                y.useState)({
                    hasOverflow: !1,
                    atTop: !0,
                    atBottom: !0
                })
                  , o = (0,
                y.useCallback)( () => {
                    let e = r.current;
                    if (!e)
                        return;
                    let t = e.scrollHeight > e.clientHeight + 6;
                    a({
                        hasOverflow: t,
                        atTop: e.scrollTop < 12,
                        atBottom: e.scrollHeight - e.scrollTop <= e.clientHeight + 18
                    })
                }
                , []);
                return (0,
                y.useEffect)( () => {
                    let e = r.current;
                    if (!e)
                        return;
                    o(),
                    e.addEventListener("scroll", o, {
                        passive: !0
                    });
                    let t = new ResizeObserver(o)
                      , n = new MutationObserver(o);
                    return t.observe(e),
                    n.observe(e, {
                        childList: !0,
                        subtree: !0
                    }),
                    () => {
                        e.removeEventListener("scroll", o),
                        t.disconnect(),
                        n.disconnect()
                    }
                }
                , [o]),
                (0,
                v.jsx)(j.div, {
                    className: `jf-vscroller ${n.hasOverflow ? "has-overflow" : ""} ${n.atTop ? "at-top" : ""} ${n.atBottom ? "at-bottom" : ""} ${t}`,
                    ref: r,
                    children: eM(e)
                })
            },
            "VScroller.CanScrollIndicator": function({el: e, p: t, mods: r}) {
                let n = ae[t.enum("direction") ?? 0];
                return (0,
                v.jsx)(j.div, {
                    className: `jf-can-scroll-indicator jf-scroll-indicator-${n} ${r}`,
                    children: eM(e)
                })
            },
            VStack: a0,
            "x.com.AppleSignInButton": function({p: e, mods: t, el: r}) {
                let[n,a] = (0,
                y.useState)(null)
                  , o = e.url("url")
                  , i = e.str("scope") ?? "name email"
                  , l = e.str("redirectURI") ?? window.location.origin;
                (0,
                y.useEffect)( () => {
                    let e = () => {
                        window.AppleID?.auth ? window.AppleID && !window.AppleID.isInitialized && (window.AppleID.auth.init({
                            clientId: eP,
                            scope: i,
                            redirectURI: l,
                            usePopup: !0
                        }),
                        window.AppleID.isInitialized = !0) : setTimeout(e, 100)
                    }
                    ;
                    e()
                }
                , [i, l]);
                let d = async () => {
                    try {
                        let e = window.AppleID?.auth;
                        if (!e)
                            throw Error("AppleSignInButton: SDK not loaded");
                        let t = await e.signIn();
                        if (o)
                            try {
                                let e = await r.dom.runtime.net.httpPOST(o, new Map([["id_token", t.authorization.id_token ?? ""], ["code", t.authorization.code ?? ""], ["user", JSON.stringify(t.user ?? {})]]));
                                if (e.data) {
                                    let t = ei(r.dom.runtime);
                                    t.session().onChunk(new Uint8Array(e.data)),
                                    t.root.value && a(t.root.value)
                                }
                            } catch (e) {}
                    } catch (e) {}
                }
                ;
                return (0,
                y.useEffect)( () => {
                    var e;
                    if (window.AppleID?.auth)
                        return;
                    let t = document.createElement("script");
                    e = r.dom.runtime.locale,
                    t.src = `https://appleid.cdn-apple.com/appleauth/static/jsapi/appleid/1/${(e && eI[e]) ?? "en_US"}/appleid.auth.js`,
                    t.async = !0,
                    t.defer = !0;
                    let n = eT();
                    n && (t.nonce = n),
                    t.onload = () => {}
                    ,
                    t.onerror = () => {}
                    ,
                    document.head.appendChild(t)
                }
                , []),
                (0,
                v.jsxs)(v.Fragment, {
                    children: [(0,
                    v.jsx)(j.button, {
                        className: t,
                        type: "button",
                        onClick: d,
                        children: eM(r)
                    }), n && (0,
                    v.jsx)(a5, {
                        el: n
                    })]
                })
            },
            "x.com.Broadcast": aZ,
            "x.com.GenericURT": a1,
            "x.com.GoogleSignInButton": function({p: e, mods: t, el: r}) {
                let n = (0,
                y.useRef)(null)
                  , [a,o] = (0,
                y.useState)(null)
                  , i = e.str("locale") ?? r.dom.runtime.locale ?? "en"
                  , l = e.str("text") ?? "signin_with"
                  , d = e.url("url")
                  , s = (0,
                y.useRef)(null)
                  , c = nz(s, e, l)
                  , u = eD(async e => {
                    if (d)
                        try {
                            let t = r.dom.runtime
                              , n = await t.net.httpPOST(d, new Map([["token", e.credential ?? ""]]));
                            if (n.data) {
                                let e = ei(t);
                                e.session().onChunk(new Uint8Array(n.data)),
                                e.root.value && o(e.root.value)
                            }
                        } catch {}
                }
                );
                return (0,
                y.useEffect)( () => {
                    let e, t = !1, r = () => {
                        if (!t) {
                            let a, o;
                            if (!window.google?.accounts?.id) {
                                e = setTimeout(r, 100);
                                return
                            }
                            a = n.current,
                            o = window.google?.accounts?.id,
                            !a || !o || t || (window.google && !window.google.isInitialized && (o.initialize({
                                client_id: nB,
                                callback: e => {
                                    u(e)
                                }
                            }),
                            window.google.isInitialized = !0),
                            a.childElementCount > 0 || o.renderButton(a, {
                                theme: "outline",
                                size: "large",
                                shape: "pill",
                                locale: i,
                                logo_alignment: "center",
                                text: l,
                                type: "standard"
                            }))
                        }
                    }
                    ;
                    return r(),
                    () => {
                        t = !0,
                        void 0 !== e && clearTimeout(e)
                    }
                }
                , [i, l, u]),
                (0,
                y.useEffect)( () => {
                    if (window.google?.accounts)
                        return;
                    let e = document.createElement("script");
                    e.src = "https://accounts.google.com/gsi/client",
                    e.async = !0,
                    e.defer = !0;
                    let t = eT();
                    t && (e.nonce = t),
                    e.onload = () => {}
                    ,
                    e.onerror = () => {}
                    ,
                    document.head.appendChild(e)
                }
                , []),
                (0,
                v.jsxs)(v.Fragment, {
                    children: [(0,
                    v.jsx)(nX, {
                        hitRef: n,
                        chromeRef: s,
                        label: c,
                        mods: t,
                        children: eM(r)
                    }), a && (0,
                    v.jsx)(a5, {
                        el: a
                    })]
                })
            },
            "x.com.ImmersiveVideo": aZ,
            "x.com.QRCode": a1,
            "x.com.Video": a1,
            "x.com.WebView": aZ,
            XClipAppStoreOverlay: aQ,
            Zoomable: aZ,
            ZStack: function({el: e, mods: t}) {
                return (0,
                v.jsx)(j.div, {
                    className: `flex ${t}`,
                    children: (0,
                    v.jsx)(j.div, {
                        className: "grid h-full w-full grid-cols-1 grid-rows-1",
                        children: eM(e, at)
                    })
                })
            }
        }
