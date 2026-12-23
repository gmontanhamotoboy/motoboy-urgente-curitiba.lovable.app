import {
    r as n,
    j as e
} from "./index-vUcC-a80.js";
const F = "/assets/bg-curitiba-IFtLkA0v.jpg",
    X = "/assets/bg-empresa-BrSmq0VE.jpg",
    $ = "/assets/bg-estrada-BULOtlfR.jpg",
    U = "/assets/bg-aeroporto-BOCW9Tq8.jpg";

function W() {
    n.useEffect(() => {
        if (typeof window > "u") return;
        const t = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
            a = document.querySelectorAll(".reveal");
        if (t || !("IntersectionObserver" in window)) {
            a.forEach(s => s.classList.add("is-visible"));
            return
        }
        const o = window.matchMedia("(max-width: 767px)").matches,
            c = new IntersectionObserver(s => {
                s.forEach(i => {
                    if (i.isIntersecting) {
                        const l = i.target;
                        l.classList.add("is-visible"), window.setTimeout(() => {
                            l.style.willChange = "auto"
                        }, 900), c.unobserve(l)
                    }
                })
            }, {
                threshold: o ? .01 : .15,
                rootMargin: o ? "0px 0px 10% 0px" : "0px 0px -60px 0px"
            });
        return a.forEach(s => {
            const i = s.getBoundingClientRect();
            if (i.top < window.innerHeight && i.bottom > 0) {
                s.classList.add("is-visible");
                return
            }
            c.observe(s)
        }), () => c.disconnect()
    }, [])
}
const z = (...t) => t.filter((a, o, c) => !!a && a.trim() !== "" && c.indexOf(a) === o).join(" ").trim();
const V = t => t.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase();
const G = t => t.replace(/^([A-Z])|[\s-_]+(\w)/g, (a, o, c) => c ? c.toUpperCase() : o.toLowerCase());
const q = t => {
    const a = G(t);
    return a.charAt(0).toUpperCase() + a.slice(1)
};
var K = {
    xmlns: "http://www.w3.org/2000/svg",
    width: 24,
    height: 24,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round"
};
const Z = t => {
    for (const a in t)
        if (a.startsWith("aria-") || a === "role" || a === "title") return !0;
    return !1
};
const H = n.forwardRef(({
    color: t = "currentColor",
    size: a = 24,
    strokeWidth: o = 2,
    absoluteStrokeWidth: c,
    className: s = "",
    children: i,
    iconNode: l,
    ...g
}, d) => n.createElement("svg", {
    ref: d,
    ...K,
    width: a,
    height: a,
    stroke: t,
    strokeWidth: c ? Number(o) * 24 / Number(a) : o,
    className: z("lucide", s),
    ...!i && !Z(g) && {
        "aria-hidden": "true"
    },
    ...g
}, [...l.map(([u, x]) => n.createElement(u, x)), ...Array.isArray(i) ? i : [i]]));
const R = (t, a) => {
    const o = n.forwardRef(({
        className: c,
        ...s
    }, i) => n.createElement(H, {
        ref: i,
        iconNode: a,
        className: z(`lucide-${V(q(t))}`, `lucide-${t}`, c),
        ...s
    }));
    return o.displayName = q(t), o
};
const J = [
        ["path", {
            d: "m15 18-6-6 6-6",
            key: "1wnfg3"
        }]
    ],
    Y = R("chevron-left", J);
const Q = [
        ["path", {
            d: "m9 18 6-6-6-6",
            key: "mthhwq"
        }]
    ],
    ee = R("chevron-right", Q);
const te = [
        ["path", {
            d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
            key: "r04s7s"
        }]
    ],
    ae = R("star", te);
const re = [
        ["path", {
            d: "M18 6 6 18",
            key: "1bl5f8"
        }],
        ["path", {
            d: "m6 6 12 12",
            key: "d8bk6v"
        }]
    ],
    oe = R("x", re),
    k = [{
        id: 1,
        location: "Taboão da Serra",
        country: "São Paulo, Brasil",
        midias: [{
            tipo: "video",
            url: "https://i.imgur.com/EUVI0mx.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/VLhSEK3.mp4"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/W8qui02.jpeg"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/nR68Ofe.mp4"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/XLqzsGk.png"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/MkRsnys.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/mrZPnLZ.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/55e3eCn.mp4"
        }]
    }, {
        id: 2,
        location: "Contenda",
        country: "Paraná, Brasil",
        midias: [{
            tipo: "video",
            url: "https://i.imgur.com/S2ZjRCg.mp4"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/GJC9BAp.png"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/jLNeL7I.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/Ht6KRtF.mp4"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/iRroXAq.jpeg"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/B91mnCE.mp4"
        }]
    }, {
        id: 3,
        location: "Curitiba",
        country: "Paraná, Brasil",
        midias: [{
            tipo: "video",
            url: "https://i.imgur.com/45eIPoS.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/kdgtIhq.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/3TCT2Oj.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/2Xns4vu.mp4"
        }]
    }, {
        id: 4,
        location: "Itaperuçu",
        country: "Paraná, Brasil",
        midias: [{
            tipo: "foto",
            url: "https://i.imgur.com/MMXwxEn.jpeg"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/TCZABUQ.jpeg"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/wybQe3p.jpeg"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/8TmKQpU.jpeg"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/5hust2I.jpeg"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/Hs3nH6X.jpeg"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/SikilJU.jpeg"
        }]
    }, {
        id: 5,
        location: "Tijucas do Sul",
        country: "Paraná, Brasil",
        midias: [{
            tipo: "video",
            url: "https://i.imgur.com/Be95Wn6.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/X4xsz0A.mp4"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/uSihbjg.jpeg"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/nLuRfWu.mp4"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/UnjOt9n.jpeg"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/E38Shsj.mp4"
        }]
    }, {
        id: 6,
        location: "Paranaguá",
        country: "Paraná, Brasil",
        midias: [{
            tipo: "video",
            url: "https://i.imgur.com/0ZXE6bu.mp4"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/Jg8YTby.jpeg"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/OLjDuUB.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/kABHmxL.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/X1WH4et.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/AW3j0q3.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/LKgRU33.mp4"
        }]
    }, {
        id: 7,
        location: "Estrada Bonita",
        country: "Santa Catarina, Brasil",
        midias: [{
            tipo: "video",
            url: "https://i.imgur.com/bsFuXbn.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/5GhGMOf.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/Id1PKkl.mp4"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/36Tv0dH.jpeg"
        }]
    }, {
        id: 8,
        location: "Joinville",
        country: "Santa Catarina, Brasil",
        midias: [{
            tipo: "video",
            url: "https://i.imgur.com/iI4f54B.mp4"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/YeDu3x0.jpeg"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/UignRDO.mp4"
        }]
    }, {
        id: 9,
        location: "Garuva",
        country: "Santa Catarina, Brasil",
        midias: [{
            tipo: "foto",
            url: "https://i.imgur.com/fMyfzPt.jpeg"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/zl74aI8.mp4"
        }, {
            tipo: "foto",
            url: "https://i.imgur.com/bJQtIXj.jpeg"
        }]
    }, {
        id: 10,
        location: "Estrada da Graciosa / Morretes",
        country: "Paraná, Brasil",
        midias: [{
            tipo: "foto",
            url: "https://i.imgur.com/mdMSxcO.jpeg"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/KhqBgLc.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/TIMtZ5F.mp4"
        }, {
            tipo: "video",
            url: "https://i.imgur.com/hKEGav1.mp4"
        }]
    }],
    se = [3, 1, 4, 2, 5],
    ie = [6, 7, 8, 9, 10],
    T = t => t.map(a => k.find(o => o.id === a)).filter(Boolean);

function E({
    trip: t,
    fill: a,
    active: o = !0,
    onRequestOpen: c,
    showControls: s = !0
}) {
    const [i, l] = n.useState(0), [g, d] = n.useState(0), u = t.midias.length, x = n.useRef([]), b = t.midias[i];
    n.useEffect(() => {
        if (o && b.tipo === "foto") {
            const p = setTimeout(() => l(m => (m + 1) % u), 5e3);
            return () => clearTimeout(p)
        }
    }, [i, g, u, b.tipo, o]), n.useEffect(() => {
        x.current.forEach((p, m) => {
            p && (m === i && o ? (p.currentTime = 0, p.play().catch(() => {})) : p.pause())
        })
    }, [i, o]);
    const f = p => m => {
            m.preventDefault(), m.stopPropagation(), l(w => (w + p + u) % u), d(w => w + 1)
        },
        A = p => () => {
            p === i && l(m => (m + 1) % u)
        };
    return e.jsxs("div", {
        className: "relative bg-black overflow-hidden h-full w-full",
        children: [e.jsx("div", {
            className: "absolute inset-0",
            children: t.midias.map((p, m) => e.jsx("div", {
                className: `absolute inset-0 transition-opacity duration-700 ease-in-out ${m===i?"opacity-100":"opacity-0"}`,
                children: p.tipo === "video" ? e.jsx("video", {
                    ref: w => {
                        x.current[m] = w
                    },
                    src: p.url,
                    muted: !0,
                    playsInline: !0,
                    preload: "metadata",
                    onEnded: A(m),
                    className: "h-full w-full object-cover"
                }) : e.jsx("img", {
                    src: p.url,
                    alt: `${t.location} — ${m+1}`,
                    loading: "lazy",
                    className: "h-full w-full object-cover"
                })
            }, m))
        }), e.jsx("div", {
            className: "absolute inset-x-0 top-0 z-20 flex gap-1 p-2",
            children: t.midias.map((p, m) => e.jsx("span", {
                className: `h-0.5 flex-1 rounded-full ${m===i?"bg-white":"bg-white/40"}`
            }, m))
        }), e.jsxs("div", {
            className: "pointer-events-none absolute inset-x-0 top-0 z-10 bg-gradient-to-b from-black/70 to-transparent px-4 pt-6 pb-10",
            children: [e.jsx("h3", {
                className: "text-base font-semibold tracking-wide text-white drop-shadow-md",
                children: t.location
            }), e.jsx("p", {
                className: "text-[10px] font-light tracking-[0.15em] text-white/80 uppercase",
                children: t.country
            })]
        }), c && e.jsx("button", {
            type: "button",
            onClick: c,
            "aria-label": `Abrir ${t.location} em tela cheia`,
            className: "absolute inset-y-0 left-1/3 right-1/3 z-10"
        }), e.jsx("button", {
            type: "button",
            onClick: f(-1),
            "aria-label": "Mídia anterior",
            className: "absolute inset-y-0 left-0 z-20 w-1/3"
        }), e.jsx("button", {
            type: "button",
            onClick: f(1),
            "aria-label": "Próxima mídia",
            className: "absolute inset-y-0 right-0 z-20 w-1/3"
        }), a && s && e.jsxs(e.Fragment, {
            children: [e.jsx("button", {
                type: "button",
                onClick: f(-1),
                "aria-label": "Mídia anterior",
                className: "hidden md:flex absolute top-1/2 left-4 z-30 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 p-3 text-white backdrop-blur-sm transition hover:bg-black/60",
                children: e.jsx(Y, {
                    className: "h-5 w-5"
                })
            }), e.jsx("button", {
                type: "button",
                onClick: f(1),
                "aria-label": "Próxima mídia",
                className: "hidden md:flex absolute top-1/2 right-4 z-30 -translate-y-1/2 items-center justify-center rounded-full bg-black/40 p-3 text-white backdrop-blur-sm transition hover:bg-black/60",
                children: e.jsx(ee, {
                    className: "h-5 w-5"
                })
            })]
        })]
    })
}

function ne({
    trip: t,
    onClose: a
}) {
    return n.useEffect(() => {
        const o = s => {
            s.key === "Escape" && a()
        };
        window.addEventListener("keydown", o);
        const {
            overflow: c
        } = document.body.style;
        return document.body.style.overflow = "hidden", () => {
            window.removeEventListener("keydown", o), document.body.style.overflow = c
        }
    }, [a]), e.jsxs("div", {
        className: "fixed inset-0 z-[100] bg-black/95 backdrop-blur-sm flex items-center justify-center",
        children: [e.jsx("button", {
            type: "button",
            onClick: a,
            "aria-label": "Fechar",
            className: "absolute top-4 right-4 z-[110] flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition hover:bg-white/20",
            children: e.jsx(oe, {
                className: "h-5 w-5"
            })
        }), e.jsx("div", {
            className: "relative h-[100svh] w-full md:h-[90vh] md:w-auto md:aspect-[9/16] md:max-h-[90vh] md:rounded-2xl md:overflow-hidden md:shadow-2xl",
            children: e.jsx(E, {
                trip: t,
                fill: !0,
                active: !0
            })
        })]
    })
}

function L({
    trips: t,
    direction: a,
    onOpenTrip: o
}) {
    const c = n.useRef(null),
        s = n.useRef(0),
        i = n.useRef(0),
        l = n.useRef(0),
        g = n.useRef(.02 * a),
        d = n.useRef(!1),
        u = n.useRef(!1),
        x = n.useRef(0),
        b = n.useRef(0),
        f = n.useRef(0);
    n.useEffect(() => {
        const r = c.current;
        if (!r) return;
        const h = () => {
            i.current = r.scrollWidth / 2, g.current = a * i.current / 45e3, l.current === 0 && (l.current = g.current), a === 1 && s.current === 0 && (s.current = -i.current)
        };
        h();
        const v = new ResizeObserver(h);
        v.observe(r);
        let j = 0,
            y = performance.now();
        const _ = .95,
            I = P => {
                const B = Math.min(64, P - y);
                if (y = P, !d.current) {
                    const C = g.current;
                    if (s.current += l.current * B, Math.abs(l.current) > Math.abs(C) * 1.01) {
                        const D = Math.pow(_, B / 16);
                        l.current *= D, Math.abs(l.current) < Math.abs(C) && (l.current = C)
                    } else l.current = C
                }
                const N = i.current;
                if (N > 0) {
                    for (; s.current <= -N;) s.current += N;
                    for (; s.current > 0;) s.current -= N
                }
                r.style.transform = `translate3d(${s.current}px, 0, 0)`, j = requestAnimationFrame(I)
            };
        return j = requestAnimationFrame(I), () => {
            cancelAnimationFrame(j), v.disconnect()
        }
    }, [a]);
    const A = r => {
            r.pointerType === "mouse" && r.button !== 0 || (d.current = !0, u.current = !1, x.current = r.clientX, b.current = r.clientX, f.current = performance.now(), l.current = 0, r.currentTarget.setPointerCapture(r.pointerId))
        },
        p = r => {
            if (!d.current) return;
            const h = performance.now(),
                v = r.clientX - b.current,
                j = Math.max(1, h - f.current);
            s.current += v, l.current = l.current * .3 + v / j * .7, Math.abs(r.clientX - x.current) > 5 && (u.current = !0), b.current = r.clientX, f.current = h
        },
        m = r => {
            if (d.current) {
                d.current = !1;
                try {
                    r.currentTarget.releasePointerCapture(r.pointerId)
                } catch {}
                u.current || (l.current = g.current)
            }
        },
        w = r => {
            const h = u.current;
            if (m(r), h) return;
            const j = document.elementFromPoint(r.clientX, r.clientY) ? .closest("[data-marquee-trip-id]");
            if (j) {
                const y = Number(j.dataset.marqueeTripId);
                y && o(y)
            }
        },
        O = r => h => {
            if (u.current) {
                h.preventDefault(), h.stopPropagation(), u.current = !1;
                return
            }
            o(r)
        };
    return e.jsx("div", {
        className: "w-full select-none",
        onPointerDown: A,
        onPointerMove: p,
        onPointerUp: w,
        onPointerCancel: m,
        style: {
            touchAction: "pan-y",
            cursor: d.current ? "grabbing" : "grab"
        },
        children: e.jsx("div", {
            className: "marquee-container",
            children: e.jsx("div", {
                ref: c,
                className: "marquee-track",
                style: {
                    animation: "none",
                    willChange: "transform"
                },
                children: [...t, ...t].map((r, h) => e.jsx("div", {
                    "data-marquee-trip-id": r.id,
                    className: "marquee-item relative overflow-hidden rounded-2xl shadow-lg cursor-pointer",
                    onClickCapture: O(r.id),
                    role: "button",
                    tabIndex: 0,
                    onKeyDown: v => {
                        (v.key === "Enter" || v.key === " ") && (v.preventDefault(), o(r.id))
                    },
                    "aria-label": `Abrir ${r.location}`,
                    draggable: !1,
                    children: e.jsx(E, {
                        trip: r,
                        fill: !0,
                        active: !0,
                        showControls: !1
                    })
                }, `${r.id}-${h}`))
            })
        })
    })
}

function le() {
    const [t, a] = n.useState(null), [o, c] = n.useState(k[0] ? .id ? ? null), s = n.useRef(null);
    n.useEffect(() => {
        const d = s.current;
        if (!d) return;
        const u = new IntersectionObserver(x => {
            x.forEach(b => {
                if (b.isIntersecting && b.intersectionRatio > .6) {
                    const f = Number(b.target.dataset.tripId);
                    f && c(f)
                }
            })
        }, {
            root: d,
            threshold: [.6]
        });
        return d.querySelectorAll("[data-trip-id]").forEach(x => u.observe(x)), () => u.disconnect()
    }, []);
    const i = t != null ? k.find(d => d.id === t) ? ? null : null,
        l = T(se),
        g = T(ie);
    return e.jsxs("section", {
        id: "diario",
        className: "bg-black md:py-20",
        children: [e.jsxs("div", {
            className: "mx-auto max-w-6xl px-4 text-center text-white hidden md:block",
            children: [e.jsx("p", {
                className: "text-xs font-light tracking-[0.3em] text-yellow-400 uppercase",
                children: "Diário de Viagens"
            }), e.jsx("h2", {
                className: "mt-2 text-3xl font-bold md:text-4xl",
                children: "Bastidores das entregas pelo Brasil"
            }), e.jsx("p", {
                className: "mx-auto mt-3 max-w-2xl text-sm text-white/70 md:text-base",
                children: "Cada cidade, cada rota, registrada em fotos e vídeos. Toque em um card para a experiência completa."
            })]
        }), e.jsx("div", {
            ref: s,
            className: "md:hidden h-[100svh] w-screen overflow-y-auto overflow-x-hidden snap-y snap-mandatory scrollbar-none",
            style: {
                scrollSnapType: "y mandatory",
                overscrollBehaviorY: "auto"
            },
            children: k.map(d => e.jsx("div", {
                "data-trip-id": d.id,
                className: "relative h-[100svh] w-screen snap-start snap-always",
                children: e.jsx(E, {
                    trip: d,
                    fill: !0,
                    active: o === d.id,
                    onRequestOpen: () => a(d.id)
                })
            }, d.id))
        }), e.jsxs("div", {
            className: "mt-10 hidden md:flex flex-col gap-6",
            children: [e.jsx(L, {
                trips: l,
                direction: -1,
                onOpenTrip: a
            }), e.jsx(L, {
                trips: g,
                direction: 1,
                onOpenTrip: a
            })]
        }), i && e.jsx(ne, {
            trip: i,
            onClose: () => a(null)
        })]
    })
}
const ce = "https://wa.me/5541987572286?text=Ol%C3%A1,%20gostaria%20de%20solicitar%20um%20frete%20com%20urg%C3%AAncia!",
    de = [{
        text: "Incrível! Atendimento imediato em plena madrugada. Viagem longa, mas com tempo de entrega super assertivo. O link de rastreamento em tempo real ajudou muito a acompanhar o trajeto. Nota 10 pelo serviço e pela pontualidade.",
        name: "Jose Carlão"
    }, {
        text: "Excelente profissional, precisei dos seus serviços e foi muito pontual e cuidadoso com a encomenda, recomendo.",
        name: "Gabriela Vitória"
    }, {
        text: "Excelente serviço de entrega expressa. Meus clientes elogiam a rapidez. O atendimento pelo WhatsApp é direto, transparente e sem enrolação.",
        name: "Edih 021"
    }, {
        text: "Melhor serviço de motoboy particular que já contratamos. Coleta rápida de documentos importantes, total discrição e aviso de entrega concluída na hora. Passa muita segurança.",
        name: "Marcos S., Logística e Contratos"
    }];

function me(t) {
    return t.replace(/,.*$/, "").split(" ").filter(Boolean).slice(0, 2).map(a => a[0] ? .toUpperCase() ? ? "").join("")
}

function ue() {
    return e.jsxs("section", {
        id: "depoimentos",
        className: "bg-black py-16 md:py-20",
        children: [e.jsxs("div", {
            className: "mx-auto max-w-6xl px-4 text-center text-white",
            children: [e.jsx("p", {
                className: "text-xs font-light tracking-[0.3em] text-yellow-400 uppercase",
                children: "O que dizem nossos clientes"
            }), e.jsx("h2", {
                className: "mt-2 text-3xl font-bold md:text-4xl",
                children: "Quem Confia no Montanha Motoboy"
            })]
        }), e.jsx("div", {
            className: "mx-auto mt-10 grid max-w-6xl grid-cols-1 gap-6 px-4 sm:grid-cols-2 lg:grid-cols-4",
            children: de.map(t => e.jsxs("article", {
                className: "flex flex-col rounded-xl bg-neutral-900 p-6 ring-1 ring-white/5 shadow-lg",
                children: [e.jsx("div", {
                    className: "flex gap-1",
                    "aria-label": "Avaliação 5 de 5 estrelas",
                    children: Array.from({
                        length: 5
                    }).map((a, o) => e.jsx(ae, {
                        className: "h-4 w-4 fill-yellow-400 text-yellow-400"
                    }, o))
                }), e.jsxs("p", {
                    className: "mt-4 flex-1 text-sm leading-relaxed text-white/80",
                    children: ["“", t.text, "”"]
                }), e.jsxs("div", {
                    className: "mt-6 flex items-center gap-3 border-t border-white/10 pt-4",
                    children: [e.jsx("div", {
                        className: "grid h-10 w-10 shrink-0 place-items-center rounded-full bg-gradient-to-br from-yellow-400 to-yellow-600 text-sm font-bold text-black",
                        children: me(t.name)
                    }), e.jsxs("div", {
                        className: "min-w-0 flex-1",
                        children: [e.jsx("p", {
                            className: "truncate text-sm font-semibold text-white",
                            children: t.name
                        }), e.jsx("span", {
                            className: "mt-1 inline-flex items-center gap-1 rounded-full bg-green-500/15 px-2 py-0.5 text-[10px] font-medium text-green-400 ring-1 ring-green-500/30",
                            children: "✓ Cliente Verificado"
                        })]
                    })]
                })]
            }, t.name))
        }), e.jsxs("div", {
            className: "mx-auto mt-12 max-w-2xl px-4 text-center",
            children: [e.jsx("p", {
                className: "text-lg font-medium text-white md:text-xl",
                children: "Precisa de uma entrega rápida e segura agora?"
            }), e.jsxs("a", {
                href: ce,
                target: "_blank",
                rel: "noopener noreferrer",
                className: "mt-5 inline-flex items-center gap-2 rounded-lg bg-[#25D366] px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-[#1ebe5d] hover:scale-[1.02]",
                children: [e.jsx("svg", {
                    viewBox: "0 0 32 32",
                    className: "h-5 w-5",
                    fill: "currentColor",
                    "aria-hidden": "true",
                    children: e.jsx("path", {
                        d: "M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.345 0 2.05-.515 2.05-1.49 0-.245-.057-.46-.158-.69-.286-.487-.916-.687-1.473-1.06-.245-.143-.51-.244-.76-.244zM15.84 28.214h-.013a13.16 13.16 0 0 1-6.295-1.602l-.45-.27-4.678 1.226 1.247-4.564-.293-.467a13.115 13.115 0 0 1-2.013-7.018c.003-7.244 5.9-13.14 13.157-13.14a13.063 13.063 0 0 1 9.298 3.857 13.082 13.082 0 0 1 3.85 9.298c-.003 7.245-5.9 13.142-13.156 13.142m11.157-24.293A15.65 15.65 0 0 0 15.84.001C7.142 0 .055 7.085.052 15.79a15.768 15.768 0 0 0 2.11 7.896L0 32l8.5-2.232a15.768 15.768 0 0 0 7.336 1.866h.006c8.697 0 15.785-7.087 15.79-15.79a15.69 15.69 0 0 0-4.63-11.165"
                    })
                }), "Chamar no WhatsApp"]
            })]
        })]
    })
}
const pe = "/__l5e/assets-v1/d1994b7d-f54e-4a11-b812-4570e1e25d5e/emblema-montanha-transparente.png",
    he = {
        url: pe
    },
    ge = "/__l5e/assets-v1/7fe92ec7-b0d8-442a-945b-f9c7701edbbf/logo-cabecalho-montanha.png",
    xe = {
        url: ge
    },
    S = "https://wa.me/5541987572286?text=Ol%C3%A1,%20gostaria%20de%20solicitar%20um%20frete%20com%20urg%C3%AAncia!",
    M = "https://www.instagram.com/gmontanhamotoboy/";

function be() {
    return W(), e.jsxs("div", {
        className: "min-h-screen bg-white text-neutral-900",
        children: [e.jsx("header", {
            className: "bg-black text-white",
            children: e.jsx("div", {
                className: "mx-auto max-w-6xl px-4 py-6 text-center",
                children: e.jsxs("h1", {
                    className: "flex items-center justify-center gap-3 text-2xl font-bold tracking-tight md:text-4xl",
                    children: [e.jsx("span", {
                        children: "MOTOBOY URGENTE EM CURITIBA"
                    }), e.jsx("img", {
                        src: xe.url,
                        alt: "Logo Montanha Motoboy",
                        className: "h-10 w-10 shrink-0 object-contain md:h-14 md:w-14",
                        width: 500,
                        height: 500,
                        loading: "eager"
                    })]
                })
            })
        }), e.jsx("section", {
            className: "bg-yellow-400",
            children: e.jsxs("div", {
                className: "mx-auto grid max-w-6xl grid-cols-1 items-center gap-8 px-4 py-12 md:grid-cols-2",
                children: [e.jsx("img", {
                    src: he.url,
                    alt: "Brasão Montanha Motoboy - Entregas Rápidas e Viagens Particulares",
                    className: "reveal mx-auto h-auto w-full max-w-[300px] object-contain md:max-w-[416px]",
                    width: 1169,
                    height: 1345,
                    fetchPriority: "high",
                    loading: "eager"
                }), e.jsxs("div", {
                    className: "reveal space-y-4 text-black",
                    children: [e.jsx("p", {
                        className: "text-xl font-semibold md:text-2xl",
                        children: "Retirada imediata e envio com velocidade!"
                    }), e.jsx("p", {
                        className: "text-lg",
                        children: "Rastreio total com emissão de NF-e"
                    }), e.jsxs("p", {
                        className: "text-lg",
                        children: ["Viagens registradas no instagram, acompanhe", " ", e.jsx("a", {
                            href: M,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "font-semibold underline",
                            children: "@gmontanhamotoboy"
                        })]
                    }), e.jsx("p", {
                        className: "text-lg font-medium",
                        children: "CNPJ 66.451.613/0001-53"
                    }), e.jsxs("div", {
                        className: "flex flex-wrap gap-4",
                        children: [e.jsxs("a", {
                            href: S,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "heartbeat-btn inline-flex items-center gap-2 rounded-lg bg-red-600 px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-red-700",
                            children: [e.jsx("span", {
                                "aria-hidden": "true",
                                children: "🚨"
                            }), " Solicitar agora"]
                        }), e.jsxs("a", {
                            href: "https://easy-delivery-quote.lovable.app",
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "heartbeat-btn heartbeat-btn-alt inline-flex items-center gap-2 rounded-lg border-2 border-black bg-white px-8 py-4 text-lg font-bold text-black shadow-lg transition hover:bg-neutral-100",
                            children: [e.jsx("span", {
                                "aria-hidden": "true",
                                children: "📉"
                            }), " Orçamento Online"]
                        }), e.jsxs("a", {
                            href: "#diario",
                            className: "inline-flex items-center gap-2 rounded-lg border-2 border-black bg-black px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:bg-neutral-800",
                            children: [e.jsx("span", {
                                "aria-hidden": "true",
                                children: "🎬"
                            }), " Diário de Viagens"]
                        })]
                    })]
                })]
            })
        }), e.jsxs("section", {
            className: "mx-auto max-w-6xl px-4 py-16",
            children: [e.jsx("div", {
                className: "grid grid-cols-1 gap-8 md:grid-cols-3",
                children: [{
                    title: "Compromisso com sua entrega",
                    desc: "Com anos de experiência no setor de transportes, entendo que cada entrega é uma oportunidade de construir confiança. Minha trajetória é movida pela transparência e pelo cuidado com cada detalhe do seu transporte. Ofereço serviços de frete e viagens personalizados, garantindo que você receba o que precisa, quando precisar, com a segurança que você merece.",
                    img: "https://i.ibb.co/gZGmX581/Captura-de-tela-2026-05-26-183007.png"
                }, {
                    title: "Por que escolher o nosso serviço?",
                    desc: "Rapidez, Segurança e Previsibilidade. Você sabe exatamente onde sua carga está e tem a certeza de que ela chegará ao destino ainda hoje ou nas próximas 24 horas.",
                    img: "https://i.ibb.co/hRc521yJ/Whats-App-Image-2026-05-17-at-16-22-44.jpg"
                }, {
                    title: "Como Funciona?",
                    desc: `1. Chame no WhatsApp a qualquer hora do dia ou da noite.
2. Solicite a coleta.
3. Rastreie ao vivo.
4. Entrega garantida.`,
                    img: "https://i.ibb.co/WvNZ9Xkt/36-F2-B267-EED2-4-E2-E-A411-AA8-EDDC80-B41.jpg"
                }].map(t => e.jsxs("div", {
                    className: "reveal flex flex-col rounded-xl border border-neutral-200 p-6 shadow-sm",
                    children: [e.jsx("h3", {
                        className: "mb-3 text-xl font-bold",
                        children: t.title
                    }), e.jsx("p", {
                        className: "mb-4 whitespace-pre-line text-neutral-700",
                        children: t.desc
                    }), e.jsx("img", {
                        src: t.img,
                        alt: t.title,
                        loading: "lazy",
                        className: "w-full rounded-lg object-cover"
                    })]
                }, t.title))
            }), e.jsx("div", {
                className: "mt-10 text-center",
                children: e.jsx("a", {
                    href: "https://rastreio-de-encomenda.lovable.app",
                    target: "_blank",
                    rel: "noopener noreferrer",
                    className: "reveal inline-block rounded-lg bg-yellow-400 px-8 py-4 text-lg font-bold text-black shadow-lg transition hover:bg-yellow-300",
                    children: "Acompanhe sua Entrega"
                })
            })]
        }), e.jsx("section", {
            className: "bg-neutral-50 py-16",
            children: e.jsxs("div", {
                className: "mx-auto grid max-w-6xl grid-cols-1 gap-8 px-4 md:grid-cols-2",
                children: [e.jsxs("div", {
                    className: "reveal",
                    children: [e.jsx("h2", {
                        className: "mb-4 text-2xl font-bold",
                        children: "Nossa Localização"
                    }), e.jsx("div", {
                        className: "relative h-0 overflow-hidden bg-neutral-200 pb-[56.25%]",
                        children: e.jsx("iframe", {
                            title: "Mapa do endereço",
                            src: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3602.441865913495!2d-49.2064647!3d-25.4634718!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94dce55591babff3%3A0x57348b17360bd7d9!2sR.%20Francisco%20Vasco%20Garc%C3%ADa%2C%2040%20-%20Cajuru%2C%20Curitiba%20-%20PR%2C%2082960-110!5e0!3m2!1spt-BR!2sbr!4v1716769200000!5m2!1spt-BR!2sbr",
                            allowFullScreen: !0,
                            loading: "lazy",
                            referrerPolicy: "no-referrer-when-downgrade",
                            className: "absolute inset-0 h-full w-full border-0"
                        })
                    })]
                }), e.jsxs("div", {
                    className: "reveal flex flex-col justify-center space-y-3 text-lg",
                    children: [e.jsx("h2", {
                        className: "text-2xl font-bold",
                        children: "Montanha - Motoboy Particular em Curitiba"
                    }), e.jsxs("p", {
                        children: [e.jsx("span", {
                            className: "font-semibold",
                            children: "Contato:"
                        }), " ", e.jsx("a", {
                            href: "tel:+5541987572286",
                            className: "underline",
                            children: "41 98757-2286"
                        })]
                    }), e.jsxs("p", {
                        children: [e.jsx("span", {
                            className: "font-semibold",
                            children: "Instagram:"
                        }), " ", e.jsx("a", {
                            href: M,
                            target: "_blank",
                            rel: "noopener noreferrer",
                            className: "underline",
                            children: "@gmontanhamotoboy"
                        })]
                    }), e.jsxs("p", {
                        children: [e.jsx("span", {
                            className: "font-semibold",
                            children: "Email:"
                        }), " ", e.jsx("a", {
                            href: "mailto:gmontanhamotoboy@gmail.com",
                            className: "underline",
                            children: "gmontanhamotoboy@gmail.com"
                        })]
                    })]
                })]
            })
        }), e.jsx("section", {
            className: "mx-auto max-w-6xl px-4 py-16",
            children: e.jsx("div", {
                className: "grid grid-cols-1 gap-8 md:grid-cols-2",
                children: [{
                    title: "Motoboy Curitiba",
                    subtitle: "O que entregar e coletar:",
                    items: ["Documentos e contratos", "Exames e laudos médicos", "Autopeças e ferramentas", "Chaves e objetos esquecidos", "Compras de e-commerce e delivery"],
                    bg: F
                }, {
                    title: "Motoboy Empresa",
                    subtitle: "O que entregar e coletar:",
                    items: ["Malotes entre filiais", "Notas fiscais e faturas", "Brindes e material de marketing", "Peças de reposição urgentes", "Documentação contábil e jurídica"],
                    bg: X
                }, {
                    title: "Viagens Longas",
                    items: ["Coleta e envio dedicado: O veículo fica exclusivo para a sua mercadoria, garantindo que não haverá paradas para outras entregas.", "Envio rápido: Ideal para urgências intermunicipais ou interestaduais, com saída imediata após a coleta e monitoramento do trajeto."],
                    bg: $
                }, {
                    title: "Aeroporto/Rodoviária",
                    items: ["Coleta em terminais: Retirada de encomendas de cargas aéreas (TECA) ou despachos em empresas de ônibus na rodoviária.", "Fluxo direto: Assim que o material é liberado no terminal, o portador segue diretamente para o destino final de entrega, minimizando o tempo de espera."],
                    bg: U
                }].map(t => e.jsxs("div", {
                    className: "reveal relative overflow-hidden rounded-xl border-l-4 border-yellow-400 bg-white p-6 shadow-sm",
                    children: [e.jsx("div", {
                        "aria-hidden": "true",
                        className: "pointer-events-none absolute inset-0 bg-center bg-no-repeat bg-contain opacity-10",
                        style: {
                            backgroundImage: `url(${t.bg})`
                        }
                    }), e.jsxs("div", {
                        className: "relative",
                        children: [e.jsx("h3", {
                            className: "mb-2 text-xl font-bold",
                            children: t.title
                        }), t.subtitle && e.jsx("p", {
                            className: "mb-3 font-medium text-neutral-700",
                            children: t.subtitle
                        }), e.jsx("ul", {
                            className: "space-y-2 text-neutral-700",
                            children: t.items.map(a => e.jsxs("li", {
                                className: "flex gap-2",
                                children: [e.jsx("span", {
                                    className: "text-yellow-500",
                                    children: "•"
                                }), e.jsx("span", {
                                    children: a
                                })]
                            }, a))
                        })]
                    })]
                }, t.title))
            })
        }), e.jsx(le, {}), e.jsx(ue, {}), e.jsxs("footer", {
            className: "bg-black py-6 text-center text-sm text-white",
            children: ["© ", new Date().getFullYear(), " Montanha Motoboy · CNPJ 66.451.613/0001-53"]
        }), e.jsx("a", {
            href: S,
            target: "_blank",
            rel: "noopener noreferrer",
            "aria-label": "WhatsApp",
            className: "fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg transition hover:scale-110",
            children: e.jsx("svg", {
                viewBox: "0 0 32 32",
                className: "h-7 w-7",
                fill: "currentColor",
                "aria-hidden": "true",
                children: e.jsx("path", {
                    d: "M19.11 17.205c-.372 0-1.088 1.39-1.518 1.39a.63.63 0 0 1-.315-.1c-.802-.402-1.504-.817-2.163-1.447-.545-.516-1.146-1.29-1.46-1.963a.426.426 0 0 1-.073-.215c0-.33.99-.945.99-1.49 0-.143-.73-2.09-.832-2.335-.143-.372-.214-.487-.6-.487-.187 0-.36-.043-.53-.043-.302 0-.53.115-.746.315-.688.645-1.032 1.318-1.06 2.264v.114c-.015.99.472 1.977 1.017 2.78 1.23 1.82 2.506 3.41 4.554 4.34.616.287 2.035.888 2.722.888.345 0 2.05-.515 2.05-1.49 0-.245-.057-.46-.158-.69-.286-.487-.916-.687-1.473-1.06-.245-.143-.51-.244-.76-.244zM15.84 28.214h-.013a13.16 13.16 0 0 1-6.295-1.602l-.45-.27-4.678 1.226 1.247-4.564-.293-.467a13.115 13.115 0 0 1-2.013-7.018c.003-7.244 5.9-13.14 13.157-13.14a13.063 13.063 0 0 1 9.298 3.857 13.082 13.082 0 0 1 3.85 9.298c-.003 7.245-5.9 13.142-13.156 13.142m11.157-24.293A15.65 15.65 0 0 0 15.84.001C7.142 0 .055 7.085.052 15.79a15.768 15.768 0 0 0 2.11 7.896L0 32l8.5-2.232a15.768 15.768 0 0 0 7.336 1.866h.006c8.697 0 15.785-7.087 15.79-15.79a15.69 15.69 0 0 0-4.63-11.165"
                })
            })
        }), e.jsx("a", {
            href: M,
            target: "_blank",
            rel: "noopener noreferrer",
            "aria-label": "Instagram",
            className: "fixed bottom-24 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full text-white shadow-lg transition hover:scale-110",
            style: {
                background: "linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)"
            },
            children: e.jsx("svg", {
                viewBox: "0 0 24 24",
                className: "h-7 w-7",
                fill: "currentColor",
                "aria-hidden": "true",
                children: e.jsx("path", {
                    d: "M12 2.2c3.2 0 3.584.012 4.85.07 1.17.054 1.805.249 2.227.415.56.217.96.477 1.382.896.419.42.679.819.896 1.381.164.422.36 1.057.413 2.227.058 1.265.07 1.645.07 4.85s-.012 3.585-.07 4.85c-.054 1.17-.249 1.805-.413 2.227-.217.56-.477.96-.896 1.382-.42.419-.82.679-1.381.896-.422.164-1.057.36-2.227.413-1.266.058-1.645.07-4.85.07s-3.585-.012-4.85-.07c-1.17-.054-1.805-.249-2.227-.413a3.81 3.81 0 0 1-1.382-.896 3.81 3.81 0 0 1-.896-1.381c-.165-.422-.36-1.057-.413-2.227-.058-1.265-.07-1.645-.07-4.85s.012-3.585.07-4.85c.054-1.17.249-1.805.413-2.227.217-.56.477-.96.896-1.382.42-.419.819-.679 1.381-.896.422-.164 1.057-.36 2.227-.413C8.416 2.212 8.796 2.2 12 2.2zm0-2.2C8.741 0 8.332.014 7.052.072 5.775.13 4.903.333 4.14.63a5.91 5.91 0 0 0-2.135 1.39A5.91 5.91 0 0 0 .63 4.14C.333 4.902.131 5.775.072 7.052.014 8.332 0 8.741 0 12s.014 3.668.072 4.948c.058 1.277.261 2.15.558 2.912.305.788.717 1.456 1.39 2.134a5.91 5.91 0 0 0 2.135 1.39c.762.297 1.635.5 2.912.558C8.332 23.986 8.741 24 12 24s3.668-.014 4.948-.072c1.277-.058 2.15-.261 2.912-.558a5.91 5.91 0 0 0 2.135-1.39 5.91 5.91 0 0 0 1.39-2.134c.297-.762.5-1.635.558-2.912.058-1.28.072-1.689.072-4.948s-.014-3.668-.072-4.948c-.058-1.277-.261-2.15-.558-2.912a5.91 5.91 0 0 0-1.39-2.135A5.91 5.91 0 0 0 19.86.63C19.097.333 18.225.131 16.948.072 15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z"
                })
            })
        })]
    })
}
export {
    be as component
};