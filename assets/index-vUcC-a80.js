function BS(n) {
    return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n
}
var Ic = {
        exports: {}
    },
    bl = {};
var om;

function HS() {
    if (om) return bl;
    om = 1;
    var n = Symbol.for("react.transitional.element"),
        i = Symbol.for("react.fragment");

    function s(u, o, f) {
        var d = null;
        if (f !== void 0 && (d = "" + f), o.key !== void 0 && (d = "" + o.key), "key" in o) {
            f = {};
            for (var h in o) h !== "key" && (f[h] = o[h])
        } else f = o;
        return o = f.ref, {
            $$typeof: n,
            type: u,
            key: d,
            ref: o !== void 0 ? o : null,
            props: f
        }
    }
    return bl.Fragment = i, bl.jsx = s, bl.jsxs = s, bl
}
var fm;

function qS() {
    return fm || (fm = 1, Ic.exports = HS()), Ic.exports
}
var Z = qS(),
    Wc = {
        exports: {}
    },
    ft = {};
var dm;

function YS() {
    if (dm) return ft;
    dm = 1;
    var n = Symbol.for("react.transitional.element"),
        i = Symbol.for("react.portal"),
        s = Symbol.for("react.fragment"),
        u = Symbol.for("react.strict_mode"),
        o = Symbol.for("react.profiler"),
        f = Symbol.for("react.consumer"),
        d = Symbol.for("react.context"),
        h = Symbol.for("react.forward_ref"),
        p = Symbol.for("react.suspense"),
        m = Symbol.for("react.memo"),
        v = Symbol.for("react.lazy"),
        g = Symbol.for("react.activity"),
        b = Symbol.iterator;

    function _(R) {
        return R === null || typeof R != "object" ? null : (R = b && R[b] || R["@@iterator"], typeof R == "function" ? R : null)
    }
    var A = {
            isMounted: function() {
                return !1
            },
            enqueueForceUpdate: function() {},
            enqueueReplaceState: function() {},
            enqueueSetState: function() {}
        },
        E = Object.assign,
        C = {};

    function x(R, Y, k) {
        this.props = R, this.context = Y, this.refs = C, this.updater = k || A
    }
    x.prototype.isReactComponent = {}, x.prototype.setState = function(R, Y) {
        if (typeof R != "object" && typeof R != "function" && R != null) throw Error("takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, R, Y, "setState")
    }, x.prototype.forceUpdate = function(R) {
        this.updater.enqueueForceUpdate(this, R, "forceUpdate")
    };

    function B() {}
    B.prototype = x.prototype;

    function H(R, Y, k) {
        this.props = R, this.context = Y, this.refs = C, this.updater = k || A
    }
    var K = H.prototype = new B;
    K.constructor = H, E(K, x.prototype), K.isPureReactComponent = !0;
    var $ = Array.isArray;

    function Q() {}
    var L = {
            H: null,
            A: null,
            T: null,
            S: null
        },
        F = Object.prototype.hasOwnProperty;

    function at(R, Y, k) {
        var W = k.ref;
        return {
            $$typeof: n,
            type: R,
            key: Y,
            ref: W !== void 0 ? W : null,
            props: k
        }
    }

    function rt(R, Y) {
        return at(R.type, Y, R.props)
    }

    function X(R) {
        return typeof R == "object" && R !== null && R.$$typeof === n
    }

    function V(R) {
        var Y = {
            "=": "=0",
            ":": "=2"
        };
        return "$" + R.replace(/[=:]/g, function(k) {
            return Y[k]
        })
    }
    var P = /\/+/g;

    function ct(R, Y) {
        return typeof R == "object" && R !== null && R.key != null ? V("" + R.key) : Y.toString(36)
    }

    function et(R) {
        switch (R.status) {
            case "fulfilled":
                return R.value;
            case "rejected":
                throw R.reason;
            default:
                switch (typeof R.status == "string" ? R.then(Q, Q) : (R.status = "pending", R.then(function(Y) {
                    R.status === "pending" && (R.status = "fulfilled", R.value = Y)
                }, function(Y) {
                    R.status === "pending" && (R.status = "rejected", R.reason = Y)
                })), R.status) {
                    case "fulfilled":
                        return R.value;
                    case "rejected":
                        throw R.reason
                }
        }
        throw R
    }

    function N(R, Y, k, W, ot) {
        var yt = typeof R;
        (yt === "undefined" || yt === "boolean") && (R = null);
        var lt = !1;
        if (R === null) lt = !0;
        else switch (yt) {
            case "bigint":
            case "string":
            case "number":
                lt = !0;
                break;
            case "object":
                switch (R.$$typeof) {
                    case n:
                    case i:
                        lt = !0;
                        break;
                    case v:
                        return lt = R._init, N(lt(R._payload), Y, k, W, ot)
                }
        }
        if (lt) return ot = ot(R), lt = W === "" ? "." + ct(R, 0) : W, $(ot) ? (k = "", lt != null && (k = lt.replace(P, "$&/") + "/"), N(ot, Y, k, "", function(Ke) {
            return Ke
        })) : ot != null && (X(ot) && (ot = rt(ot, k + (ot.key == null || R && R.key === ot.key ? "" : ("" + ot.key).replace(P, "$&/") + "/") + lt)), Y.push(ot)), 1;
        lt = 0;
        var At = W === "" ? "." : W + ":";
        if ($(R))
            for (var Nt = 0; Nt < R.length; Nt++) W = R[Nt], yt = At + ct(W, Nt), lt += N(W, Y, k, yt, ot);
        else if (Nt = _(R), typeof Nt == "function")
            for (R = Nt.call(R), Nt = 0; !(W = R.next()).done;) W = W.value, yt = At + ct(W, Nt++), lt += N(W, Y, k, yt, ot);
        else if (yt === "object") {
            if (typeof R.then == "function") return N(et(R), Y, k, W, ot);
            throw Y = String(R), Error("Objects are not valid as a React child (found: " + (Y === "[object Object]" ? "object with keys {" + Object.keys(R).join(", ") + "}" : Y) + "). If you meant to render a collection of children, use an array instead.")
        }
        return lt
    }

    function J(R, Y, k) {
        if (R == null) return R;
        var W = [],
            ot = 0;
        return N(R, W, "", "", function(yt) {
            return Y.call(k, yt, ot++)
        }), W
    }

    function it(R) {
        if (R._status === -1) {
            var Y = R._result;
            Y = Y(), Y.then(function(k) {
                (R._status === 0 || R._status === -1) && (R._status = 1, R._result = k)
            }, function(k) {
                (R._status === 0 || R._status === -1) && (R._status = 2, R._result = k)
            }), R._status === -1 && (R._status = 0, R._result = Y)
        }
        if (R._status === 1) return R._result.default;
        throw R._result
    }
    var Tt = typeof reportError == "function" ? reportError : function(R) {
            if (typeof window == "object" && typeof window.ErrorEvent == "function") {
                var Y = new window.ErrorEvent("error", {
                    bubbles: !0,
                    cancelable: !0,
                    message: typeof R == "object" && R !== null && typeof R.message == "string" ? String(R.message) : String(R),
                    error: R
                });
                if (!window.dispatchEvent(Y)) return
            } else if (typeof process == "object" && typeof process.emit == "function") {
                process.emit("uncaughtException", R);
                return
            }
            console.error(R)
        },
        gt = {
            map: J,
            forEach: function(R, Y, k) {
                J(R, function() {
                    Y.apply(this, arguments)
                }, k)
            },
            count: function(R) {
                var Y = 0;
                return J(R, function() {
                    Y++
                }), Y
            },
            toArray: function(R) {
                return J(R, function(Y) {
                    return Y
                }) || []
            },
            only: function(R) {
                if (!X(R)) throw Error("React.Children.only expected to receive a single React element child.");
                return R
            }
        };
    return ft.Activity = g, ft.Children = gt, ft.Component = x, ft.Fragment = s, ft.Profiler = o, ft.PureComponent = H, ft.StrictMode = u, ft.Suspense = p, ft.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = L, ft.__COMPILER_RUNTIME = {
        __proto__: null,
        c: function(R) {
            return L.H.useMemoCache(R)
        }
    }, ft.cache = function(R) {
        return function() {
            return R.apply(null, arguments)
        }
    }, ft.cacheSignal = function() {
        return null
    }, ft.cloneElement = function(R, Y, k) {
        if (R == null) throw Error("The argument must be a React element, but you passed " + R + ".");
        var W = E({}, R.props),
            ot = R.key;
        if (Y != null)
            for (yt in Y.key !== void 0 && (ot = "" + Y.key), Y) !F.call(Y, yt) || yt === "key" || yt === "__self" || yt === "__source" || yt === "ref" && Y.ref === void 0 || (W[yt] = Y[yt]);
        var yt = arguments.length - 2;
        if (yt === 1) W.children = k;
        else if (1 < yt) {
            for (var lt = Array(yt), At = 0; At < yt; At++) lt[At] = arguments[At + 2];
            W.children = lt
        }
        return at(R.type, ot, W)
    }, ft.createContext = function(R) {
        return R = {
            $$typeof: d,
            _currentValue: R,
            _currentValue2: R,
            _threadCount: 0,
            Provider: null,
            Consumer: null
        }, R.Provider = R, R.Consumer = {
            $$typeof: f,
            _context: R
        }, R
    }, ft.createElement = function(R, Y, k) {
        var W, ot = {},
            yt = null;
        if (Y != null)
            for (W in Y.key !== void 0 && (yt = "" + Y.key), Y) F.call(Y, W) && W !== "key" && W !== "__self" && W !== "__source" && (ot[W] = Y[W]);
        var lt = arguments.length - 2;
        if (lt === 1) ot.children = k;
        else if (1 < lt) {
            for (var At = Array(lt), Nt = 0; Nt < lt; Nt++) At[Nt] = arguments[Nt + 2];
            ot.children = At
        }
        if (R && R.defaultProps)
            for (W in lt = R.defaultProps, lt) ot[W] === void 0 && (ot[W] = lt[W]);
        return at(R, yt, ot)
    }, ft.createRef = function() {
        return {
            current: null
        }
    }, ft.forwardRef = function(R) {
        return {
            $$typeof: h,
            render: R
        }
    }, ft.isValidElement = X, ft.lazy = function(R) {
        return {
            $$typeof: v,
            _payload: {
                _status: -1,
                _result: R
            },
            _init: it
        }
    }, ft.memo = function(R, Y) {
        return {
            $$typeof: m,
            type: R,
            compare: Y === void 0 ? null : Y
        }
    }, ft.startTransition = function(R) {
        var Y = L.T,
            k = {};
        L.T = k;
        try {
            var W = R(),
                ot = L.S;
            ot !== null && ot(k, W), typeof W == "object" && W !== null && typeof W.then == "function" && W.then(Q, Tt)
        } catch (yt) {
            Tt(yt)
        } finally {
            Y !== null && k.types !== null && (Y.types = k.types), L.T = Y
        }
    }, ft.unstable_useCacheRefresh = function() {
        return L.H.useCacheRefresh()
    }, ft.use = function(R) {
        return L.H.use(R)
    }, ft.useActionState = function(R, Y, k) {
        return L.H.useActionState(R, Y, k)
    }, ft.useCallback = function(R, Y) {
        return L.H.useCallback(R, Y)
    }, ft.useContext = function(R) {
        return L.H.useContext(R)
    }, ft.useDebugValue = function() {}, ft.useDeferredValue = function(R, Y) {
        return L.H.useDeferredValue(R, Y)
    }, ft.useEffect = function(R, Y) {
        return L.H.useEffect(R, Y)
    }, ft.useEffectEvent = function(R) {
        return L.H.useEffectEvent(R)
    }, ft.useId = function() {
        return L.H.useId()
    }, ft.useImperativeHandle = function(R, Y, k) {
        return L.H.useImperativeHandle(R, Y, k)
    }, ft.useInsertionEffect = function(R, Y) {
        return L.H.useInsertionEffect(R, Y)
    }, ft.useLayoutEffect = function(R, Y) {
        return L.H.useLayoutEffect(R, Y)
    }, ft.useMemo = function(R, Y) {
        return L.H.useMemo(R, Y)
    }, ft.useOptimistic = function(R, Y) {
        return L.H.useOptimistic(R, Y)
    }, ft.useReducer = function(R, Y, k) {
        return L.H.useReducer(R, Y, k)
    }, ft.useRef = function(R) {
        return L.H.useRef(R)
    }, ft.useState = function(R) {
        return L.H.useState(R)
    }, ft.useSyncExternalStore = function(R, Y, k) {
        return L.H.useSyncExternalStore(R, Y, k)
    }, ft.useTransition = function() {
        return L.H.useTransition()
    }, ft.version = "19.2.5", ft
}
var hm;

function Hl() {
    return hm || (hm = 1, Wc.exports = YS()), Wc.exports
}
var ut = Hl();
const Ou = BS(ut);
var $c = {
        exports: {}
    },
    _l = {},
    to = {
        exports: {}
    },
    eo = {};
var ym;

function GS() {
    return ym || (ym = 1, (function(n) {
        function i(N, J) {
            var it = N.length;
            N.push(J);
            t: for (; 0 < it;) {
                var Tt = it - 1 >>> 1,
                    gt = N[Tt];
                if (0 < o(gt, J)) N[Tt] = J, N[it] = gt, it = Tt;
                else break t
            }
        }

        function s(N) {
            return N.length === 0 ? null : N[0]
        }

        function u(N) {
            if (N.length === 0) return null;
            var J = N[0],
                it = N.pop();
            if (it !== J) {
                N[0] = it;
                t: for (var Tt = 0, gt = N.length, R = gt >>> 1; Tt < R;) {
                    var Y = 2 * (Tt + 1) - 1,
                        k = N[Y],
                        W = Y + 1,
                        ot = N[W];
                    if (0 > o(k, it)) W < gt && 0 > o(ot, k) ? (N[Tt] = ot, N[W] = it, Tt = W) : (N[Tt] = k, N[Y] = it, Tt = Y);
                    else if (W < gt && 0 > o(ot, it)) N[Tt] = ot, N[W] = it, Tt = W;
                    else break t
                }
            }
            return J
        }

        function o(N, J) {
            var it = N.sortIndex - J.sortIndex;
            return it !== 0 ? it : N.id - J.id
        }
        if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
            var f = performance;
            n.unstable_now = function() {
                return f.now()
            }
        } else {
            var d = Date,
                h = d.now();
            n.unstable_now = function() {
                return d.now() - h
            }
        }
        var p = [],
            m = [],
            v = 1,
            g = null,
            b = 3,
            _ = !1,
            A = !1,
            E = !1,
            C = !1,
            x = typeof setTimeout == "function" ? setTimeout : null,
            B = typeof clearTimeout == "function" ? clearTimeout : null,
            H = typeof setImmediate < "u" ? setImmediate : null;

        function K(N) {
            for (var J = s(m); J !== null;) {
                if (J.callback === null) u(m);
                else if (J.startTime <= N) u(m), J.sortIndex = J.expirationTime, i(p, J);
                else break;
                J = s(m)
            }
        }

        function $(N) {
            if (E = !1, K(N), !A)
                if (s(p) !== null) A = !0, Q || (Q = !0, V());
                else {
                    var J = s(m);
                    J !== null && et($, J.startTime - N)
                }
        }
        var Q = !1,
            L = -1,
            F = 5,
            at = -1;

        function rt() {
            return C ? !0 : !(n.unstable_now() - at < F)
        }

        function X() {
            if (C = !1, Q) {
                var N = n.unstable_now();
                at = N;
                var J = !0;
                try {
                    t: {
                        A = !1,
                        E && (E = !1, B(L), L = -1),
                        _ = !0;
                        var it = b;
                        try {
                            e: {
                                for (K(N), g = s(p); g !== null && !(g.expirationTime > N && rt());) {
                                    var Tt = g.callback;
                                    if (typeof Tt == "function") {
                                        g.callback = null, b = g.priorityLevel;
                                        var gt = Tt(g.expirationTime <= N);
                                        if (N = n.unstable_now(), typeof gt == "function") {
                                            g.callback = gt, K(N), J = !0;
                                            break e
                                        }
                                        g === s(p) && u(p), K(N)
                                    } else u(p);
                                    g = s(p)
                                }
                                if (g !== null) J = !0;
                                else {
                                    var R = s(m);
                                    R !== null && et($, R.startTime - N), J = !1
                                }
                            }
                            break t
                        }
                        finally {
                            g = null, b = it, _ = !1
                        }
                        J = void 0
                    }
                }
                finally {
                    J ? V() : Q = !1
                }
            }
        }
        var V;
        if (typeof H == "function") V = function() {
            H(X)
        };
        else if (typeof MessageChannel < "u") {
            var P = new MessageChannel,
                ct = P.port2;
            P.port1.onmessage = X, V = function() {
                ct.postMessage(null)
            }
        } else V = function() {
            x(X, 0)
        };

        function et(N, J) {
            L = x(function() {
                N(n.unstable_now())
            }, J)
        }
        n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(N) {
            N.callback = null
        }, n.unstable_forceFrameRate = function(N) {
            0 > N || 125 < N ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : F = 0 < N ? Math.floor(1e3 / N) : 5
        }, n.unstable_getCurrentPriorityLevel = function() {
            return b
        }, n.unstable_next = function(N) {
            switch (b) {
                case 1:
                case 2:
                case 3:
                    var J = 3;
                    break;
                default:
                    J = b
            }
            var it = b;
            b = J;
            try {
                return N()
            } finally {
                b = it
            }
        }, n.unstable_requestPaint = function() {
            C = !0
        }, n.unstable_runWithPriority = function(N, J) {
            switch (N) {
                case 1:
                case 2:
                case 3:
                case 4:
                case 5:
                    break;
                default:
                    N = 3
            }
            var it = b;
            b = N;
            try {
                return J()
            } finally {
                b = it
            }
        }, n.unstable_scheduleCallback = function(N, J, it) {
            var Tt = n.unstable_now();
            switch (typeof it == "object" && it !== null ? (it = it.delay, it = typeof it == "number" && 0 < it ? Tt + it : Tt) : it = Tt, N) {
                case 1:
                    var gt = -1;
                    break;
                case 2:
                    gt = 250;
                    break;
                case 5:
                    gt = 1073741823;
                    break;
                case 4:
                    gt = 1e4;
                    break;
                default:
                    gt = 5e3
            }
            return gt = it + gt, N = {
                id: v++,
                callback: J,
                priorityLevel: N,
                startTime: it,
                expirationTime: gt,
                sortIndex: -1
            }, it > Tt ? (N.sortIndex = it, i(m, N), s(p) === null && N === s(m) && (E ? (B(L), L = -1) : E = !0, et($, it - Tt))) : (N.sortIndex = gt, i(p, N), A || _ || (A = !0, Q || (Q = !0, V()))), N
        }, n.unstable_shouldYield = rt, n.unstable_wrapCallback = function(N) {
            var J = b;
            return function() {
                var it = b;
                b = J;
                try {
                    return N.apply(this, arguments)
                } finally {
                    b = it
                }
            }
        }
    })(eo)), eo
}
var mm;

function QS() {
    return mm || (mm = 1, to.exports = GS()), to.exports
}
var no = {
        exports: {}
    },
    ae = {};
var pm;

function VS() {
    if (pm) return ae;
    pm = 1;
    var n = Hl();

    function i(p) {
        var m = "https://react.dev/errors/" + p;
        if (1 < arguments.length) {
            m += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var v = 2; v < arguments.length; v++) m += "&args[]=" + encodeURIComponent(arguments[v])
        }
        return "Minified React error #" + p + "; visit " + m + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function s() {}
    var u = {
            d: {
                f: s,
                r: function() {
                    throw Error(i(522))
                },
                D: s,
                C: s,
                L: s,
                m: s,
                X: s,
                S: s,
                M: s
            },
            p: 0,
            findDOMNode: null
        },
        o = Symbol.for("react.portal");

    function f(p, m, v) {
        var g = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
        return {
            $$typeof: o,
            key: g == null ? null : "" + g,
            children: p,
            containerInfo: m,
            implementation: v
        }
    }
    var d = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;

    function h(p, m) {
        if (p === "font") return "";
        if (typeof m == "string") return m === "use-credentials" ? m : ""
    }
    return ae.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = u, ae.createPortal = function(p, m) {
        var v = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
        if (!m || m.nodeType !== 1 && m.nodeType !== 9 && m.nodeType !== 11) throw Error(i(299));
        return f(p, m, null, v)
    }, ae.flushSync = function(p) {
        var m = d.T,
            v = u.p;
        try {
            if (d.T = null, u.p = 2, p) return p()
        } finally {
            d.T = m, u.p = v, u.d.f()
        }
    }, ae.preconnect = function(p, m) {
        typeof p == "string" && (m ? (m = m.crossOrigin, m = typeof m == "string" ? m === "use-credentials" ? m : "" : void 0) : m = null, u.d.C(p, m))
    }, ae.prefetchDNS = function(p) {
        typeof p == "string" && u.d.D(p)
    }, ae.preinit = function(p, m) {
        if (typeof p == "string" && m && typeof m.as == "string") {
            var v = m.as,
                g = h(v, m.crossOrigin),
                b = typeof m.integrity == "string" ? m.integrity : void 0,
                _ = typeof m.fetchPriority == "string" ? m.fetchPriority : void 0;
            v === "style" ? u.d.S(p, typeof m.precedence == "string" ? m.precedence : void 0, {
                crossOrigin: g,
                integrity: b,
                fetchPriority: _
            }) : v === "script" && u.d.X(p, {
                crossOrigin: g,
                integrity: b,
                fetchPriority: _,
                nonce: typeof m.nonce == "string" ? m.nonce : void 0
            })
        }
    }, ae.preinitModule = function(p, m) {
        if (typeof p == "string")
            if (typeof m == "object" && m !== null) {
                if (m.as == null || m.as === "script") {
                    var v = h(m.as, m.crossOrigin);
                    u.d.M(p, {
                        crossOrigin: v,
                        integrity: typeof m.integrity == "string" ? m.integrity : void 0,
                        nonce: typeof m.nonce == "string" ? m.nonce : void 0
                    })
                }
            } else m == null && u.d.M(p)
    }, ae.preload = function(p, m) {
        if (typeof p == "string" && typeof m == "object" && m !== null && typeof m.as == "string") {
            var v = m.as,
                g = h(v, m.crossOrigin);
            u.d.L(p, v, {
                crossOrigin: g,
                integrity: typeof m.integrity == "string" ? m.integrity : void 0,
                nonce: typeof m.nonce == "string" ? m.nonce : void 0,
                type: typeof m.type == "string" ? m.type : void 0,
                fetchPriority: typeof m.fetchPriority == "string" ? m.fetchPriority : void 0,
                referrerPolicy: typeof m.referrerPolicy == "string" ? m.referrerPolicy : void 0,
                imageSrcSet: typeof m.imageSrcSet == "string" ? m.imageSrcSet : void 0,
                imageSizes: typeof m.imageSizes == "string" ? m.imageSizes : void 0,
                media: typeof m.media == "string" ? m.media : void 0
            })
        }
    }, ae.preloadModule = function(p, m) {
        if (typeof p == "string")
            if (m) {
                var v = h(m.as, m.crossOrigin);
                u.d.m(p, {
                    as: typeof m.as == "string" && m.as !== "script" ? m.as : void 0,
                    crossOrigin: v,
                    integrity: typeof m.integrity == "string" ? m.integrity : void 0
                })
            } else u.d.m(p)
    }, ae.requestFormReset = function(p) {
        u.d.r(p)
    }, ae.unstable_batchedUpdates = function(p, m) {
        return p(m)
    }, ae.useFormState = function(p, m, v) {
        return d.H.useFormState(p, m, v)
    }, ae.useFormStatus = function() {
        return d.H.useHostTransitionStatus()
    }, ae.version = "19.2.5", ae
}
var gm;

function XS() {
    if (gm) return no.exports;
    gm = 1;

    function n() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
        } catch (i) {
            console.error(i)
        }
    }
    return n(), no.exports = VS(), no.exports
}
var vm;

function KS() {
    if (vm) return _l;
    vm = 1;
    var n = QS(),
        i = Hl(),
        s = XS();

    function u(t) {
        var e = "https://react.dev/errors/" + t;
        if (1 < arguments.length) {
            e += "?args[]=" + encodeURIComponent(arguments[1]);
            for (var a = 2; a < arguments.length; a++) e += "&args[]=" + encodeURIComponent(arguments[a])
        }
        return "Minified React error #" + t + "; visit " + e + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    }

    function o(t) {
        return !(!t || t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11)
    }

    function f(t) {
        var e = t,
            a = t;
        if (t.alternate)
            for (; e.return;) e = e.return;
        else {
            t = e;
            do e = t, (e.flags & 4098) !== 0 && (a = e.return), t = e.return; while (t)
        }
        return e.tag === 3 ? a : null
    }

    function d(t) {
        if (t.tag === 13) {
            var e = t.memoizedState;
            if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated
        }
        return null
    }

    function h(t) {
        if (t.tag === 31) {
            var e = t.memoizedState;
            if (e === null && (t = t.alternate, t !== null && (e = t.memoizedState)), e !== null) return e.dehydrated
        }
        return null
    }

    function p(t) {
        if (f(t) !== t) throw Error(u(188))
    }

    function m(t) {
        var e = t.alternate;
        if (!e) {
            if (e = f(t), e === null) throw Error(u(188));
            return e !== t ? null : t
        }
        for (var a = t, l = e;;) {
            var r = a.return;
            if (r === null) break;
            var c = r.alternate;
            if (c === null) {
                if (l = r.return, l !== null) {
                    a = l;
                    continue
                }
                break
            }
            if (r.child === c.child) {
                for (c = r.child; c;) {
                    if (c === a) return p(r), t;
                    if (c === l) return p(r), e;
                    c = c.sibling
                }
                throw Error(u(188))
            }
            if (a.return !== l.return) a = r, l = c;
            else {
                for (var y = !1, S = r.child; S;) {
                    if (S === a) {
                        y = !0, a = r, l = c;
                        break
                    }
                    if (S === l) {
                        y = !0, l = r, a = c;
                        break
                    }
                    S = S.sibling
                }
                if (!y) {
                    for (S = c.child; S;) {
                        if (S === a) {
                            y = !0, a = c, l = r;
                            break
                        }
                        if (S === l) {
                            y = !0, l = c, a = r;
                            break
                        }
                        S = S.sibling
                    }
                    if (!y) throw Error(u(189))
                }
            }
            if (a.alternate !== l) throw Error(u(190))
        }
        if (a.tag !== 3) throw Error(u(188));
        return a.stateNode.current === a ? t : e
    }

    function v(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6) return t;
        for (t = t.child; t !== null;) {
            if (e = v(t), e !== null) return e;
            t = t.sibling
        }
        return null
    }
    var g = Object.assign,
        b = Symbol.for("react.element"),
        _ = Symbol.for("react.transitional.element"),
        A = Symbol.for("react.portal"),
        E = Symbol.for("react.fragment"),
        C = Symbol.for("react.strict_mode"),
        x = Symbol.for("react.profiler"),
        B = Symbol.for("react.consumer"),
        H = Symbol.for("react.context"),
        K = Symbol.for("react.forward_ref"),
        $ = Symbol.for("react.suspense"),
        Q = Symbol.for("react.suspense_list"),
        L = Symbol.for("react.memo"),
        F = Symbol.for("react.lazy"),
        at = Symbol.for("react.activity"),
        rt = Symbol.for("react.memo_cache_sentinel"),
        X = Symbol.iterator;

    function V(t) {
        return t === null || typeof t != "object" ? null : (t = X && t[X] || t["@@iterator"], typeof t == "function" ? t : null)
    }
    var P = Symbol.for("react.client.reference");

    function ct(t) {
        if (t == null) return null;
        if (typeof t == "function") return t.$$typeof === P ? null : t.displayName || t.name || null;
        if (typeof t == "string") return t;
        switch (t) {
            case E:
                return "Fragment";
            case x:
                return "Profiler";
            case C:
                return "StrictMode";
            case $:
                return "Suspense";
            case Q:
                return "SuspenseList";
            case at:
                return "Activity"
        }
        if (typeof t == "object") switch (t.$$typeof) {
            case A:
                return "Portal";
            case H:
                return t.displayName || "Context";
            case B:
                return (t._context.displayName || "Context") + ".Consumer";
            case K:
                var e = t.render;
                return t = t.displayName, t || (t = e.displayName || e.name || "", t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef"), t;
            case L:
                return e = t.displayName || null, e !== null ? e : ct(t.type) || "Memo";
            case F:
                e = t._payload, t = t._init;
                try {
                    return ct(t(e))
                } catch {}
        }
        return null
    }
    var et = Array.isArray,
        N = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        J = s.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,
        it = {
            pending: !1,
            data: null,
            method: null,
            action: null
        },
        Tt = [],
        gt = -1;

    function R(t) {
        return {
            current: t
        }
    }

    function Y(t) {
        0 > gt || (t.current = Tt[gt], Tt[gt] = null, gt--)
    }

    function k(t, e) {
        gt++, Tt[gt] = t.current, t.current = e
    }
    var W = R(null),
        ot = R(null),
        yt = R(null),
        lt = R(null);

    function At(t, e) {
        switch (k(yt, e), k(ot, t), k(W, null), e.nodeType) {
            case 9:
            case 11:
                t = (t = e.documentElement) && (t = t.namespaceURI) ? Ny(t) : 0;
                break;
            default:
                if (t = e.tagName, e = e.namespaceURI) e = Ny(e), t = Ly(e, t);
                else switch (t) {
                    case "svg":
                        t = 1;
                        break;
                    case "math":
                        t = 2;
                        break;
                    default:
                        t = 0
                }
        }
        Y(W), k(W, t)
    }

    function Nt() {
        Y(W), Y(ot), Y(yt)
    }

    function Ke(t) {
        t.memoizedState !== null && k(lt, t);
        var e = W.current,
            a = Ly(e, t.type);
        e !== a && (k(ot, t), k(W, a))
    }

    function oa(t) {
        ot.current === t && (Y(W), Y(ot)), lt.current === t && (Y(lt), pl._currentValue = it)
    }
    var en, cf;

    function fa(t) {
        if (en === void 0) try {
            throw Error()
        } catch (a) {
            var e = a.stack.trim().match(/\n( *(at )?)/);
            en = e && e[1] || "", cf = -1 < a.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < a.stack.indexOf("@") ? "@unknown:0:0" : ""
        }
        return `
` + en + t + cf
    }
    var Lu = !1;

    function Uu(t, e) {
        if (!t || Lu) return "";
        Lu = !0;
        var a = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
            var l = {
                DetermineComponentFrameRoot: function() {
                    try {
                        if (e) {
                            var G = function() {
                                throw Error()
                            };
                            if (Object.defineProperty(G.prototype, "props", {
                                    set: function() {
                                        throw Error()
                                    }
                                }), typeof Reflect == "object" && Reflect.construct) {
                                try {
                                    Reflect.construct(G, [])
                                } catch (U) {
                                    var D = U
                                }
                                Reflect.construct(t, [], G)
                            } else {
                                try {
                                    G.call()
                                } catch (U) {
                                    D = U
                                }
                                t.call(G.prototype)
                            }
                        } else {
                            try {
                                throw Error()
                            } catch (U) {
                                D = U
                            }(G = t()) && typeof G.catch == "function" && G.catch(function() {})
                        }
                    } catch (U) {
                        if (U && D && typeof U.stack == "string") return [U.stack, D.stack]
                    }
                    return [null, null]
                }
            };
            l.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
            var r = Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot, "name");
            r && r.configurable && Object.defineProperty(l.DetermineComponentFrameRoot, "name", {
                value: "DetermineComponentFrameRoot"
            });
            var c = l.DetermineComponentFrameRoot(),
                y = c[0],
                S = c[1];
            if (y && S) {
                var T = y.split(`
`),
                    z = S.split(`
`);
                for (r = l = 0; l < T.length && !T[l].includes("DetermineComponentFrameRoot");) l++;
                for (; r < z.length && !z[r].includes("DetermineComponentFrameRoot");) r++;
                if (l === T.length || r === z.length)
                    for (l = T.length - 1, r = z.length - 1; 1 <= l && 0 <= r && T[l] !== z[r];) r--;
                for (; 1 <= l && 0 <= r; l--, r--)
                    if (T[l] !== z[r]) {
                        if (l !== 1 || r !== 1)
                            do
                                if (l--, r--, 0 > r || T[l] !== z[r]) {
                                    var j = `
` + T[l].replace(" at new ", " at ");
                                    return t.displayName && j.includes("<anonymous>") && (j = j.replace("<anonymous>", t.displayName)), j
                                }
                        while (1 <= l && 0 <= r);
                        break
                    }
            }
        } finally {
            Lu = !1, Error.prepareStackTrace = a
        }
        return (a = t ? t.displayName || t.name : "") ? fa(a) : ""
    }

    function y0(t, e) {
        switch (t.tag) {
            case 26:
            case 27:
            case 5:
                return fa(t.type);
            case 16:
                return fa("Lazy");
            case 13:
                return t.child !== e && e !== null ? fa("Suspense Fallback") : fa("Suspense");
            case 19:
                return fa("SuspenseList");
            case 0:
            case 15:
                return Uu(t.type, !1);
            case 11:
                return Uu(t.type.render, !1);
            case 1:
                return Uu(t.type, !0);
            case 31:
                return fa("Activity");
            default:
                return ""
        }
    }

    function of (t) {
        try {
            var e = "",
                a = null;
            do e += y0(t, a), a = t, t = t.return; while (t);
            return e
        } catch (l) {
            return `
Error generating stack: ` + l.message + `
` + l.stack
        }
    }
    var ju = Object.prototype.hasOwnProperty,
        Bu = n.unstable_scheduleCallback,
        Hu = n.unstable_cancelCallback,
        m0 = n.unstable_shouldYield,
        p0 = n.unstable_requestPaint,
        pe = n.unstable_now,
        g0 = n.unstable_getCurrentPriorityLevel,
        ff = n.unstable_ImmediatePriority,
        df = n.unstable_UserBlockingPriority,
        Yl = n.unstable_NormalPriority,
        v0 = n.unstable_LowPriority,
        hf = n.unstable_IdlePriority,
        S0 = n.log,
        b0 = n.unstable_setDisableYieldValue,
        Mi = null,
        ge = null;

    function Dn(t) {
        if (typeof S0 == "function" && b0(t), ge && typeof ge.setStrictMode == "function") try {
            ge.setStrictMode(Mi, t)
        } catch {}
    }
    var ve = Math.clz32 ? Math.clz32 : T0,
        _0 = Math.log,
        E0 = Math.LN2;

    function T0(t) {
        return t >>>= 0, t === 0 ? 32 : 31 - (_0(t) / E0 | 0) | 0
    }
    var Gl = 256,
        Ql = 262144,
        Vl = 4194304;

    function da(t) {
        var e = t & 42;
        if (e !== 0) return e;
        switch (t & -t) {
            case 1:
                return 1;
            case 2:
                return 2;
            case 4:
                return 4;
            case 8:
                return 8;
            case 16:
                return 16;
            case 32:
                return 32;
            case 64:
                return 64;
            case 128:
                return 128;
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
                return t & 261888;
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return t & 3932160;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                return t & 62914560;
            case 67108864:
                return 67108864;
            case 134217728:
                return 134217728;
            case 268435456:
                return 268435456;
            case 536870912:
                return 536870912;
            case 1073741824:
                return 0;
            default:
                return t
        }
    }

    function Xl(t, e, a) {
        var l = t.pendingLanes;
        if (l === 0) return 0;
        var r = 0,
            c = t.suspendedLanes,
            y = t.pingedLanes;
        t = t.warmLanes;
        var S = l & 134217727;
        return S !== 0 ? (l = S & ~c, l !== 0 ? r = da(l) : (y &= S, y !== 0 ? r = da(y) : a || (a = S & ~t, a !== 0 && (r = da(a))))) : (S = l & ~c, S !== 0 ? r = da(S) : y !== 0 ? r = da(y) : a || (a = l & ~t, a !== 0 && (r = da(a)))), r === 0 ? 0 : e !== 0 && e !== r && (e & c) === 0 && (c = r & -r, a = e & -e, c >= a || c === 32 && (a & 4194048) !== 0) ? e : r
    }

    function zi(t, e) {
        return (t.pendingLanes & ~(t.suspendedLanes & ~t.pingedLanes) & e) === 0
    }

    function A0(t, e) {
        switch (t) {
            case 1:
            case 2:
            case 4:
            case 8:
            case 64:
                return e + 250;
            case 16:
            case 32:
            case 128:
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
                return e + 5e3;
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                return -1;
            case 67108864:
            case 134217728:
            case 268435456:
            case 536870912:
            case 1073741824:
                return -1;
            default:
                return -1
        }
    }

    function yf() {
        var t = Vl;
        return Vl <<= 1, (Vl & 62914560) === 0 && (Vl = 4194304), t
    }

    function qu(t) {
        for (var e = [], a = 0; 31 > a; a++) e.push(t);
        return e
    }

    function Ci(t, e) {
        t.pendingLanes |= e, e !== 268435456 && (t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0)
    }

    function O0(t, e, a, l, r, c) {
        var y = t.pendingLanes;
        t.pendingLanes = a, t.suspendedLanes = 0, t.pingedLanes = 0, t.warmLanes = 0, t.expiredLanes &= a, t.entangledLanes &= a, t.errorRecoveryDisabledLanes &= a, t.shellSuspendCounter = 0;
        var S = t.entanglements,
            T = t.expirationTimes,
            z = t.hiddenUpdates;
        for (a = y & ~a; 0 < a;) {
            var j = 31 - ve(a),
                G = 1 << j;
            S[j] = 0, T[j] = -1;
            var D = z[j];
            if (D !== null)
                for (z[j] = null, j = 0; j < D.length; j++) {
                    var U = D[j];
                    U !== null && (U.lane &= -536870913)
                }
            a &= ~G
        }
        l !== 0 && mf(t, l, 0), c !== 0 && r === 0 && t.tag !== 0 && (t.suspendedLanes |= c & ~(y & ~e))
    }

    function mf(t, e, a) {
        t.pendingLanes |= e, t.suspendedLanes &= ~e;
        var l = 31 - ve(e);
        t.entangledLanes |= e, t.entanglements[l] = t.entanglements[l] | 1073741824 | a & 261930
    }

    function pf(t, e) {
        var a = t.entangledLanes |= e;
        for (t = t.entanglements; a;) {
            var l = 31 - ve(a),
                r = 1 << l;
            r & e | t[l] & e && (t[l] |= e), a &= ~r
        }
    }

    function gf(t, e) {
        var a = e & -e;
        return a = (a & 42) !== 0 ? 1 : Yu(a), (a & (t.suspendedLanes | e)) !== 0 ? 0 : a
    }

    function Yu(t) {
        switch (t) {
            case 2:
                t = 1;
                break;
            case 8:
                t = 4;
                break;
            case 32:
                t = 16;
                break;
            case 256:
            case 512:
            case 1024:
            case 2048:
            case 4096:
            case 8192:
            case 16384:
            case 32768:
            case 65536:
            case 131072:
            case 262144:
            case 524288:
            case 1048576:
            case 2097152:
            case 4194304:
            case 8388608:
            case 16777216:
            case 33554432:
                t = 128;
                break;
            case 268435456:
                t = 134217728;
                break;
            default:
                t = 0
        }
        return t
    }

    function Gu(t) {
        return t &= -t, 2 < t ? 8 < t ? (t & 134217727) !== 0 ? 32 : 268435456 : 8 : 2
    }

    function vf() {
        var t = J.p;
        return t !== 0 ? t : (t = window.event, t === void 0 ? 32 : am(t.type))
    }

    function Sf(t, e) {
        var a = J.p;
        try {
            return J.p = t, e()
        } finally {
            J.p = a
        }
    }
    var xn = Math.random().toString(36).slice(2),
        It = "__reactFiber$" + xn,
        ce = "__reactProps$" + xn,
        Ua = "__reactContainer$" + xn,
        Qu = "__reactEvents$" + xn,
        R0 = "__reactListeners$" + xn,
        w0 = "__reactHandles$" + xn,
        bf = "__reactResources$" + xn,
        Di = "__reactMarker$" + xn;

    function Vu(t) {
        delete t[It], delete t[ce], delete t[Qu], delete t[R0], delete t[w0]
    }

    function ja(t) {
        var e = t[It];
        if (e) return e;
        for (var a = t.parentNode; a;) {
            if (e = a[Ua] || a[It]) {
                if (a = e.alternate, e.child !== null || a !== null && a.child !== null)
                    for (t = Gy(t); t !== null;) {
                        if (a = t[It]) return a;
                        t = Gy(t)
                    }
                return e
            }
            t = a, a = t.parentNode
        }
        return null
    }

    function Ba(t) {
        if (t = t[It] || t[Ua]) {
            var e = t.tag;
            if (e === 5 || e === 6 || e === 13 || e === 31 || e === 26 || e === 27 || e === 3) return t
        }
        return null
    }

    function xi(t) {
        var e = t.tag;
        if (e === 5 || e === 26 || e === 27 || e === 6) return t.stateNode;
        throw Error(u(33))
    }

    function Ha(t) {
        var e = t[bf];
        return e || (e = t[bf] = {
            hoistableStyles: new Map,
            hoistableScripts: new Map
        }), e
    }

    function Jt(t) {
        t[Di] = !0
    }
    var _f = new Set,
        Ef = {};

    function ha(t, e) {
        qa(t, e), qa(t + "Capture", e)
    }

    function qa(t, e) {
        for (Ef[t] = e, t = 0; t < e.length; t++) _f.add(e[t])
    }
    var M0 = RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),
        Tf = {},
        Af = {};

    function z0(t) {
        return ju.call(Af, t) ? !0 : ju.call(Tf, t) ? !1 : M0.test(t) ? Af[t] = !0 : (Tf[t] = !0, !1)
    }

    function Kl(t, e, a) {
        if (z0(e))
            if (a === null) t.removeAttribute(e);
            else {
                switch (typeof a) {
                    case "undefined":
                    case "function":
                    case "symbol":
                        t.removeAttribute(e);
                        return;
                    case "boolean":
                        var l = e.toLowerCase().slice(0, 5);
                        if (l !== "data-" && l !== "aria-") {
                            t.removeAttribute(e);
                            return
                        }
                }
                t.setAttribute(e, "" + a)
            }
    }

    function Zl(t, e, a) {
        if (a === null) t.removeAttribute(e);
        else {
            switch (typeof a) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    t.removeAttribute(e);
                    return
            }
            t.setAttribute(e, "" + a)
        }
    }

    function nn(t, e, a, l) {
        if (l === null) t.removeAttribute(a);
        else {
            switch (typeof l) {
                case "undefined":
                case "function":
                case "symbol":
                case "boolean":
                    t.removeAttribute(a);
                    return
            }
            t.setAttributeNS(e, a, "" + l)
        }
    }

    function we(t) {
        switch (typeof t) {
            case "bigint":
            case "boolean":
            case "number":
            case "string":
            case "undefined":
                return t;
            case "object":
                return t;
            default:
                return ""
        }
    }

    function Of(t) {
        var e = t.type;
        return (t = t.nodeName) && t.toLowerCase() === "input" && (e === "checkbox" || e === "radio")
    }

    function C0(t, e, a) {
        var l = Object.getOwnPropertyDescriptor(t.constructor.prototype, e);
        if (!t.hasOwnProperty(e) && typeof l < "u" && typeof l.get == "function" && typeof l.set == "function") {
            var r = l.get,
                c = l.set;
            return Object.defineProperty(t, e, {
                configurable: !0,
                get: function() {
                    return r.call(this)
                },
                set: function(y) {
                    a = "" + y, c.call(this, y)
                }
            }), Object.defineProperty(t, e, {
                enumerable: l.enumerable
            }), {
                getValue: function() {
                    return a
                },
                setValue: function(y) {
                    a = "" + y
                },
                stopTracking: function() {
                    t._valueTracker = null, delete t[e]
                }
            }
        }
    }

    function Xu(t) {
        if (!t._valueTracker) {
            var e = Of(t) ? "checked" : "value";
            t._valueTracker = C0(t, e, "" + t[e])
        }
    }

    function Rf(t) {
        if (!t) return !1;
        var e = t._valueTracker;
        if (!e) return !0;
        var a = e.getValue(),
            l = "";
        return t && (l = Of(t) ? t.checked ? "true" : "false" : t.value), t = l, t !== a ? (e.setValue(t), !0) : !1
    }

    function kl(t) {
        if (t = t || (typeof document < "u" ? document : void 0), typeof t > "u") return null;
        try {
            return t.activeElement || t.body
        } catch {
            return t.body
        }
    }
    var D0 = /[\n"\\]/g;

    function Me(t) {
        return t.replace(D0, function(e) {
            return "\\" + e.charCodeAt(0).toString(16) + " "
        })
    }

    function Ku(t, e, a, l, r, c, y, S) {
        t.name = "", y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" ? t.type = y : t.removeAttribute("type"), e != null ? y === "number" ? (e === 0 && t.value === "" || t.value != e) && (t.value = "" + we(e)) : t.value !== "" + we(e) && (t.value = "" + we(e)) : y !== "submit" && y !== "reset" || t.removeAttribute("value"), e != null ? Zu(t, y, we(e)) : a != null ? Zu(t, y, we(a)) : l != null && t.removeAttribute("value"), r == null && c != null && (t.defaultChecked = !!c), r != null && (t.checked = r && typeof r != "function" && typeof r != "symbol"), S != null && typeof S != "function" && typeof S != "symbol" && typeof S != "boolean" ? t.name = "" + we(S) : t.removeAttribute("name")
    }

    function wf(t, e, a, l, r, c, y, S) {
        if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (t.type = c), e != null || a != null) {
            if (!(c !== "submit" && c !== "reset" || e != null)) {
                Xu(t);
                return
            }
            a = a != null ? "" + we(a) : "", e = e != null ? "" + we(e) : a, S || e === t.value || (t.value = e), t.defaultValue = e
        }
        l = l ? ? r, l = typeof l != "function" && typeof l != "symbol" && !!l, t.checked = S ? t.checked : !!l, t.defaultChecked = !!l, y != null && typeof y != "function" && typeof y != "symbol" && typeof y != "boolean" && (t.name = y), Xu(t)
    }

    function Zu(t, e, a) {
        e === "number" && kl(t.ownerDocument) === t || t.defaultValue === "" + a || (t.defaultValue = "" + a)
    }

    function Ya(t, e, a, l) {
        if (t = t.options, e) {
            e = {};
            for (var r = 0; r < a.length; r++) e["$" + a[r]] = !0;
            for (a = 0; a < t.length; a++) r = e.hasOwnProperty("$" + t[a].value), t[a].selected !== r && (t[a].selected = r), r && l && (t[a].defaultSelected = !0)
        } else {
            for (a = "" + we(a), e = null, r = 0; r < t.length; r++) {
                if (t[r].value === a) {
                    t[r].selected = !0, l && (t[r].defaultSelected = !0);
                    return
                }
                e !== null || t[r].disabled || (e = t[r])
            }
            e !== null && (e.selected = !0)
        }
    }

    function Mf(t, e, a) {
        if (e != null && (e = "" + we(e), e !== t.value && (t.value = e), a == null)) {
            t.defaultValue !== e && (t.defaultValue = e);
            return
        }
        t.defaultValue = a != null ? "" + we(a) : ""
    }

    function zf(t, e, a, l) {
        if (e == null) {
            if (l != null) {
                if (a != null) throw Error(u(92));
                if (et(l)) {
                    if (1 < l.length) throw Error(u(93));
                    l = l[0]
                }
                a = l
            }
            a == null && (a = ""), e = a
        }
        a = we(e), t.defaultValue = a, l = t.textContent, l === a && l !== "" && l !== null && (t.value = l), Xu(t)
    }

    function Ga(t, e) {
        if (e) {
            var a = t.firstChild;
            if (a && a === t.lastChild && a.nodeType === 3) {
                a.nodeValue = e;
                return
            }
        }
        t.textContent = e
    }
    var x0 = new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));

    function Cf(t, e, a) {
        var l = e.indexOf("--") === 0;
        a == null || typeof a == "boolean" || a === "" ? l ? t.setProperty(e, "") : e === "float" ? t.cssFloat = "" : t[e] = "" : l ? t.setProperty(e, a) : typeof a != "number" || a === 0 || x0.has(e) ? e === "float" ? t.cssFloat = a : t[e] = ("" + a).trim() : t[e] = a + "px"
    }

    function Df(t, e, a) {
        if (e != null && typeof e != "object") throw Error(u(62));
        if (t = t.style, a != null) {
            for (var l in a) !a.hasOwnProperty(l) || e != null && e.hasOwnProperty(l) || (l.indexOf("--") === 0 ? t.setProperty(l, "") : l === "float" ? t.cssFloat = "" : t[l] = "");
            for (var r in e) l = e[r], e.hasOwnProperty(r) && a[r] !== l && Cf(t, r, l)
        } else
            for (var c in e) e.hasOwnProperty(c) && Cf(t, c, e[c])
    }

    function ku(t) {
        if (t.indexOf("-") === -1) return !1;
        switch (t) {
            case "annotation-xml":
            case "color-profile":
            case "font-face":
            case "font-face-src":
            case "font-face-uri":
            case "font-face-format":
            case "font-face-name":
            case "missing-glyph":
                return !1;
            default:
                return !0
        }
    }
    var N0 = new Map([
            ["acceptCharset", "accept-charset"],
            ["htmlFor", "for"],
            ["httpEquiv", "http-equiv"],
            ["crossOrigin", "crossorigin"],
            ["accentHeight", "accent-height"],
            ["alignmentBaseline", "alignment-baseline"],
            ["arabicForm", "arabic-form"],
            ["baselineShift", "baseline-shift"],
            ["capHeight", "cap-height"],
            ["clipPath", "clip-path"],
            ["clipRule", "clip-rule"],
            ["colorInterpolation", "color-interpolation"],
            ["colorInterpolationFilters", "color-interpolation-filters"],
            ["colorProfile", "color-profile"],
            ["colorRendering", "color-rendering"],
            ["dominantBaseline", "dominant-baseline"],
            ["enableBackground", "enable-background"],
            ["fillOpacity", "fill-opacity"],
            ["fillRule", "fill-rule"],
            ["floodColor", "flood-color"],
            ["floodOpacity", "flood-opacity"],
            ["fontFamily", "font-family"],
            ["fontSize", "font-size"],
            ["fontSizeAdjust", "font-size-adjust"],
            ["fontStretch", "font-stretch"],
            ["fontStyle", "font-style"],
            ["fontVariant", "font-variant"],
            ["fontWeight", "font-weight"],
            ["glyphName", "glyph-name"],
            ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
            ["glyphOrientationVertical", "glyph-orientation-vertical"],
            ["horizAdvX", "horiz-adv-x"],
            ["horizOriginX", "horiz-origin-x"],
            ["imageRendering", "image-rendering"],
            ["letterSpacing", "letter-spacing"],
            ["lightingColor", "lighting-color"],
            ["markerEnd", "marker-end"],
            ["markerMid", "marker-mid"],
            ["markerStart", "marker-start"],
            ["overlinePosition", "overline-position"],
            ["overlineThickness", "overline-thickness"],
            ["paintOrder", "paint-order"],
            ["panose-1", "panose-1"],
            ["pointerEvents", "pointer-events"],
            ["renderingIntent", "rendering-intent"],
            ["shapeRendering", "shape-rendering"],
            ["stopColor", "stop-color"],
            ["stopOpacity", "stop-opacity"],
            ["strikethroughPosition", "strikethrough-position"],
            ["strikethroughThickness", "strikethrough-thickness"],
            ["strokeDasharray", "stroke-dasharray"],
            ["strokeDashoffset", "stroke-dashoffset"],
            ["strokeLinecap", "stroke-linecap"],
            ["strokeLinejoin", "stroke-linejoin"],
            ["strokeMiterlimit", "stroke-miterlimit"],
            ["strokeOpacity", "stroke-opacity"],
            ["strokeWidth", "stroke-width"],
            ["textAnchor", "text-anchor"],
            ["textDecoration", "text-decoration"],
            ["textRendering", "text-rendering"],
            ["transformOrigin", "transform-origin"],
            ["underlinePosition", "underline-position"],
            ["underlineThickness", "underline-thickness"],
            ["unicodeBidi", "unicode-bidi"],
            ["unicodeRange", "unicode-range"],
            ["unitsPerEm", "units-per-em"],
            ["vAlphabetic", "v-alphabetic"],
            ["vHanging", "v-hanging"],
            ["vIdeographic", "v-ideographic"],
            ["vMathematical", "v-mathematical"],
            ["vectorEffect", "vector-effect"],
            ["vertAdvY", "vert-adv-y"],
            ["vertOriginX", "vert-origin-x"],
            ["vertOriginY", "vert-origin-y"],
            ["wordSpacing", "word-spacing"],
            ["writingMode", "writing-mode"],
            ["xmlnsXlink", "xmlns:xlink"],
            ["xHeight", "x-height"]
        ]),
        L0 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;

    function Fl(t) {
        return L0.test("" + t) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : t
    }

    function an() {}
    var Fu = null;

    function Ju(t) {
        return t = t.target || t.srcElement || window, t.correspondingUseElement && (t = t.correspondingUseElement), t.nodeType === 3 ? t.parentNode : t
    }
    var Qa = null,
        Va = null;

    function xf(t) {
        var e = Ba(t);
        if (e && (t = e.stateNode)) {
            var a = t[ce] || null;
            t: switch (t = e.stateNode, e.type) {
                case "input":
                    if (Ku(t, a.value, a.defaultValue, a.defaultValue, a.checked, a.defaultChecked, a.type, a.name), e = a.name, a.type === "radio" && e != null) {
                        for (a = t; a.parentNode;) a = a.parentNode;
                        for (a = a.querySelectorAll('input[name="' + Me("" + e) + '"][type="radio"]'), e = 0; e < a.length; e++) {
                            var l = a[e];
                            if (l !== t && l.form === t.form) {
                                var r = l[ce] || null;
                                if (!r) throw Error(u(90));
                                Ku(l, r.value, r.defaultValue, r.defaultValue, r.checked, r.defaultChecked, r.type, r.name)
                            }
                        }
                        for (e = 0; e < a.length; e++) l = a[e], l.form === t.form && Rf(l)
                    }
                    break t;
                case "textarea":
                    Mf(t, a.value, a.defaultValue);
                    break t;
                case "select":
                    e = a.value, e != null && Ya(t, !!a.multiple, e, !1)
            }
        }
    }
    var Pu = !1;

    function Nf(t, e, a) {
        if (Pu) return t(e, a);
        Pu = !0;
        try {
            var l = t(e);
            return l
        } finally {
            if (Pu = !1, (Qa !== null || Va !== null) && (Us(), Qa && (e = Qa, t = Va, Va = Qa = null, xf(e), t)))
                for (e = 0; e < t.length; e++) xf(t[e])
        }
    }

    function Ni(t, e) {
        var a = t.stateNode;
        if (a === null) return null;
        var l = a[ce] || null;
        if (l === null) return null;
        a = l[e];
        t: switch (e) {
            case "onClick":
            case "onClickCapture":
            case "onDoubleClick":
            case "onDoubleClickCapture":
            case "onMouseDown":
            case "onMouseDownCapture":
            case "onMouseMove":
            case "onMouseMoveCapture":
            case "onMouseUp":
            case "onMouseUpCapture":
            case "onMouseEnter":
                (l = !l.disabled) || (t = t.type, l = !(t === "button" || t === "input" || t === "select" || t === "textarea")), t = !l;
                break t;
            default:
                t = !1
        }
        if (t) return null;
        if (a && typeof a != "function") throw Error(u(231, e, typeof a));
        return a
    }
    var ln = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"),
        Iu = !1;
    if (ln) try {
        var Li = {};
        Object.defineProperty(Li, "passive", {
            get: function() {
                Iu = !0
            }
        }), window.addEventListener("test", Li, Li), window.removeEventListener("test", Li, Li)
    } catch {
        Iu = !1
    }
    var Nn = null,
        Wu = null,
        Jl = null;

    function Lf() {
        if (Jl) return Jl;
        var t, e = Wu,
            a = e.length,
            l, r = "value" in Nn ? Nn.value : Nn.textContent,
            c = r.length;
        for (t = 0; t < a && e[t] === r[t]; t++);
        var y = a - t;
        for (l = 1; l <= y && e[a - l] === r[c - l]; l++);
        return Jl = r.slice(t, 1 < l ? 1 - l : void 0)
    }

    function Pl(t) {
        var e = t.keyCode;
        return "charCode" in t ? (t = t.charCode, t === 0 && e === 13 && (t = 13)) : t = e, t === 10 && (t = 13), 32 <= t || t === 13 ? t : 0
    }

    function Il() {
        return !0
    }

    function Uf() {
        return !1
    }

    function oe(t) {
        function e(a, l, r, c, y) {
            this._reactName = a, this._targetInst = r, this.type = l, this.nativeEvent = c, this.target = y, this.currentTarget = null;
            for (var S in t) t.hasOwnProperty(S) && (a = t[S], this[S] = a ? a(c) : c[S]);
            return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Il : Uf, this.isPropagationStopped = Uf, this
        }
        return g(e.prototype, {
            preventDefault: function() {
                this.defaultPrevented = !0;
                var a = this.nativeEvent;
                a && (a.preventDefault ? a.preventDefault() : typeof a.returnValue != "unknown" && (a.returnValue = !1), this.isDefaultPrevented = Il)
            },
            stopPropagation: function() {
                var a = this.nativeEvent;
                a && (a.stopPropagation ? a.stopPropagation() : typeof a.cancelBubble != "unknown" && (a.cancelBubble = !0), this.isPropagationStopped = Il)
            },
            persist: function() {},
            isPersistent: Il
        }), e
    }
    var ya = {
            eventPhase: 0,
            bubbles: 0,
            cancelable: 0,
            timeStamp: function(t) {
                return t.timeStamp || Date.now()
            },
            defaultPrevented: 0,
            isTrusted: 0
        },
        Wl = oe(ya),
        Ui = g({}, ya, {
            view: 0,
            detail: 0
        }),
        U0 = oe(Ui),
        $u, tr, ji, $l = g({}, Ui, {
            screenX: 0,
            screenY: 0,
            clientX: 0,
            clientY: 0,
            pageX: 0,
            pageY: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            getModifierState: nr,
            button: 0,
            buttons: 0,
            relatedTarget: function(t) {
                return t.relatedTarget === void 0 ? t.fromElement === t.srcElement ? t.toElement : t.fromElement : t.relatedTarget
            },
            movementX: function(t) {
                return "movementX" in t ? t.movementX : (t !== ji && (ji && t.type === "mousemove" ? ($u = t.screenX - ji.screenX, tr = t.screenY - ji.screenY) : tr = $u = 0, ji = t), $u)
            },
            movementY: function(t) {
                return "movementY" in t ? t.movementY : tr
            }
        }),
        jf = oe($l),
        j0 = g({}, $l, {
            dataTransfer: 0
        }),
        B0 = oe(j0),
        H0 = g({}, Ui, {
            relatedTarget: 0
        }),
        er = oe(H0),
        q0 = g({}, ya, {
            animationName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }),
        Y0 = oe(q0),
        G0 = g({}, ya, {
            clipboardData: function(t) {
                return "clipboardData" in t ? t.clipboardData : window.clipboardData
            }
        }),
        Q0 = oe(G0),
        V0 = g({}, ya, {
            data: 0
        }),
        Bf = oe(V0),
        X0 = {
            Esc: "Escape",
            Spacebar: " ",
            Left: "ArrowLeft",
            Up: "ArrowUp",
            Right: "ArrowRight",
            Down: "ArrowDown",
            Del: "Delete",
            Win: "OS",
            Menu: "ContextMenu",
            Apps: "ContextMenu",
            Scroll: "ScrollLock",
            MozPrintableKey: "Unidentified"
        },
        K0 = {
            8: "Backspace",
            9: "Tab",
            12: "Clear",
            13: "Enter",
            16: "Shift",
            17: "Control",
            18: "Alt",
            19: "Pause",
            20: "CapsLock",
            27: "Escape",
            32: " ",
            33: "PageUp",
            34: "PageDown",
            35: "End",
            36: "Home",
            37: "ArrowLeft",
            38: "ArrowUp",
            39: "ArrowRight",
            40: "ArrowDown",
            45: "Insert",
            46: "Delete",
            112: "F1",
            113: "F2",
            114: "F3",
            115: "F4",
            116: "F5",
            117: "F6",
            118: "F7",
            119: "F8",
            120: "F9",
            121: "F10",
            122: "F11",
            123: "F12",
            144: "NumLock",
            145: "ScrollLock",
            224: "Meta"
        },
        Z0 = {
            Alt: "altKey",
            Control: "ctrlKey",
            Meta: "metaKey",
            Shift: "shiftKey"
        };

    function k0(t) {
        var e = this.nativeEvent;
        return e.getModifierState ? e.getModifierState(t) : (t = Z0[t]) ? !!e[t] : !1
    }

    function nr() {
        return k0
    }
    var F0 = g({}, Ui, {
            key: function(t) {
                if (t.key) {
                    var e = X0[t.key] || t.key;
                    if (e !== "Unidentified") return e
                }
                return t.type === "keypress" ? (t = Pl(t), t === 13 ? "Enter" : String.fromCharCode(t)) : t.type === "keydown" || t.type === "keyup" ? K0[t.keyCode] || "Unidentified" : ""
            },
            code: 0,
            location: 0,
            ctrlKey: 0,
            shiftKey: 0,
            altKey: 0,
            metaKey: 0,
            repeat: 0,
            locale: 0,
            getModifierState: nr,
            charCode: function(t) {
                return t.type === "keypress" ? Pl(t) : 0
            },
            keyCode: function(t) {
                return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
            },
            which: function(t) {
                return t.type === "keypress" ? Pl(t) : t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0
            }
        }),
        J0 = oe(F0),
        P0 = g({}, $l, {
            pointerId: 0,
            width: 0,
            height: 0,
            pressure: 0,
            tangentialPressure: 0,
            tiltX: 0,
            tiltY: 0,
            twist: 0,
            pointerType: 0,
            isPrimary: 0
        }),
        Hf = oe(P0),
        I0 = g({}, Ui, {
            touches: 0,
            targetTouches: 0,
            changedTouches: 0,
            altKey: 0,
            metaKey: 0,
            ctrlKey: 0,
            shiftKey: 0,
            getModifierState: nr
        }),
        W0 = oe(I0),
        $0 = g({}, ya, {
            propertyName: 0,
            elapsedTime: 0,
            pseudoElement: 0
        }),
        tv = oe($0),
        ev = g({}, $l, {
            deltaX: function(t) {
                return "deltaX" in t ? t.deltaX : "wheelDeltaX" in t ? -t.wheelDeltaX : 0
            },
            deltaY: function(t) {
                return "deltaY" in t ? t.deltaY : "wheelDeltaY" in t ? -t.wheelDeltaY : "wheelDelta" in t ? -t.wheelDelta : 0
            },
            deltaZ: 0,
            deltaMode: 0
        }),
        nv = oe(ev),
        av = g({}, ya, {
            newState: 0,
            oldState: 0
        }),
        iv = oe(av),
        lv = [9, 13, 27, 32],
        ar = ln && "CompositionEvent" in window,
        Bi = null;
    ln && "documentMode" in document && (Bi = document.documentMode);
    var sv = ln && "TextEvent" in window && !Bi,
        qf = ln && (!ar || Bi && 8 < Bi && 11 >= Bi),
        Yf = " ",
        Gf = !1;

    function Qf(t, e) {
        switch (t) {
            case "keyup":
                return lv.indexOf(e.keyCode) !== -1;
            case "keydown":
                return e.keyCode !== 229;
            case "keypress":
            case "mousedown":
            case "focusout":
                return !0;
            default:
                return !1
        }
    }

    function Vf(t) {
        return t = t.detail, typeof t == "object" && "data" in t ? t.data : null
    }
    var Xa = !1;

    function uv(t, e) {
        switch (t) {
            case "compositionend":
                return Vf(e);
            case "keypress":
                return e.which !== 32 ? null : (Gf = !0, Yf);
            case "textInput":
                return t = e.data, t === Yf && Gf ? null : t;
            default:
                return null
        }
    }

    function rv(t, e) {
        if (Xa) return t === "compositionend" || !ar && Qf(t, e) ? (t = Lf(), Jl = Wu = Nn = null, Xa = !1, t) : null;
        switch (t) {
            case "paste":
                return null;
            case "keypress":
                if (!(e.ctrlKey || e.altKey || e.metaKey) || e.ctrlKey && e.altKey) {
                    if (e.char && 1 < e.char.length) return e.char;
                    if (e.which) return String.fromCharCode(e.which)
                }
                return null;
            case "compositionend":
                return qf && e.locale !== "ko" ? null : e.data;
            default:
                return null
        }
    }
    var cv = {
        color: !0,
        date: !0,
        datetime: !0,
        "datetime-local": !0,
        email: !0,
        month: !0,
        number: !0,
        password: !0,
        range: !0,
        search: !0,
        tel: !0,
        text: !0,
        time: !0,
        url: !0,
        week: !0
    };

    function Xf(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e === "input" ? !!cv[t.type] : e === "textarea"
    }

    function Kf(t, e, a, l) {
        Qa ? Va ? Va.push(l) : Va = [l] : Qa = l, e = Qs(e, "onChange"), 0 < e.length && (a = new Wl("onChange", "change", null, a, l), t.push({
            event: a,
            listeners: e
        }))
    }
    var Hi = null,
        qi = null;

    function ov(t) {
        wy(t, 0)
    }

    function ts(t) {
        var e = xi(t);
        if (Rf(e)) return t
    }

    function Zf(t, e) {
        if (t === "change") return e
    }
    var kf = !1;
    if (ln) {
        var ir;
        if (ln) {
            var lr = "oninput" in document;
            if (!lr) {
                var Ff = document.createElement("div");
                Ff.setAttribute("oninput", "return;"), lr = typeof Ff.oninput == "function"
            }
            ir = lr
        } else ir = !1;
        kf = ir && (!document.documentMode || 9 < document.documentMode)
    }

    function Jf() {
        Hi && (Hi.detachEvent("onpropertychange", Pf), qi = Hi = null)
    }

    function Pf(t) {
        if (t.propertyName === "value" && ts(qi)) {
            var e = [];
            Kf(e, qi, t, Ju(t)), Nf(ov, e)
        }
    }

    function fv(t, e, a) {
        t === "focusin" ? (Jf(), Hi = e, qi = a, Hi.attachEvent("onpropertychange", Pf)) : t === "focusout" && Jf()
    }

    function dv(t) {
        if (t === "selectionchange" || t === "keyup" || t === "keydown") return ts(qi)
    }

    function hv(t, e) {
        if (t === "click") return ts(e)
    }

    function yv(t, e) {
        if (t === "input" || t === "change") return ts(e)
    }

    function mv(t, e) {
        return t === e && (t !== 0 || 1 / t === 1 / e) || t !== t && e !== e
    }
    var Se = typeof Object.is == "function" ? Object.is : mv;

    function Yi(t, e) {
        if (Se(t, e)) return !0;
        if (typeof t != "object" || t === null || typeof e != "object" || e === null) return !1;
        var a = Object.keys(t),
            l = Object.keys(e);
        if (a.length !== l.length) return !1;
        for (l = 0; l < a.length; l++) {
            var r = a[l];
            if (!ju.call(e, r) || !Se(t[r], e[r])) return !1
        }
        return !0
    }

    function If(t) {
        for (; t && t.firstChild;) t = t.firstChild;
        return t
    }

    function Wf(t, e) {
        var a = If(t);
        t = 0;
        for (var l; a;) {
            if (a.nodeType === 3) {
                if (l = t + a.textContent.length, t <= e && l >= e) return {
                    node: a,
                    offset: e - t
                };
                t = l
            }
            t: {
                for (; a;) {
                    if (a.nextSibling) {
                        a = a.nextSibling;
                        break t
                    }
                    a = a.parentNode
                }
                a = void 0
            }
            a = If(a)
        }
    }

    function $f(t, e) {
        return t && e ? t === e ? !0 : t && t.nodeType === 3 ? !1 : e && e.nodeType === 3 ? $f(t, e.parentNode) : "contains" in t ? t.contains(e) : t.compareDocumentPosition ? !!(t.compareDocumentPosition(e) & 16) : !1 : !1
    }

    function td(t) {
        t = t != null && t.ownerDocument != null && t.ownerDocument.defaultView != null ? t.ownerDocument.defaultView : window;
        for (var e = kl(t.document); e instanceof t.HTMLIFrameElement;) {
            try {
                var a = typeof e.contentWindow.location.href == "string"
            } catch {
                a = !1
            }
            if (a) t = e.contentWindow;
            else break;
            e = kl(t.document)
        }
        return e
    }

    function sr(t) {
        var e = t && t.nodeName && t.nodeName.toLowerCase();
        return e && (e === "input" && (t.type === "text" || t.type === "search" || t.type === "tel" || t.type === "url" || t.type === "password") || e === "textarea" || t.contentEditable === "true")
    }
    var pv = ln && "documentMode" in document && 11 >= document.documentMode,
        Ka = null,
        ur = null,
        Gi = null,
        rr = !1;

    function ed(t, e, a) {
        var l = a.window === a ? a.document : a.nodeType === 9 ? a : a.ownerDocument;
        rr || Ka == null || Ka !== kl(l) || (l = Ka, "selectionStart" in l && sr(l) ? l = {
            start: l.selectionStart,
            end: l.selectionEnd
        } : (l = (l.ownerDocument && l.ownerDocument.defaultView || window).getSelection(), l = {
            anchorNode: l.anchorNode,
            anchorOffset: l.anchorOffset,
            focusNode: l.focusNode,
            focusOffset: l.focusOffset
        }), Gi && Yi(Gi, l) || (Gi = l, l = Qs(ur, "onSelect"), 0 < l.length && (e = new Wl("onSelect", "select", null, e, a), t.push({
            event: e,
            listeners: l
        }), e.target = Ka)))
    }

    function ma(t, e) {
        var a = {};
        return a[t.toLowerCase()] = e.toLowerCase(), a["Webkit" + t] = "webkit" + e, a["Moz" + t] = "moz" + e, a
    }
    var Za = {
            animationend: ma("Animation", "AnimationEnd"),
            animationiteration: ma("Animation", "AnimationIteration"),
            animationstart: ma("Animation", "AnimationStart"),
            transitionrun: ma("Transition", "TransitionRun"),
            transitionstart: ma("Transition", "TransitionStart"),
            transitioncancel: ma("Transition", "TransitionCancel"),
            transitionend: ma("Transition", "TransitionEnd")
        },
        cr = {},
        nd = {};
    ln && (nd = document.createElement("div").style, "AnimationEvent" in window || (delete Za.animationend.animation, delete Za.animationiteration.animation, delete Za.animationstart.animation), "TransitionEvent" in window || delete Za.transitionend.transition);

    function pa(t) {
        if (cr[t]) return cr[t];
        if (!Za[t]) return t;
        var e = Za[t],
            a;
        for (a in e)
            if (e.hasOwnProperty(a) && a in nd) return cr[t] = e[a];
        return t
    }
    var ad = pa("animationend"),
        id = pa("animationiteration"),
        ld = pa("animationstart"),
        gv = pa("transitionrun"),
        vv = pa("transitionstart"),
        Sv = pa("transitioncancel"),
        sd = pa("transitionend"),
        ud = new Map,
        or = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
    or.push("scrollEnd");

    function He(t, e) {
        ud.set(t, e), ha(e, [t])
    }
    var es = typeof reportError == "function" ? reportError : function(t) {
            if (typeof window == "object" && typeof window.ErrorEvent == "function") {
                var e = new window.ErrorEvent("error", {
                    bubbles: !0,
                    cancelable: !0,
                    message: typeof t == "object" && t !== null && typeof t.message == "string" ? String(t.message) : String(t),
                    error: t
                });
                if (!window.dispatchEvent(e)) return
            } else if (typeof process == "object" && typeof process.emit == "function") {
                process.emit("uncaughtException", t);
                return
            }
            console.error(t)
        },
        ze = [],
        ka = 0,
        fr = 0;

    function ns() {
        for (var t = ka, e = fr = ka = 0; e < t;) {
            var a = ze[e];
            ze[e++] = null;
            var l = ze[e];
            ze[e++] = null;
            var r = ze[e];
            ze[e++] = null;
            var c = ze[e];
            if (ze[e++] = null, l !== null && r !== null) {
                var y = l.pending;
                y === null ? r.next = r : (r.next = y.next, y.next = r), l.pending = r
            }
            c !== 0 && rd(a, r, c)
        }
    }

    function as(t, e, a, l) {
        ze[ka++] = t, ze[ka++] = e, ze[ka++] = a, ze[ka++] = l, fr |= l, t.lanes |= l, t = t.alternate, t !== null && (t.lanes |= l)
    }

    function dr(t, e, a, l) {
        return as(t, e, a, l), is(t)
    }

    function ga(t, e) {
        return as(t, null, null, e), is(t)
    }

    function rd(t, e, a) {
        t.lanes |= a;
        var l = t.alternate;
        l !== null && (l.lanes |= a);
        for (var r = !1, c = t.return; c !== null;) c.childLanes |= a, l = c.alternate, l !== null && (l.childLanes |= a), c.tag === 22 && (t = c.stateNode, t === null || t._visibility & 1 || (r = !0)), t = c, c = c.return;
        return t.tag === 3 ? (c = t.stateNode, r && e !== null && (r = 31 - ve(a), t = c.hiddenUpdates, l = t[r], l === null ? t[r] = [e] : l.push(e), e.lane = a | 536870912), c) : null
    }

    function is(t) {
        if (50 < cl) throw cl = 0, _c = null, Error(u(185));
        for (var e = t.return; e !== null;) t = e, e = t.return;
        return t.tag === 3 ? t.stateNode : null
    }
    var Fa = {};

    function bv(t, e, a, l) {
        this.tag = t, this.key = a, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = e, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = l, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null
    }

    function be(t, e, a, l) {
        return new bv(t, e, a, l)
    }

    function hr(t) {
        return t = t.prototype, !(!t || !t.isReactComponent)
    }

    function sn(t, e) {
        var a = t.alternate;
        return a === null ? (a = be(t.tag, e, t.key, t.mode), a.elementType = t.elementType, a.type = t.type, a.stateNode = t.stateNode, a.alternate = t, t.alternate = a) : (a.pendingProps = e, a.type = t.type, a.flags = 0, a.subtreeFlags = 0, a.deletions = null), a.flags = t.flags & 65011712, a.childLanes = t.childLanes, a.lanes = t.lanes, a.child = t.child, a.memoizedProps = t.memoizedProps, a.memoizedState = t.memoizedState, a.updateQueue = t.updateQueue, e = t.dependencies, a.dependencies = e === null ? null : {
            lanes: e.lanes,
            firstContext: e.firstContext
        }, a.sibling = t.sibling, a.index = t.index, a.ref = t.ref, a.refCleanup = t.refCleanup, a
    }

    function cd(t, e) {
        t.flags &= 65011714;
        var a = t.alternate;
        return a === null ? (t.childLanes = 0, t.lanes = e, t.child = null, t.subtreeFlags = 0, t.memoizedProps = null, t.memoizedState = null, t.updateQueue = null, t.dependencies = null, t.stateNode = null) : (t.childLanes = a.childLanes, t.lanes = a.lanes, t.child = a.child, t.subtreeFlags = 0, t.deletions = null, t.memoizedProps = a.memoizedProps, t.memoizedState = a.memoizedState, t.updateQueue = a.updateQueue, t.type = a.type, e = a.dependencies, t.dependencies = e === null ? null : {
            lanes: e.lanes,
            firstContext: e.firstContext
        }), t
    }

    function ls(t, e, a, l, r, c) {
        var y = 0;
        if (l = t, typeof t == "function") hr(t) && (y = 1);
        else if (typeof t == "string") y = OS(t, a, W.current) ? 26 : t === "html" || t === "head" || t === "body" ? 27 : 5;
        else t: switch (t) {
            case at:
                return t = be(31, a, e, r), t.elementType = at, t.lanes = c, t;
            case E:
                return va(a.children, r, c, e);
            case C:
                y = 8, r |= 24;
                break;
            case x:
                return t = be(12, a, e, r | 2), t.elementType = x, t.lanes = c, t;
            case $:
                return t = be(13, a, e, r), t.elementType = $, t.lanes = c, t;
            case Q:
                return t = be(19, a, e, r), t.elementType = Q, t.lanes = c, t;
            default:
                if (typeof t == "object" && t !== null) switch (t.$$typeof) {
                    case H:
                        y = 10;
                        break t;
                    case B:
                        y = 9;
                        break t;
                    case K:
                        y = 11;
                        break t;
                    case L:
                        y = 14;
                        break t;
                    case F:
                        y = 16, l = null;
                        break t
                }
                y = 29, a = Error(u(130, t === null ? "null" : typeof t, "")), l = null
        }
        return e = be(y, a, e, r), e.elementType = t, e.type = l, e.lanes = c, e
    }

    function va(t, e, a, l) {
        return t = be(7, t, l, e), t.lanes = a, t
    }

    function yr(t, e, a) {
        return t = be(6, t, null, e), t.lanes = a, t
    }

    function od(t) {
        var e = be(18, null, null, 0);
        return e.stateNode = t, e
    }

    function mr(t, e, a) {
        return e = be(4, t.children !== null ? t.children : [], t.key, e), e.lanes = a, e.stateNode = {
            containerInfo: t.containerInfo,
            pendingChildren: null,
            implementation: t.implementation
        }, e
    }
    var fd = new WeakMap;

    function Ce(t, e) {
        if (typeof t == "object" && t !== null) {
            var a = fd.get(t);
            return a !== void 0 ? a : (e = {
                value: t,
                source: e,
                stack: of (e)
            }, fd.set(t, e), e)
        }
        return {
            value: t,
            source: e,
            stack: of (e)
        }
    }
    var Ja = [],
        Pa = 0,
        ss = null,
        Qi = 0,
        De = [],
        xe = 0,
        Ln = null,
        Ze = 1,
        ke = "";

    function un(t, e) {
        Ja[Pa++] = Qi, Ja[Pa++] = ss, ss = t, Qi = e
    }

    function dd(t, e, a) {
        De[xe++] = Ze, De[xe++] = ke, De[xe++] = Ln, Ln = t;
        var l = Ze;
        t = ke;
        var r = 32 - ve(l) - 1;
        l &= ~(1 << r), a += 1;
        var c = 32 - ve(e) + r;
        if (30 < c) {
            var y = r - r % 5;
            c = (l & (1 << y) - 1).toString(32), l >>= y, r -= y, Ze = 1 << 32 - ve(e) + r | a << r | l, ke = c + t
        } else Ze = 1 << c | a << r | l, ke = t
    }

    function pr(t) {
        t.return !== null && (un(t, 1), dd(t, 1, 0))
    }

    function gr(t) {
        for (; t === ss;) ss = Ja[--Pa], Ja[Pa] = null, Qi = Ja[--Pa], Ja[Pa] = null;
        for (; t === Ln;) Ln = De[--xe], De[xe] = null, ke = De[--xe], De[xe] = null, Ze = De[--xe], De[xe] = null
    }

    function hd(t, e) {
        De[xe++] = Ze, De[xe++] = ke, De[xe++] = Ln, Ze = e.id, ke = e.overflow, Ln = t
    }
    var Wt = null,
        Lt = null,
        bt = !1,
        Un = null,
        Ne = !1,
        vr = Error(u(519));

    function jn(t) {
        var e = Error(u(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML", ""));
        throw Vi(Ce(e, t)), vr
    }

    function yd(t) {
        var e = t.stateNode,
            a = t.type,
            l = t.memoizedProps;
        switch (e[It] = t, e[ce] = l, a) {
            case "dialog":
                pt("cancel", e), pt("close", e);
                break;
            case "iframe":
            case "object":
            case "embed":
                pt("load", e);
                break;
            case "video":
            case "audio":
                for (a = 0; a < fl.length; a++) pt(fl[a], e);
                break;
            case "source":
                pt("error", e);
                break;
            case "img":
            case "image":
            case "link":
                pt("error", e), pt("load", e);
                break;
            case "details":
                pt("toggle", e);
                break;
            case "input":
                pt("invalid", e), wf(e, l.value, l.defaultValue, l.checked, l.defaultChecked, l.type, l.name, !0);
                break;
            case "select":
                pt("invalid", e);
                break;
            case "textarea":
                pt("invalid", e), zf(e, l.value, l.defaultValue, l.children)
        }
        a = l.children, typeof a != "string" && typeof a != "number" && typeof a != "bigint" || e.textContent === "" + a || l.suppressHydrationWarning === !0 || Dy(e.textContent, a) ? (l.popover != null && (pt("beforetoggle", e), pt("toggle", e)), l.onScroll != null && pt("scroll", e), l.onScrollEnd != null && pt("scrollend", e), l.onClick != null && (e.onclick = an), e = !0) : e = !1, e || jn(t, !0)
    }

    function md(t) {
        for (Wt = t.return; Wt;) switch (Wt.tag) {
            case 5:
            case 31:
            case 13:
                Ne = !1;
                return;
            case 27:
            case 3:
                Ne = !0;
                return;
            default:
                Wt = Wt.return
        }
    }

    function Ia(t) {
        if (t !== Wt) return !1;
        if (!bt) return md(t), bt = !0, !1;
        var e = t.tag,
            a;
        if ((a = e !== 3 && e !== 27) && ((a = e === 5) && (a = t.type, a = !(a !== "form" && a !== "button") || jc(t.type, t.memoizedProps)), a = !a), a && Lt && jn(t), md(t), e === 13) {
            if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(u(317));
            Lt = Yy(t)
        } else if (e === 31) {
            if (t = t.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(u(317));
            Lt = Yy(t)
        } else e === 27 ? (e = Lt, Pn(t.type) ? (t = Gc, Gc = null, Lt = t) : Lt = e) : Lt = Wt ? Ue(t.stateNode.nextSibling) : null;
        return !0
    }

    function Sa() {
        Lt = Wt = null, bt = !1
    }

    function Sr() {
        var t = Un;
        return t !== null && (ye === null ? ye = t : ye.push.apply(ye, t), Un = null), t
    }

    function Vi(t) {
        Un === null ? Un = [t] : Un.push(t)
    }
    var br = R(null),
        ba = null,
        rn = null;

    function Bn(t, e, a) {
        k(br, e._currentValue), e._currentValue = a
    }

    function cn(t) {
        t._currentValue = br.current, Y(br)
    }

    function _r(t, e, a) {
        for (; t !== null;) {
            var l = t.alternate;
            if ((t.childLanes & e) !== e ? (t.childLanes |= e, l !== null && (l.childLanes |= e)) : l !== null && (l.childLanes & e) !== e && (l.childLanes |= e), t === a) break;
            t = t.return
        }
    }

    function Er(t, e, a, l) {
        var r = t.child;
        for (r !== null && (r.return = t); r !== null;) {
            var c = r.dependencies;
            if (c !== null) {
                var y = r.child;
                c = c.firstContext;
                t: for (; c !== null;) {
                    var S = c;
                    c = r;
                    for (var T = 0; T < e.length; T++)
                        if (S.context === e[T]) {
                            c.lanes |= a, S = c.alternate, S !== null && (S.lanes |= a), _r(c.return, a, t), l || (y = null);
                            break t
                        }
                    c = S.next
                }
            } else if (r.tag === 18) {
                if (y = r.return, y === null) throw Error(u(341));
                y.lanes |= a, c = y.alternate, c !== null && (c.lanes |= a), _r(y, a, t), y = null
            } else y = r.child;
            if (y !== null) y.return = r;
            else
                for (y = r; y !== null;) {
                    if (y === t) {
                        y = null;
                        break
                    }
                    if (r = y.sibling, r !== null) {
                        r.return = y.return, y = r;
                        break
                    }
                    y = y.return
                }
            r = y
        }
    }

    function Wa(t, e, a, l) {
        t = null;
        for (var r = e, c = !1; r !== null;) {
            if (!c) {
                if ((r.flags & 524288) !== 0) c = !0;
                else if ((r.flags & 262144) !== 0) break
            }
            if (r.tag === 10) {
                var y = r.alternate;
                if (y === null) throw Error(u(387));
                if (y = y.memoizedProps, y !== null) {
                    var S = r.type;
                    Se(r.pendingProps.value, y.value) || (t !== null ? t.push(S) : t = [S])
                }
            } else if (r === lt.current) {
                if (y = r.alternate, y === null) throw Error(u(387));
                y.memoizedState.memoizedState !== r.memoizedState.memoizedState && (t !== null ? t.push(pl) : t = [pl])
            }
            r = r.return
        }
        t !== null && Er(e, t, a, l), e.flags |= 262144
    }

    function us(t) {
        for (t = t.firstContext; t !== null;) {
            if (!Se(t.context._currentValue, t.memoizedValue)) return !0;
            t = t.next
        }
        return !1
    }

    function _a(t) {
        ba = t, rn = null, t = t.dependencies, t !== null && (t.firstContext = null)
    }

    function $t(t) {
        return pd(ba, t)
    }

    function rs(t, e) {
        return ba === null && _a(t), pd(t, e)
    }

    function pd(t, e) {
        var a = e._currentValue;
        if (e = {
                context: e,
                memoizedValue: a,
                next: null
            }, rn === null) {
            if (t === null) throw Error(u(308));
            rn = e, t.dependencies = {
                lanes: 0,
                firstContext: e
            }, t.flags |= 524288
        } else rn = rn.next = e;
        return a
    }
    var _v = typeof AbortController < "u" ? AbortController : function() {
            var t = [],
                e = this.signal = {
                    aborted: !1,
                    addEventListener: function(a, l) {
                        t.push(l)
                    }
                };
            this.abort = function() {
                e.aborted = !0, t.forEach(function(a) {
                    return a()
                })
            }
        },
        Ev = n.unstable_scheduleCallback,
        Tv = n.unstable_NormalPriority,
        Xt = {
            $$typeof: H,
            Consumer: null,
            Provider: null,
            _currentValue: null,
            _currentValue2: null,
            _threadCount: 0
        };

    function Tr() {
        return {
            controller: new _v,
            data: new Map,
            refCount: 0
        }
    }

    function Xi(t) {
        t.refCount--, t.refCount === 0 && Ev(Tv, function() {
            t.controller.abort()
        })
    }
    var Ki = null,
        Ar = 0,
        $a = 0,
        ti = null;

    function Av(t, e) {
        if (Ki === null) {
            var a = Ki = [];
            Ar = 0, $a = wc(), ti = {
                status: "pending",
                value: void 0,
                then: function(l) {
                    a.push(l)
                }
            }
        }
        return Ar++, e.then(gd, gd), e
    }

    function gd() {
        if (--Ar === 0 && Ki !== null) {
            ti !== null && (ti.status = "fulfilled");
            var t = Ki;
            Ki = null, $a = 0, ti = null;
            for (var e = 0; e < t.length; e++)(0, t[e])()
        }
    }

    function Ov(t, e) {
        var a = [],
            l = {
                status: "pending",
                value: null,
                reason: null,
                then: function(r) {
                    a.push(r)
                }
            };
        return t.then(function() {
            l.status = "fulfilled", l.value = e;
            for (var r = 0; r < a.length; r++)(0, a[r])(e)
        }, function(r) {
            for (l.status = "rejected", l.reason = r, r = 0; r < a.length; r++)(0, a[r])(void 0)
        }), l
    }
    var vd = N.S;
    N.S = function(t, e) {
        ey = pe(), typeof e == "object" && e !== null && typeof e.then == "function" && Av(t, e), vd !== null && vd(t, e)
    };
    var Ea = R(null);

    function Or() {
        var t = Ea.current;
        return t !== null ? t : Dt.pooledCache
    }

    function cs(t, e) {
        e === null ? k(Ea, Ea.current) : k(Ea, e.pool)
    }

    function Sd() {
        var t = Or();
        return t === null ? null : {
            parent: Xt._currentValue,
            pool: t
        }
    }
    var ei = Error(u(460)),
        Rr = Error(u(474)),
        os = Error(u(542)),
        fs = {
            then: function() {}
        };

    function bd(t) {
        return t = t.status, t === "fulfilled" || t === "rejected"
    }

    function _d(t, e, a) {
        switch (a = t[a], a === void 0 ? t.push(e) : a !== e && (e.then(an, an), e = a), e.status) {
            case "fulfilled":
                return e.value;
            case "rejected":
                throw t = e.reason, Td(t), t;
            default:
                if (typeof e.status == "string") e.then(an, an);
                else {
                    if (t = Dt, t !== null && 100 < t.shellSuspendCounter) throw Error(u(482));
                    t = e, t.status = "pending", t.then(function(l) {
                        if (e.status === "pending") {
                            var r = e;
                            r.status = "fulfilled", r.value = l
                        }
                    }, function(l) {
                        if (e.status === "pending") {
                            var r = e;
                            r.status = "rejected", r.reason = l
                        }
                    })
                }
                switch (e.status) {
                    case "fulfilled":
                        return e.value;
                    case "rejected":
                        throw t = e.reason, Td(t), t
                }
                throw Aa = e, ei
        }
    }

    function Ta(t) {
        try {
            var e = t._init;
            return e(t._payload)
        } catch (a) {
            throw a !== null && typeof a == "object" && typeof a.then == "function" ? (Aa = a, ei) : a
        }
    }
    var Aa = null;

    function Ed() {
        if (Aa === null) throw Error(u(459));
        var t = Aa;
        return Aa = null, t
    }

    function Td(t) {
        if (t === ei || t === os) throw Error(u(483))
    }
    var ni = null,
        Zi = 0;

    function ds(t) {
        var e = Zi;
        return Zi += 1, ni === null && (ni = []), _d(ni, t, e)
    }

    function ki(t, e) {
        e = e.props.ref, t.ref = e !== void 0 ? e : null
    }

    function hs(t, e) {
        throw e.$$typeof === b ? Error(u(525)) : (t = Object.prototype.toString.call(e), Error(u(31, t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t)))
    }

    function Ad(t) {
        function e(w, O) {
            if (t) {
                var M = w.deletions;
                M === null ? (w.deletions = [O], w.flags |= 16) : M.push(O)
            }
        }

        function a(w, O) {
            if (!t) return null;
            for (; O !== null;) e(w, O), O = O.sibling;
            return null
        }

        function l(w) {
            for (var O = new Map; w !== null;) w.key !== null ? O.set(w.key, w) : O.set(w.index, w), w = w.sibling;
            return O
        }

        function r(w, O) {
            return w = sn(w, O), w.index = 0, w.sibling = null, w
        }

        function c(w, O, M) {
            return w.index = M, t ? (M = w.alternate, M !== null ? (M = M.index, M < O ? (w.flags |= 67108866, O) : M) : (w.flags |= 67108866, O)) : (w.flags |= 1048576, O)
        }

        function y(w) {
            return t && w.alternate === null && (w.flags |= 67108866), w
        }

        function S(w, O, M, q) {
            return O === null || O.tag !== 6 ? (O = yr(M, w.mode, q), O.return = w, O) : (O = r(O, M), O.return = w, O)
        }

        function T(w, O, M, q) {
            var nt = M.type;
            return nt === E ? j(w, O, M.props.children, q, M.key) : O !== null && (O.elementType === nt || typeof nt == "object" && nt !== null && nt.$$typeof === F && Ta(nt) === O.type) ? (O = r(O, M.props), ki(O, M), O.return = w, O) : (O = ls(M.type, M.key, M.props, null, w.mode, q), ki(O, M), O.return = w, O)
        }

        function z(w, O, M, q) {
            return O === null || O.tag !== 4 || O.stateNode.containerInfo !== M.containerInfo || O.stateNode.implementation !== M.implementation ? (O = mr(M, w.mode, q), O.return = w, O) : (O = r(O, M.children || []), O.return = w, O)
        }

        function j(w, O, M, q, nt) {
            return O === null || O.tag !== 7 ? (O = va(M, w.mode, q, nt), O.return = w, O) : (O = r(O, M), O.return = w, O)
        }

        function G(w, O, M) {
            if (typeof O == "string" && O !== "" || typeof O == "number" || typeof O == "bigint") return O = yr("" + O, w.mode, M), O.return = w, O;
            if (typeof O == "object" && O !== null) {
                switch (O.$$typeof) {
                    case _:
                        return M = ls(O.type, O.key, O.props, null, w.mode, M), ki(M, O), M.return = w, M;
                    case A:
                        return O = mr(O, w.mode, M), O.return = w, O;
                    case F:
                        return O = Ta(O), G(w, O, M)
                }
                if (et(O) || V(O)) return O = va(O, w.mode, M, null), O.return = w, O;
                if (typeof O.then == "function") return G(w, ds(O), M);
                if (O.$$typeof === H) return G(w, rs(w, O), M);
                hs(w, O)
            }
            return null
        }

        function D(w, O, M, q) {
            var nt = O !== null ? O.key : null;
            if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint") return nt !== null ? null : S(w, O, "" + M, q);
            if (typeof M == "object" && M !== null) {
                switch (M.$$typeof) {
                    case _:
                        return M.key === nt ? T(w, O, M, q) : null;
                    case A:
                        return M.key === nt ? z(w, O, M, q) : null;
                    case F:
                        return M = Ta(M), D(w, O, M, q)
                }
                if (et(M) || V(M)) return nt !== null ? null : j(w, O, M, q, null);
                if (typeof M.then == "function") return D(w, O, ds(M), q);
                if (M.$$typeof === H) return D(w, O, rs(w, M), q);
                hs(w, M)
            }
            return null
        }

        function U(w, O, M, q, nt) {
            if (typeof q == "string" && q !== "" || typeof q == "number" || typeof q == "bigint") return w = w.get(M) || null, S(O, w, "" + q, nt);
            if (typeof q == "object" && q !== null) {
                switch (q.$$typeof) {
                    case _:
                        return w = w.get(q.key === null ? M : q.key) || null, T(O, w, q, nt);
                    case A:
                        return w = w.get(q.key === null ? M : q.key) || null, z(O, w, q, nt);
                    case F:
                        return q = Ta(q), U(w, O, M, q, nt)
                }
                if (et(q) || V(q)) return w = w.get(M) || null, j(O, w, q, nt, null);
                if (typeof q.then == "function") return U(w, O, M, ds(q), nt);
                if (q.$$typeof === H) return U(w, O, M, rs(O, q), nt);
                hs(O, q)
            }
            return null
        }

        function I(w, O, M, q) {
            for (var nt = null, _t = null, tt = O, ht = O = 0, St = null; tt !== null && ht < M.length; ht++) {
                tt.index > ht ? (St = tt, tt = null) : St = tt.sibling;
                var Et = D(w, tt, M[ht], q);
                if (Et === null) {
                    tt === null && (tt = St);
                    break
                }
                t && tt && Et.alternate === null && e(w, tt), O = c(Et, O, ht), _t === null ? nt = Et : _t.sibling = Et, _t = Et, tt = St
            }
            if (ht === M.length) return a(w, tt), bt && un(w, ht), nt;
            if (tt === null) {
                for (; ht < M.length; ht++) tt = G(w, M[ht], q), tt !== null && (O = c(tt, O, ht), _t === null ? nt = tt : _t.sibling = tt, _t = tt);
                return bt && un(w, ht), nt
            }
            for (tt = l(tt); ht < M.length; ht++) St = U(tt, w, ht, M[ht], q), St !== null && (t && St.alternate !== null && tt.delete(St.key === null ? ht : St.key), O = c(St, O, ht), _t === null ? nt = St : _t.sibling = St, _t = St);
            return t && tt.forEach(function(ea) {
                return e(w, ea)
            }), bt && un(w, ht), nt
        }

        function st(w, O, M, q) {
            if (M == null) throw Error(u(151));
            for (var nt = null, _t = null, tt = O, ht = O = 0, St = null, Et = M.next(); tt !== null && !Et.done; ht++, Et = M.next()) {
                tt.index > ht ? (St = tt, tt = null) : St = tt.sibling;
                var ea = D(w, tt, Et.value, q);
                if (ea === null) {
                    tt === null && (tt = St);
                    break
                }
                t && tt && ea.alternate === null && e(w, tt), O = c(ea, O, ht), _t === null ? nt = ea : _t.sibling = ea, _t = ea, tt = St
            }
            if (Et.done) return a(w, tt), bt && un(w, ht), nt;
            if (tt === null) {
                for (; !Et.done; ht++, Et = M.next()) Et = G(w, Et.value, q), Et !== null && (O = c(Et, O, ht), _t === null ? nt = Et : _t.sibling = Et, _t = Et);
                return bt && un(w, ht), nt
            }
            for (tt = l(tt); !Et.done; ht++, Et = M.next()) Et = U(tt, w, ht, Et.value, q), Et !== null && (t && Et.alternate !== null && tt.delete(Et.key === null ? ht : Et.key), O = c(Et, O, ht), _t === null ? nt = Et : _t.sibling = Et, _t = Et);
            return t && tt.forEach(function(jS) {
                return e(w, jS)
            }), bt && un(w, ht), nt
        }

        function Ct(w, O, M, q) {
            if (typeof M == "object" && M !== null && M.type === E && M.key === null && (M = M.props.children), typeof M == "object" && M !== null) {
                switch (M.$$typeof) {
                    case _:
                        t: {
                            for (var nt = M.key; O !== null;) {
                                if (O.key === nt) {
                                    if (nt = M.type, nt === E) {
                                        if (O.tag === 7) {
                                            a(w, O.sibling), q = r(O, M.props.children), q.return = w, w = q;
                                            break t
                                        }
                                    } else if (O.elementType === nt || typeof nt == "object" && nt !== null && nt.$$typeof === F && Ta(nt) === O.type) {
                                        a(w, O.sibling), q = r(O, M.props), ki(q, M), q.return = w, w = q;
                                        break t
                                    }
                                    a(w, O);
                                    break
                                } else e(w, O);
                                O = O.sibling
                            }
                            M.type === E ? (q = va(M.props.children, w.mode, q, M.key), q.return = w, w = q) : (q = ls(M.type, M.key, M.props, null, w.mode, q), ki(q, M), q.return = w, w = q)
                        }
                        return y(w);
                    case A:
                        t: {
                            for (nt = M.key; O !== null;) {
                                if (O.key === nt)
                                    if (O.tag === 4 && O.stateNode.containerInfo === M.containerInfo && O.stateNode.implementation === M.implementation) {
                                        a(w, O.sibling), q = r(O, M.children || []), q.return = w, w = q;
                                        break t
                                    } else {
                                        a(w, O);
                                        break
                                    }
                                else e(w, O);
                                O = O.sibling
                            }
                            q = mr(M, w.mode, q),
                            q.return = w,
                            w = q
                        }
                        return y(w);
                    case F:
                        return M = Ta(M), Ct(w, O, M, q)
                }
                if (et(M)) return I(w, O, M, q);
                if (V(M)) {
                    if (nt = V(M), typeof nt != "function") throw Error(u(150));
                    return M = nt.call(M), st(w, O, M, q)
                }
                if (typeof M.then == "function") return Ct(w, O, ds(M), q);
                if (M.$$typeof === H) return Ct(w, O, rs(w, M), q);
                hs(w, M)
            }
            return typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint" ? (M = "" + M, O !== null && O.tag === 6 ? (a(w, O.sibling), q = r(O, M), q.return = w, w = q) : (a(w, O), q = yr(M, w.mode, q), q.return = w, w = q), y(w)) : a(w, O)
        }
        return function(w, O, M, q) {
            try {
                Zi = 0;
                var nt = Ct(w, O, M, q);
                return ni = null, nt
            } catch (tt) {
                if (tt === ei || tt === os) throw tt;
                var _t = be(29, tt, null, w.mode);
                return _t.lanes = q, _t.return = w, _t
            }
        }
    }
    var Oa = Ad(!0),
        Od = Ad(!1),
        Hn = !1;

    function wr(t) {
        t.updateQueue = {
            baseState: t.memoizedState,
            firstBaseUpdate: null,
            lastBaseUpdate: null,
            shared: {
                pending: null,
                lanes: 0,
                hiddenCallbacks: null
            },
            callbacks: null
        }
    }

    function Mr(t, e) {
        t = t.updateQueue, e.updateQueue === t && (e.updateQueue = {
            baseState: t.baseState,
            firstBaseUpdate: t.firstBaseUpdate,
            lastBaseUpdate: t.lastBaseUpdate,
            shared: t.shared,
            callbacks: null
        })
    }

    function qn(t) {
        return {
            lane: t,
            tag: 0,
            payload: null,
            callback: null,
            next: null
        }
    }

    function Yn(t, e, a) {
        var l = t.updateQueue;
        if (l === null) return null;
        if (l = l.shared, (Ot & 2) !== 0) {
            var r = l.pending;
            return r === null ? e.next = e : (e.next = r.next, r.next = e), l.pending = e, e = is(t), rd(t, null, a), e
        }
        return as(t, l, e, a), is(t)
    }

    function Fi(t, e, a) {
        if (e = e.updateQueue, e !== null && (e = e.shared, (a & 4194048) !== 0)) {
            var l = e.lanes;
            l &= t.pendingLanes, a |= l, e.lanes = a, pf(t, a)
        }
    }

    function zr(t, e) {
        var a = t.updateQueue,
            l = t.alternate;
        if (l !== null && (l = l.updateQueue, a === l)) {
            var r = null,
                c = null;
            if (a = a.firstBaseUpdate, a !== null) {
                do {
                    var y = {
                        lane: a.lane,
                        tag: a.tag,
                        payload: a.payload,
                        callback: null,
                        next: null
                    };
                    c === null ? r = c = y : c = c.next = y, a = a.next
                } while (a !== null);
                c === null ? r = c = e : c = c.next = e
            } else r = c = e;
            a = {
                baseState: l.baseState,
                firstBaseUpdate: r,
                lastBaseUpdate: c,
                shared: l.shared,
                callbacks: l.callbacks
            }, t.updateQueue = a;
            return
        }
        t = a.lastBaseUpdate, t === null ? a.firstBaseUpdate = e : t.next = e, a.lastBaseUpdate = e
    }
    var Cr = !1;

    function Ji() {
        if (Cr) {
            var t = ti;
            if (t !== null) throw t
        }
    }

    function Pi(t, e, a, l) {
        Cr = !1;
        var r = t.updateQueue;
        Hn = !1;
        var c = r.firstBaseUpdate,
            y = r.lastBaseUpdate,
            S = r.shared.pending;
        if (S !== null) {
            r.shared.pending = null;
            var T = S,
                z = T.next;
            T.next = null, y === null ? c = z : y.next = z, y = T;
            var j = t.alternate;
            j !== null && (j = j.updateQueue, S = j.lastBaseUpdate, S !== y && (S === null ? j.firstBaseUpdate = z : S.next = z, j.lastBaseUpdate = T))
        }
        if (c !== null) {
            var G = r.baseState;
            y = 0, j = z = T = null, S = c;
            do {
                var D = S.lane & -536870913,
                    U = D !== S.lane;
                if (U ? (vt & D) === D : (l & D) === D) {
                    D !== 0 && D === $a && (Cr = !0), j !== null && (j = j.next = {
                        lane: 0,
                        tag: S.tag,
                        payload: S.payload,
                        callback: null,
                        next: null
                    });
                    t: {
                        var I = t,
                            st = S;D = e;
                        var Ct = a;
                        switch (st.tag) {
                            case 1:
                                if (I = st.payload, typeof I == "function") {
                                    G = I.call(Ct, G, D);
                                    break t
                                }
                                G = I;
                                break t;
                            case 3:
                                I.flags = I.flags & -65537 | 128;
                            case 0:
                                if (I = st.payload, D = typeof I == "function" ? I.call(Ct, G, D) : I, D == null) break t;
                                G = g({}, G, D);
                                break t;
                            case 2:
                                Hn = !0
                        }
                    }
                    D = S.callback, D !== null && (t.flags |= 64, U && (t.flags |= 8192), U = r.callbacks, U === null ? r.callbacks = [D] : U.push(D))
                } else U = {
                    lane: D,
                    tag: S.tag,
                    payload: S.payload,
                    callback: S.callback,
                    next: null
                }, j === null ? (z = j = U, T = G) : j = j.next = U, y |= D;
                if (S = S.next, S === null) {
                    if (S = r.shared.pending, S === null) break;
                    U = S, S = U.next, U.next = null, r.lastBaseUpdate = U, r.shared.pending = null
                }
            } while (!0);
            j === null && (T = G), r.baseState = T, r.firstBaseUpdate = z, r.lastBaseUpdate = j, c === null && (r.shared.lanes = 0), Kn |= y, t.lanes = y, t.memoizedState = G
        }
    }

    function Rd(t, e) {
        if (typeof t != "function") throw Error(u(191, t));
        t.call(e)
    }

    function wd(t, e) {
        var a = t.callbacks;
        if (a !== null)
            for (t.callbacks = null, t = 0; t < a.length; t++) Rd(a[t], e)
    }
    var ai = R(null),
        ys = R(0);

    function Md(t, e) {
        t = vn, k(ys, t), k(ai, e), vn = t | e.baseLanes
    }

    function Dr() {
        k(ys, vn), k(ai, ai.current)
    }

    function xr() {
        vn = ys.current, Y(ai), Y(ys)
    }
    var _e = R(null),
        Le = null;

    function Gn(t) {
        var e = t.alternate;
        k(Qt, Qt.current & 1), k(_e, t), Le === null && (e === null || ai.current !== null || e.memoizedState !== null) && (Le = t)
    }

    function Nr(t) {
        k(Qt, Qt.current), k(_e, t), Le === null && (Le = t)
    }

    function zd(t) {
        t.tag === 22 ? (k(Qt, Qt.current), k(_e, t), Le === null && (Le = t)) : Qn()
    }

    function Qn() {
        k(Qt, Qt.current), k(_e, _e.current)
    }

    function Ee(t) {
        Y(_e), Le === t && (Le = null), Y(Qt)
    }
    var Qt = R(0);

    function ms(t) {
        for (var e = t; e !== null;) {
            if (e.tag === 13) {
                var a = e.memoizedState;
                if (a !== null && (a = a.dehydrated, a === null || qc(a) || Yc(a))) return e
            } else if (e.tag === 19 && (e.memoizedProps.revealOrder === "forwards" || e.memoizedProps.revealOrder === "backwards" || e.memoizedProps.revealOrder === "unstable_legacy-backwards" || e.memoizedProps.revealOrder === "together")) {
                if ((e.flags & 128) !== 0) return e
            } else if (e.child !== null) {
                e.child.return = e, e = e.child;
                continue
            }
            if (e === t) break;
            for (; e.sibling === null;) {
                if (e.return === null || e.return === t) return null;
                e = e.return
            }
            e.sibling.return = e.return, e = e.sibling
        }
        return null
    }
    var on = 0,
        dt = null,
        Mt = null,
        Kt = null,
        ps = !1,
        ii = !1,
        Ra = !1,
        gs = 0,
        Ii = 0,
        li = null,
        Rv = 0;

    function qt() {
        throw Error(u(321))
    }

    function Lr(t, e) {
        if (e === null) return !1;
        for (var a = 0; a < e.length && a < t.length; a++)
            if (!Se(t[a], e[a])) return !1;
        return !0
    }

    function Ur(t, e, a, l, r, c) {
        return on = c, dt = e, e.memoizedState = null, e.updateQueue = null, e.lanes = 0, N.H = t === null || t.memoizedState === null ? dh : Pr, Ra = !1, c = a(l, r), Ra = !1, ii && (c = Dd(e, a, l, r)), Cd(t), c
    }

    function Cd(t) {
        N.H = tl;
        var e = Mt !== null && Mt.next !== null;
        if (on = 0, Kt = Mt = dt = null, ps = !1, Ii = 0, li = null, e) throw Error(u(300));
        t === null || Zt || (t = t.dependencies, t !== null && us(t) && (Zt = !0))
    }

    function Dd(t, e, a, l) {
        dt = t;
        var r = 0;
        do {
            if (ii && (li = null), Ii = 0, ii = !1, 25 <= r) throw Error(u(301));
            if (r += 1, Kt = Mt = null, t.updateQueue != null) {
                var c = t.updateQueue;
                c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0)
            }
            N.H = hh, c = e(a, l)
        } while (ii);
        return c
    }

    function wv() {
        var t = N.H,
            e = t.useState()[0];
        return e = typeof e.then == "function" ? Wi(e) : e, t = t.useState()[0], (Mt !== null ? Mt.memoizedState : null) !== t && (dt.flags |= 1024), e
    }

    function jr() {
        var t = gs !== 0;
        return gs = 0, t
    }

    function Br(t, e, a) {
        e.updateQueue = t.updateQueue, e.flags &= -2053, t.lanes &= ~a
    }

    function Hr(t) {
        if (ps) {
            for (t = t.memoizedState; t !== null;) {
                var e = t.queue;
                e !== null && (e.pending = null), t = t.next
            }
            ps = !1
        }
        on = 0, Kt = Mt = dt = null, ii = !1, Ii = gs = 0, li = null
    }

    function le() {
        var t = {
            memoizedState: null,
            baseState: null,
            baseQueue: null,
            queue: null,
            next: null
        };
        return Kt === null ? dt.memoizedState = Kt = t : Kt = Kt.next = t, Kt
    }

    function Vt() {
        if (Mt === null) {
            var t = dt.alternate;
            t = t !== null ? t.memoizedState : null
        } else t = Mt.next;
        var e = Kt === null ? dt.memoizedState : Kt.next;
        if (e !== null) Kt = e, Mt = t;
        else {
            if (t === null) throw dt.alternate === null ? Error(u(467)) : Error(u(310));
            Mt = t, t = {
                memoizedState: Mt.memoizedState,
                baseState: Mt.baseState,
                baseQueue: Mt.baseQueue,
                queue: Mt.queue,
                next: null
            }, Kt === null ? dt.memoizedState = Kt = t : Kt = Kt.next = t
        }
        return Kt
    }

    function vs() {
        return {
            lastEffect: null,
            events: null,
            stores: null,
            memoCache: null
        }
    }

    function Wi(t) {
        var e = Ii;
        return Ii += 1, li === null && (li = []), t = _d(li, t, e), e = dt, (Kt === null ? e.memoizedState : Kt.next) === null && (e = e.alternate, N.H = e === null || e.memoizedState === null ? dh : Pr), t
    }

    function Ss(t) {
        if (t !== null && typeof t == "object") {
            if (typeof t.then == "function") return Wi(t);
            if (t.$$typeof === H) return $t(t)
        }
        throw Error(u(438, String(t)))
    }

    function qr(t) {
        var e = null,
            a = dt.updateQueue;
        if (a !== null && (e = a.memoCache), e == null) {
            var l = dt.alternate;
            l !== null && (l = l.updateQueue, l !== null && (l = l.memoCache, l != null && (e = {
                data: l.data.map(function(r) {
                    return r.slice()
                }),
                index: 0
            })))
        }
        if (e == null && (e = {
                data: [],
                index: 0
            }), a === null && (a = vs(), dt.updateQueue = a), a.memoCache = e, a = e.data[e.index], a === void 0)
            for (a = e.data[e.index] = Array(t), l = 0; l < t; l++) a[l] = rt;
        return e.index++, a
    }

    function fn(t, e) {
        return typeof e == "function" ? e(t) : e
    }

    function bs(t) {
        var e = Vt();
        return Yr(e, Mt, t)
    }

    function Yr(t, e, a) {
        var l = t.queue;
        if (l === null) throw Error(u(311));
        l.lastRenderedReducer = a;
        var r = t.baseQueue,
            c = l.pending;
        if (c !== null) {
            if (r !== null) {
                var y = r.next;
                r.next = c.next, c.next = y
            }
            e.baseQueue = r = c, l.pending = null
        }
        if (c = t.baseState, r === null) t.memoizedState = c;
        else {
            e = r.next;
            var S = y = null,
                T = null,
                z = e,
                j = !1;
            do {
                var G = z.lane & -536870913;
                if (G !== z.lane ? (vt & G) === G : (on & G) === G) {
                    var D = z.revertLane;
                    if (D === 0) T !== null && (T = T.next = {
                        lane: 0,
                        revertLane: 0,
                        gesture: null,
                        action: z.action,
                        hasEagerState: z.hasEagerState,
                        eagerState: z.eagerState,
                        next: null
                    }), G === $a && (j = !0);
                    else if ((on & D) === D) {
                        z = z.next, D === $a && (j = !0);
                        continue
                    } else G = {
                        lane: 0,
                        revertLane: z.revertLane,
                        gesture: null,
                        action: z.action,
                        hasEagerState: z.hasEagerState,
                        eagerState: z.eagerState,
                        next: null
                    }, T === null ? (S = T = G, y = c) : T = T.next = G, dt.lanes |= D, Kn |= D;
                    G = z.action, Ra && a(c, G), c = z.hasEagerState ? z.eagerState : a(c, G)
                } else D = {
                    lane: G,
                    revertLane: z.revertLane,
                    gesture: z.gesture,
                    action: z.action,
                    hasEagerState: z.hasEagerState,
                    eagerState: z.eagerState,
                    next: null
                }, T === null ? (S = T = D, y = c) : T = T.next = D, dt.lanes |= G, Kn |= G;
                z = z.next
            } while (z !== null && z !== e);
            if (T === null ? y = c : T.next = S, !Se(c, t.memoizedState) && (Zt = !0, j && (a = ti, a !== null))) throw a;
            t.memoizedState = c, t.baseState = y, t.baseQueue = T, l.lastRenderedState = c
        }
        return r === null && (l.lanes = 0), [t.memoizedState, l.dispatch]
    }

    function Gr(t) {
        var e = Vt(),
            a = e.queue;
        if (a === null) throw Error(u(311));
        a.lastRenderedReducer = t;
        var l = a.dispatch,
            r = a.pending,
            c = e.memoizedState;
        if (r !== null) {
            a.pending = null;
            var y = r = r.next;
            do c = t(c, y.action), y = y.next; while (y !== r);
            Se(c, e.memoizedState) || (Zt = !0), e.memoizedState = c, e.baseQueue === null && (e.baseState = c), a.lastRenderedState = c
        }
        return [c, l]
    }

    function xd(t, e, a) {
        var l = dt,
            r = Vt(),
            c = bt;
        if (c) {
            if (a === void 0) throw Error(u(407));
            a = a()
        } else a = e();
        var y = !Se((Mt || r).memoizedState, a);
        if (y && (r.memoizedState = a, Zt = !0), r = r.queue, Xr(Ud.bind(null, l, r, t), [t]), r.getSnapshot !== e || y || Kt !== null && Kt.memoizedState.tag & 1) {
            if (l.flags |= 2048, si(9, {
                    destroy: void 0
                }, Ld.bind(null, l, r, a, e), null), Dt === null) throw Error(u(349));
            c || (on & 127) !== 0 || Nd(l, e, a)
        }
        return a
    }

    function Nd(t, e, a) {
        t.flags |= 16384, t = {
            getSnapshot: e,
            value: a
        }, e = dt.updateQueue, e === null ? (e = vs(), dt.updateQueue = e, e.stores = [t]) : (a = e.stores, a === null ? e.stores = [t] : a.push(t))
    }

    function Ld(t, e, a, l) {
        e.value = a, e.getSnapshot = l, jd(e) && Bd(t)
    }

    function Ud(t, e, a) {
        return a(function() {
            jd(e) && Bd(t)
        })
    }

    function jd(t) {
        var e = t.getSnapshot;
        t = t.value;
        try {
            var a = e();
            return !Se(t, a)
        } catch {
            return !0
        }
    }

    function Bd(t) {
        var e = ga(t, 2);
        e !== null && me(e, t, 2)
    }

    function Qr(t) {
        var e = le();
        if (typeof t == "function") {
            var a = t;
            if (t = a(), Ra) {
                Dn(!0);
                try {
                    a()
                } finally {
                    Dn(!1)
                }
            }
        }
        return e.memoizedState = e.baseState = t, e.queue = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: fn,
            lastRenderedState: t
        }, e
    }

    function Hd(t, e, a, l) {
        return t.baseState = a, Yr(t, Mt, typeof l == "function" ? l : fn)
    }

    function Mv(t, e, a, l, r) {
        if (Ts(t)) throw Error(u(485));
        if (t = e.action, t !== null) {
            var c = {
                payload: r,
                action: t,
                next: null,
                isTransition: !0,
                status: "pending",
                value: null,
                reason: null,
                listeners: [],
                then: function(y) {
                    c.listeners.push(y)
                }
            };
            N.T !== null ? a(!0) : c.isTransition = !1, l(c), a = e.pending, a === null ? (c.next = e.pending = c, qd(e, c)) : (c.next = a.next, e.pending = a.next = c)
        }
    }

    function qd(t, e) {
        var a = e.action,
            l = e.payload,
            r = t.state;
        if (e.isTransition) {
            var c = N.T,
                y = {};
            N.T = y;
            try {
                var S = a(r, l),
                    T = N.S;
                T !== null && T(y, S), Yd(t, e, S)
            } catch (z) {
                Vr(t, e, z)
            } finally {
                c !== null && y.types !== null && (c.types = y.types), N.T = c
            }
        } else try {
            c = a(r, l), Yd(t, e, c)
        } catch (z) {
            Vr(t, e, z)
        }
    }

    function Yd(t, e, a) {
        a !== null && typeof a == "object" && typeof a.then == "function" ? a.then(function(l) {
            Gd(t, e, l)
        }, function(l) {
            return Vr(t, e, l)
        }) : Gd(t, e, a)
    }

    function Gd(t, e, a) {
        e.status = "fulfilled", e.value = a, Qd(e), t.state = a, e = t.pending, e !== null && (a = e.next, a === e ? t.pending = null : (a = a.next, e.next = a, qd(t, a)))
    }

    function Vr(t, e, a) {
        var l = t.pending;
        if (t.pending = null, l !== null) {
            l = l.next;
            do e.status = "rejected", e.reason = a, Qd(e), e = e.next; while (e !== l)
        }
        t.action = null
    }

    function Qd(t) {
        t = t.listeners;
        for (var e = 0; e < t.length; e++)(0, t[e])()
    }

    function Vd(t, e) {
        return e
    }

    function Xd(t, e) {
        if (bt) {
            var a = Dt.formState;
            if (a !== null) {
                t: {
                    var l = dt;
                    if (bt) {
                        if (Lt) {
                            e: {
                                for (var r = Lt, c = Ne; r.nodeType !== 8;) {
                                    if (!c) {
                                        r = null;
                                        break e
                                    }
                                    if (r = Ue(r.nextSibling), r === null) {
                                        r = null;
                                        break e
                                    }
                                }
                                c = r.data,
                                r = c === "F!" || c === "F" ? r : null
                            }
                            if (r) {
                                Lt = Ue(r.nextSibling), l = r.data === "F!";
                                break t
                            }
                        }
                        jn(l)
                    }
                    l = !1
                }
                l && (e = a[0])
            }
        }
        return a = le(), a.memoizedState = a.baseState = e, l = {
            pending: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: Vd,
            lastRenderedState: e
        }, a.queue = l, a = ch.bind(null, dt, l), l.dispatch = a, l = Qr(!1), c = Jr.bind(null, dt, !1, l.queue), l = le(), r = {
            state: e,
            dispatch: null,
            action: t,
            pending: null
        }, l.queue = r, a = Mv.bind(null, dt, r, c, a), r.dispatch = a, l.memoizedState = t, [e, a, !1]
    }

    function Kd(t) {
        var e = Vt();
        return Zd(e, Mt, t)
    }

    function Zd(t, e, a) {
        if (e = Yr(t, e, Vd)[0], t = bs(fn)[0], typeof e == "object" && e !== null && typeof e.then == "function") try {
            var l = Wi(e)
        } catch (y) {
            throw y === ei ? os : y
        } else l = e;
        e = Vt();
        var r = e.queue,
            c = r.dispatch;
        return a !== e.memoizedState && (dt.flags |= 2048, si(9, {
            destroy: void 0
        }, zv.bind(null, r, a), null)), [l, c, t]
    }

    function zv(t, e) {
        t.action = e
    }

    function kd(t) {
        var e = Vt(),
            a = Mt;
        if (a !== null) return Zd(e, a, t);
        Vt(), e = e.memoizedState, a = Vt();
        var l = a.queue.dispatch;
        return a.memoizedState = t, [e, l, !1]
    }

    function si(t, e, a, l) {
        return t = {
            tag: t,
            create: a,
            deps: l,
            inst: e,
            next: null
        }, e = dt.updateQueue, e === null && (e = vs(), dt.updateQueue = e), a = e.lastEffect, a === null ? e.lastEffect = t.next = t : (l = a.next, a.next = t, t.next = l, e.lastEffect = t), t
    }

    function Fd() {
        return Vt().memoizedState
    }

    function _s(t, e, a, l) {
        var r = le();
        dt.flags |= t, r.memoizedState = si(1 | e, {
            destroy: void 0
        }, a, l === void 0 ? null : l)
    }

    function Es(t, e, a, l) {
        var r = Vt();
        l = l === void 0 ? null : l;
        var c = r.memoizedState.inst;
        Mt !== null && l !== null && Lr(l, Mt.memoizedState.deps) ? r.memoizedState = si(e, c, a, l) : (dt.flags |= t, r.memoizedState = si(1 | e, c, a, l))
    }

    function Jd(t, e) {
        _s(8390656, 8, t, e)
    }

    function Xr(t, e) {
        Es(2048, 8, t, e)
    }

    function Cv(t) {
        dt.flags |= 4;
        var e = dt.updateQueue;
        if (e === null) e = vs(), dt.updateQueue = e, e.events = [t];
        else {
            var a = e.events;
            a === null ? e.events = [t] : a.push(t)
        }
    }

    function Pd(t) {
        var e = Vt().memoizedState;
        return Cv({
                ref: e,
                nextImpl: t
            }),
            function() {
                if ((Ot & 2) !== 0) throw Error(u(440));
                return e.impl.apply(void 0, arguments)
            }
    }

    function Id(t, e) {
        return Es(4, 2, t, e)
    }

    function Wd(t, e) {
        return Es(4, 4, t, e)
    }

    function $d(t, e) {
        if (typeof e == "function") {
            t = t();
            var a = e(t);
            return function() {
                typeof a == "function" ? a() : e(null)
            }
        }
        if (e != null) return t = t(), e.current = t,
            function() {
                e.current = null
            }
    }

    function th(t, e, a) {
        a = a != null ? a.concat([t]) : null, Es(4, 4, $d.bind(null, e, t), a)
    }

    function Kr() {}

    function eh(t, e) {
        var a = Vt();
        e = e === void 0 ? null : e;
        var l = a.memoizedState;
        return e !== null && Lr(e, l[1]) ? l[0] : (a.memoizedState = [t, e], t)
    }

    function nh(t, e) {
        var a = Vt();
        e = e === void 0 ? null : e;
        var l = a.memoizedState;
        if (e !== null && Lr(e, l[1])) return l[0];
        if (l = t(), Ra) {
            Dn(!0);
            try {
                t()
            } finally {
                Dn(!1)
            }
        }
        return a.memoizedState = [l, e], l
    }

    function Zr(t, e, a) {
        return a === void 0 || (on & 1073741824) !== 0 && (vt & 261930) === 0 ? t.memoizedState = e : (t.memoizedState = a, t = ay(), dt.lanes |= t, Kn |= t, a)
    }

    function ah(t, e, a, l) {
        return Se(a, e) ? a : ai.current !== null ? (t = Zr(t, a, l), Se(t, e) || (Zt = !0), t) : (on & 42) === 0 || (on & 1073741824) !== 0 && (vt & 261930) === 0 ? (Zt = !0, t.memoizedState = a) : (t = ay(), dt.lanes |= t, Kn |= t, e)
    }

    function ih(t, e, a, l, r) {
        var c = J.p;
        J.p = c !== 0 && 8 > c ? c : 8;
        var y = N.T,
            S = {};
        N.T = S, Jr(t, !1, e, a);
        try {
            var T = r(),
                z = N.S;
            if (z !== null && z(S, T), T !== null && typeof T == "object" && typeof T.then == "function") {
                var j = Ov(T, l);
                $i(t, e, j, Oe(t))
            } else $i(t, e, l, Oe(t))
        } catch (G) {
            $i(t, e, {
                then: function() {},
                status: "rejected",
                reason: G
            }, Oe())
        } finally {
            J.p = c, y !== null && S.types !== null && (y.types = S.types), N.T = y
        }
    }

    function Dv() {}

    function kr(t, e, a, l) {
        if (t.tag !== 5) throw Error(u(476));
        var r = lh(t).queue;
        ih(t, r, e, it, a === null ? Dv : function() {
            return sh(t), a(l)
        })
    }

    function lh(t) {
        var e = t.memoizedState;
        if (e !== null) return e;
        e = {
            memoizedState: it,
            baseState: it,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: fn,
                lastRenderedState: it
            },
            next: null
        };
        var a = {};
        return e.next = {
            memoizedState: a,
            baseState: a,
            baseQueue: null,
            queue: {
                pending: null,
                lanes: 0,
                dispatch: null,
                lastRenderedReducer: fn,
                lastRenderedState: a
            },
            next: null
        }, t.memoizedState = e, t = t.alternate, t !== null && (t.memoizedState = e), e
    }

    function sh(t) {
        var e = lh(t);
        e.next === null && (e = t.alternate.memoizedState), $i(t, e.next.queue, {}, Oe())
    }

    function Fr() {
        return $t(pl)
    }

    function uh() {
        return Vt().memoizedState
    }

    function rh() {
        return Vt().memoizedState
    }

    function xv(t) {
        for (var e = t.return; e !== null;) {
            switch (e.tag) {
                case 24:
                case 3:
                    var a = Oe();
                    t = qn(a);
                    var l = Yn(e, t, a);
                    l !== null && (me(l, e, a), Fi(l, e, a)), e = {
                        cache: Tr()
                    }, t.payload = e;
                    return
            }
            e = e.return
        }
    }

    function Nv(t, e, a) {
        var l = Oe();
        a = {
            lane: l,
            revertLane: 0,
            gesture: null,
            action: a,
            hasEagerState: !1,
            eagerState: null,
            next: null
        }, Ts(t) ? oh(e, a) : (a = dr(t, e, a, l), a !== null && (me(a, t, l), fh(a, e, l)))
    }

    function ch(t, e, a) {
        var l = Oe();
        $i(t, e, a, l)
    }

    function $i(t, e, a, l) {
        var r = {
            lane: l,
            revertLane: 0,
            gesture: null,
            action: a,
            hasEagerState: !1,
            eagerState: null,
            next: null
        };
        if (Ts(t)) oh(e, r);
        else {
            var c = t.alternate;
            if (t.lanes === 0 && (c === null || c.lanes === 0) && (c = e.lastRenderedReducer, c !== null)) try {
                var y = e.lastRenderedState,
                    S = c(y, a);
                if (r.hasEagerState = !0, r.eagerState = S, Se(S, y)) return as(t, e, r, 0), Dt === null && ns(), !1
            } catch {}
            if (a = dr(t, e, r, l), a !== null) return me(a, t, l), fh(a, e, l), !0
        }
        return !1
    }

    function Jr(t, e, a, l) {
        if (l = {
                lane: 2,
                revertLane: wc(),
                gesture: null,
                action: l,
                hasEagerState: !1,
                eagerState: null,
                next: null
            }, Ts(t)) {
            if (e) throw Error(u(479))
        } else e = dr(t, a, l, 2), e !== null && me(e, t, 2)
    }

    function Ts(t) {
        var e = t.alternate;
        return t === dt || e !== null && e === dt
    }

    function oh(t, e) {
        ii = ps = !0;
        var a = t.pending;
        a === null ? e.next = e : (e.next = a.next, a.next = e), t.pending = e
    }

    function fh(t, e, a) {
        if ((a & 4194048) !== 0) {
            var l = e.lanes;
            l &= t.pendingLanes, a |= l, e.lanes = a, pf(t, a)
        }
    }
    var tl = {
        readContext: $t,
        use: Ss,
        useCallback: qt,
        useContext: qt,
        useEffect: qt,
        useImperativeHandle: qt,
        useLayoutEffect: qt,
        useInsertionEffect: qt,
        useMemo: qt,
        useReducer: qt,
        useRef: qt,
        useState: qt,
        useDebugValue: qt,
        useDeferredValue: qt,
        useTransition: qt,
        useSyncExternalStore: qt,
        useId: qt,
        useHostTransitionStatus: qt,
        useFormState: qt,
        useActionState: qt,
        useOptimistic: qt,
        useMemoCache: qt,
        useCacheRefresh: qt
    };
    tl.useEffectEvent = qt;
    var dh = {
            readContext: $t,
            use: Ss,
            useCallback: function(t, e) {
                return le().memoizedState = [t, e === void 0 ? null : e], t
            },
            useContext: $t,
            useEffect: Jd,
            useImperativeHandle: function(t, e, a) {
                a = a != null ? a.concat([t]) : null, _s(4194308, 4, $d.bind(null, e, t), a)
            },
            useLayoutEffect: function(t, e) {
                return _s(4194308, 4, t, e)
            },
            useInsertionEffect: function(t, e) {
                _s(4, 2, t, e)
            },
            useMemo: function(t, e) {
                var a = le();
                e = e === void 0 ? null : e;
                var l = t();
                if (Ra) {
                    Dn(!0);
                    try {
                        t()
                    } finally {
                        Dn(!1)
                    }
                }
                return a.memoizedState = [l, e], l
            },
            useReducer: function(t, e, a) {
                var l = le();
                if (a !== void 0) {
                    var r = a(e);
                    if (Ra) {
                        Dn(!0);
                        try {
                            a(e)
                        } finally {
                            Dn(!1)
                        }
                    }
                } else r = e;
                return l.memoizedState = l.baseState = r, t = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: t,
                    lastRenderedState: r
                }, l.queue = t, t = t.dispatch = Nv.bind(null, dt, t), [l.memoizedState, t]
            },
            useRef: function(t) {
                var e = le();
                return t = {
                    current: t
                }, e.memoizedState = t
            },
            useState: function(t) {
                t = Qr(t);
                var e = t.queue,
                    a = ch.bind(null, dt, e);
                return e.dispatch = a, [t.memoizedState, a]
            },
            useDebugValue: Kr,
            useDeferredValue: function(t, e) {
                var a = le();
                return Zr(a, t, e)
            },
            useTransition: function() {
                var t = Qr(!1);
                return t = ih.bind(null, dt, t.queue, !0, !1), le().memoizedState = t, [!1, t]
            },
            useSyncExternalStore: function(t, e, a) {
                var l = dt,
                    r = le();
                if (bt) {
                    if (a === void 0) throw Error(u(407));
                    a = a()
                } else {
                    if (a = e(), Dt === null) throw Error(u(349));
                    (vt & 127) !== 0 || Nd(l, e, a)
                }
                r.memoizedState = a;
                var c = {
                    value: a,
                    getSnapshot: e
                };
                return r.queue = c, Jd(Ud.bind(null, l, c, t), [t]), l.flags |= 2048, si(9, {
                    destroy: void 0
                }, Ld.bind(null, l, c, a, e), null), a
            },
            useId: function() {
                var t = le(),
                    e = Dt.identifierPrefix;
                if (bt) {
                    var a = ke,
                        l = Ze;
                    a = (l & ~(1 << 32 - ve(l) - 1)).toString(32) + a, e = "_" + e + "R_" + a, a = gs++, 0 < a && (e += "H" + a.toString(32)), e += "_"
                } else a = Rv++, e = "_" + e + "r_" + a.toString(32) + "_";
                return t.memoizedState = e
            },
            useHostTransitionStatus: Fr,
            useFormState: Xd,
            useActionState: Xd,
            useOptimistic: function(t) {
                var e = le();
                e.memoizedState = e.baseState = t;
                var a = {
                    pending: null,
                    lanes: 0,
                    dispatch: null,
                    lastRenderedReducer: null,
                    lastRenderedState: null
                };
                return e.queue = a, e = Jr.bind(null, dt, !0, a), a.dispatch = e, [t, e]
            },
            useMemoCache: qr,
            useCacheRefresh: function() {
                return le().memoizedState = xv.bind(null, dt)
            },
            useEffectEvent: function(t) {
                var e = le(),
                    a = {
                        impl: t
                    };
                return e.memoizedState = a,
                    function() {
                        if ((Ot & 2) !== 0) throw Error(u(440));
                        return a.impl.apply(void 0, arguments)
                    }
            }
        },
        Pr = {
            readContext: $t,
            use: Ss,
            useCallback: eh,
            useContext: $t,
            useEffect: Xr,
            useImperativeHandle: th,
            useInsertionEffect: Id,
            useLayoutEffect: Wd,
            useMemo: nh,
            useReducer: bs,
            useRef: Fd,
            useState: function() {
                return bs(fn)
            },
            useDebugValue: Kr,
            useDeferredValue: function(t, e) {
                var a = Vt();
                return ah(a, Mt.memoizedState, t, e)
            },
            useTransition: function() {
                var t = bs(fn)[0],
                    e = Vt().memoizedState;
                return [typeof t == "boolean" ? t : Wi(t), e]
            },
            useSyncExternalStore: xd,
            useId: uh,
            useHostTransitionStatus: Fr,
            useFormState: Kd,
            useActionState: Kd,
            useOptimistic: function(t, e) {
                var a = Vt();
                return Hd(a, Mt, t, e)
            },
            useMemoCache: qr,
            useCacheRefresh: rh
        };
    Pr.useEffectEvent = Pd;
    var hh = {
        readContext: $t,
        use: Ss,
        useCallback: eh,
        useContext: $t,
        useEffect: Xr,
        useImperativeHandle: th,
        useInsertionEffect: Id,
        useLayoutEffect: Wd,
        useMemo: nh,
        useReducer: Gr,
        useRef: Fd,
        useState: function() {
            return Gr(fn)
        },
        useDebugValue: Kr,
        useDeferredValue: function(t, e) {
            var a = Vt();
            return Mt === null ? Zr(a, t, e) : ah(a, Mt.memoizedState, t, e)
        },
        useTransition: function() {
            var t = Gr(fn)[0],
                e = Vt().memoizedState;
            return [typeof t == "boolean" ? t : Wi(t), e]
        },
        useSyncExternalStore: xd,
        useId: uh,
        useHostTransitionStatus: Fr,
        useFormState: kd,
        useActionState: kd,
        useOptimistic: function(t, e) {
            var a = Vt();
            return Mt !== null ? Hd(a, Mt, t, e) : (a.baseState = t, [t, a.queue.dispatch])
        },
        useMemoCache: qr,
        useCacheRefresh: rh
    };
    hh.useEffectEvent = Pd;

    function Ir(t, e, a, l) {
        e = t.memoizedState, a = a(l, e), a = a == null ? e : g({}, e, a), t.memoizedState = a, t.lanes === 0 && (t.updateQueue.baseState = a)
    }
    var Wr = {
        enqueueSetState: function(t, e, a) {
            t = t._reactInternals;
            var l = Oe(),
                r = qn(l);
            r.payload = e, a != null && (r.callback = a), e = Yn(t, r, l), e !== null && (me(e, t, l), Fi(e, t, l))
        },
        enqueueReplaceState: function(t, e, a) {
            t = t._reactInternals;
            var l = Oe(),
                r = qn(l);
            r.tag = 1, r.payload = e, a != null && (r.callback = a), e = Yn(t, r, l), e !== null && (me(e, t, l), Fi(e, t, l))
        },
        enqueueForceUpdate: function(t, e) {
            t = t._reactInternals;
            var a = Oe(),
                l = qn(a);
            l.tag = 2, e != null && (l.callback = e), e = Yn(t, l, a), e !== null && (me(e, t, a), Fi(e, t, a))
        }
    };

    function yh(t, e, a, l, r, c, y) {
        return t = t.stateNode, typeof t.shouldComponentUpdate == "function" ? t.shouldComponentUpdate(l, c, y) : e.prototype && e.prototype.isPureReactComponent ? !Yi(a, l) || !Yi(r, c) : !0
    }

    function mh(t, e, a, l) {
        t = e.state, typeof e.componentWillReceiveProps == "function" && e.componentWillReceiveProps(a, l), typeof e.UNSAFE_componentWillReceiveProps == "function" && e.UNSAFE_componentWillReceiveProps(a, l), e.state !== t && Wr.enqueueReplaceState(e, e.state, null)
    }

    function wa(t, e) {
        var a = e;
        if ("ref" in e) {
            a = {};
            for (var l in e) l !== "ref" && (a[l] = e[l])
        }
        if (t = t.defaultProps) {
            a === e && (a = g({}, a));
            for (var r in t) a[r] === void 0 && (a[r] = t[r])
        }
        return a
    }

    function ph(t) {
        es(t)
    }

    function gh(t) {
        console.error(t)
    }

    function vh(t) {
        es(t)
    }

    function As(t, e) {
        try {
            var a = t.onUncaughtError;
            a(e.value, {
                componentStack: e.stack
            })
        } catch (l) {
            setTimeout(function() {
                throw l
            })
        }
    }

    function Sh(t, e, a) {
        try {
            var l = t.onCaughtError;
            l(a.value, {
                componentStack: a.stack,
                errorBoundary: e.tag === 1 ? e.stateNode : null
            })
        } catch (r) {
            setTimeout(function() {
                throw r
            })
        }
    }

    function $r(t, e, a) {
        return a = qn(a), a.tag = 3, a.payload = {
            element: null
        }, a.callback = function() {
            As(t, e)
        }, a
    }

    function bh(t) {
        return t = qn(t), t.tag = 3, t
    }

    function _h(t, e, a, l) {
        var r = a.type.getDerivedStateFromError;
        if (typeof r == "function") {
            var c = l.value;
            t.payload = function() {
                return r(c)
            }, t.callback = function() {
                Sh(e, a, l)
            }
        }
        var y = a.stateNode;
        y !== null && typeof y.componentDidCatch == "function" && (t.callback = function() {
            Sh(e, a, l), typeof r != "function" && (Zn === null ? Zn = new Set([this]) : Zn.add(this));
            var S = l.stack;
            this.componentDidCatch(l.value, {
                componentStack: S !== null ? S : ""
            })
        })
    }

    function Lv(t, e, a, l, r) {
        if (a.flags |= 32768, l !== null && typeof l == "object" && typeof l.then == "function") {
            if (e = a.alternate, e !== null && Wa(e, a, r, !0), a = _e.current, a !== null) {
                switch (a.tag) {
                    case 31:
                    case 13:
                        return Le === null ? js() : a.alternate === null && Yt === 0 && (Yt = 3), a.flags &= -257, a.flags |= 65536, a.lanes = r, l === fs ? a.flags |= 16384 : (e = a.updateQueue, e === null ? a.updateQueue = new Set([l]) : e.add(l), Ac(t, l, r)), !1;
                    case 22:
                        return a.flags |= 65536, l === fs ? a.flags |= 16384 : (e = a.updateQueue, e === null ? (e = {
                            transitions: null,
                            markerInstances: null,
                            retryQueue: new Set([l])
                        }, a.updateQueue = e) : (a = e.retryQueue, a === null ? e.retryQueue = new Set([l]) : a.add(l)), Ac(t, l, r)), !1
                }
                throw Error(u(435, a.tag))
            }
            return Ac(t, l, r), js(), !1
        }
        if (bt) return e = _e.current, e !== null ? ((e.flags & 65536) === 0 && (e.flags |= 256), e.flags |= 65536, e.lanes = r, l !== vr && (t = Error(u(422), {
            cause: l
        }), Vi(Ce(t, a)))) : (l !== vr && (e = Error(u(423), {
            cause: l
        }), Vi(Ce(e, a))), t = t.current.alternate, t.flags |= 65536, r &= -r, t.lanes |= r, l = Ce(l, a), r = $r(t.stateNode, l, r), zr(t, r), Yt !== 4 && (Yt = 2)), !1;
        var c = Error(u(520), {
            cause: l
        });
        if (c = Ce(c, a), rl === null ? rl = [c] : rl.push(c), Yt !== 4 && (Yt = 2), e === null) return !0;
        l = Ce(l, a), a = e;
        do {
            switch (a.tag) {
                case 3:
                    return a.flags |= 65536, t = r & -r, a.lanes |= t, t = $r(a.stateNode, l, t), zr(a, t), !1;
                case 1:
                    if (e = a.type, c = a.stateNode, (a.flags & 128) === 0 && (typeof e.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (Zn === null || !Zn.has(c)))) return a.flags |= 65536, r &= -r, a.lanes |= r, r = bh(r), _h(r, t, a, l), zr(a, r), !1
            }
            a = a.return
        } while (a !== null);
        return !1
    }
    var tc = Error(u(461)),
        Zt = !1;

    function te(t, e, a, l) {
        e.child = t === null ? Od(e, null, a, l) : Oa(e, t.child, a, l)
    }

    function Eh(t, e, a, l, r) {
        a = a.render;
        var c = e.ref;
        if ("ref" in l) {
            var y = {};
            for (var S in l) S !== "ref" && (y[S] = l[S])
        } else y = l;
        return _a(e), l = Ur(t, e, a, y, c, r), S = jr(), t !== null && !Zt ? (Br(t, e, r), dn(t, e, r)) : (bt && S && pr(e), e.flags |= 1, te(t, e, l, r), e.child)
    }

    function Th(t, e, a, l, r) {
        if (t === null) {
            var c = a.type;
            return typeof c == "function" && !hr(c) && c.defaultProps === void 0 && a.compare === null ? (e.tag = 15, e.type = c, Ah(t, e, c, l, r)) : (t = ls(a.type, null, l, e, e.mode, r), t.ref = e.ref, t.return = e, e.child = t)
        }
        if (c = t.child, !rc(t, r)) {
            var y = c.memoizedProps;
            if (a = a.compare, a = a !== null ? a : Yi, a(y, l) && t.ref === e.ref) return dn(t, e, r)
        }
        return e.flags |= 1, t = sn(c, l), t.ref = e.ref, t.return = e, e.child = t
    }

    function Ah(t, e, a, l, r) {
        if (t !== null) {
            var c = t.memoizedProps;
            if (Yi(c, l) && t.ref === e.ref)
                if (Zt = !1, e.pendingProps = l = c, rc(t, r))(t.flags & 131072) !== 0 && (Zt = !0);
                else return e.lanes = t.lanes, dn(t, e, r)
        }
        return ec(t, e, a, l, r)
    }

    function Oh(t, e, a, l) {
        var r = l.children,
            c = t !== null ? t.memoizedState : null;
        if (t === null && e.stateNode === null && (e.stateNode = {
                _visibility: 1,
                _pendingMarkers: null,
                _retryCache: null,
                _transitions: null
            }), l.mode === "hidden") {
            if ((e.flags & 128) !== 0) {
                if (c = c !== null ? c.baseLanes | a : a, t !== null) {
                    for (l = e.child = t.child, r = 0; l !== null;) r = r | l.lanes | l.childLanes, l = l.sibling;
                    l = r & ~c
                } else l = 0, e.child = null;
                return Rh(t, e, c, a, l)
            }
            if ((a & 536870912) !== 0) e.memoizedState = {
                baseLanes: 0,
                cachePool: null
            }, t !== null && cs(e, c !== null ? c.cachePool : null), c !== null ? Md(e, c) : Dr(), zd(e);
            else return l = e.lanes = 536870912, Rh(t, e, c !== null ? c.baseLanes | a : a, a, l)
        } else c !== null ? (cs(e, c.cachePool), Md(e, c), Qn(), e.memoizedState = null) : (t !== null && cs(e, null), Dr(), Qn());
        return te(t, e, r, a), e.child
    }

    function el(t, e) {
        return t !== null && t.tag === 22 || e.stateNode !== null || (e.stateNode = {
            _visibility: 1,
            _pendingMarkers: null,
            _retryCache: null,
            _transitions: null
        }), e.sibling
    }

    function Rh(t, e, a, l, r) {
        var c = Or();
        return c = c === null ? null : {
            parent: Xt._currentValue,
            pool: c
        }, e.memoizedState = {
            baseLanes: a,
            cachePool: c
        }, t !== null && cs(e, null), Dr(), zd(e), t !== null && Wa(t, e, l, !0), e.childLanes = r, null
    }

    function Os(t, e) {
        return e = ws({
            mode: e.mode,
            children: e.children
        }, t.mode), e.ref = t.ref, t.child = e, e.return = t, e
    }

    function wh(t, e, a) {
        return Oa(e, t.child, null, a), t = Os(e, e.pendingProps), t.flags |= 2, Ee(e), e.memoizedState = null, t
    }

    function Uv(t, e, a) {
        var l = e.pendingProps,
            r = (e.flags & 128) !== 0;
        if (e.flags &= -129, t === null) {
            if (bt) {
                if (l.mode === "hidden") return t = Os(e, l), e.lanes = 536870912, el(null, t);
                if (Nr(e), (t = Lt) ? (t = qy(t, Ne), t = t !== null && t.data === "&" ? t : null, t !== null && (e.memoizedState = {
                        dehydrated: t,
                        treeContext: Ln !== null ? {
                            id: Ze,
                            overflow: ke
                        } : null,
                        retryLane: 536870912,
                        hydrationErrors: null
                    }, a = od(t), a.return = e, e.child = a, Wt = e, Lt = null)) : t = null, t === null) throw jn(e);
                return e.lanes = 536870912, null
            }
            return Os(e, l)
        }
        var c = t.memoizedState;
        if (c !== null) {
            var y = c.dehydrated;
            if (Nr(e), r)
                if (e.flags & 256) e.flags &= -257, e = wh(t, e, a);
                else if (e.memoizedState !== null) e.child = t.child, e.flags |= 128, e = null;
            else throw Error(u(558));
            else if (Zt || Wa(t, e, a, !1), r = (a & t.childLanes) !== 0, Zt || r) {
                if (l = Dt, l !== null && (y = gf(l, a), y !== 0 && y !== c.retryLane)) throw c.retryLane = y, ga(t, y), me(l, t, y), tc;
                js(), e = wh(t, e, a)
            } else t = c.treeContext, Lt = Ue(y.nextSibling), Wt = e, bt = !0, Un = null, Ne = !1, t !== null && hd(e, t), e = Os(e, l), e.flags |= 4096;
            return e
        }
        return t = sn(t.child, {
            mode: l.mode,
            children: l.children
        }), t.ref = e.ref, e.child = t, t.return = e, t
    }

    function Rs(t, e) {
        var a = e.ref;
        if (a === null) t !== null && t.ref !== null && (e.flags |= 4194816);
        else {
            if (typeof a != "function" && typeof a != "object") throw Error(u(284));
            (t === null || t.ref !== a) && (e.flags |= 4194816)
        }
    }

    function ec(t, e, a, l, r) {
        return _a(e), a = Ur(t, e, a, l, void 0, r), l = jr(), t !== null && !Zt ? (Br(t, e, r), dn(t, e, r)) : (bt && l && pr(e), e.flags |= 1, te(t, e, a, r), e.child)
    }

    function Mh(t, e, a, l, r, c) {
        return _a(e), e.updateQueue = null, a = Dd(e, l, a, r), Cd(t), l = jr(), t !== null && !Zt ? (Br(t, e, c), dn(t, e, c)) : (bt && l && pr(e), e.flags |= 1, te(t, e, a, c), e.child)
    }

    function zh(t, e, a, l, r) {
        if (_a(e), e.stateNode === null) {
            var c = Fa,
                y = a.contextType;
            typeof y == "object" && y !== null && (c = $t(y)), c = new a(l, c), e.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = Wr, e.stateNode = c, c._reactInternals = e, c = e.stateNode, c.props = l, c.state = e.memoizedState, c.refs = {}, wr(e), y = a.contextType, c.context = typeof y == "object" && y !== null ? $t(y) : Fa, c.state = e.memoizedState, y = a.getDerivedStateFromProps, typeof y == "function" && (Ir(e, a, y, l), c.state = e.memoizedState), typeof a.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (y = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), y !== c.state && Wr.enqueueReplaceState(c, c.state, null), Pi(e, l, c, r), Ji(), c.state = e.memoizedState), typeof c.componentDidMount == "function" && (e.flags |= 4194308), l = !0
        } else if (t === null) {
            c = e.stateNode;
            var S = e.memoizedProps,
                T = wa(a, S);
            c.props = T;
            var z = c.context,
                j = a.contextType;
            y = Fa, typeof j == "object" && j !== null && (y = $t(j));
            var G = a.getDerivedStateFromProps;
            j = typeof G == "function" || typeof c.getSnapshotBeforeUpdate == "function", S = e.pendingProps !== S, j || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (S || z !== y) && mh(e, c, l, y), Hn = !1;
            var D = e.memoizedState;
            c.state = D, Pi(e, l, c, r), Ji(), z = e.memoizedState, S || D !== z || Hn ? (typeof G == "function" && (Ir(e, a, G, l), z = e.memoizedState), (T = Hn || yh(e, a, T, l, D, z, y)) ? (j || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (e.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (e.flags |= 4194308), e.memoizedProps = l, e.memoizedState = z), c.props = l, c.state = z, c.context = y, l = T) : (typeof c.componentDidMount == "function" && (e.flags |= 4194308), l = !1)
        } else {
            c = e.stateNode, Mr(t, e), y = e.memoizedProps, j = wa(a, y), c.props = j, G = e.pendingProps, D = c.context, z = a.contextType, T = Fa, typeof z == "object" && z !== null && (T = $t(z)), S = a.getDerivedStateFromProps, (z = typeof S == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (y !== G || D !== T) && mh(e, c, l, T), Hn = !1, D = e.memoizedState, c.state = D, Pi(e, l, c, r), Ji();
            var U = e.memoizedState;
            y !== G || D !== U || Hn || t !== null && t.dependencies !== null && us(t.dependencies) ? (typeof S == "function" && (Ir(e, a, S, l), U = e.memoizedState), (j = Hn || yh(e, a, j, l, D, U, T) || t !== null && t.dependencies !== null && us(t.dependencies)) ? (z || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(l, U, T), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(l, U, T)), typeof c.componentDidUpdate == "function" && (e.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (e.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || y === t.memoizedProps && D === t.memoizedState || (e.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || y === t.memoizedProps && D === t.memoizedState || (e.flags |= 1024), e.memoizedProps = l, e.memoizedState = U), c.props = l, c.state = U, c.context = T, l = j) : (typeof c.componentDidUpdate != "function" || y === t.memoizedProps && D === t.memoizedState || (e.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || y === t.memoizedProps && D === t.memoizedState || (e.flags |= 1024), l = !1)
        }
        return c = l, Rs(t, e), l = (e.flags & 128) !== 0, c || l ? (c = e.stateNode, a = l && typeof a.getDerivedStateFromError != "function" ? null : c.render(), e.flags |= 1, t !== null && l ? (e.child = Oa(e, t.child, null, r), e.child = Oa(e, null, a, r)) : te(t, e, a, r), e.memoizedState = c.state, t = e.child) : t = dn(t, e, r), t
    }

    function Ch(t, e, a, l) {
        return Sa(), e.flags |= 256, te(t, e, a, l), e.child
    }
    var nc = {
        dehydrated: null,
        treeContext: null,
        retryLane: 0,
        hydrationErrors: null
    };

    function ac(t) {
        return {
            baseLanes: t,
            cachePool: Sd()
        }
    }

    function ic(t, e, a) {
        return t = t !== null ? t.childLanes & ~a : 0, e && (t |= Ae), t
    }

    function Dh(t, e, a) {
        var l = e.pendingProps,
            r = !1,
            c = (e.flags & 128) !== 0,
            y;
        if ((y = c) || (y = t !== null && t.memoizedState === null ? !1 : (Qt.current & 2) !== 0), y && (r = !0, e.flags &= -129), y = (e.flags & 32) !== 0, e.flags &= -33, t === null) {
            if (bt) {
                if (r ? Gn(e) : Qn(), (t = Lt) ? (t = qy(t, Ne), t = t !== null && t.data !== "&" ? t : null, t !== null && (e.memoizedState = {
                        dehydrated: t,
                        treeContext: Ln !== null ? {
                            id: Ze,
                            overflow: ke
                        } : null,
                        retryLane: 536870912,
                        hydrationErrors: null
                    }, a = od(t), a.return = e, e.child = a, Wt = e, Lt = null)) : t = null, t === null) throw jn(e);
                return Yc(t) ? e.lanes = 32 : e.lanes = 536870912, null
            }
            var S = l.children;
            return l = l.fallback, r ? (Qn(), r = e.mode, S = ws({
                mode: "hidden",
                children: S
            }, r), l = va(l, r, a, null), S.return = e, l.return = e, S.sibling = l, e.child = S, l = e.child, l.memoizedState = ac(a), l.childLanes = ic(t, y, a), e.memoizedState = nc, el(null, l)) : (Gn(e), lc(e, S))
        }
        var T = t.memoizedState;
        if (T !== null && (S = T.dehydrated, S !== null)) {
            if (c) e.flags & 256 ? (Gn(e), e.flags &= -257, e = sc(t, e, a)) : e.memoizedState !== null ? (Qn(), e.child = t.child, e.flags |= 128, e = null) : (Qn(), S = l.fallback, r = e.mode, l = ws({
                mode: "visible",
                children: l.children
            }, r), S = va(S, r, a, null), S.flags |= 2, l.return = e, S.return = e, l.sibling = S, e.child = l, Oa(e, t.child, null, a), l = e.child, l.memoizedState = ac(a), l.childLanes = ic(t, y, a), e.memoizedState = nc, e = el(null, l));
            else if (Gn(e), Yc(S)) {
                if (y = S.nextSibling && S.nextSibling.dataset, y) var z = y.dgst;
                y = z, l = Error(u(419)), l.stack = "", l.digest = y, Vi({
                    value: l,
                    source: null,
                    stack: null
                }), e = sc(t, e, a)
            } else if (Zt || Wa(t, e, a, !1), y = (a & t.childLanes) !== 0, Zt || y) {
                if (y = Dt, y !== null && (l = gf(y, a), l !== 0 && l !== T.retryLane)) throw T.retryLane = l, ga(t, l), me(y, t, l), tc;
                qc(S) || js(), e = sc(t, e, a)
            } else qc(S) ? (e.flags |= 192, e.child = t.child, e = null) : (t = T.treeContext, Lt = Ue(S.nextSibling), Wt = e, bt = !0, Un = null, Ne = !1, t !== null && hd(e, t), e = lc(e, l.children), e.flags |= 4096);
            return e
        }
        return r ? (Qn(), S = l.fallback, r = e.mode, T = t.child, z = T.sibling, l = sn(T, {
            mode: "hidden",
            children: l.children
        }), l.subtreeFlags = T.subtreeFlags & 65011712, z !== null ? S = sn(z, S) : (S = va(S, r, a, null), S.flags |= 2), S.return = e, l.return = e, l.sibling = S, e.child = l, el(null, l), l = e.child, S = t.child.memoizedState, S === null ? S = ac(a) : (r = S.cachePool, r !== null ? (T = Xt._currentValue, r = r.parent !== T ? {
            parent: T,
            pool: T
        } : r) : r = Sd(), S = {
            baseLanes: S.baseLanes | a,
            cachePool: r
        }), l.memoizedState = S, l.childLanes = ic(t, y, a), e.memoizedState = nc, el(t.child, l)) : (Gn(e), a = t.child, t = a.sibling, a = sn(a, {
            mode: "visible",
            children: l.children
        }), a.return = e, a.sibling = null, t !== null && (y = e.deletions, y === null ? (e.deletions = [t], e.flags |= 16) : y.push(t)), e.child = a, e.memoizedState = null, a)
    }

    function lc(t, e) {
        return e = ws({
            mode: "visible",
            children: e
        }, t.mode), e.return = t, t.child = e
    }

    function ws(t, e) {
        return t = be(22, t, null, e), t.lanes = 0, t
    }

    function sc(t, e, a) {
        return Oa(e, t.child, null, a), t = lc(e, e.pendingProps.children), t.flags |= 2, e.memoizedState = null, t
    }

    function xh(t, e, a) {
        t.lanes |= e;
        var l = t.alternate;
        l !== null && (l.lanes |= e), _r(t.return, e, a)
    }

    function uc(t, e, a, l, r, c) {
        var y = t.memoizedState;
        y === null ? t.memoizedState = {
            isBackwards: e,
            rendering: null,
            renderingStartTime: 0,
            last: l,
            tail: a,
            tailMode: r,
            treeForkCount: c
        } : (y.isBackwards = e, y.rendering = null, y.renderingStartTime = 0, y.last = l, y.tail = a, y.tailMode = r, y.treeForkCount = c)
    }

    function Nh(t, e, a) {
        var l = e.pendingProps,
            r = l.revealOrder,
            c = l.tail;
        l = l.children;
        var y = Qt.current,
            S = (y & 2) !== 0;
        if (S ? (y = y & 1 | 2, e.flags |= 128) : y &= 1, k(Qt, y), te(t, e, l, a), l = bt ? Qi : 0, !S && t !== null && (t.flags & 128) !== 0) t: for (t = e.child; t !== null;) {
            if (t.tag === 13) t.memoizedState !== null && xh(t, a, e);
            else if (t.tag === 19) xh(t, a, e);
            else if (t.child !== null) {
                t.child.return = t, t = t.child;
                continue
            }
            if (t === e) break t;
            for (; t.sibling === null;) {
                if (t.return === null || t.return === e) break t;
                t = t.return
            }
            t.sibling.return = t.return, t = t.sibling
        }
        switch (r) {
            case "forwards":
                for (a = e.child, r = null; a !== null;) t = a.alternate, t !== null && ms(t) === null && (r = a), a = a.sibling;
                a = r, a === null ? (r = e.child, e.child = null) : (r = a.sibling, a.sibling = null), uc(e, !1, r, a, c, l);
                break;
            case "backwards":
            case "unstable_legacy-backwards":
                for (a = null, r = e.child, e.child = null; r !== null;) {
                    if (t = r.alternate, t !== null && ms(t) === null) {
                        e.child = r;
                        break
                    }
                    t = r.sibling, r.sibling = a, a = r, r = t
                }
                uc(e, !0, a, null, c, l);
                break;
            case "together":
                uc(e, !1, null, null, void 0, l);
                break;
            default:
                e.memoizedState = null
        }
        return e.child
    }

    function dn(t, e, a) {
        if (t !== null && (e.dependencies = t.dependencies), Kn |= e.lanes, (a & e.childLanes) === 0)
            if (t !== null) {
                if (Wa(t, e, a, !1), (a & e.childLanes) === 0) return null
            } else return null;
        if (t !== null && e.child !== t.child) throw Error(u(153));
        if (e.child !== null) {
            for (t = e.child, a = sn(t, t.pendingProps), e.child = a, a.return = e; t.sibling !== null;) t = t.sibling, a = a.sibling = sn(t, t.pendingProps), a.return = e;
            a.sibling = null
        }
        return e.child
    }

    function rc(t, e) {
        return (t.lanes & e) !== 0 ? !0 : (t = t.dependencies, !!(t !== null && us(t)))
    }

    function jv(t, e, a) {
        switch (e.tag) {
            case 3:
                At(e, e.stateNode.containerInfo), Bn(e, Xt, t.memoizedState.cache), Sa();
                break;
            case 27:
            case 5:
                Ke(e);
                break;
            case 4:
                At(e, e.stateNode.containerInfo);
                break;
            case 10:
                Bn(e, e.type, e.memoizedProps.value);
                break;
            case 31:
                if (e.memoizedState !== null) return e.flags |= 128, Nr(e), null;
                break;
            case 13:
                var l = e.memoizedState;
                if (l !== null) return l.dehydrated !== null ? (Gn(e), e.flags |= 128, null) : (a & e.child.childLanes) !== 0 ? Dh(t, e, a) : (Gn(e), t = dn(t, e, a), t !== null ? t.sibling : null);
                Gn(e);
                break;
            case 19:
                var r = (t.flags & 128) !== 0;
                if (l = (a & e.childLanes) !== 0, l || (Wa(t, e, a, !1), l = (a & e.childLanes) !== 0), r) {
                    if (l) return Nh(t, e, a);
                    e.flags |= 128
                }
                if (r = e.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), k(Qt, Qt.current), l) break;
                return null;
            case 22:
                return e.lanes = 0, Oh(t, e, a, e.pendingProps);
            case 24:
                Bn(e, Xt, t.memoizedState.cache)
        }
        return dn(t, e, a)
    }

    function Lh(t, e, a) {
        if (t !== null)
            if (t.memoizedProps !== e.pendingProps) Zt = !0;
            else {
                if (!rc(t, a) && (e.flags & 128) === 0) return Zt = !1, jv(t, e, a);
                Zt = (t.flags & 131072) !== 0
            }
        else Zt = !1, bt && (e.flags & 1048576) !== 0 && dd(e, Qi, e.index);
        switch (e.lanes = 0, e.tag) {
            case 16:
                t: {
                    var l = e.pendingProps;
                    if (t = Ta(e.elementType), e.type = t, typeof t == "function") hr(t) ? (l = wa(t, l), e.tag = 1, e = zh(null, e, t, l, a)) : (e.tag = 0, e = ec(null, e, t, l, a));
                    else {
                        if (t != null) {
                            var r = t.$$typeof;
                            if (r === K) {
                                e.tag = 11, e = Eh(null, e, t, l, a);
                                break t
                            } else if (r === L) {
                                e.tag = 14, e = Th(null, e, t, l, a);
                                break t
                            }
                        }
                        throw e = ct(t) || t, Error(u(306, e, ""))
                    }
                }
                return e;
            case 0:
                return ec(t, e, e.type, e.pendingProps, a);
            case 1:
                return l = e.type, r = wa(l, e.pendingProps), zh(t, e, l, r, a);
            case 3:
                t: {
                    if (At(e, e.stateNode.containerInfo), t === null) throw Error(u(387));l = e.pendingProps;
                    var c = e.memoizedState;r = c.element,
                    Mr(t, e),
                    Pi(e, l, null, a);
                    var y = e.memoizedState;
                    if (l = y.cache, Bn(e, Xt, l), l !== c.cache && Er(e, [Xt], a, !0), Ji(), l = y.element, c.isDehydrated)
                        if (c = {
                                element: l,
                                isDehydrated: !1,
                                cache: y.cache
                            }, e.updateQueue.baseState = c, e.memoizedState = c, e.flags & 256) {
                            e = Ch(t, e, l, a);
                            break t
                        } else if (l !== r) {
                        r = Ce(Error(u(424)), e), Vi(r), e = Ch(t, e, l, a);
                        break t
                    } else
                        for (t = e.stateNode.containerInfo, t.nodeType === 9 ? t = t.body : t = t.nodeName === "HTML" ? t.ownerDocument.body : t, Lt = Ue(t.firstChild), Wt = e, bt = !0, Un = null, Ne = !0, a = Od(e, null, l, a), e.child = a; a;) a.flags = a.flags & -3 | 4096, a = a.sibling;
                    else {
                        if (Sa(), l === r) {
                            e = dn(t, e, a);
                            break t
                        }
                        te(t, e, l, a)
                    }
                    e = e.child
                }
                return e;
            case 26:
                return Rs(t, e), t === null ? (a = Ky(e.type, null, e.pendingProps, null)) ? e.memoizedState = a : bt || (a = e.type, t = e.pendingProps, l = Vs(yt.current).createElement(a), l[It] = e, l[ce] = t, ee(l, a, t), Jt(l), e.stateNode = l) : e.memoizedState = Ky(e.type, t.memoizedProps, e.pendingProps, t.memoizedState), null;
            case 27:
                return Ke(e), t === null && bt && (l = e.stateNode = Qy(e.type, e.pendingProps, yt.current), Wt = e, Ne = !0, r = Lt, Pn(e.type) ? (Gc = r, Lt = Ue(l.firstChild)) : Lt = r), te(t, e, e.pendingProps.children, a), Rs(t, e), t === null && (e.flags |= 4194304), e.child;
            case 5:
                return t === null && bt && ((r = l = Lt) && (l = dS(l, e.type, e.pendingProps, Ne), l !== null ? (e.stateNode = l, Wt = e, Lt = Ue(l.firstChild), Ne = !1, r = !0) : r = !1), r || jn(e)), Ke(e), r = e.type, c = e.pendingProps, y = t !== null ? t.memoizedProps : null, l = c.children, jc(r, c) ? l = null : y !== null && jc(r, y) && (e.flags |= 32), e.memoizedState !== null && (r = Ur(t, e, wv, null, null, a), pl._currentValue = r), Rs(t, e), te(t, e, l, a), e.child;
            case 6:
                return t === null && bt && ((t = a = Lt) && (a = hS(a, e.pendingProps, Ne), a !== null ? (e.stateNode = a, Wt = e, Lt = null, t = !0) : t = !1), t || jn(e)), null;
            case 13:
                return Dh(t, e, a);
            case 4:
                return At(e, e.stateNode.containerInfo), l = e.pendingProps, t === null ? e.child = Oa(e, null, l, a) : te(t, e, l, a), e.child;
            case 11:
                return Eh(t, e, e.type, e.pendingProps, a);
            case 7:
                return te(t, e, e.pendingProps, a), e.child;
            case 8:
                return te(t, e, e.pendingProps.children, a), e.child;
            case 12:
                return te(t, e, e.pendingProps.children, a), e.child;
            case 10:
                return l = e.pendingProps, Bn(e, e.type, l.value), te(t, e, l.children, a), e.child;
            case 9:
                return r = e.type._context, l = e.pendingProps.children, _a(e), r = $t(r), l = l(r), e.flags |= 1, te(t, e, l, a), e.child;
            case 14:
                return Th(t, e, e.type, e.pendingProps, a);
            case 15:
                return Ah(t, e, e.type, e.pendingProps, a);
            case 19:
                return Nh(t, e, a);
            case 31:
                return Uv(t, e, a);
            case 22:
                return Oh(t, e, a, e.pendingProps);
            case 24:
                return _a(e), l = $t(Xt), t === null ? (r = Or(), r === null && (r = Dt, c = Tr(), r.pooledCache = c, c.refCount++, c !== null && (r.pooledCacheLanes |= a), r = c), e.memoizedState = {
                    parent: l,
                    cache: r
                }, wr(e), Bn(e, Xt, r)) : ((t.lanes & a) !== 0 && (Mr(t, e), Pi(e, null, null, a), Ji()), r = t.memoizedState, c = e.memoizedState, r.parent !== l ? (r = {
                    parent: l,
                    cache: l
                }, e.memoizedState = r, e.lanes === 0 && (e.memoizedState = e.updateQueue.baseState = r), Bn(e, Xt, l)) : (l = c.cache, Bn(e, Xt, l), l !== r.cache && Er(e, [Xt], a, !0))), te(t, e, e.pendingProps.children, a), e.child;
            case 29:
                throw e.pendingProps
        }
        throw Error(u(156, e.tag))
    }

    function hn(t) {
        t.flags |= 4
    }

    function cc(t, e, a, l, r) {
        if ((e = (t.mode & 32) !== 0) && (e = !1), e) {
            if (t.flags |= 16777216, (r & 335544128) === r)
                if (t.stateNode.complete) t.flags |= 8192;
                else if (uy()) t.flags |= 8192;
            else throw Aa = fs, Rr
        } else t.flags &= -16777217
    }

    function Uh(t, e) {
        if (e.type !== "stylesheet" || (e.state.loading & 4) !== 0) t.flags &= -16777217;
        else if (t.flags |= 16777216, !Py(e))
            if (uy()) t.flags |= 8192;
            else throw Aa = fs, Rr
    }

    function Ms(t, e) {
        e !== null && (t.flags |= 4), t.flags & 16384 && (e = t.tag !== 22 ? yf() : 536870912, t.lanes |= e, oi |= e)
    }

    function nl(t, e) {
        if (!bt) switch (t.tailMode) {
            case "hidden":
                e = t.tail;
                for (var a = null; e !== null;) e.alternate !== null && (a = e), e = e.sibling;
                a === null ? t.tail = null : a.sibling = null;
                break;
            case "collapsed":
                a = t.tail;
                for (var l = null; a !== null;) a.alternate !== null && (l = a), a = a.sibling;
                l === null ? e || t.tail === null ? t.tail = null : t.tail.sibling = null : l.sibling = null
        }
    }

    function Ut(t) {
        var e = t.alternate !== null && t.alternate.child === t.child,
            a = 0,
            l = 0;
        if (e)
            for (var r = t.child; r !== null;) a |= r.lanes | r.childLanes, l |= r.subtreeFlags & 65011712, l |= r.flags & 65011712, r.return = t, r = r.sibling;
        else
            for (r = t.child; r !== null;) a |= r.lanes | r.childLanes, l |= r.subtreeFlags, l |= r.flags, r.return = t, r = r.sibling;
        return t.subtreeFlags |= l, t.childLanes = a, e
    }

    function Bv(t, e, a) {
        var l = e.pendingProps;
        switch (gr(e), e.tag) {
            case 16:
            case 15:
            case 0:
            case 11:
            case 7:
            case 8:
            case 12:
            case 9:
            case 14:
                return Ut(e), null;
            case 1:
                return Ut(e), null;
            case 3:
                return a = e.stateNode, l = null, t !== null && (l = t.memoizedState.cache), e.memoizedState.cache !== l && (e.flags |= 2048), cn(Xt), Nt(), a.pendingContext && (a.context = a.pendingContext, a.pendingContext = null), (t === null || t.child === null) && (Ia(e) ? hn(e) : t === null || t.memoizedState.isDehydrated && (e.flags & 256) === 0 || (e.flags |= 1024, Sr())), Ut(e), null;
            case 26:
                var r = e.type,
                    c = e.memoizedState;
                return t === null ? (hn(e), c !== null ? (Ut(e), Uh(e, c)) : (Ut(e), cc(e, r, null, l, a))) : c ? c !== t.memoizedState ? (hn(e), Ut(e), Uh(e, c)) : (Ut(e), e.flags &= -16777217) : (t = t.memoizedProps, t !== l && hn(e), Ut(e), cc(e, r, t, l, a)), null;
            case 27:
                if (oa(e), a = yt.current, r = e.type, t !== null && e.stateNode != null) t.memoizedProps !== l && hn(e);
                else {
                    if (!l) {
                        if (e.stateNode === null) throw Error(u(166));
                        return Ut(e), null
                    }
                    t = W.current, Ia(e) ? yd(e) : (t = Qy(r, l, a), e.stateNode = t, hn(e))
                }
                return Ut(e), null;
            case 5:
                if (oa(e), r = e.type, t !== null && e.stateNode != null) t.memoizedProps !== l && hn(e);
                else {
                    if (!l) {
                        if (e.stateNode === null) throw Error(u(166));
                        return Ut(e), null
                    }
                    if (c = W.current, Ia(e)) yd(e);
                    else {
                        var y = Vs(yt.current);
                        switch (c) {
                            case 1:
                                c = y.createElementNS("http://www.w3.org/2000/svg", r);
                                break;
                            case 2:
                                c = y.createElementNS("http://www.w3.org/1998/Math/MathML", r);
                                break;
                            default:
                                switch (r) {
                                    case "svg":
                                        c = y.createElementNS("http://www.w3.org/2000/svg", r);
                                        break;
                                    case "math":
                                        c = y.createElementNS("http://www.w3.org/1998/Math/MathML", r);
                                        break;
                                    case "script":
                                        c = y.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(c.firstChild);
                                        break;
                                    case "select":
                                        c = typeof l.is == "string" ? y.createElement("select", {
                                            is: l.is
                                        }) : y.createElement("select"), l.multiple ? c.multiple = !0 : l.size && (c.size = l.size);
                                        break;
                                    default:
                                        c = typeof l.is == "string" ? y.createElement(r, {
                                            is: l.is
                                        }) : y.createElement(r)
                                }
                        }
                        c[It] = e, c[ce] = l;
                        t: for (y = e.child; y !== null;) {
                            if (y.tag === 5 || y.tag === 6) c.appendChild(y.stateNode);
                            else if (y.tag !== 4 && y.tag !== 27 && y.child !== null) {
                                y.child.return = y, y = y.child;
                                continue
                            }
                            if (y === e) break t;
                            for (; y.sibling === null;) {
                                if (y.return === null || y.return === e) break t;
                                y = y.return
                            }
                            y.sibling.return = y.return, y = y.sibling
                        }
                        e.stateNode = c;
                        t: switch (ee(c, r, l), r) {
                            case "button":
                            case "input":
                            case "select":
                            case "textarea":
                                l = !!l.autoFocus;
                                break t;
                            case "img":
                                l = !0;
                                break t;
                            default:
                                l = !1
                        }
                        l && hn(e)
                    }
                }
                return Ut(e), cc(e, e.type, t === null ? null : t.memoizedProps, e.pendingProps, a), null;
            case 6:
                if (t && e.stateNode != null) t.memoizedProps !== l && hn(e);
                else {
                    if (typeof l != "string" && e.stateNode === null) throw Error(u(166));
                    if (t = yt.current, Ia(e)) {
                        if (t = e.stateNode, a = e.memoizedProps, l = null, r = Wt, r !== null) switch (r.tag) {
                            case 27:
                            case 5:
                                l = r.memoizedProps
                        }
                        t[It] = e, t = !!(t.nodeValue === a || l !== null && l.suppressHydrationWarning === !0 || Dy(t.nodeValue, a)), t || jn(e, !0)
                    } else t = Vs(t).createTextNode(l), t[It] = e, e.stateNode = t
                }
                return Ut(e), null;
            case 31:
                if (a = e.memoizedState, t === null || t.memoizedState !== null) {
                    if (l = Ia(e), a !== null) {
                        if (t === null) {
                            if (!l) throw Error(u(318));
                            if (t = e.memoizedState, t = t !== null ? t.dehydrated : null, !t) throw Error(u(557));
                            t[It] = e
                        } else Sa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
                        Ut(e), t = !1
                    } else a = Sr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = a), t = !0;
                    if (!t) return e.flags & 256 ? (Ee(e), e) : (Ee(e), null);
                    if ((e.flags & 128) !== 0) throw Error(u(558))
                }
                return Ut(e), null;
            case 13:
                if (l = e.memoizedState, t === null || t.memoizedState !== null && t.memoizedState.dehydrated !== null) {
                    if (r = Ia(e), l !== null && l.dehydrated !== null) {
                        if (t === null) {
                            if (!r) throw Error(u(318));
                            if (r = e.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(u(317));
                            r[It] = e
                        } else Sa(), (e.flags & 128) === 0 && (e.memoizedState = null), e.flags |= 4;
                        Ut(e), r = !1
                    } else r = Sr(), t !== null && t.memoizedState !== null && (t.memoizedState.hydrationErrors = r), r = !0;
                    if (!r) return e.flags & 256 ? (Ee(e), e) : (Ee(e), null)
                }
                return Ee(e), (e.flags & 128) !== 0 ? (e.lanes = a, e) : (a = l !== null, t = t !== null && t.memoizedState !== null, a && (l = e.child, r = null, l.alternate !== null && l.alternate.memoizedState !== null && l.alternate.memoizedState.cachePool !== null && (r = l.alternate.memoizedState.cachePool.pool), c = null, l.memoizedState !== null && l.memoizedState.cachePool !== null && (c = l.memoizedState.cachePool.pool), c !== r && (l.flags |= 2048)), a !== t && a && (e.child.flags |= 8192), Ms(e, e.updateQueue), Ut(e), null);
            case 4:
                return Nt(), t === null && Dc(e.stateNode.containerInfo), Ut(e), null;
            case 10:
                return cn(e.type), Ut(e), null;
            case 19:
                if (Y(Qt), l = e.memoizedState, l === null) return Ut(e), null;
                if (r = (e.flags & 128) !== 0, c = l.rendering, c === null)
                    if (r) nl(l, !1);
                    else {
                        if (Yt !== 0 || t !== null && (t.flags & 128) !== 0)
                            for (t = e.child; t !== null;) {
                                if (c = ms(t), c !== null) {
                                    for (e.flags |= 128, nl(l, !1), t = c.updateQueue, e.updateQueue = t, Ms(e, t), e.subtreeFlags = 0, t = a, a = e.child; a !== null;) cd(a, t), a = a.sibling;
                                    return k(Qt, Qt.current & 1 | 2), bt && un(e, l.treeForkCount), e.child
                                }
                                t = t.sibling
                            }
                        l.tail !== null && pe() > Ns && (e.flags |= 128, r = !0, nl(l, !1), e.lanes = 4194304)
                    }
                else {
                    if (!r)
                        if (t = ms(c), t !== null) {
                            if (e.flags |= 128, r = !0, t = t.updateQueue, e.updateQueue = t, Ms(e, t), nl(l, !0), l.tail === null && l.tailMode === "hidden" && !c.alternate && !bt) return Ut(e), null
                        } else 2 * pe() - l.renderingStartTime > Ns && a !== 536870912 && (e.flags |= 128, r = !0, nl(l, !1), e.lanes = 4194304);
                    l.isBackwards ? (c.sibling = e.child, e.child = c) : (t = l.last, t !== null ? t.sibling = c : e.child = c, l.last = c)
                }
                return l.tail !== null ? (t = l.tail, l.rendering = t, l.tail = t.sibling, l.renderingStartTime = pe(), t.sibling = null, a = Qt.current, k(Qt, r ? a & 1 | 2 : a & 1), bt && un(e, l.treeForkCount), t) : (Ut(e), null);
            case 22:
            case 23:
                return Ee(e), xr(), l = e.memoizedState !== null, t !== null ? t.memoizedState !== null !== l && (e.flags |= 8192) : l && (e.flags |= 8192), l ? (a & 536870912) !== 0 && (e.flags & 128) === 0 && (Ut(e), e.subtreeFlags & 6 && (e.flags |= 8192)) : Ut(e), a = e.updateQueue, a !== null && Ms(e, a.retryQueue), a = null, t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), l = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), l !== a && (e.flags |= 2048), t !== null && Y(Ea), null;
            case 24:
                return a = null, t !== null && (a = t.memoizedState.cache), e.memoizedState.cache !== a && (e.flags |= 2048), cn(Xt), Ut(e), null;
            case 25:
                return null;
            case 30:
                return null
        }
        throw Error(u(156, e.tag))
    }

    function Hv(t, e) {
        switch (gr(e), e.tag) {
            case 1:
                return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
            case 3:
                return cn(Xt), Nt(), t = e.flags, (t & 65536) !== 0 && (t & 128) === 0 ? (e.flags = t & -65537 | 128, e) : null;
            case 26:
            case 27:
            case 5:
                return oa(e), null;
            case 31:
                if (e.memoizedState !== null) {
                    if (Ee(e), e.alternate === null) throw Error(u(340));
                    Sa()
                }
                return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
            case 13:
                if (Ee(e), t = e.memoizedState, t !== null && t.dehydrated !== null) {
                    if (e.alternate === null) throw Error(u(340));
                    Sa()
                }
                return t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
            case 19:
                return Y(Qt), null;
            case 4:
                return Nt(), null;
            case 10:
                return cn(e.type), null;
            case 22:
            case 23:
                return Ee(e), xr(), t !== null && Y(Ea), t = e.flags, t & 65536 ? (e.flags = t & -65537 | 128, e) : null;
            case 24:
                return cn(Xt), null;
            case 25:
                return null;
            default:
                return null
        }
    }

    function jh(t, e) {
        switch (gr(e), e.tag) {
            case 3:
                cn(Xt), Nt();
                break;
            case 26:
            case 27:
            case 5:
                oa(e);
                break;
            case 4:
                Nt();
                break;
            case 31:
                e.memoizedState !== null && Ee(e);
                break;
            case 13:
                Ee(e);
                break;
            case 19:
                Y(Qt);
                break;
            case 10:
                cn(e.type);
                break;
            case 22:
            case 23:
                Ee(e), xr(), t !== null && Y(Ea);
                break;
            case 24:
                cn(Xt)
        }
    }

    function al(t, e) {
        try {
            var a = e.updateQueue,
                l = a !== null ? a.lastEffect : null;
            if (l !== null) {
                var r = l.next;
                a = r;
                do {
                    if ((a.tag & t) === t) {
                        l = void 0;
                        var c = a.create,
                            y = a.inst;
                        l = c(), y.destroy = l
                    }
                    a = a.next
                } while (a !== r)
            }
        } catch (S) {
            wt(e, e.return, S)
        }
    }

    function Vn(t, e, a) {
        try {
            var l = e.updateQueue,
                r = l !== null ? l.lastEffect : null;
            if (r !== null) {
                var c = r.next;
                l = c;
                do {
                    if ((l.tag & t) === t) {
                        var y = l.inst,
                            S = y.destroy;
                        if (S !== void 0) {
                            y.destroy = void 0, r = e;
                            var T = a,
                                z = S;
                            try {
                                z()
                            } catch (j) {
                                wt(r, T, j)
                            }
                        }
                    }
                    l = l.next
                } while (l !== c)
            }
        } catch (j) {
            wt(e, e.return, j)
        }
    }

    function Bh(t) {
        var e = t.updateQueue;
        if (e !== null) {
            var a = t.stateNode;
            try {
                wd(e, a)
            } catch (l) {
                wt(t, t.return, l)
            }
        }
    }

    function Hh(t, e, a) {
        a.props = wa(t.type, t.memoizedProps), a.state = t.memoizedState;
        try {
            a.componentWillUnmount()
        } catch (l) {
            wt(t, e, l)
        }
    }

    function il(t, e) {
        try {
            var a = t.ref;
            if (a !== null) {
                switch (t.tag) {
                    case 26:
                    case 27:
                    case 5:
                        var l = t.stateNode;
                        break;
                    case 30:
                        l = t.stateNode;
                        break;
                    default:
                        l = t.stateNode
                }
                typeof a == "function" ? t.refCleanup = a(l) : a.current = l
            }
        } catch (r) {
            wt(t, e, r)
        }
    }

    function Fe(t, e) {
        var a = t.ref,
            l = t.refCleanup;
        if (a !== null)
            if (typeof l == "function") try {
                l()
            } catch (r) {
                wt(t, e, r)
            } finally {
                t.refCleanup = null, t = t.alternate, t != null && (t.refCleanup = null)
            } else if (typeof a == "function") try {
                a(null)
            } catch (r) {
                wt(t, e, r)
            } else a.current = null
    }

    function qh(t) {
        var e = t.type,
            a = t.memoizedProps,
            l = t.stateNode;
        try {
            t: switch (e) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                    a.autoFocus && l.focus();
                    break t;
                case "img":
                    a.src ? l.src = a.src : a.srcSet && (l.srcset = a.srcSet)
            }
        }
        catch (r) {
            wt(t, t.return, r)
        }
    }

    function oc(t, e, a) {
        try {
            var l = t.stateNode;
            sS(l, t.type, a, e), l[ce] = e
        } catch (r) {
            wt(t, t.return, r)
        }
    }

    function Yh(t) {
        return t.tag === 5 || t.tag === 3 || t.tag === 26 || t.tag === 27 && Pn(t.type) || t.tag === 4
    }

    function fc(t) {
        t: for (;;) {
            for (; t.sibling === null;) {
                if (t.return === null || Yh(t.return)) return null;
                t = t.return
            }
            for (t.sibling.return = t.return, t = t.sibling; t.tag !== 5 && t.tag !== 6 && t.tag !== 18;) {
                if (t.tag === 27 && Pn(t.type) || t.flags & 2 || t.child === null || t.tag === 4) continue t;
                t.child.return = t, t = t.child
            }
            if (!(t.flags & 2)) return t.stateNode
        }
    }

    function dc(t, e, a) {
        var l = t.tag;
        if (l === 5 || l === 6) t = t.stateNode, e ? (a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a).insertBefore(t, e) : (e = a.nodeType === 9 ? a.body : a.nodeName === "HTML" ? a.ownerDocument.body : a, e.appendChild(t), a = a._reactRootContainer, a != null || e.onclick !== null || (e.onclick = an));
        else if (l !== 4 && (l === 27 && Pn(t.type) && (a = t.stateNode, e = null), t = t.child, t !== null))
            for (dc(t, e, a), t = t.sibling; t !== null;) dc(t, e, a), t = t.sibling
    }

    function zs(t, e, a) {
        var l = t.tag;
        if (l === 5 || l === 6) t = t.stateNode, e ? a.insertBefore(t, e) : a.appendChild(t);
        else if (l !== 4 && (l === 27 && Pn(t.type) && (a = t.stateNode), t = t.child, t !== null))
            for (zs(t, e, a), t = t.sibling; t !== null;) zs(t, e, a), t = t.sibling
    }

    function Gh(t) {
        var e = t.stateNode,
            a = t.memoizedProps;
        try {
            for (var l = t.type, r = e.attributes; r.length;) e.removeAttributeNode(r[0]);
            ee(e, l, a), e[It] = t, e[ce] = a
        } catch (c) {
            wt(t, t.return, c)
        }
    }
    var yn = !1,
        kt = !1,
        hc = !1,
        Qh = typeof WeakSet == "function" ? WeakSet : Set,
        Pt = null;

    function qv(t, e) {
        if (t = t.containerInfo, Lc = Ps, t = td(t), sr(t)) {
            if ("selectionStart" in t) var a = {
                start: t.selectionStart,
                end: t.selectionEnd
            };
            else t: {
                a = (a = t.ownerDocument) && a.defaultView || window;
                var l = a.getSelection && a.getSelection();
                if (l && l.rangeCount !== 0) {
                    a = l.anchorNode;
                    var r = l.anchorOffset,
                        c = l.focusNode;
                    l = l.focusOffset;
                    try {
                        a.nodeType, c.nodeType
                    } catch {
                        a = null;
                        break t
                    }
                    var y = 0,
                        S = -1,
                        T = -1,
                        z = 0,
                        j = 0,
                        G = t,
                        D = null;
                    e: for (;;) {
                        for (var U; G !== a || r !== 0 && G.nodeType !== 3 || (S = y + r), G !== c || l !== 0 && G.nodeType !== 3 || (T = y + l), G.nodeType === 3 && (y += G.nodeValue.length), (U = G.firstChild) !== null;) D = G, G = U;
                        for (;;) {
                            if (G === t) break e;
                            if (D === a && ++z === r && (S = y), D === c && ++j === l && (T = y), (U = G.nextSibling) !== null) break;
                            G = D, D = G.parentNode
                        }
                        G = U
                    }
                    a = S === -1 || T === -1 ? null : {
                        start: S,
                        end: T
                    }
                } else a = null
            }
            a = a || {
                start: 0,
                end: 0
            }
        } else a = null;
        for (Uc = {
                focusedElem: t,
                selectionRange: a
            }, Ps = !1, Pt = e; Pt !== null;)
            if (e = Pt, t = e.child, (e.subtreeFlags & 1028) !== 0 && t !== null) t.return = e, Pt = t;
            else
                for (; Pt !== null;) {
                    switch (e = Pt, c = e.alternate, t = e.flags, e.tag) {
                        case 0:
                            if ((t & 4) !== 0 && (t = e.updateQueue, t = t !== null ? t.events : null, t !== null))
                                for (a = 0; a < t.length; a++) r = t[a], r.ref.impl = r.nextImpl;
                            break;
                        case 11:
                        case 15:
                            break;
                        case 1:
                            if ((t & 1024) !== 0 && c !== null) {
                                t = void 0, a = e, r = c.memoizedProps, c = c.memoizedState, l = a.stateNode;
                                try {
                                    var I = wa(a.type, r);
                                    t = l.getSnapshotBeforeUpdate(I, c), l.__reactInternalSnapshotBeforeUpdate = t
                                } catch (st) {
                                    wt(a, a.return, st)
                                }
                            }
                            break;
                        case 3:
                            if ((t & 1024) !== 0) {
                                if (t = e.stateNode.containerInfo, a = t.nodeType, a === 9) Hc(t);
                                else if (a === 1) switch (t.nodeName) {
                                    case "HEAD":
                                    case "HTML":
                                    case "BODY":
                                        Hc(t);
                                        break;
                                    default:
                                        t.textContent = ""
                                }
                            }
                            break;
                        case 5:
                        case 26:
                        case 27:
                        case 6:
                        case 4:
                        case 17:
                            break;
                        default:
                            if ((t & 1024) !== 0) throw Error(u(163))
                    }
                    if (t = e.sibling, t !== null) {
                        t.return = e.return, Pt = t;
                        break
                    }
                    Pt = e.return
                }
    }

    function Vh(t, e, a) {
        var l = a.flags;
        switch (a.tag) {
            case 0:
            case 11:
            case 15:
                pn(t, a), l & 4 && al(5, a);
                break;
            case 1:
                if (pn(t, a), l & 4)
                    if (t = a.stateNode, e === null) try {
                        t.componentDidMount()
                    } catch (y) {
                        wt(a, a.return, y)
                    } else {
                        var r = wa(a.type, e.memoizedProps);
                        e = e.memoizedState;
                        try {
                            t.componentDidUpdate(r, e, t.__reactInternalSnapshotBeforeUpdate)
                        } catch (y) {
                            wt(a, a.return, y)
                        }
                    }
                l & 64 && Bh(a), l & 512 && il(a, a.return);
                break;
            case 3:
                if (pn(t, a), l & 64 && (t = a.updateQueue, t !== null)) {
                    if (e = null, a.child !== null) switch (a.child.tag) {
                        case 27:
                        case 5:
                            e = a.child.stateNode;
                            break;
                        case 1:
                            e = a.child.stateNode
                    }
                    try {
                        wd(t, e)
                    } catch (y) {
                        wt(a, a.return, y)
                    }
                }
                break;
            case 27:
                e === null && l & 4 && Gh(a);
            case 26:
            case 5:
                pn(t, a), e === null && l & 4 && qh(a), l & 512 && il(a, a.return);
                break;
            case 12:
                pn(t, a);
                break;
            case 31:
                pn(t, a), l & 4 && Zh(t, a);
                break;
            case 13:
                pn(t, a), l & 4 && kh(t, a), l & 64 && (t = a.memoizedState, t !== null && (t = t.dehydrated, t !== null && (a = Fv.bind(null, a), yS(t, a))));
                break;
            case 22:
                if (l = a.memoizedState !== null || yn, !l) {
                    e = e !== null && e.memoizedState !== null || kt, r = yn;
                    var c = kt;
                    yn = l, (kt = e) && !c ? gn(t, a, (a.subtreeFlags & 8772) !== 0) : pn(t, a), yn = r, kt = c
                }
                break;
            case 30:
                break;
            default:
                pn(t, a)
        }
    }

    function Xh(t) {
        var e = t.alternate;
        e !== null && (t.alternate = null, Xh(e)), t.child = null, t.deletions = null, t.sibling = null, t.tag === 5 && (e = t.stateNode, e !== null && Vu(e)), t.stateNode = null, t.return = null, t.dependencies = null, t.memoizedProps = null, t.memoizedState = null, t.pendingProps = null, t.stateNode = null, t.updateQueue = null
    }
    var jt = null,
        fe = !1;

    function mn(t, e, a) {
        for (a = a.child; a !== null;) Kh(t, e, a), a = a.sibling
    }

    function Kh(t, e, a) {
        if (ge && typeof ge.onCommitFiberUnmount == "function") try {
            ge.onCommitFiberUnmount(Mi, a)
        } catch {}
        switch (a.tag) {
            case 26:
                kt || Fe(a, e), mn(t, e, a), a.memoizedState ? a.memoizedState.count-- : a.stateNode && (a = a.stateNode, a.parentNode.removeChild(a));
                break;
            case 27:
                kt || Fe(a, e);
                var l = jt,
                    r = fe;
                Pn(a.type) && (jt = a.stateNode, fe = !1), mn(t, e, a), hl(a.stateNode), jt = l, fe = r;
                break;
            case 5:
                kt || Fe(a, e);
            case 6:
                if (l = jt, r = fe, jt = null, mn(t, e, a), jt = l, fe = r, jt !== null)
                    if (fe) try {
                        (jt.nodeType === 9 ? jt.body : jt.nodeName === "HTML" ? jt.ownerDocument.body : jt).removeChild(a.stateNode)
                    } catch (c) {
                        wt(a, e, c)
                    } else try {
                        jt.removeChild(a.stateNode)
                    } catch (c) {
                        wt(a, e, c)
                    }
                break;
            case 18:
                jt !== null && (fe ? (t = jt, By(t.nodeType === 9 ? t.body : t.nodeName === "HTML" ? t.ownerDocument.body : t, a.stateNode), vi(t)) : By(jt, a.stateNode));
                break;
            case 4:
                l = jt, r = fe, jt = a.stateNode.containerInfo, fe = !0, mn(t, e, a), jt = l, fe = r;
                break;
            case 0:
            case 11:
            case 14:
            case 15:
                Vn(2, a, e), kt || Vn(4, a, e), mn(t, e, a);
                break;
            case 1:
                kt || (Fe(a, e), l = a.stateNode, typeof l.componentWillUnmount == "function" && Hh(a, e, l)), mn(t, e, a);
                break;
            case 21:
                mn(t, e, a);
                break;
            case 22:
                kt = (l = kt) || a.memoizedState !== null, mn(t, e, a), kt = l;
                break;
            default:
                mn(t, e, a)
        }
    }

    function Zh(t, e) {
        if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null))) {
            t = t.dehydrated;
            try {
                vi(t)
            } catch (a) {
                wt(e, e.return, a)
            }
        }
    }

    function kh(t, e) {
        if (e.memoizedState === null && (t = e.alternate, t !== null && (t = t.memoizedState, t !== null && (t = t.dehydrated, t !== null)))) try {
            vi(t)
        } catch (a) {
            wt(e, e.return, a)
        }
    }

    function Yv(t) {
        switch (t.tag) {
            case 31:
            case 13:
            case 19:
                var e = t.stateNode;
                return e === null && (e = t.stateNode = new Qh), e;
            case 22:
                return t = t.stateNode, e = t._retryCache, e === null && (e = t._retryCache = new Qh), e;
            default:
                throw Error(u(435, t.tag))
        }
    }

    function Cs(t, e) {
        var a = Yv(t);
        e.forEach(function(l) {
            if (!a.has(l)) {
                a.add(l);
                var r = Jv.bind(null, t, l);
                l.then(r, r)
            }
        })
    }

    function de(t, e) {
        var a = e.deletions;
        if (a !== null)
            for (var l = 0; l < a.length; l++) {
                var r = a[l],
                    c = t,
                    y = e,
                    S = y;
                t: for (; S !== null;) {
                    switch (S.tag) {
                        case 27:
                            if (Pn(S.type)) {
                                jt = S.stateNode, fe = !1;
                                break t
                            }
                            break;
                        case 5:
                            jt = S.stateNode, fe = !1;
                            break t;
                        case 3:
                        case 4:
                            jt = S.stateNode.containerInfo, fe = !0;
                            break t
                    }
                    S = S.return
                }
                if (jt === null) throw Error(u(160));
                Kh(c, y, r), jt = null, fe = !1, c = r.alternate, c !== null && (c.return = null), r.return = null
            }
        if (e.subtreeFlags & 13886)
            for (e = e.child; e !== null;) Fh(e, t), e = e.sibling
    }
    var qe = null;

    function Fh(t, e) {
        var a = t.alternate,
            l = t.flags;
        switch (t.tag) {
            case 0:
            case 11:
            case 14:
            case 15:
                de(e, t), he(t), l & 4 && (Vn(3, t, t.return), al(3, t), Vn(5, t, t.return));
                break;
            case 1:
                de(e, t), he(t), l & 512 && (kt || a === null || Fe(a, a.return)), l & 64 && yn && (t = t.updateQueue, t !== null && (l = t.callbacks, l !== null && (a = t.shared.hiddenCallbacks, t.shared.hiddenCallbacks = a === null ? l : a.concat(l))));
                break;
            case 26:
                var r = qe;
                if (de(e, t), he(t), l & 512 && (kt || a === null || Fe(a, a.return)), l & 4) {
                    var c = a !== null ? a.memoizedState : null;
                    if (l = t.memoizedState, a === null)
                        if (l === null)
                            if (t.stateNode === null) {
                                t: {
                                    l = t.type,
                                    a = t.memoizedProps,
                                    r = r.ownerDocument || r;e: switch (l) {
                                        case "title":
                                            c = r.getElementsByTagName("title")[0], (!c || c[Di] || c[It] || c.namespaceURI === "http://www.w3.org/2000/svg" || c.hasAttribute("itemprop")) && (c = r.createElement(l), r.head.insertBefore(c, r.querySelector("head > title"))), ee(c, l, a), c[It] = t, Jt(c), l = c;
                                            break t;
                                        case "link":
                                            var y = Fy("link", "href", r).get(l + (a.href || ""));
                                            if (y) {
                                                for (var S = 0; S < y.length; S++)
                                                    if (c = y[S], c.getAttribute("href") === (a.href == null || a.href === "" ? null : a.href) && c.getAttribute("rel") === (a.rel == null ? null : a.rel) && c.getAttribute("title") === (a.title == null ? null : a.title) && c.getAttribute("crossorigin") === (a.crossOrigin == null ? null : a.crossOrigin)) {
                                                        y.splice(S, 1);
                                                        break e
                                                    }
                                            }
                                            c = r.createElement(l), ee(c, l, a), r.head.appendChild(c);
                                            break;
                                        case "meta":
                                            if (y = Fy("meta", "content", r).get(l + (a.content || ""))) {
                                                for (S = 0; S < y.length; S++)
                                                    if (c = y[S], c.getAttribute("content") === (a.content == null ? null : "" + a.content) && c.getAttribute("name") === (a.name == null ? null : a.name) && c.getAttribute("property") === (a.property == null ? null : a.property) && c.getAttribute("http-equiv") === (a.httpEquiv == null ? null : a.httpEquiv) && c.getAttribute("charset") === (a.charSet == null ? null : a.charSet)) {
                                                        y.splice(S, 1);
                                                        break e
                                                    }
                                            }
                                            c = r.createElement(l), ee(c, l, a), r.head.appendChild(c);
                                            break;
                                        default:
                                            throw Error(u(468, l))
                                    }
                                    c[It] = t,
                                    Jt(c),
                                    l = c
                                }
                                t.stateNode = l
                            }
                    else Jy(r, t.type, t.stateNode);
                    else t.stateNode = ky(r, l, t.memoizedProps);
                    else c !== l ? (c === null ? a.stateNode !== null && (a = a.stateNode, a.parentNode.removeChild(a)) : c.count--, l === null ? Jy(r, t.type, t.stateNode) : ky(r, l, t.memoizedProps)) : l === null && t.stateNode !== null && oc(t, t.memoizedProps, a.memoizedProps)
                }
                break;
            case 27:
                de(e, t), he(t), l & 512 && (kt || a === null || Fe(a, a.return)), a !== null && l & 4 && oc(t, t.memoizedProps, a.memoizedProps);
                break;
            case 5:
                if (de(e, t), he(t), l & 512 && (kt || a === null || Fe(a, a.return)), t.flags & 32) {
                    r = t.stateNode;
                    try {
                        Ga(r, "")
                    } catch (I) {
                        wt(t, t.return, I)
                    }
                }
                l & 4 && t.stateNode != null && (r = t.memoizedProps, oc(t, r, a !== null ? a.memoizedProps : r)), l & 1024 && (hc = !0);
                break;
            case 6:
                if (de(e, t), he(t), l & 4) {
                    if (t.stateNode === null) throw Error(u(162));
                    l = t.memoizedProps, a = t.stateNode;
                    try {
                        a.nodeValue = l
                    } catch (I) {
                        wt(t, t.return, I)
                    }
                }
                break;
            case 3:
                if (Zs = null, r = qe, qe = Xs(e.containerInfo), de(e, t), qe = r, he(t), l & 4 && a !== null && a.memoizedState.isDehydrated) try {
                    vi(e.containerInfo)
                } catch (I) {
                    wt(t, t.return, I)
                }
                hc && (hc = !1, Jh(t));
                break;
            case 4:
                l = qe, qe = Xs(t.stateNode.containerInfo), de(e, t), he(t), qe = l;
                break;
            case 12:
                de(e, t), he(t);
                break;
            case 31:
                de(e, t), he(t), l & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, Cs(t, l)));
                break;
            case 13:
                de(e, t), he(t), t.child.flags & 8192 && t.memoizedState !== null != (a !== null && a.memoizedState !== null) && (xs = pe()), l & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, Cs(t, l)));
                break;
            case 22:
                r = t.memoizedState !== null;
                var T = a !== null && a.memoizedState !== null,
                    z = yn,
                    j = kt;
                if (yn = z || r, kt = j || T, de(e, t), kt = j, yn = z, he(t), l & 8192) t: for (e = t.stateNode, e._visibility = r ? e._visibility & -2 : e._visibility | 1, r && (a === null || T || yn || kt || Ma(t)), a = null, e = t;;) {
                    if (e.tag === 5 || e.tag === 26) {
                        if (a === null) {
                            T = a = e;
                            try {
                                if (c = T.stateNode, r) y = c.style, typeof y.setProperty == "function" ? y.setProperty("display", "none", "important") : y.display = "none";
                                else {
                                    S = T.stateNode;
                                    var G = T.memoizedProps.style,
                                        D = G != null && G.hasOwnProperty("display") ? G.display : null;
                                    S.style.display = D == null || typeof D == "boolean" ? "" : ("" + D).trim()
                                }
                            } catch (I) {
                                wt(T, T.return, I)
                            }
                        }
                    } else if (e.tag === 6) {
                        if (a === null) {
                            T = e;
                            try {
                                T.stateNode.nodeValue = r ? "" : T.memoizedProps
                            } catch (I) {
                                wt(T, T.return, I)
                            }
                        }
                    } else if (e.tag === 18) {
                        if (a === null) {
                            T = e;
                            try {
                                var U = T.stateNode;
                                r ? Hy(U, !0) : Hy(T.stateNode, !1)
                            } catch (I) {
                                wt(T, T.return, I)
                            }
                        }
                    } else if ((e.tag !== 22 && e.tag !== 23 || e.memoizedState === null || e === t) && e.child !== null) {
                        e.child.return = e, e = e.child;
                        continue
                    }
                    if (e === t) break t;
                    for (; e.sibling === null;) {
                        if (e.return === null || e.return === t) break t;
                        a === e && (a = null), e = e.return
                    }
                    a === e && (a = null), e.sibling.return = e.return, e = e.sibling
                }
                l & 4 && (l = t.updateQueue, l !== null && (a = l.retryQueue, a !== null && (l.retryQueue = null, Cs(t, a))));
                break;
            case 19:
                de(e, t), he(t), l & 4 && (l = t.updateQueue, l !== null && (t.updateQueue = null, Cs(t, l)));
                break;
            case 30:
                break;
            case 21:
                break;
            default:
                de(e, t), he(t)
        }
    }

    function he(t) {
        var e = t.flags;
        if (e & 2) {
            try {
                for (var a, l = t.return; l !== null;) {
                    if (Yh(l)) {
                        a = l;
                        break
                    }
                    l = l.return
                }
                if (a == null) throw Error(u(160));
                switch (a.tag) {
                    case 27:
                        var r = a.stateNode,
                            c = fc(t);
                        zs(t, c, r);
                        break;
                    case 5:
                        var y = a.stateNode;
                        a.flags & 32 && (Ga(y, ""), a.flags &= -33);
                        var S = fc(t);
                        zs(t, S, y);
                        break;
                    case 3:
                    case 4:
                        var T = a.stateNode.containerInfo,
                            z = fc(t);
                        dc(t, z, T);
                        break;
                    default:
                        throw Error(u(161))
                }
            } catch (j) {
                wt(t, t.return, j)
            }
            t.flags &= -3
        }
        e & 4096 && (t.flags &= -4097)
    }

    function Jh(t) {
        if (t.subtreeFlags & 1024)
            for (t = t.child; t !== null;) {
                var e = t;
                Jh(e), e.tag === 5 && e.flags & 1024 && e.stateNode.reset(), t = t.sibling
            }
    }

    function pn(t, e) {
        if (e.subtreeFlags & 8772)
            for (e = e.child; e !== null;) Vh(t, e.alternate, e), e = e.sibling
    }

    function Ma(t) {
        for (t = t.child; t !== null;) {
            var e = t;
            switch (e.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                    Vn(4, e, e.return), Ma(e);
                    break;
                case 1:
                    Fe(e, e.return);
                    var a = e.stateNode;
                    typeof a.componentWillUnmount == "function" && Hh(e, e.return, a), Ma(e);
                    break;
                case 27:
                    hl(e.stateNode);
                case 26:
                case 5:
                    Fe(e, e.return), Ma(e);
                    break;
                case 22:
                    e.memoizedState === null && Ma(e);
                    break;
                case 30:
                    Ma(e);
                    break;
                default:
                    Ma(e)
            }
            t = t.sibling
        }
    }

    function gn(t, e, a) {
        for (a = a && (e.subtreeFlags & 8772) !== 0, e = e.child; e !== null;) {
            var l = e.alternate,
                r = t,
                c = e,
                y = c.flags;
            switch (c.tag) {
                case 0:
                case 11:
                case 15:
                    gn(r, c, a), al(4, c);
                    break;
                case 1:
                    if (gn(r, c, a), l = c, r = l.stateNode, typeof r.componentDidMount == "function") try {
                        r.componentDidMount()
                    } catch (z) {
                        wt(l, l.return, z)
                    }
                    if (l = c, r = l.updateQueue, r !== null) {
                        var S = l.stateNode;
                        try {
                            var T = r.shared.hiddenCallbacks;
                            if (T !== null)
                                for (r.shared.hiddenCallbacks = null, r = 0; r < T.length; r++) Rd(T[r], S)
                        } catch (z) {
                            wt(l, l.return, z)
                        }
                    }
                    a && y & 64 && Bh(c), il(c, c.return);
                    break;
                case 27:
                    Gh(c);
                case 26:
                case 5:
                    gn(r, c, a), a && l === null && y & 4 && qh(c), il(c, c.return);
                    break;
                case 12:
                    gn(r, c, a);
                    break;
                case 31:
                    gn(r, c, a), a && y & 4 && Zh(r, c);
                    break;
                case 13:
                    gn(r, c, a), a && y & 4 && kh(r, c);
                    break;
                case 22:
                    c.memoizedState === null && gn(r, c, a), il(c, c.return);
                    break;
                case 30:
                    break;
                default:
                    gn(r, c, a)
            }
            e = e.sibling
        }
    }

    function yc(t, e) {
        var a = null;
        t !== null && t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), t = null, e.memoizedState !== null && e.memoizedState.cachePool !== null && (t = e.memoizedState.cachePool.pool), t !== a && (t != null && t.refCount++, a != null && Xi(a))
    }

    function mc(t, e) {
        t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Xi(t))
    }

    function Ye(t, e, a, l) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null;) Ph(t, e, a, l), e = e.sibling
    }

    function Ph(t, e, a, l) {
        var r = e.flags;
        switch (e.tag) {
            case 0:
            case 11:
            case 15:
                Ye(t, e, a, l), r & 2048 && al(9, e);
                break;
            case 1:
                Ye(t, e, a, l);
                break;
            case 3:
                Ye(t, e, a, l), r & 2048 && (t = null, e.alternate !== null && (t = e.alternate.memoizedState.cache), e = e.memoizedState.cache, e !== t && (e.refCount++, t != null && Xi(t)));
                break;
            case 12:
                if (r & 2048) {
                    Ye(t, e, a, l), t = e.stateNode;
                    try {
                        var c = e.memoizedProps,
                            y = c.id,
                            S = c.onPostCommit;
                        typeof S == "function" && S(y, e.alternate === null ? "mount" : "update", t.passiveEffectDuration, -0)
                    } catch (T) {
                        wt(e, e.return, T)
                    }
                } else Ye(t, e, a, l);
                break;
            case 31:
                Ye(t, e, a, l);
                break;
            case 13:
                Ye(t, e, a, l);
                break;
            case 23:
                break;
            case 22:
                c = e.stateNode, y = e.alternate, e.memoizedState !== null ? c._visibility & 2 ? Ye(t, e, a, l) : ll(t, e) : c._visibility & 2 ? Ye(t, e, a, l) : (c._visibility |= 2, ui(t, e, a, l, (e.subtreeFlags & 10256) !== 0 || !1)), r & 2048 && yc(y, e);
                break;
            case 24:
                Ye(t, e, a, l), r & 2048 && mc(e.alternate, e);
                break;
            default:
                Ye(t, e, a, l)
        }
    }

    function ui(t, e, a, l, r) {
        for (r = r && ((e.subtreeFlags & 10256) !== 0 || !1), e = e.child; e !== null;) {
            var c = t,
                y = e,
                S = a,
                T = l,
                z = y.flags;
            switch (y.tag) {
                case 0:
                case 11:
                case 15:
                    ui(c, y, S, T, r), al(8, y);
                    break;
                case 23:
                    break;
                case 22:
                    var j = y.stateNode;
                    y.memoizedState !== null ? j._visibility & 2 ? ui(c, y, S, T, r) : ll(c, y) : (j._visibility |= 2, ui(c, y, S, T, r)), r && z & 2048 && yc(y.alternate, y);
                    break;
                case 24:
                    ui(c, y, S, T, r), r && z & 2048 && mc(y.alternate, y);
                    break;
                default:
                    ui(c, y, S, T, r)
            }
            e = e.sibling
        }
    }

    function ll(t, e) {
        if (e.subtreeFlags & 10256)
            for (e = e.child; e !== null;) {
                var a = t,
                    l = e,
                    r = l.flags;
                switch (l.tag) {
                    case 22:
                        ll(a, l), r & 2048 && yc(l.alternate, l);
                        break;
                    case 24:
                        ll(a, l), r & 2048 && mc(l.alternate, l);
                        break;
                    default:
                        ll(a, l)
                }
                e = e.sibling
            }
    }
    var sl = 8192;

    function ri(t, e, a) {
        if (t.subtreeFlags & sl)
            for (t = t.child; t !== null;) Ih(t, e, a), t = t.sibling
    }

    function Ih(t, e, a) {
        switch (t.tag) {
            case 26:
                ri(t, e, a), t.flags & sl && t.memoizedState !== null && RS(a, qe, t.memoizedState, t.memoizedProps);
                break;
            case 5:
                ri(t, e, a);
                break;
            case 3:
            case 4:
                var l = qe;
                qe = Xs(t.stateNode.containerInfo), ri(t, e, a), qe = l;
                break;
            case 22:
                t.memoizedState === null && (l = t.alternate, l !== null && l.memoizedState !== null ? (l = sl, sl = 16777216, ri(t, e, a), sl = l) : ri(t, e, a));
                break;
            default:
                ri(t, e, a)
        }
    }

    function Wh(t) {
        var e = t.alternate;
        if (e !== null && (t = e.child, t !== null)) {
            e.child = null;
            do e = t.sibling, t.sibling = null, t = e; while (t !== null)
        }
    }

    function ul(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var a = 0; a < e.length; a++) {
                    var l = e[a];
                    Pt = l, ty(l, t)
                }
            Wh(t)
        }
        if (t.subtreeFlags & 10256)
            for (t = t.child; t !== null;) $h(t), t = t.sibling
    }

    function $h(t) {
        switch (t.tag) {
            case 0:
            case 11:
            case 15:
                ul(t), t.flags & 2048 && Vn(9, t, t.return);
                break;
            case 3:
                ul(t);
                break;
            case 12:
                ul(t);
                break;
            case 22:
                var e = t.stateNode;
                t.memoizedState !== null && e._visibility & 2 && (t.return === null || t.return.tag !== 13) ? (e._visibility &= -3, Ds(t)) : ul(t);
                break;
            default:
                ul(t)
        }
    }

    function Ds(t) {
        var e = t.deletions;
        if ((t.flags & 16) !== 0) {
            if (e !== null)
                for (var a = 0; a < e.length; a++) {
                    var l = e[a];
                    Pt = l, ty(l, t)
                }
            Wh(t)
        }
        for (t = t.child; t !== null;) {
            switch (e = t, e.tag) {
                case 0:
                case 11:
                case 15:
                    Vn(8, e, e.return), Ds(e);
                    break;
                case 22:
                    a = e.stateNode, a._visibility & 2 && (a._visibility &= -3, Ds(e));
                    break;
                default:
                    Ds(e)
            }
            t = t.sibling
        }
    }

    function ty(t, e) {
        for (; Pt !== null;) {
            var a = Pt;
            switch (a.tag) {
                case 0:
                case 11:
                case 15:
                    Vn(8, a, e);
                    break;
                case 23:
                case 22:
                    if (a.memoizedState !== null && a.memoizedState.cachePool !== null) {
                        var l = a.memoizedState.cachePool.pool;
                        l != null && l.refCount++
                    }
                    break;
                case 24:
                    Xi(a.memoizedState.cache)
            }
            if (l = a.child, l !== null) l.return = a, Pt = l;
            else t: for (a = t; Pt !== null;) {
                l = Pt;
                var r = l.sibling,
                    c = l.return;
                if (Xh(l), l === a) {
                    Pt = null;
                    break t
                }
                if (r !== null) {
                    r.return = c, Pt = r;
                    break t
                }
                Pt = c
            }
        }
    }
    var Gv = {
            getCacheForType: function(t) {
                var e = $t(Xt),
                    a = e.data.get(t);
                return a === void 0 && (a = t(), e.data.set(t, a)), a
            },
            cacheSignal: function() {
                return $t(Xt).controller.signal
            }
        },
        Qv = typeof WeakMap == "function" ? WeakMap : Map,
        Ot = 0,
        Dt = null,
        mt = null,
        vt = 0,
        Rt = 0,
        Te = null,
        Xn = !1,
        ci = !1,
        pc = !1,
        vn = 0,
        Yt = 0,
        Kn = 0,
        za = 0,
        gc = 0,
        Ae = 0,
        oi = 0,
        rl = null,
        ye = null,
        vc = !1,
        xs = 0,
        ey = 0,
        Ns = 1 / 0,
        Ls = null,
        Zn = null,
        Ft = 0,
        kn = null,
        fi = null,
        Sn = 0,
        Sc = 0,
        bc = null,
        ny = null,
        cl = 0,
        _c = null;

    function Oe() {
        return (Ot & 2) !== 0 && vt !== 0 ? vt & -vt : N.T !== null ? wc() : vf()
    }

    function ay() {
        if (Ae === 0)
            if ((vt & 536870912) === 0 || bt) {
                var t = Ql;
                Ql <<= 1, (Ql & 3932160) === 0 && (Ql = 262144), Ae = t
            } else Ae = 536870912;
        return t = _e.current, t !== null && (t.flags |= 32), Ae
    }

    function me(t, e, a) {
        (t === Dt && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null) && (di(t, 0), Fn(t, vt, Ae, !1)), Ci(t, a), ((Ot & 2) === 0 || t !== Dt) && (t === Dt && ((Ot & 2) === 0 && (za |= a), Yt === 4 && Fn(t, vt, Ae, !1)), Je(t))
    }

    function iy(t, e, a) {
        if ((Ot & 6) !== 0) throw Error(u(327));
        var l = !a && (e & 127) === 0 && (e & t.expiredLanes) === 0 || zi(t, e),
            r = l ? Kv(t, e) : Tc(t, e, !0),
            c = l;
        do {
            if (r === 0) {
                ci && !l && Fn(t, e, 0, !1);
                break
            } else {
                if (a = t.current.alternate, c && !Vv(a)) {
                    r = Tc(t, e, !1), c = !1;
                    continue
                }
                if (r === 2) {
                    if (c = e, t.errorRecoveryDisabledLanes & c) var y = 0;
                    else y = t.pendingLanes & -536870913, y = y !== 0 ? y : y & 536870912 ? 536870912 : 0;
                    if (y !== 0) {
                        e = y;
                        t: {
                            var S = t;r = rl;
                            var T = S.current.memoizedState.isDehydrated;
                            if (T && (di(S, y).flags |= 256), y = Tc(S, y, !1), y !== 2) {
                                if (pc && !T) {
                                    S.errorRecoveryDisabledLanes |= c, za |= c, r = 4;
                                    break t
                                }
                                c = ye, ye = r, c !== null && (ye === null ? ye = c : ye.push.apply(ye, c))
                            }
                            r = y
                        }
                        if (c = !1, r !== 2) continue
                    }
                }
                if (r === 1) {
                    di(t, 0), Fn(t, e, 0, !0);
                    break
                }
                t: {
                    switch (l = t, c = r, c) {
                        case 0:
                        case 1:
                            throw Error(u(345));
                        case 4:
                            if ((e & 4194048) !== e) break;
                        case 6:
                            Fn(l, e, Ae, !Xn);
                            break t;
                        case 2:
                            ye = null;
                            break;
                        case 3:
                        case 5:
                            break;
                        default:
                            throw Error(u(329))
                    }
                    if ((e & 62914560) === e && (r = xs + 300 - pe(), 10 < r)) {
                        if (Fn(l, e, Ae, !Xn), Xl(l, 0, !0) !== 0) break t;
                        Sn = e, l.timeoutHandle = Uy(ly.bind(null, l, a, ye, Ls, vc, e, Ae, za, oi, Xn, c, "Throttled", -0, 0), r);
                        break t
                    }
                    ly(l, a, ye, Ls, vc, e, Ae, za, oi, Xn, c, null, -0, 0)
                }
            }
            break
        } while (!0);
        Je(t)
    }

    function ly(t, e, a, l, r, c, y, S, T, z, j, G, D, U) {
        if (t.timeoutHandle = -1, G = e.subtreeFlags, G & 8192 || (G & 16785408) === 16785408) {
            G = {
                stylesheets: null,
                count: 0,
                imgCount: 0,
                imgBytes: 0,
                suspenseyImages: [],
                waitingForImages: !0,
                waitingForViewTransition: !1,
                unsuspend: an
            }, Ih(e, c, G);
            var I = (c & 62914560) === c ? xs - pe() : (c & 4194048) === c ? ey - pe() : 0;
            if (I = wS(G, I), I !== null) {
                Sn = c, t.cancelPendingCommit = I(hy.bind(null, t, e, c, a, l, r, y, S, T, j, G, null, D, U)), Fn(t, c, y, !z);
                return
            }
        }
        hy(t, e, c, a, l, r, y, S, T)
    }

    function Vv(t) {
        for (var e = t;;) {
            var a = e.tag;
            if ((a === 0 || a === 11 || a === 15) && e.flags & 16384 && (a = e.updateQueue, a !== null && (a = a.stores, a !== null)))
                for (var l = 0; l < a.length; l++) {
                    var r = a[l],
                        c = r.getSnapshot;
                    r = r.value;
                    try {
                        if (!Se(c(), r)) return !1
                    } catch {
                        return !1
                    }
                }
            if (a = e.child, e.subtreeFlags & 16384 && a !== null) a.return = e, e = a;
            else {
                if (e === t) break;
                for (; e.sibling === null;) {
                    if (e.return === null || e.return === t) return !0;
                    e = e.return
                }
                e.sibling.return = e.return, e = e.sibling
            }
        }
        return !0
    }

    function Fn(t, e, a, l) {
        e &= ~gc, e &= ~za, t.suspendedLanes |= e, t.pingedLanes &= ~e, l && (t.warmLanes |= e), l = t.expirationTimes;
        for (var r = e; 0 < r;) {
            var c = 31 - ve(r),
                y = 1 << c;
            l[c] = -1, r &= ~y
        }
        a !== 0 && mf(t, a, e)
    }

    function Us() {
        return (Ot & 6) === 0 ? (ol(0), !1) : !0
    }

    function Ec() {
        if (mt !== null) {
            if (Rt === 0) var t = mt.return;
            else t = mt, rn = ba = null, Hr(t), ni = null, Zi = 0, t = mt;
            for (; t !== null;) jh(t.alternate, t), t = t.return;
            mt = null
        }
    }

    function di(t, e) {
        var a = t.timeoutHandle;
        a !== -1 && (t.timeoutHandle = -1, cS(a)), a = t.cancelPendingCommit, a !== null && (t.cancelPendingCommit = null, a()), Sn = 0, Ec(), Dt = t, mt = a = sn(t.current, null), vt = e, Rt = 0, Te = null, Xn = !1, ci = zi(t, e), pc = !1, oi = Ae = gc = za = Kn = Yt = 0, ye = rl = null, vc = !1, (e & 8) !== 0 && (e |= e & 32);
        var l = t.entangledLanes;
        if (l !== 0)
            for (t = t.entanglements, l &= e; 0 < l;) {
                var r = 31 - ve(l),
                    c = 1 << r;
                e |= t[r], l &= ~c
            }
        return vn = e, ns(), a
    }

    function sy(t, e) {
        dt = null, N.H = tl, e === ei || e === os ? (e = Ed(), Rt = 3) : e === Rr ? (e = Ed(), Rt = 4) : Rt = e === tc ? 8 : e !== null && typeof e == "object" && typeof e.then == "function" ? 6 : 1, Te = e, mt === null && (Yt = 1, As(t, Ce(e, t.current)))
    }

    function uy() {
        var t = _e.current;
        return t === null ? !0 : (vt & 4194048) === vt ? Le === null : (vt & 62914560) === vt || (vt & 536870912) !== 0 ? t === Le : !1
    }

    function ry() {
        var t = N.H;
        return N.H = tl, t === null ? tl : t
    }

    function cy() {
        var t = N.A;
        return N.A = Gv, t
    }

    function js() {
        Yt = 4, Xn || (vt & 4194048) !== vt && _e.current !== null || (ci = !0), (Kn & 134217727) === 0 && (za & 134217727) === 0 || Dt === null || Fn(Dt, vt, Ae, !1)
    }

    function Tc(t, e, a) {
        var l = Ot;
        Ot |= 2;
        var r = ry(),
            c = cy();
        (Dt !== t || vt !== e) && (Ls = null, di(t, e)), e = !1;
        var y = Yt;
        t: do try {
                if (Rt !== 0 && mt !== null) {
                    var S = mt,
                        T = Te;
                    switch (Rt) {
                        case 8:
                            Ec(), y = 6;
                            break t;
                        case 3:
                        case 2:
                        case 9:
                        case 6:
                            _e.current === null && (e = !0);
                            var z = Rt;
                            if (Rt = 0, Te = null, hi(t, S, T, z), a && ci) {
                                y = 0;
                                break t
                            }
                            break;
                        default:
                            z = Rt, Rt = 0, Te = null, hi(t, S, T, z)
                    }
                }
                Xv(), y = Yt;
                break
            } catch (j) {
                sy(t, j)
            }
            while (!0);
            return e && t.shellSuspendCounter++, rn = ba = null, Ot = l, N.H = r, N.A = c, mt === null && (Dt = null, vt = 0, ns()), y
    }

    function Xv() {
        for (; mt !== null;) oy(mt)
    }

    function Kv(t, e) {
        var a = Ot;
        Ot |= 2;
        var l = ry(),
            r = cy();
        Dt !== t || vt !== e ? (Ls = null, Ns = pe() + 500, di(t, e)) : ci = zi(t, e);
        t: do try {
                if (Rt !== 0 && mt !== null) {
                    e = mt;
                    var c = Te;
                    e: switch (Rt) {
                        case 1:
                            Rt = 0, Te = null, hi(t, e, c, 1);
                            break;
                        case 2:
                        case 9:
                            if (bd(c)) {
                                Rt = 0, Te = null, fy(e);
                                break
                            }
                            e = function() {
                                Rt !== 2 && Rt !== 9 || Dt !== t || (Rt = 7), Je(t)
                            }, c.then(e, e);
                            break t;
                        case 3:
                            Rt = 7;
                            break t;
                        case 4:
                            Rt = 5;
                            break t;
                        case 7:
                            bd(c) ? (Rt = 0, Te = null, fy(e)) : (Rt = 0, Te = null, hi(t, e, c, 7));
                            break;
                        case 5:
                            var y = null;
                            switch (mt.tag) {
                                case 26:
                                    y = mt.memoizedState;
                                case 5:
                                case 27:
                                    var S = mt;
                                    if (y ? Py(y) : S.stateNode.complete) {
                                        Rt = 0, Te = null;
                                        var T = S.sibling;
                                        if (T !== null) mt = T;
                                        else {
                                            var z = S.return;
                                            z !== null ? (mt = z, Bs(z)) : mt = null
                                        }
                                        break e
                                    }
                            }
                            Rt = 0, Te = null, hi(t, e, c, 5);
                            break;
                        case 6:
                            Rt = 0, Te = null, hi(t, e, c, 6);
                            break;
                        case 8:
                            Ec(), Yt = 6;
                            break t;
                        default:
                            throw Error(u(462))
                    }
                }
                Zv();
                break
            } catch (j) {
                sy(t, j)
            }
            while (!0);
            return rn = ba = null, N.H = l, N.A = r, Ot = a, mt !== null ? 0 : (Dt = null, vt = 0, ns(), Yt)
    }

    function Zv() {
        for (; mt !== null && !m0();) oy(mt)
    }

    function oy(t) {
        var e = Lh(t.alternate, t, vn);
        t.memoizedProps = t.pendingProps, e === null ? Bs(t) : mt = e
    }

    function fy(t) {
        var e = t,
            a = e.alternate;
        switch (e.tag) {
            case 15:
            case 0:
                e = Mh(a, e, e.pendingProps, e.type, void 0, vt);
                break;
            case 11:
                e = Mh(a, e, e.pendingProps, e.type.render, e.ref, vt);
                break;
            case 5:
                Hr(e);
            default:
                jh(a, e), e = mt = cd(e, vn), e = Lh(a, e, vn)
        }
        t.memoizedProps = t.pendingProps, e === null ? Bs(t) : mt = e
    }

    function hi(t, e, a, l) {
        rn = ba = null, Hr(e), ni = null, Zi = 0;
        var r = e.return;
        try {
            if (Lv(t, r, e, a, vt)) {
                Yt = 1, As(t, Ce(a, t.current)), mt = null;
                return
            }
        } catch (c) {
            if (r !== null) throw mt = r, c;
            Yt = 1, As(t, Ce(a, t.current)), mt = null;
            return
        }
        e.flags & 32768 ? (bt || l === 1 ? t = !0 : ci || (vt & 536870912) !== 0 ? t = !1 : (Xn = t = !0, (l === 2 || l === 9 || l === 3 || l === 6) && (l = _e.current, l !== null && l.tag === 13 && (l.flags |= 16384))), dy(e, t)) : Bs(e)
    }

    function Bs(t) {
        var e = t;
        do {
            if ((e.flags & 32768) !== 0) {
                dy(e, Xn);
                return
            }
            t = e.return;
            var a = Bv(e.alternate, e, vn);
            if (a !== null) {
                mt = a;
                return
            }
            if (e = e.sibling, e !== null) {
                mt = e;
                return
            }
            mt = e = t
        } while (e !== null);
        Yt === 0 && (Yt = 5)
    }

    function dy(t, e) {
        do {
            var a = Hv(t.alternate, t);
            if (a !== null) {
                a.flags &= 32767, mt = a;
                return
            }
            if (a = t.return, a !== null && (a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null), !e && (t = t.sibling, t !== null)) {
                mt = t;
                return
            }
            mt = t = a
        } while (t !== null);
        Yt = 6, mt = null
    }

    function hy(t, e, a, l, r, c, y, S, T) {
        t.cancelPendingCommit = null;
        do Hs(); while (Ft !== 0);
        if ((Ot & 6) !== 0) throw Error(u(327));
        if (e !== null) {
            if (e === t.current) throw Error(u(177));
            if (c = e.lanes | e.childLanes, c |= fr, O0(t, a, c, y, S, T), t === Dt && (mt = Dt = null, vt = 0), fi = e, kn = t, Sn = a, Sc = c, bc = r, ny = l, (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? (t.callbackNode = null, t.callbackPriority = 0, Pv(Yl, function() {
                    return vy(), null
                })) : (t.callbackNode = null, t.callbackPriority = 0), l = (e.flags & 13878) !== 0, (e.subtreeFlags & 13878) !== 0 || l) {
                l = N.T, N.T = null, r = J.p, J.p = 2, y = Ot, Ot |= 4;
                try {
                    qv(t, e, a)
                } finally {
                    Ot = y, J.p = r, N.T = l
                }
            }
            Ft = 1, yy(), my(), py()
        }
    }

    function yy() {
        if (Ft === 1) {
            Ft = 0;
            var t = kn,
                e = fi,
                a = (e.flags & 13878) !== 0;
            if ((e.subtreeFlags & 13878) !== 0 || a) {
                a = N.T, N.T = null;
                var l = J.p;
                J.p = 2;
                var r = Ot;
                Ot |= 4;
                try {
                    Fh(e, t);
                    var c = Uc,
                        y = td(t.containerInfo),
                        S = c.focusedElem,
                        T = c.selectionRange;
                    if (y !== S && S && S.ownerDocument && $f(S.ownerDocument.documentElement, S)) {
                        if (T !== null && sr(S)) {
                            var z = T.start,
                                j = T.end;
                            if (j === void 0 && (j = z), "selectionStart" in S) S.selectionStart = z, S.selectionEnd = Math.min(j, S.value.length);
                            else {
                                var G = S.ownerDocument || document,
                                    D = G && G.defaultView || window;
                                if (D.getSelection) {
                                    var U = D.getSelection(),
                                        I = S.textContent.length,
                                        st = Math.min(T.start, I),
                                        Ct = T.end === void 0 ? st : Math.min(T.end, I);
                                    !U.extend && st > Ct && (y = Ct, Ct = st, st = y);
                                    var w = Wf(S, st),
                                        O = Wf(S, Ct);
                                    if (w && O && (U.rangeCount !== 1 || U.anchorNode !== w.node || U.anchorOffset !== w.offset || U.focusNode !== O.node || U.focusOffset !== O.offset)) {
                                        var M = G.createRange();
                                        M.setStart(w.node, w.offset), U.removeAllRanges(), st > Ct ? (U.addRange(M), U.extend(O.node, O.offset)) : (M.setEnd(O.node, O.offset), U.addRange(M))
                                    }
                                }
                            }
                        }
                        for (G = [], U = S; U = U.parentNode;) U.nodeType === 1 && G.push({
                            element: U,
                            left: U.scrollLeft,
                            top: U.scrollTop
                        });
                        for (typeof S.focus == "function" && S.focus(), S = 0; S < G.length; S++) {
                            var q = G[S];
                            q.element.scrollLeft = q.left, q.element.scrollTop = q.top
                        }
                    }
                    Ps = !!Lc, Uc = Lc = null
                } finally {
                    Ot = r, J.p = l, N.T = a
                }
            }
            t.current = e, Ft = 2
        }
    }

    function my() {
        if (Ft === 2) {
            Ft = 0;
            var t = kn,
                e = fi,
                a = (e.flags & 8772) !== 0;
            if ((e.subtreeFlags & 8772) !== 0 || a) {
                a = N.T, N.T = null;
                var l = J.p;
                J.p = 2;
                var r = Ot;
                Ot |= 4;
                try {
                    Vh(t, e.alternate, e)
                } finally {
                    Ot = r, J.p = l, N.T = a
                }
            }
            Ft = 3
        }
    }

    function py() {
        if (Ft === 4 || Ft === 3) {
            Ft = 0, p0();
            var t = kn,
                e = fi,
                a = Sn,
                l = ny;
            (e.subtreeFlags & 10256) !== 0 || (e.flags & 10256) !== 0 ? Ft = 5 : (Ft = 0, fi = kn = null, gy(t, t.pendingLanes));
            var r = t.pendingLanes;
            if (r === 0 && (Zn = null), Gu(a), e = e.stateNode, ge && typeof ge.onCommitFiberRoot == "function") try {
                ge.onCommitFiberRoot(Mi, e, void 0, (e.current.flags & 128) === 128)
            } catch {}
            if (l !== null) {
                e = N.T, r = J.p, J.p = 2, N.T = null;
                try {
                    for (var c = t.onRecoverableError, y = 0; y < l.length; y++) {
                        var S = l[y];
                        c(S.value, {
                            componentStack: S.stack
                        })
                    }
                } finally {
                    N.T = e, J.p = r
                }
            }(Sn & 3) !== 0 && Hs(), Je(t), r = t.pendingLanes, (a & 261930) !== 0 && (r & 42) !== 0 ? t === _c ? cl++ : (cl = 0, _c = t) : cl = 0, ol(0)
        }
    }

    function gy(t, e) {
        (t.pooledCacheLanes &= e) === 0 && (e = t.pooledCache, e != null && (t.pooledCache = null, Xi(e)))
    }

    function Hs() {
        return yy(), my(), py(), vy()
    }

    function vy() {
        if (Ft !== 5) return !1;
        var t = kn,
            e = Sc;
        Sc = 0;
        var a = Gu(Sn),
            l = N.T,
            r = J.p;
        try {
            J.p = 32 > a ? 32 : a, N.T = null, a = bc, bc = null;
            var c = kn,
                y = Sn;
            if (Ft = 0, fi = kn = null, Sn = 0, (Ot & 6) !== 0) throw Error(u(331));
            var S = Ot;
            if (Ot |= 4, $h(c.current), Ph(c, c.current, y, a), Ot = S, ol(0, !1), ge && typeof ge.onPostCommitFiberRoot == "function") try {
                ge.onPostCommitFiberRoot(Mi, c)
            } catch {}
            return !0
        } finally {
            J.p = r, N.T = l, gy(t, e)
        }
    }

    function Sy(t, e, a) {
        e = Ce(a, e), e = $r(t.stateNode, e, 2), t = Yn(t, e, 2), t !== null && (Ci(t, 2), Je(t))
    }

    function wt(t, e, a) {
        if (t.tag === 3) Sy(t, t, a);
        else
            for (; e !== null;) {
                if (e.tag === 3) {
                    Sy(e, t, a);
                    break
                } else if (e.tag === 1) {
                    var l = e.stateNode;
                    if (typeof e.type.getDerivedStateFromError == "function" || typeof l.componentDidCatch == "function" && (Zn === null || !Zn.has(l))) {
                        t = Ce(a, t), a = bh(2), l = Yn(e, a, 2), l !== null && (_h(a, l, e, t), Ci(l, 2), Je(l));
                        break
                    }
                }
                e = e.return
            }
    }

    function Ac(t, e, a) {
        var l = t.pingCache;
        if (l === null) {
            l = t.pingCache = new Qv;
            var r = new Set;
            l.set(e, r)
        } else r = l.get(e), r === void 0 && (r = new Set, l.set(e, r));
        r.has(a) || (pc = !0, r.add(a), t = kv.bind(null, t, e, a), e.then(t, t))
    }

    function kv(t, e, a) {
        var l = t.pingCache;
        l !== null && l.delete(e), t.pingedLanes |= t.suspendedLanes & a, t.warmLanes &= ~a, Dt === t && (vt & a) === a && (Yt === 4 || Yt === 3 && (vt & 62914560) === vt && 300 > pe() - xs ? (Ot & 2) === 0 && di(t, 0) : gc |= a, oi === vt && (oi = 0)), Je(t)
    }

    function by(t, e) {
        e === 0 && (e = yf()), t = ga(t, e), t !== null && (Ci(t, e), Je(t))
    }

    function Fv(t) {
        var e = t.memoizedState,
            a = 0;
        e !== null && (a = e.retryLane), by(t, a)
    }

    function Jv(t, e) {
        var a = 0;
        switch (t.tag) {
            case 31:
            case 13:
                var l = t.stateNode,
                    r = t.memoizedState;
                r !== null && (a = r.retryLane);
                break;
            case 19:
                l = t.stateNode;
                break;
            case 22:
                l = t.stateNode._retryCache;
                break;
            default:
                throw Error(u(314))
        }
        l !== null && l.delete(e), by(t, a)
    }

    function Pv(t, e) {
        return Bu(t, e)
    }
    var qs = null,
        yi = null,
        Oc = !1,
        Ys = !1,
        Rc = !1,
        Jn = 0;

    function Je(t) {
        t !== yi && t.next === null && (yi === null ? qs = yi = t : yi = yi.next = t), Ys = !0, Oc || (Oc = !0, Wv())
    }

    function ol(t, e) {
        if (!Rc && Ys) {
            Rc = !0;
            do
                for (var a = !1, l = qs; l !== null;) {
                    if (t !== 0) {
                        var r = l.pendingLanes;
                        if (r === 0) var c = 0;
                        else {
                            var y = l.suspendedLanes,
                                S = l.pingedLanes;
                            c = (1 << 31 - ve(42 | t) + 1) - 1, c &= r & ~(y & ~S), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0
                        }
                        c !== 0 && (a = !0, Ay(l, c))
                    } else c = vt, c = Xl(l, l === Dt ? c : 0, l.cancelPendingCommit !== null || l.timeoutHandle !== -1), (c & 3) === 0 || zi(l, c) || (a = !0, Ay(l, c));
                    l = l.next
                }
            while (a);
            Rc = !1
        }
    }

    function Iv() {
        _y()
    }

    function _y() {
        Ys = Oc = !1;
        var t = 0;
        Jn !== 0 && rS() && (t = Jn);
        for (var e = pe(), a = null, l = qs; l !== null;) {
            var r = l.next,
                c = Ey(l, e);
            c === 0 ? (l.next = null, a === null ? qs = r : a.next = r, r === null && (yi = a)) : (a = l, (t !== 0 || (c & 3) !== 0) && (Ys = !0)), l = r
        }
        Ft !== 0 && Ft !== 5 || ol(t), Jn !== 0 && (Jn = 0)
    }

    function Ey(t, e) {
        for (var a = t.suspendedLanes, l = t.pingedLanes, r = t.expirationTimes, c = t.pendingLanes & -62914561; 0 < c;) {
            var y = 31 - ve(c),
                S = 1 << y,
                T = r[y];
            T === -1 ? ((S & a) === 0 || (S & l) !== 0) && (r[y] = A0(S, e)) : T <= e && (t.expiredLanes |= S), c &= ~S
        }
        if (e = Dt, a = vt, a = Xl(t, t === e ? a : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), l = t.callbackNode, a === 0 || t === e && (Rt === 2 || Rt === 9) || t.cancelPendingCommit !== null) return l !== null && l !== null && Hu(l), t.callbackNode = null, t.callbackPriority = 0;
        if ((a & 3) === 0 || zi(t, a)) {
            if (e = a & -a, e === t.callbackPriority) return e;
            switch (l !== null && Hu(l), Gu(a)) {
                case 2:
                case 8:
                    a = df;
                    break;
                case 32:
                    a = Yl;
                    break;
                case 268435456:
                    a = hf;
                    break;
                default:
                    a = Yl
            }
            return l = Ty.bind(null, t), a = Bu(a, l), t.callbackPriority = e, t.callbackNode = a, e
        }
        return l !== null && l !== null && Hu(l), t.callbackPriority = 2, t.callbackNode = null, 2
    }

    function Ty(t, e) {
        if (Ft !== 0 && Ft !== 5) return t.callbackNode = null, t.callbackPriority = 0, null;
        var a = t.callbackNode;
        if (Hs() && t.callbackNode !== a) return null;
        var l = vt;
        return l = Xl(t, t === Dt ? l : 0, t.cancelPendingCommit !== null || t.timeoutHandle !== -1), l === 0 ? null : (iy(t, l, e), Ey(t, pe()), t.callbackNode != null && t.callbackNode === a ? Ty.bind(null, t) : null)
    }

    function Ay(t, e) {
        if (Hs()) return null;
        iy(t, e, !0)
    }

    function Wv() {
        oS(function() {
            (Ot & 6) !== 0 ? Bu(ff, Iv) : _y()
        })
    }

    function wc() {
        if (Jn === 0) {
            var t = $a;
            t === 0 && (t = Gl, Gl <<= 1, (Gl & 261888) === 0 && (Gl = 256)), Jn = t
        }
        return Jn
    }

    function Oy(t) {
        return t == null || typeof t == "symbol" || typeof t == "boolean" ? null : typeof t == "function" ? t : Fl("" + t)
    }

    function Ry(t, e) {
        var a = e.ownerDocument.createElement("input");
        return a.name = e.name, a.value = e.value, t.id && a.setAttribute("form", t.id), e.parentNode.insertBefore(a, e), t = new FormData(t), a.parentNode.removeChild(a), t
    }

    function $v(t, e, a, l, r) {
        if (e === "submit" && a && a.stateNode === r) {
            var c = Oy((r[ce] || null).action),
                y = l.submitter;
            y && (e = (e = y[ce] || null) ? Oy(e.formAction) : y.getAttribute("formAction"), e !== null && (c = e, y = null));
            var S = new Wl("action", "action", null, l, r);
            t.push({
                event: S,
                listeners: [{
                    instance: null,
                    listener: function() {
                        if (l.defaultPrevented) {
                            if (Jn !== 0) {
                                var T = y ? Ry(r, y) : new FormData(r);
                                kr(a, {
                                    pending: !0,
                                    data: T,
                                    method: r.method,
                                    action: c
                                }, null, T)
                            }
                        } else typeof c == "function" && (S.preventDefault(), T = y ? Ry(r, y) : new FormData(r), kr(a, {
                            pending: !0,
                            data: T,
                            method: r.method,
                            action: c
                        }, c, T))
                    },
                    currentTarget: r
                }]
            })
        }
    }
    for (var Mc = 0; Mc < or.length; Mc++) {
        var zc = or[Mc],
            tS = zc.toLowerCase(),
            eS = zc[0].toUpperCase() + zc.slice(1);
        He(tS, "on" + eS)
    }
    He(ad, "onAnimationEnd"), He(id, "onAnimationIteration"), He(ld, "onAnimationStart"), He("dblclick", "onDoubleClick"), He("focusin", "onFocus"), He("focusout", "onBlur"), He(gv, "onTransitionRun"), He(vv, "onTransitionStart"), He(Sv, "onTransitionCancel"), He(sd, "onTransitionEnd"), qa("onMouseEnter", ["mouseout", "mouseover"]), qa("onMouseLeave", ["mouseout", "mouseover"]), qa("onPointerEnter", ["pointerout", "pointerover"]), qa("onPointerLeave", ["pointerout", "pointerover"]), ha("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), ha("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), ha("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), ha("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), ha("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), ha("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
    var fl = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),
        nS = new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(fl));

    function wy(t, e) {
        e = (e & 4) !== 0;
        for (var a = 0; a < t.length; a++) {
            var l = t[a],
                r = l.event;
            l = l.listeners;
            t: {
                var c = void 0;
                if (e)
                    for (var y = l.length - 1; 0 <= y; y--) {
                        var S = l[y],
                            T = S.instance,
                            z = S.currentTarget;
                        if (S = S.listener, T !== c && r.isPropagationStopped()) break t;
                        c = S, r.currentTarget = z;
                        try {
                            c(r)
                        } catch (j) {
                            es(j)
                        }
                        r.currentTarget = null, c = T
                    } else
                        for (y = 0; y < l.length; y++) {
                            if (S = l[y], T = S.instance, z = S.currentTarget, S = S.listener, T !== c && r.isPropagationStopped()) break t;
                            c = S, r.currentTarget = z;
                            try {
                                c(r)
                            } catch (j) {
                                es(j)
                            }
                            r.currentTarget = null, c = T
                        }
            }
        }
    }

    function pt(t, e) {
        var a = e[Qu];
        a === void 0 && (a = e[Qu] = new Set);
        var l = t + "__bubble";
        a.has(l) || (My(e, t, 2, !1), a.add(l))
    }

    function Cc(t, e, a) {
        var l = 0;
        e && (l |= 4), My(a, t, l, e)
    }
    var Gs = "_reactListening" + Math.random().toString(36).slice(2);

    function Dc(t) {
        if (!t[Gs]) {
            t[Gs] = !0, _f.forEach(function(a) {
                a !== "selectionchange" && (nS.has(a) || Cc(a, !1, t), Cc(a, !0, t))
            });
            var e = t.nodeType === 9 ? t : t.ownerDocument;
            e === null || e[Gs] || (e[Gs] = !0, Cc("selectionchange", !1, e))
        }
    }

    function My(t, e, a, l) {
        switch (am(e)) {
            case 2:
                var r = CS;
                break;
            case 8:
                r = DS;
                break;
            default:
                r = Zc
        }
        a = r.bind(null, e, a, t), r = void 0, !Iu || e !== "touchstart" && e !== "touchmove" && e !== "wheel" || (r = !0), l ? r !== void 0 ? t.addEventListener(e, a, {
            capture: !0,
            passive: r
        }) : t.addEventListener(e, a, !0) : r !== void 0 ? t.addEventListener(e, a, {
            passive: r
        }) : t.addEventListener(e, a, !1)
    }

    function xc(t, e, a, l, r) {
        var c = l;
        if ((e & 1) === 0 && (e & 2) === 0 && l !== null) t: for (;;) {
            if (l === null) return;
            var y = l.tag;
            if (y === 3 || y === 4) {
                var S = l.stateNode.containerInfo;
                if (S === r) break;
                if (y === 4)
                    for (y = l.return; y !== null;) {
                        var T = y.tag;
                        if ((T === 3 || T === 4) && y.stateNode.containerInfo === r) return;
                        y = y.return
                    }
                for (; S !== null;) {
                    if (y = ja(S), y === null) return;
                    if (T = y.tag, T === 5 || T === 6 || T === 26 || T === 27) {
                        l = c = y;
                        continue t
                    }
                    S = S.parentNode
                }
            }
            l = l.return
        }
        Nf(function() {
            var z = c,
                j = Ju(a),
                G = [];
            t: {
                var D = ud.get(t);
                if (D !== void 0) {
                    var U = Wl,
                        I = t;
                    switch (t) {
                        case "keypress":
                            if (Pl(a) === 0) break t;
                        case "keydown":
                        case "keyup":
                            U = J0;
                            break;
                        case "focusin":
                            I = "focus", U = er;
                            break;
                        case "focusout":
                            I = "blur", U = er;
                            break;
                        case "beforeblur":
                        case "afterblur":
                            U = er;
                            break;
                        case "click":
                            if (a.button === 2) break t;
                        case "auxclick":
                        case "dblclick":
                        case "mousedown":
                        case "mousemove":
                        case "mouseup":
                        case "mouseout":
                        case "mouseover":
                        case "contextmenu":
                            U = jf;
                            break;
                        case "drag":
                        case "dragend":
                        case "dragenter":
                        case "dragexit":
                        case "dragleave":
                        case "dragover":
                        case "dragstart":
                        case "drop":
                            U = B0;
                            break;
                        case "touchcancel":
                        case "touchend":
                        case "touchmove":
                        case "touchstart":
                            U = W0;
                            break;
                        case ad:
                        case id:
                        case ld:
                            U = Y0;
                            break;
                        case sd:
                            U = tv;
                            break;
                        case "scroll":
                        case "scrollend":
                            U = U0;
                            break;
                        case "wheel":
                            U = nv;
                            break;
                        case "copy":
                        case "cut":
                        case "paste":
                            U = Q0;
                            break;
                        case "gotpointercapture":
                        case "lostpointercapture":
                        case "pointercancel":
                        case "pointerdown":
                        case "pointermove":
                        case "pointerout":
                        case "pointerover":
                        case "pointerup":
                            U = Hf;
                            break;
                        case "toggle":
                        case "beforetoggle":
                            U = iv
                    }
                    var st = (e & 4) !== 0,
                        Ct = !st && (t === "scroll" || t === "scrollend"),
                        w = st ? D !== null ? D + "Capture" : null : D;
                    st = [];
                    for (var O = z, M; O !== null;) {
                        var q = O;
                        if (M = q.stateNode, q = q.tag, q !== 5 && q !== 26 && q !== 27 || M === null || w === null || (q = Ni(O, w), q != null && st.push(dl(O, q, M))), Ct) break;
                        O = O.return
                    }
                    0 < st.length && (D = new U(D, I, null, a, j), G.push({
                        event: D,
                        listeners: st
                    }))
                }
            }
            if ((e & 7) === 0) {
                t: {
                    if (D = t === "mouseover" || t === "pointerover", U = t === "mouseout" || t === "pointerout", D && a !== Fu && (I = a.relatedTarget || a.fromElement) && (ja(I) || I[Ua])) break t;
                    if ((U || D) && (D = j.window === j ? j : (D = j.ownerDocument) ? D.defaultView || D.parentWindow : window, U ? (I = a.relatedTarget || a.toElement, U = z, I = I ? ja(I) : null, I !== null && (Ct = f(I), st = I.tag, I !== Ct || st !== 5 && st !== 27 && st !== 6) && (I = null)) : (U = null, I = z), U !== I)) {
                        if (st = jf, q = "onMouseLeave", w = "onMouseEnter", O = "mouse", (t === "pointerout" || t === "pointerover") && (st = Hf, q = "onPointerLeave", w = "onPointerEnter", O = "pointer"), Ct = U == null ? D : xi(U), M = I == null ? D : xi(I), D = new st(q, O + "leave", U, a, j), D.target = Ct, D.relatedTarget = M, q = null, ja(j) === z && (st = new st(w, O + "enter", I, a, j), st.target = M, st.relatedTarget = Ct, q = st), Ct = q, U && I) e: {
                            for (st = aS, w = U, O = I, M = 0, q = w; q; q = st(q)) M++;q = 0;
                            for (var nt = O; nt; nt = st(nt)) q++;
                            for (; 0 < M - q;) w = st(w),
                            M--;
                            for (; 0 < q - M;) O = st(O),
                            q--;
                            for (; M--;) {
                                if (w === O || O !== null && w === O.alternate) {
                                    st = w;
                                    break e
                                }
                                w = st(w), O = st(O)
                            }
                            st = null
                        }
                        else st = null;
                        U !== null && zy(G, D, U, st, !1), I !== null && Ct !== null && zy(G, Ct, I, st, !0)
                    }
                }
                t: {
                    if (D = z ? xi(z) : window, U = D.nodeName && D.nodeName.toLowerCase(), U === "select" || U === "input" && D.type === "file") var _t = Zf;
                    else if (Xf(D))
                        if (kf) _t = yv;
                        else {
                            _t = dv;
                            var tt = fv
                        }
                    else U = D.nodeName,
                    !U || U.toLowerCase() !== "input" || D.type !== "checkbox" && D.type !== "radio" ? z && ku(z.elementType) && (_t = Zf) : _t = hv;
                    if (_t && (_t = _t(t, z))) {
                        Kf(G, _t, a, j);
                        break t
                    }
                    tt && tt(t, D, z),
                    t === "focusout" && z && D.type === "number" && z.memoizedProps.value != null && Zu(D, "number", D.value)
                }
                switch (tt = z ? xi(z) : window, t) {
                    case "focusin":
                        (Xf(tt) || tt.contentEditable === "true") && (Ka = tt, ur = z, Gi = null);
                        break;
                    case "focusout":
                        Gi = ur = Ka = null;
                        break;
                    case "mousedown":
                        rr = !0;
                        break;
                    case "contextmenu":
                    case "mouseup":
                    case "dragend":
                        rr = !1, ed(G, a, j);
                        break;
                    case "selectionchange":
                        if (pv) break;
                    case "keydown":
                    case "keyup":
                        ed(G, a, j)
                }
                var ht;
                if (ar) t: {
                    switch (t) {
                        case "compositionstart":
                            var St = "onCompositionStart";
                            break t;
                        case "compositionend":
                            St = "onCompositionEnd";
                            break t;
                        case "compositionupdate":
                            St = "onCompositionUpdate";
                            break t
                    }
                    St = void 0
                }
                else Xa ? Qf(t, a) && (St = "onCompositionEnd") : t === "keydown" && a.keyCode === 229 && (St = "onCompositionStart");St && (qf && a.locale !== "ko" && (Xa || St !== "onCompositionStart" ? St === "onCompositionEnd" && Xa && (ht = Lf()) : (Nn = j, Wu = "value" in Nn ? Nn.value : Nn.textContent, Xa = !0)), tt = Qs(z, St), 0 < tt.length && (St = new Bf(St, t, null, a, j), G.push({
                    event: St,
                    listeners: tt
                }), ht ? St.data = ht : (ht = Vf(a), ht !== null && (St.data = ht)))),
                (ht = sv ? uv(t, a) : rv(t, a)) && (St = Qs(z, "onBeforeInput"), 0 < St.length && (tt = new Bf("onBeforeInput", "beforeinput", null, a, j), G.push({
                    event: tt,
                    listeners: St
                }), tt.data = ht)),
                $v(G, t, z, a, j)
            }
            wy(G, e)
        })
    }

    function dl(t, e, a) {
        return {
            instance: t,
            listener: e,
            currentTarget: a
        }
    }

    function Qs(t, e) {
        for (var a = e + "Capture", l = []; t !== null;) {
            var r = t,
                c = r.stateNode;
            if (r = r.tag, r !== 5 && r !== 26 && r !== 27 || c === null || (r = Ni(t, a), r != null && l.unshift(dl(t, r, c)), r = Ni(t, e), r != null && l.push(dl(t, r, c))), t.tag === 3) return l;
            t = t.return
        }
        return []
    }

    function aS(t) {
        if (t === null) return null;
        do t = t.return; while (t && t.tag !== 5 && t.tag !== 27);
        return t || null
    }

    function zy(t, e, a, l, r) {
        for (var c = e._reactName, y = []; a !== null && a !== l;) {
            var S = a,
                T = S.alternate,
                z = S.stateNode;
            if (S = S.tag, T !== null && T === l) break;
            S !== 5 && S !== 26 && S !== 27 || z === null || (T = z, r ? (z = Ni(a, c), z != null && y.unshift(dl(a, z, T))) : r || (z = Ni(a, c), z != null && y.push(dl(a, z, T)))), a = a.return
        }
        y.length !== 0 && t.push({
            event: e,
            listeners: y
        })
    }
    var iS = /\r\n?/g,
        lS = /\u0000|\uFFFD/g;

    function Cy(t) {
        return (typeof t == "string" ? t : "" + t).replace(iS, `
`).replace(lS, "")
    }

    function Dy(t, e) {
        return e = Cy(e), Cy(t) === e
    }

    function zt(t, e, a, l, r, c) {
        switch (a) {
            case "children":
                typeof l == "string" ? e === "body" || e === "textarea" && l === "" || Ga(t, l) : (typeof l == "number" || typeof l == "bigint") && e !== "body" && Ga(t, "" + l);
                break;
            case "className":
                Zl(t, "class", l);
                break;
            case "tabIndex":
                Zl(t, "tabindex", l);
                break;
            case "dir":
            case "role":
            case "viewBox":
            case "width":
            case "height":
                Zl(t, a, l);
                break;
            case "style":
                Df(t, l, c);
                break;
            case "data":
                if (e !== "object") {
                    Zl(t, "data", l);
                    break
                }
            case "src":
            case "href":
                if (l === "" && (e !== "a" || a !== "href")) {
                    t.removeAttribute(a);
                    break
                }
                if (l == null || typeof l == "function" || typeof l == "symbol" || typeof l == "boolean") {
                    t.removeAttribute(a);
                    break
                }
                l = Fl("" + l), t.setAttribute(a, l);
                break;
            case "action":
            case "formAction":
                if (typeof l == "function") {
                    t.setAttribute(a, "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");
                    break
                } else typeof c == "function" && (a === "formAction" ? (e !== "input" && zt(t, e, "name", r.name, r, null), zt(t, e, "formEncType", r.formEncType, r, null), zt(t, e, "formMethod", r.formMethod, r, null), zt(t, e, "formTarget", r.formTarget, r, null)) : (zt(t, e, "encType", r.encType, r, null), zt(t, e, "method", r.method, r, null), zt(t, e, "target", r.target, r, null)));
                if (l == null || typeof l == "symbol" || typeof l == "boolean") {
                    t.removeAttribute(a);
                    break
                }
                l = Fl("" + l), t.setAttribute(a, l);
                break;
            case "onClick":
                l != null && (t.onclick = an);
                break;
            case "onScroll":
                l != null && pt("scroll", t);
                break;
            case "onScrollEnd":
                l != null && pt("scrollend", t);
                break;
            case "dangerouslySetInnerHTML":
                if (l != null) {
                    if (typeof l != "object" || !("__html" in l)) throw Error(u(61));
                    if (a = l.__html, a != null) {
                        if (r.children != null) throw Error(u(60));
                        t.innerHTML = a
                    }
                }
                break;
            case "multiple":
                t.multiple = l && typeof l != "function" && typeof l != "symbol";
                break;
            case "muted":
                t.muted = l && typeof l != "function" && typeof l != "symbol";
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "defaultValue":
            case "defaultChecked":
            case "innerHTML":
            case "ref":
                break;
            case "autoFocus":
                break;
            case "xlinkHref":
                if (l == null || typeof l == "function" || typeof l == "boolean" || typeof l == "symbol") {
                    t.removeAttribute("xlink:href");
                    break
                }
                a = Fl("" + l), t.setAttributeNS("http://www.w3.org/1999/xlink", "xlink:href", a);
                break;
            case "contentEditable":
            case "spellCheck":
            case "draggable":
            case "value":
            case "autoReverse":
            case "externalResourcesRequired":
            case "focusable":
            case "preserveAlpha":
                l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, "" + l) : t.removeAttribute(a);
                break;
            case "inert":
            case "allowFullScreen":
            case "async":
            case "autoPlay":
            case "controls":
            case "default":
            case "defer":
            case "disabled":
            case "disablePictureInPicture":
            case "disableRemotePlayback":
            case "formNoValidate":
            case "hidden":
            case "loop":
            case "noModule":
            case "noValidate":
            case "open":
            case "playsInline":
            case "readOnly":
            case "required":
            case "reversed":
            case "scoped":
            case "seamless":
            case "itemScope":
                l && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, "") : t.removeAttribute(a);
                break;
            case "capture":
            case "download":
                l === !0 ? t.setAttribute(a, "") : l !== !1 && l != null && typeof l != "function" && typeof l != "symbol" ? t.setAttribute(a, l) : t.removeAttribute(a);
                break;
            case "cols":
            case "rows":
            case "size":
            case "span":
                l != null && typeof l != "function" && typeof l != "symbol" && !isNaN(l) && 1 <= l ? t.setAttribute(a, l) : t.removeAttribute(a);
                break;
            case "rowSpan":
            case "start":
                l == null || typeof l == "function" || typeof l == "symbol" || isNaN(l) ? t.removeAttribute(a) : t.setAttribute(a, l);
                break;
            case "popover":
                pt("beforetoggle", t), pt("toggle", t), Kl(t, "popover", l);
                break;
            case "xlinkActuate":
                nn(t, "http://www.w3.org/1999/xlink", "xlink:actuate", l);
                break;
            case "xlinkArcrole":
                nn(t, "http://www.w3.org/1999/xlink", "xlink:arcrole", l);
                break;
            case "xlinkRole":
                nn(t, "http://www.w3.org/1999/xlink", "xlink:role", l);
                break;
            case "xlinkShow":
                nn(t, "http://www.w3.org/1999/xlink", "xlink:show", l);
                break;
            case "xlinkTitle":
                nn(t, "http://www.w3.org/1999/xlink", "xlink:title", l);
                break;
            case "xlinkType":
                nn(t, "http://www.w3.org/1999/xlink", "xlink:type", l);
                break;
            case "xmlBase":
                nn(t, "http://www.w3.org/XML/1998/namespace", "xml:base", l);
                break;
            case "xmlLang":
                nn(t, "http://www.w3.org/XML/1998/namespace", "xml:lang", l);
                break;
            case "xmlSpace":
                nn(t, "http://www.w3.org/XML/1998/namespace", "xml:space", l);
                break;
            case "is":
                Kl(t, "is", l);
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                (!(2 < a.length) || a[0] !== "o" && a[0] !== "O" || a[1] !== "n" && a[1] !== "N") && (a = N0.get(a) || a, Kl(t, a, l))
        }
    }

    function Nc(t, e, a, l, r, c) {
        switch (a) {
            case "style":
                Df(t, l, c);
                break;
            case "dangerouslySetInnerHTML":
                if (l != null) {
                    if (typeof l != "object" || !("__html" in l)) throw Error(u(61));
                    if (a = l.__html, a != null) {
                        if (r.children != null) throw Error(u(60));
                        t.innerHTML = a
                    }
                }
                break;
            case "children":
                typeof l == "string" ? Ga(t, l) : (typeof l == "number" || typeof l == "bigint") && Ga(t, "" + l);
                break;
            case "onScroll":
                l != null && pt("scroll", t);
                break;
            case "onScrollEnd":
                l != null && pt("scrollend", t);
                break;
            case "onClick":
                l != null && (t.onclick = an);
                break;
            case "suppressContentEditableWarning":
            case "suppressHydrationWarning":
            case "innerHTML":
            case "ref":
                break;
            case "innerText":
            case "textContent":
                break;
            default:
                if (!Ef.hasOwnProperty(a)) t: {
                    if (a[0] === "o" && a[1] === "n" && (r = a.endsWith("Capture"), e = a.slice(2, r ? a.length - 7 : void 0), c = t[ce] || null, c = c != null ? c[a] : null, typeof c == "function" && t.removeEventListener(e, c, r), typeof l == "function")) {
                        typeof c != "function" && c !== null && (a in t ? t[a] = null : t.hasAttribute(a) && t.removeAttribute(a)), t.addEventListener(e, l, r);
                        break t
                    }
                    a in t ? t[a] = l : l === !0 ? t.setAttribute(a, "") : Kl(t, a, l)
                }
        }
    }

    function ee(t, e, a) {
        switch (e) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "img":
                pt("error", t), pt("load", t);
                var l = !1,
                    r = !1,
                    c;
                for (c in a)
                    if (a.hasOwnProperty(c)) {
                        var y = a[c];
                        if (y != null) switch (c) {
                            case "src":
                                l = !0;
                                break;
                            case "srcSet":
                                r = !0;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                throw Error(u(137, e));
                            default:
                                zt(t, e, c, y, a, null)
                        }
                    }
                r && zt(t, e, "srcSet", a.srcSet, a, null), l && zt(t, e, "src", a.src, a, null);
                return;
            case "input":
                pt("invalid", t);
                var S = c = y = r = null,
                    T = null,
                    z = null;
                for (l in a)
                    if (a.hasOwnProperty(l)) {
                        var j = a[l];
                        if (j != null) switch (l) {
                            case "name":
                                r = j;
                                break;
                            case "type":
                                y = j;
                                break;
                            case "checked":
                                T = j;
                                break;
                            case "defaultChecked":
                                z = j;
                                break;
                            case "value":
                                c = j;
                                break;
                            case "defaultValue":
                                S = j;
                                break;
                            case "children":
                            case "dangerouslySetInnerHTML":
                                if (j != null) throw Error(u(137, e));
                                break;
                            default:
                                zt(t, e, l, j, a, null)
                        }
                    }
                wf(t, c, S, T, z, y, r, !1);
                return;
            case "select":
                pt("invalid", t), l = y = c = null;
                for (r in a)
                    if (a.hasOwnProperty(r) && (S = a[r], S != null)) switch (r) {
                        case "value":
                            c = S;
                            break;
                        case "defaultValue":
                            y = S;
                            break;
                        case "multiple":
                            l = S;
                        default:
                            zt(t, e, r, S, a, null)
                    }
                e = c, a = y, t.multiple = !!l, e != null ? Ya(t, !!l, e, !1) : a != null && Ya(t, !!l, a, !0);
                return;
            case "textarea":
                pt("invalid", t), c = r = l = null;
                for (y in a)
                    if (a.hasOwnProperty(y) && (S = a[y], S != null)) switch (y) {
                        case "value":
                            l = S;
                            break;
                        case "defaultValue":
                            r = S;
                            break;
                        case "children":
                            c = S;
                            break;
                        case "dangerouslySetInnerHTML":
                            if (S != null) throw Error(u(91));
                            break;
                        default:
                            zt(t, e, y, S, a, null)
                    }
                zf(t, l, r, c);
                return;
            case "option":
                for (T in a) a.hasOwnProperty(T) && (l = a[T], l != null) && (T === "selected" ? t.selected = l && typeof l != "function" && typeof l != "symbol" : zt(t, e, T, l, a, null));
                return;
            case "dialog":
                pt("beforetoggle", t), pt("toggle", t), pt("cancel", t), pt("close", t);
                break;
            case "iframe":
            case "object":
                pt("load", t);
                break;
            case "video":
            case "audio":
                for (l = 0; l < fl.length; l++) pt(fl[l], t);
                break;
            case "image":
                pt("error", t), pt("load", t);
                break;
            case "details":
                pt("toggle", t);
                break;
            case "embed":
            case "source":
            case "link":
                pt("error", t), pt("load", t);
            case "area":
            case "base":
            case "br":
            case "col":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "track":
            case "wbr":
            case "menuitem":
                for (z in a)
                    if (a.hasOwnProperty(z) && (l = a[z], l != null)) switch (z) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            throw Error(u(137, e));
                        default:
                            zt(t, e, z, l, a, null)
                    }
                return;
            default:
                if (ku(e)) {
                    for (j in a) a.hasOwnProperty(j) && (l = a[j], l !== void 0 && Nc(t, e, j, l, a, void 0));
                    return
                }
        }
        for (S in a) a.hasOwnProperty(S) && (l = a[S], l != null && zt(t, e, S, l, a, null))
    }

    function sS(t, e, a, l) {
        switch (e) {
            case "div":
            case "span":
            case "svg":
            case "path":
            case "a":
            case "g":
            case "p":
            case "li":
                break;
            case "input":
                var r = null,
                    c = null,
                    y = null,
                    S = null,
                    T = null,
                    z = null,
                    j = null;
                for (U in a) {
                    var G = a[U];
                    if (a.hasOwnProperty(U) && G != null) switch (U) {
                        case "checked":
                            break;
                        case "value":
                            break;
                        case "defaultValue":
                            T = G;
                        default:
                            l.hasOwnProperty(U) || zt(t, e, U, null, l, G)
                    }
                }
                for (var D in l) {
                    var U = l[D];
                    if (G = a[D], l.hasOwnProperty(D) && (U != null || G != null)) switch (D) {
                        case "type":
                            c = U;
                            break;
                        case "name":
                            r = U;
                            break;
                        case "checked":
                            z = U;
                            break;
                        case "defaultChecked":
                            j = U;
                            break;
                        case "value":
                            y = U;
                            break;
                        case "defaultValue":
                            S = U;
                            break;
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (U != null) throw Error(u(137, e));
                            break;
                        default:
                            U !== G && zt(t, e, D, U, l, G)
                    }
                }
                Ku(t, y, S, T, z, j, c, r);
                return;
            case "select":
                U = y = S = D = null;
                for (c in a)
                    if (T = a[c], a.hasOwnProperty(c) && T != null) switch (c) {
                        case "value":
                            break;
                        case "multiple":
                            U = T;
                        default:
                            l.hasOwnProperty(c) || zt(t, e, c, null, l, T)
                    }
                for (r in l)
                    if (c = l[r], T = a[r], l.hasOwnProperty(r) && (c != null || T != null)) switch (r) {
                        case "value":
                            D = c;
                            break;
                        case "defaultValue":
                            S = c;
                            break;
                        case "multiple":
                            y = c;
                        default:
                            c !== T && zt(t, e, r, c, l, T)
                    }
                e = S, a = y, l = U, D != null ? Ya(t, !!a, D, !1) : !!l != !!a && (e != null ? Ya(t, !!a, e, !0) : Ya(t, !!a, a ? [] : "", !1));
                return;
            case "textarea":
                U = D = null;
                for (S in a)
                    if (r = a[S], a.hasOwnProperty(S) && r != null && !l.hasOwnProperty(S)) switch (S) {
                        case "value":
                            break;
                        case "children":
                            break;
                        default:
                            zt(t, e, S, null, l, r)
                    }
                for (y in l)
                    if (r = l[y], c = a[y], l.hasOwnProperty(y) && (r != null || c != null)) switch (y) {
                        case "value":
                            D = r;
                            break;
                        case "defaultValue":
                            U = r;
                            break;
                        case "children":
                            break;
                        case "dangerouslySetInnerHTML":
                            if (r != null) throw Error(u(91));
                            break;
                        default:
                            r !== c && zt(t, e, y, r, l, c)
                    }
                Mf(t, D, U);
                return;
            case "option":
                for (var I in a) D = a[I], a.hasOwnProperty(I) && D != null && !l.hasOwnProperty(I) && (I === "selected" ? t.selected = !1 : zt(t, e, I, null, l, D));
                for (T in l) D = l[T], U = a[T], l.hasOwnProperty(T) && D !== U && (D != null || U != null) && (T === "selected" ? t.selected = D && typeof D != "function" && typeof D != "symbol" : zt(t, e, T, D, l, U));
                return;
            case "img":
            case "link":
            case "area":
            case "base":
            case "br":
            case "col":
            case "embed":
            case "hr":
            case "keygen":
            case "meta":
            case "param":
            case "source":
            case "track":
            case "wbr":
            case "menuitem":
                for (var st in a) D = a[st], a.hasOwnProperty(st) && D != null && !l.hasOwnProperty(st) && zt(t, e, st, null, l, D);
                for (z in l)
                    if (D = l[z], U = a[z], l.hasOwnProperty(z) && D !== U && (D != null || U != null)) switch (z) {
                        case "children":
                        case "dangerouslySetInnerHTML":
                            if (D != null) throw Error(u(137, e));
                            break;
                        default:
                            zt(t, e, z, D, l, U)
                    }
                return;
            default:
                if (ku(e)) {
                    for (var Ct in a) D = a[Ct], a.hasOwnProperty(Ct) && D !== void 0 && !l.hasOwnProperty(Ct) && Nc(t, e, Ct, void 0, l, D);
                    for (j in l) D = l[j], U = a[j], !l.hasOwnProperty(j) || D === U || D === void 0 && U === void 0 || Nc(t, e, j, D, l, U);
                    return
                }
        }
        for (var w in a) D = a[w], a.hasOwnProperty(w) && D != null && !l.hasOwnProperty(w) && zt(t, e, w, null, l, D);
        for (G in l) D = l[G], U = a[G], !l.hasOwnProperty(G) || D === U || D == null && U == null || zt(t, e, G, D, l, U)
    }

    function xy(t) {
        switch (t) {
            case "css":
            case "script":
            case "font":
            case "img":
            case "image":
            case "input":
            case "link":
                return !0;
            default:
                return !1
        }
    }

    function uS() {
        if (typeof performance.getEntriesByType == "function") {
            for (var t = 0, e = 0, a = performance.getEntriesByType("resource"), l = 0; l < a.length; l++) {
                var r = a[l],
                    c = r.transferSize,
                    y = r.initiatorType,
                    S = r.duration;
                if (c && S && xy(y)) {
                    for (y = 0, S = r.responseEnd, l += 1; l < a.length; l++) {
                        var T = a[l],
                            z = T.startTime;
                        if (z > S) break;
                        var j = T.transferSize,
                            G = T.initiatorType;
                        j && xy(G) && (T = T.responseEnd, y += j * (T < S ? 1 : (S - z) / (T - z)))
                    }
                    if (--l, e += 8 * (c + y) / (r.duration / 1e3), t++, 10 < t) break
                }
            }
            if (0 < t) return e / t / 1e6
        }
        return navigator.connection && (t = navigator.connection.downlink, typeof t == "number") ? t : 5
    }
    var Lc = null,
        Uc = null;

    function Vs(t) {
        return t.nodeType === 9 ? t : t.ownerDocument
    }

    function Ny(t) {
        switch (t) {
            case "http://www.w3.org/2000/svg":
                return 1;
            case "http://www.w3.org/1998/Math/MathML":
                return 2;
            default:
                return 0
        }
    }

    function Ly(t, e) {
        if (t === 0) switch (e) {
            case "svg":
                return 1;
            case "math":
                return 2;
            default:
                return 0
        }
        return t === 1 && e === "foreignObject" ? 0 : t
    }

    function jc(t, e) {
        return t === "textarea" || t === "noscript" || typeof e.children == "string" || typeof e.children == "number" || typeof e.children == "bigint" || typeof e.dangerouslySetInnerHTML == "object" && e.dangerouslySetInnerHTML !== null && e.dangerouslySetInnerHTML.__html != null
    }
    var Bc = null;

    function rS() {
        var t = window.event;
        return t && t.type === "popstate" ? t === Bc ? !1 : (Bc = t, !0) : (Bc = null, !1)
    }
    var Uy = typeof setTimeout == "function" ? setTimeout : void 0,
        cS = typeof clearTimeout == "function" ? clearTimeout : void 0,
        jy = typeof Promise == "function" ? Promise : void 0,
        oS = typeof queueMicrotask == "function" ? queueMicrotask : typeof jy < "u" ? function(t) {
            return jy.resolve(null).then(t).catch(fS)
        } : Uy;

    function fS(t) {
        setTimeout(function() {
            throw t
        })
    }

    function Pn(t) {
        return t === "head"
    }

    function By(t, e) {
        var a = e,
            l = 0;
        do {
            var r = a.nextSibling;
            if (t.removeChild(a), r && r.nodeType === 8)
                if (a = r.data, a === "/$" || a === "/&") {
                    if (l === 0) {
                        t.removeChild(r), vi(e);
                        return
                    }
                    l--
                } else if (a === "$" || a === "$?" || a === "$~" || a === "$!" || a === "&") l++;
            else if (a === "html") hl(t.ownerDocument.documentElement);
            else if (a === "head") {
                a = t.ownerDocument.head, hl(a);
                for (var c = a.firstChild; c;) {
                    var y = c.nextSibling,
                        S = c.nodeName;
                    c[Di] || S === "SCRIPT" || S === "STYLE" || S === "LINK" && c.rel.toLowerCase() === "stylesheet" || a.removeChild(c), c = y
                }
            } else a === "body" && hl(t.ownerDocument.body);
            a = r
        } while (a);
        vi(e)
    }

    function Hy(t, e) {
        var a = t;
        t = 0;
        do {
            var l = a.nextSibling;
            if (a.nodeType === 1 ? e ? (a._stashedDisplay = a.style.display, a.style.display = "none") : (a.style.display = a._stashedDisplay || "", a.getAttribute("style") === "" && a.removeAttribute("style")) : a.nodeType === 3 && (e ? (a._stashedText = a.nodeValue, a.nodeValue = "") : a.nodeValue = a._stashedText || ""), l && l.nodeType === 8)
                if (a = l.data, a === "/$") {
                    if (t === 0) break;
                    t--
                } else a !== "$" && a !== "$?" && a !== "$~" && a !== "$!" || t++;
            a = l
        } while (a)
    }

    function Hc(t) {
        var e = t.firstChild;
        for (e && e.nodeType === 10 && (e = e.nextSibling); e;) {
            var a = e;
            switch (e = e.nextSibling, a.nodeName) {
                case "HTML":
                case "HEAD":
                case "BODY":
                    Hc(a), Vu(a);
                    continue;
                case "SCRIPT":
                case "STYLE":
                    continue;
                case "LINK":
                    if (a.rel.toLowerCase() === "stylesheet") continue
            }
            t.removeChild(a)
        }
    }

    function dS(t, e, a, l) {
        for (; t.nodeType === 1;) {
            var r = a;
            if (t.nodeName.toLowerCase() !== e.toLowerCase()) {
                if (!l && (t.nodeName !== "INPUT" || t.type !== "hidden")) break
            } else if (l) {
                if (!t[Di]) switch (e) {
                    case "meta":
                        if (!t.hasAttribute("itemprop")) break;
                        return t;
                    case "link":
                        if (c = t.getAttribute("rel"), c === "stylesheet" && t.hasAttribute("data-precedence")) break;
                        if (c !== r.rel || t.getAttribute("href") !== (r.href == null || r.href === "" ? null : r.href) || t.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin) || t.getAttribute("title") !== (r.title == null ? null : r.title)) break;
                        return t;
                    case "style":
                        if (t.hasAttribute("data-precedence")) break;
                        return t;
                    case "script":
                        if (c = t.getAttribute("src"), (c !== (r.src == null ? null : r.src) || t.getAttribute("type") !== (r.type == null ? null : r.type) || t.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin)) && c && t.hasAttribute("async") && !t.hasAttribute("itemprop")) break;
                        return t;
                    default:
                        return t
                }
            } else if (e === "input" && t.type === "hidden") {
                var c = r.name == null ? null : "" + r.name;
                if (r.type === "hidden" && t.getAttribute("name") === c) return t
            } else return t;
            if (t = Ue(t.nextSibling), t === null) break
        }
        return null
    }

    function hS(t, e, a) {
        if (e === "") return null;
        for (; t.nodeType !== 3;)
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !a || (t = Ue(t.nextSibling), t === null)) return null;
        return t
    }

    function qy(t, e) {
        for (; t.nodeType !== 8;)
            if ((t.nodeType !== 1 || t.nodeName !== "INPUT" || t.type !== "hidden") && !e || (t = Ue(t.nextSibling), t === null)) return null;
        return t
    }

    function qc(t) {
        return t.data === "$?" || t.data === "$~"
    }

    function Yc(t) {
        return t.data === "$!" || t.data === "$?" && t.ownerDocument.readyState !== "loading"
    }

    function yS(t, e) {
        var a = t.ownerDocument;
        if (t.data === "$~") t._reactRetry = e;
        else if (t.data !== "$?" || a.readyState !== "loading") e();
        else {
            var l = function() {
                e(), a.removeEventListener("DOMContentLoaded", l)
            };
            a.addEventListener("DOMContentLoaded", l), t._reactRetry = l
        }
    }

    function Ue(t) {
        for (; t != null; t = t.nextSibling) {
            var e = t.nodeType;
            if (e === 1 || e === 3) break;
            if (e === 8) {
                if (e = t.data, e === "$" || e === "$!" || e === "$?" || e === "$~" || e === "&" || e === "F!" || e === "F") break;
                if (e === "/$" || e === "/&") return null
            }
        }
        return t
    }
    var Gc = null;

    function Yy(t) {
        t = t.nextSibling;
        for (var e = 0; t;) {
            if (t.nodeType === 8) {
                var a = t.data;
                if (a === "/$" || a === "/&") {
                    if (e === 0) return Ue(t.nextSibling);
                    e--
                } else a !== "$" && a !== "$!" && a !== "$?" && a !== "$~" && a !== "&" || e++
            }
            t = t.nextSibling
        }
        return null
    }

    function Gy(t) {
        t = t.previousSibling;
        for (var e = 0; t;) {
            if (t.nodeType === 8) {
                var a = t.data;
                if (a === "$" || a === "$!" || a === "$?" || a === "$~" || a === "&") {
                    if (e === 0) return t;
                    e--
                } else a !== "/$" && a !== "/&" || e++
            }
            t = t.previousSibling
        }
        return null
    }

    function Qy(t, e, a) {
        switch (e = Vs(a), t) {
            case "html":
                if (t = e.documentElement, !t) throw Error(u(452));
                return t;
            case "head":
                if (t = e.head, !t) throw Error(u(453));
                return t;
            case "body":
                if (t = e.body, !t) throw Error(u(454));
                return t;
            default:
                throw Error(u(451))
        }
    }

    function hl(t) {
        for (var e = t.attributes; e.length;) t.removeAttributeNode(e[0]);
        Vu(t)
    }
    var je = new Map,
        Vy = new Set;

    function Xs(t) {
        return typeof t.getRootNode == "function" ? t.getRootNode() : t.nodeType === 9 ? t : t.ownerDocument
    }
    var bn = J.d;
    J.d = {
        f: mS,
        r: pS,
        D: gS,
        C: vS,
        L: SS,
        m: bS,
        X: ES,
        S: _S,
        M: TS
    };

    function mS() {
        var t = bn.f(),
            e = Us();
        return t || e
    }

    function pS(t) {
        var e = Ba(t);
        e !== null && e.tag === 5 && e.type === "form" ? sh(e) : bn.r(t)
    }
    var mi = typeof document > "u" ? null : document;

    function Xy(t, e, a) {
        var l = mi;
        if (l && typeof e == "string" && e) {
            var r = Me(e);
            r = 'link[rel="' + t + '"][href="' + r + '"]', typeof a == "string" && (r += '[crossorigin="' + a + '"]'), Vy.has(r) || (Vy.add(r), t = {
                rel: t,
                crossOrigin: a,
                href: e
            }, l.querySelector(r) === null && (e = l.createElement("link"), ee(e, "link", t), Jt(e), l.head.appendChild(e)))
        }
    }

    function gS(t) {
        bn.D(t), Xy("dns-prefetch", t, null)
    }

    function vS(t, e) {
        bn.C(t, e), Xy("preconnect", t, e)
    }

    function SS(t, e, a) {
        bn.L(t, e, a);
        var l = mi;
        if (l && t && e) {
            var r = 'link[rel="preload"][as="' + Me(e) + '"]';
            e === "image" && a && a.imageSrcSet ? (r += '[imagesrcset="' + Me(a.imageSrcSet) + '"]', typeof a.imageSizes == "string" && (r += '[imagesizes="' + Me(a.imageSizes) + '"]')) : r += '[href="' + Me(t) + '"]';
            var c = r;
            switch (e) {
                case "style":
                    c = pi(t);
                    break;
                case "script":
                    c = gi(t)
            }
            je.has(c) || (t = g({
                rel: "preload",
                href: e === "image" && a && a.imageSrcSet ? void 0 : t,
                as: e
            }, a), je.set(c, t), l.querySelector(r) !== null || e === "style" && l.querySelector(yl(c)) || e === "script" && l.querySelector(ml(c)) || (e = l.createElement("link"), ee(e, "link", t), Jt(e), l.head.appendChild(e)))
        }
    }

    function bS(t, e) {
        bn.m(t, e);
        var a = mi;
        if (a && t) {
            var l = e && typeof e.as == "string" ? e.as : "script",
                r = 'link[rel="modulepreload"][as="' + Me(l) + '"][href="' + Me(t) + '"]',
                c = r;
            switch (l) {
                case "audioworklet":
                case "paintworklet":
                case "serviceworker":
                case "sharedworker":
                case "worker":
                case "script":
                    c = gi(t)
            }
            if (!je.has(c) && (t = g({
                    rel: "modulepreload",
                    href: t
                }, e), je.set(c, t), a.querySelector(r) === null)) {
                switch (l) {
                    case "audioworklet":
                    case "paintworklet":
                    case "serviceworker":
                    case "sharedworker":
                    case "worker":
                    case "script":
                        if (a.querySelector(ml(c))) return
                }
                l = a.createElement("link"), ee(l, "link", t), Jt(l), a.head.appendChild(l)
            }
        }
    }

    function _S(t, e, a) {
        bn.S(t, e, a);
        var l = mi;
        if (l && t) {
            var r = Ha(l).hoistableStyles,
                c = pi(t);
            e = e || "default";
            var y = r.get(c);
            if (!y) {
                var S = {
                    loading: 0,
                    preload: null
                };
                if (y = l.querySelector(yl(c))) S.loading = 5;
                else {
                    t = g({
                        rel: "stylesheet",
                        href: t,
                        "data-precedence": e
                    }, a), (a = je.get(c)) && Qc(t, a);
                    var T = y = l.createElement("link");
                    Jt(T), ee(T, "link", t), T._p = new Promise(function(z, j) {
                        T.onload = z, T.onerror = j
                    }), T.addEventListener("load", function() {
                        S.loading |= 1
                    }), T.addEventListener("error", function() {
                        S.loading |= 2
                    }), S.loading |= 4, Ks(y, e, l)
                }
                y = {
                    type: "stylesheet",
                    instance: y,
                    count: 1,
                    state: S
                }, r.set(c, y)
            }
        }
    }

    function ES(t, e) {
        bn.X(t, e);
        var a = mi;
        if (a && t) {
            var l = Ha(a).hoistableScripts,
                r = gi(t),
                c = l.get(r);
            c || (c = a.querySelector(ml(r)), c || (t = g({
                src: t,
                async: !0
            }, e), (e = je.get(r)) && Vc(t, e), c = a.createElement("script"), Jt(c), ee(c, "link", t), a.head.appendChild(c)), c = {
                type: "script",
                instance: c,
                count: 1,
                state: null
            }, l.set(r, c))
        }
    }

    function TS(t, e) {
        bn.M(t, e);
        var a = mi;
        if (a && t) {
            var l = Ha(a).hoistableScripts,
                r = gi(t),
                c = l.get(r);
            c || (c = a.querySelector(ml(r)), c || (t = g({
                src: t,
                async: !0,
                type: "module"
            }, e), (e = je.get(r)) && Vc(t, e), c = a.createElement("script"), Jt(c), ee(c, "link", t), a.head.appendChild(c)), c = {
                type: "script",
                instance: c,
                count: 1,
                state: null
            }, l.set(r, c))
        }
    }

    function Ky(t, e, a, l) {
        var r = (r = yt.current) ? Xs(r) : null;
        if (!r) throw Error(u(446));
        switch (t) {
            case "meta":
            case "title":
                return null;
            case "style":
                return typeof a.precedence == "string" && typeof a.href == "string" ? (e = pi(a.href), a = Ha(r).hoistableStyles, l = a.get(e), l || (l = {
                    type: "style",
                    instance: null,
                    count: 0,
                    state: null
                }, a.set(e, l)), l) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            case "link":
                if (a.rel === "stylesheet" && typeof a.href == "string" && typeof a.precedence == "string") {
                    t = pi(a.href);
                    var c = Ha(r).hoistableStyles,
                        y = c.get(t);
                    if (y || (r = r.ownerDocument || r, y = {
                            type: "stylesheet",
                            instance: null,
                            count: 0,
                            state: {
                                loading: 0,
                                preload: null
                            }
                        }, c.set(t, y), (c = r.querySelector(yl(t))) && !c._p && (y.instance = c, y.state.loading = 5), je.has(t) || (a = {
                            rel: "preload",
                            as: "style",
                            href: a.href,
                            crossOrigin: a.crossOrigin,
                            integrity: a.integrity,
                            media: a.media,
                            hrefLang: a.hrefLang,
                            referrerPolicy: a.referrerPolicy
                        }, je.set(t, a), c || AS(r, t, a, y.state))), e && l === null) throw Error(u(528, ""));
                    return y
                }
                if (e && l !== null) throw Error(u(529, ""));
                return null;
            case "script":
                return e = a.async, a = a.src, typeof a == "string" && e && typeof e != "function" && typeof e != "symbol" ? (e = gi(a), a = Ha(r).hoistableScripts, l = a.get(e), l || (l = {
                    type: "script",
                    instance: null,
                    count: 0,
                    state: null
                }, a.set(e, l)), l) : {
                    type: "void",
                    instance: null,
                    count: 0,
                    state: null
                };
            default:
                throw Error(u(444, t))
        }
    }

    function pi(t) {
        return 'href="' + Me(t) + '"'
    }

    function yl(t) {
        return 'link[rel="stylesheet"][' + t + "]"
    }

    function Zy(t) {
        return g({}, t, {
            "data-precedence": t.precedence,
            precedence: null
        })
    }

    function AS(t, e, a, l) {
        t.querySelector('link[rel="preload"][as="style"][' + e + "]") ? l.loading = 1 : (e = t.createElement("link"), l.preload = e, e.addEventListener("load", function() {
            return l.loading |= 1
        }), e.addEventListener("error", function() {
            return l.loading |= 2
        }), ee(e, "link", a), Jt(e), t.head.appendChild(e))
    }

    function gi(t) {
        return '[src="' + Me(t) + '"]'
    }

    function ml(t) {
        return "script[async]" + t
    }

    function ky(t, e, a) {
        if (e.count++, e.instance === null) switch (e.type) {
            case "style":
                var l = t.querySelector('style[data-href~="' + Me(a.href) + '"]');
                if (l) return e.instance = l, Jt(l), l;
                var r = g({}, a, {
                    "data-href": a.href,
                    "data-precedence": a.precedence,
                    href: null,
                    precedence: null
                });
                return l = (t.ownerDocument || t).createElement("style"), Jt(l), ee(l, "style", r), Ks(l, a.precedence, t), e.instance = l;
            case "stylesheet":
                r = pi(a.href);
                var c = t.querySelector(yl(r));
                if (c) return e.state.loading |= 4, e.instance = c, Jt(c), c;
                l = Zy(a), (r = je.get(r)) && Qc(l, r), c = (t.ownerDocument || t).createElement("link"), Jt(c);
                var y = c;
                return y._p = new Promise(function(S, T) {
                    y.onload = S, y.onerror = T
                }), ee(c, "link", l), e.state.loading |= 4, Ks(c, a.precedence, t), e.instance = c;
            case "script":
                return c = gi(a.src), (r = t.querySelector(ml(c))) ? (e.instance = r, Jt(r), r) : (l = a, (r = je.get(c)) && (l = g({}, a), Vc(l, r)), t = t.ownerDocument || t, r = t.createElement("script"), Jt(r), ee(r, "link", l), t.head.appendChild(r), e.instance = r);
            case "void":
                return null;
            default:
                throw Error(u(443, e.type))
        } else e.type === "stylesheet" && (e.state.loading & 4) === 0 && (l = e.instance, e.state.loading |= 4, Ks(l, a.precedence, t));
        return e.instance
    }

    function Ks(t, e, a) {
        for (var l = a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'), r = l.length ? l[l.length - 1] : null, c = r, y = 0; y < l.length; y++) {
            var S = l[y];
            if (S.dataset.precedence === e) c = S;
            else if (c !== r) break
        }
        c ? c.parentNode.insertBefore(t, c.nextSibling) : (e = a.nodeType === 9 ? a.head : a, e.insertBefore(t, e.firstChild))
    }

    function Qc(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.title == null && (t.title = e.title)
    }

    function Vc(t, e) {
        t.crossOrigin == null && (t.crossOrigin = e.crossOrigin), t.referrerPolicy == null && (t.referrerPolicy = e.referrerPolicy), t.integrity == null && (t.integrity = e.integrity)
    }
    var Zs = null;

    function Fy(t, e, a) {
        if (Zs === null) {
            var l = new Map,
                r = Zs = new Map;
            r.set(a, l)
        } else r = Zs, l = r.get(a), l || (l = new Map, r.set(a, l));
        if (l.has(t)) return l;
        for (l.set(t, null), a = a.getElementsByTagName(t), r = 0; r < a.length; r++) {
            var c = a[r];
            if (!(c[Di] || c[It] || t === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
                var y = c.getAttribute(e) || "";
                y = t + y;
                var S = l.get(y);
                S ? S.push(c) : l.set(y, [c])
            }
        }
        return l
    }

    function Jy(t, e, a) {
        t = t.ownerDocument || t, t.head.insertBefore(a, e === "title" ? t.querySelector("head > title") : null)
    }

    function OS(t, e, a) {
        if (a === 1 || e.itemProp != null) return !1;
        switch (t) {
            case "meta":
            case "title":
                return !0;
            case "style":
                if (typeof e.precedence != "string" || typeof e.href != "string" || e.href === "") break;
                return !0;
            case "link":
                if (typeof e.rel != "string" || typeof e.href != "string" || e.href === "" || e.onLoad || e.onError) break;
                return e.rel === "stylesheet" ? (t = e.disabled, typeof e.precedence == "string" && t == null) : !0;
            case "script":
                if (e.async && typeof e.async != "function" && typeof e.async != "symbol" && !e.onLoad && !e.onError && e.src && typeof e.src == "string") return !0
        }
        return !1
    }

    function Py(t) {
        return !(t.type === "stylesheet" && (t.state.loading & 3) === 0)
    }

    function RS(t, e, a, l) {
        if (a.type === "stylesheet" && (typeof l.media != "string" || matchMedia(l.media).matches !== !1) && (a.state.loading & 4) === 0) {
            if (a.instance === null) {
                var r = pi(l.href),
                    c = e.querySelector(yl(r));
                if (c) {
                    e = c._p, e !== null && typeof e == "object" && typeof e.then == "function" && (t.count++, t = ks.bind(t), e.then(t, t)), a.state.loading |= 4, a.instance = c, Jt(c);
                    return
                }
                c = e.ownerDocument || e, l = Zy(l), (r = je.get(r)) && Qc(l, r), c = c.createElement("link"), Jt(c);
                var y = c;
                y._p = new Promise(function(S, T) {
                    y.onload = S, y.onerror = T
                }), ee(c, "link", l), a.instance = c
            }
            t.stylesheets === null && (t.stylesheets = new Map), t.stylesheets.set(a, e), (e = a.state.preload) && (a.state.loading & 3) === 0 && (t.count++, a = ks.bind(t), e.addEventListener("load", a), e.addEventListener("error", a))
        }
    }
    var Xc = 0;

    function wS(t, e) {
        return t.stylesheets && t.count === 0 && Js(t, t.stylesheets), 0 < t.count || 0 < t.imgCount ? function(a) {
            var l = setTimeout(function() {
                if (t.stylesheets && Js(t, t.stylesheets), t.unsuspend) {
                    var c = t.unsuspend;
                    t.unsuspend = null, c()
                }
            }, 6e4 + e);
            0 < t.imgBytes && Xc === 0 && (Xc = 62500 * uS());
            var r = setTimeout(function() {
                if (t.waitingForImages = !1, t.count === 0 && (t.stylesheets && Js(t, t.stylesheets), t.unsuspend)) {
                    var c = t.unsuspend;
                    t.unsuspend = null, c()
                }
            }, (t.imgBytes > Xc ? 50 : 800) + e);
            return t.unsuspend = a,
                function() {
                    t.unsuspend = null, clearTimeout(l), clearTimeout(r)
                }
        } : null
    }

    function ks() {
        if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
            if (this.stylesheets) Js(this, this.stylesheets);
            else if (this.unsuspend) {
                var t = this.unsuspend;
                this.unsuspend = null, t()
            }
        }
    }
    var Fs = null;

    function Js(t, e) {
        t.stylesheets = null, t.unsuspend !== null && (t.count++, Fs = new Map, e.forEach(MS, t), Fs = null, ks.call(t))
    }

    function MS(t, e) {
        if (!(e.state.loading & 4)) {
            var a = Fs.get(t);
            if (a) var l = a.get(null);
            else {
                a = new Map, Fs.set(t, a);
                for (var r = t.querySelectorAll("link[data-precedence],style[data-precedence]"), c = 0; c < r.length; c++) {
                    var y = r[c];
                    (y.nodeName === "LINK" || y.getAttribute("media") !== "not all") && (a.set(y.dataset.precedence, y), l = y)
                }
                l && a.set(null, l)
            }
            r = e.instance, y = r.getAttribute("data-precedence"), c = a.get(y) || l, c === l && a.set(null, r), a.set(y, r), this.count++, l = ks.bind(this), r.addEventListener("load", l), r.addEventListener("error", l), c ? c.parentNode.insertBefore(r, c.nextSibling) : (t = t.nodeType === 9 ? t.head : t, t.insertBefore(r, t.firstChild)), e.state.loading |= 4
        }
    }
    var pl = {
        $$typeof: H,
        Provider: null,
        Consumer: null,
        _currentValue: it,
        _currentValue2: it,
        _threadCount: 0
    };

    function zS(t, e, a, l, r, c, y, S, T) {
        this.tag = 1, this.containerInfo = t, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = qu(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = qu(0), this.hiddenUpdates = qu(null), this.identifierPrefix = l, this.onUncaughtError = r, this.onCaughtError = c, this.onRecoverableError = y, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.incompleteTransitions = new Map
    }

    function Iy(t, e, a, l, r, c, y, S, T, z, j, G) {
        return t = new zS(t, e, a, y, T, z, j, G, S), e = 1, c === !0 && (e |= 24), c = be(3, null, null, e), t.current = c, c.stateNode = t, e = Tr(), e.refCount++, t.pooledCache = e, e.refCount++, c.memoizedState = {
            element: l,
            isDehydrated: a,
            cache: e
        }, wr(c), t
    }

    function Wy(t) {
        return t ? (t = Fa, t) : Fa
    }

    function $y(t, e, a, l, r, c) {
        r = Wy(r), l.context === null ? l.context = r : l.pendingContext = r, l = qn(e), l.payload = {
            element: a
        }, c = c === void 0 ? null : c, c !== null && (l.callback = c), a = Yn(t, l, e), a !== null && (me(a, t, e), Fi(a, t, e))
    }

    function tm(t, e) {
        if (t = t.memoizedState, t !== null && t.dehydrated !== null) {
            var a = t.retryLane;
            t.retryLane = a !== 0 && a < e ? a : e
        }
    }

    function Kc(t, e) {
        tm(t, e), (t = t.alternate) && tm(t, e)
    }

    function em(t) {
        if (t.tag === 13 || t.tag === 31) {
            var e = ga(t, 67108864);
            e !== null && me(e, t, 67108864), Kc(t, 67108864)
        }
    }

    function nm(t) {
        if (t.tag === 13 || t.tag === 31) {
            var e = Oe();
            e = Yu(e);
            var a = ga(t, e);
            a !== null && me(a, t, e), Kc(t, e)
        }
    }
    var Ps = !0;

    function CS(t, e, a, l) {
        var r = N.T;
        N.T = null;
        var c = J.p;
        try {
            J.p = 2, Zc(t, e, a, l)
        } finally {
            J.p = c, N.T = r
        }
    }

    function DS(t, e, a, l) {
        var r = N.T;
        N.T = null;
        var c = J.p;
        try {
            J.p = 8, Zc(t, e, a, l)
        } finally {
            J.p = c, N.T = r
        }
    }

    function Zc(t, e, a, l) {
        if (Ps) {
            var r = kc(l);
            if (r === null) xc(t, e, l, Is, a), im(t, l);
            else if (NS(r, t, e, a, l)) l.stopPropagation();
            else if (im(t, l), e & 4 && -1 < xS.indexOf(t)) {
                for (; r !== null;) {
                    var c = Ba(r);
                    if (c !== null) switch (c.tag) {
                        case 3:
                            if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                                var y = da(c.pendingLanes);
                                if (y !== 0) {
                                    var S = c;
                                    for (S.pendingLanes |= 2, S.entangledLanes |= 2; y;) {
                                        var T = 1 << 31 - ve(y);
                                        S.entanglements[1] |= T, y &= ~T
                                    }
                                    Je(c), (Ot & 6) === 0 && (Ns = pe() + 500, ol(0))
                                }
                            }
                            break;
                        case 31:
                        case 13:
                            S = ga(c, 2), S !== null && me(S, c, 2), Us(), Kc(c, 2)
                    }
                    if (c = kc(l), c === null && xc(t, e, l, Is, a), c === r) break;
                    r = c
                }
                r !== null && l.stopPropagation()
            } else xc(t, e, l, null, a)
        }
    }

    function kc(t) {
        return t = Ju(t), Fc(t)
    }
    var Is = null;

    function Fc(t) {
        if (Is = null, t = ja(t), t !== null) {
            var e = f(t);
            if (e === null) t = null;
            else {
                var a = e.tag;
                if (a === 13) {
                    if (t = d(e), t !== null) return t;
                    t = null
                } else if (a === 31) {
                    if (t = h(e), t !== null) return t;
                    t = null
                } else if (a === 3) {
                    if (e.stateNode.current.memoizedState.isDehydrated) return e.tag === 3 ? e.stateNode.containerInfo : null;
                    t = null
                } else e !== t && (t = null)
            }
        }
        return Is = t, null
    }

    function am(t) {
        switch (t) {
            case "beforetoggle":
            case "cancel":
            case "click":
            case "close":
            case "contextmenu":
            case "copy":
            case "cut":
            case "auxclick":
            case "dblclick":
            case "dragend":
            case "dragstart":
            case "drop":
            case "focusin":
            case "focusout":
            case "input":
            case "invalid":
            case "keydown":
            case "keypress":
            case "keyup":
            case "mousedown":
            case "mouseup":
            case "paste":
            case "pause":
            case "play":
            case "pointercancel":
            case "pointerdown":
            case "pointerup":
            case "ratechange":
            case "reset":
            case "resize":
            case "seeked":
            case "submit":
            case "toggle":
            case "touchcancel":
            case "touchend":
            case "touchstart":
            case "volumechange":
            case "change":
            case "selectionchange":
            case "textInput":
            case "compositionstart":
            case "compositionend":
            case "compositionupdate":
            case "beforeblur":
            case "afterblur":
            case "beforeinput":
            case "blur":
            case "fullscreenchange":
            case "focus":
            case "hashchange":
            case "popstate":
            case "select":
            case "selectstart":
                return 2;
            case "drag":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "mousemove":
            case "mouseout":
            case "mouseover":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "scroll":
            case "touchmove":
            case "wheel":
            case "mouseenter":
            case "mouseleave":
            case "pointerenter":
            case "pointerleave":
                return 8;
            case "message":
                switch (g0()) {
                    case ff:
                        return 2;
                    case df:
                        return 8;
                    case Yl:
                    case v0:
                        return 32;
                    case hf:
                        return 268435456;
                    default:
                        return 32
                }
            default:
                return 32
        }
    }
    var Jc = !1,
        In = null,
        Wn = null,
        $n = null,
        gl = new Map,
        vl = new Map,
        ta = [],
        xS = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");

    function im(t, e) {
        switch (t) {
            case "focusin":
            case "focusout":
                In = null;
                break;
            case "dragenter":
            case "dragleave":
                Wn = null;
                break;
            case "mouseover":
            case "mouseout":
                $n = null;
                break;
            case "pointerover":
            case "pointerout":
                gl.delete(e.pointerId);
                break;
            case "gotpointercapture":
            case "lostpointercapture":
                vl.delete(e.pointerId)
        }
    }

    function Sl(t, e, a, l, r, c) {
        return t === null || t.nativeEvent !== c ? (t = {
            blockedOn: e,
            domEventName: a,
            eventSystemFlags: l,
            nativeEvent: c,
            targetContainers: [r]
        }, e !== null && (e = Ba(e), e !== null && em(e)), t) : (t.eventSystemFlags |= l, e = t.targetContainers, r !== null && e.indexOf(r) === -1 && e.push(r), t)
    }

    function NS(t, e, a, l, r) {
        switch (e) {
            case "focusin":
                return In = Sl(In, t, e, a, l, r), !0;
            case "dragenter":
                return Wn = Sl(Wn, t, e, a, l, r), !0;
            case "mouseover":
                return $n = Sl($n, t, e, a, l, r), !0;
            case "pointerover":
                var c = r.pointerId;
                return gl.set(c, Sl(gl.get(c) || null, t, e, a, l, r)), !0;
            case "gotpointercapture":
                return c = r.pointerId, vl.set(c, Sl(vl.get(c) || null, t, e, a, l, r)), !0
        }
        return !1
    }

    function lm(t) {
        var e = ja(t.target);
        if (e !== null) {
            var a = f(e);
            if (a !== null) {
                if (e = a.tag, e === 13) {
                    if (e = d(a), e !== null) {
                        t.blockedOn = e, Sf(t.priority, function() {
                            nm(a)
                        });
                        return
                    }
                } else if (e === 31) {
                    if (e = h(a), e !== null) {
                        t.blockedOn = e, Sf(t.priority, function() {
                            nm(a)
                        });
                        return
                    }
                } else if (e === 3 && a.stateNode.current.memoizedState.isDehydrated) {
                    t.blockedOn = a.tag === 3 ? a.stateNode.containerInfo : null;
                    return
                }
            }
        }
        t.blockedOn = null
    }

    function Ws(t) {
        if (t.blockedOn !== null) return !1;
        for (var e = t.targetContainers; 0 < e.length;) {
            var a = kc(t.nativeEvent);
            if (a === null) {
                a = t.nativeEvent;
                var l = new a.constructor(a.type, a);
                Fu = l, a.target.dispatchEvent(l), Fu = null
            } else return e = Ba(a), e !== null && em(e), t.blockedOn = a, !1;
            e.shift()
        }
        return !0
    }

    function sm(t, e, a) {
        Ws(t) && a.delete(e)
    }

    function LS() {
        Jc = !1, In !== null && Ws(In) && (In = null), Wn !== null && Ws(Wn) && (Wn = null), $n !== null && Ws($n) && ($n = null), gl.forEach(sm), vl.forEach(sm)
    }

    function $s(t, e) {
        t.blockedOn === e && (t.blockedOn = null, Jc || (Jc = !0, n.unstable_scheduleCallback(n.unstable_NormalPriority, LS)))
    }
    var tu = null;

    function um(t) {
        tu !== t && (tu = t, n.unstable_scheduleCallback(n.unstable_NormalPriority, function() {
            tu === t && (tu = null);
            for (var e = 0; e < t.length; e += 3) {
                var a = t[e],
                    l = t[e + 1],
                    r = t[e + 2];
                if (typeof l != "function") {
                    if (Fc(l || a) === null) continue;
                    break
                }
                var c = Ba(a);
                c !== null && (t.splice(e, 3), e -= 3, kr(c, {
                    pending: !0,
                    data: r,
                    method: a.method,
                    action: l
                }, l, r))
            }
        }))
    }

    function vi(t) {
        function e(T) {
            return $s(T, t)
        }
        In !== null && $s(In, t), Wn !== null && $s(Wn, t), $n !== null && $s($n, t), gl.forEach(e), vl.forEach(e);
        for (var a = 0; a < ta.length; a++) {
            var l = ta[a];
            l.blockedOn === t && (l.blockedOn = null)
        }
        for (; 0 < ta.length && (a = ta[0], a.blockedOn === null);) lm(a), a.blockedOn === null && ta.shift();
        if (a = (t.ownerDocument || t).$$reactFormReplay, a != null)
            for (l = 0; l < a.length; l += 3) {
                var r = a[l],
                    c = a[l + 1],
                    y = r[ce] || null;
                if (typeof c == "function") y || um(a);
                else if (y) {
                    var S = null;
                    if (c && c.hasAttribute("formAction")) {
                        if (r = c, y = c[ce] || null) S = y.formAction;
                        else if (Fc(r) !== null) continue
                    } else S = y.action;
                    typeof S == "function" ? a[l + 1] = S : (a.splice(l, 3), l -= 3), um(a)
                }
            }
    }

    function rm() {
        function t(c) {
            c.canIntercept && c.info === "react-transition" && c.intercept({
                handler: function() {
                    return new Promise(function(y) {
                        return r = y
                    })
                },
                focusReset: "manual",
                scroll: "manual"
            })
        }

        function e() {
            r !== null && (r(), r = null), l || setTimeout(a, 20)
        }

        function a() {
            if (!l && !navigation.transition) {
                var c = navigation.currentEntry;
                c && c.url != null && navigation.navigate(c.url, {
                    state: c.getState(),
                    info: "react-transition",
                    history: "replace"
                })
            }
        }
        if (typeof navigation == "object") {
            var l = !1,
                r = null;
            return navigation.addEventListener("navigate", t), navigation.addEventListener("navigatesuccess", e), navigation.addEventListener("navigateerror", e), setTimeout(a, 100),
                function() {
                    l = !0, navigation.removeEventListener("navigate", t), navigation.removeEventListener("navigatesuccess", e), navigation.removeEventListener("navigateerror", e), r !== null && (r(), r = null)
                }
        }
    }

    function Pc(t) {
        this._internalRoot = t
    }
    eu.prototype.render = Pc.prototype.render = function(t) {
        var e = this._internalRoot;
        if (e === null) throw Error(u(409));
        var a = e.current,
            l = Oe();
        $y(a, l, t, e, null, null)
    }, eu.prototype.unmount = Pc.prototype.unmount = function() {
        var t = this._internalRoot;
        if (t !== null) {
            this._internalRoot = null;
            var e = t.containerInfo;
            $y(t.current, 2, null, t, null, null), Us(), e[Ua] = null
        }
    };

    function eu(t) {
        this._internalRoot = t
    }
    eu.prototype.unstable_scheduleHydration = function(t) {
        if (t) {
            var e = vf();
            t = {
                blockedOn: null,
                target: t,
                priority: e
            };
            for (var a = 0; a < ta.length && e !== 0 && e < ta[a].priority; a++);
            ta.splice(a, 0, t), a === 0 && lm(t)
        }
    };
    var cm = i.version;
    if (cm !== "19.2.5") throw Error(u(527, cm, "19.2.5"));
    J.findDOMNode = function(t) {
        var e = t._reactInternals;
        if (e === void 0) throw typeof t.render == "function" ? Error(u(188)) : (t = Object.keys(t).join(","), Error(u(268, t)));
        return t = m(e), t = t !== null ? v(t) : null, t = t === null ? null : t.stateNode, t
    };
    var US = {
        bundleType: 0,
        version: "19.2.5",
        rendererPackageName: "react-dom",
        currentDispatcherRef: N,
        reconcilerVersion: "19.2.5"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
        var nu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!nu.isDisabled && nu.supportsFiber) try {
            Mi = nu.inject(US), ge = nu
        } catch {}
    }
    return _l.createRoot = function(t, e) {
        if (!o(t)) throw Error(u(299));
        var a = !1,
            l = "",
            r = ph,
            c = gh,
            y = vh;
        return e != null && (e.unstable_strictMode === !0 && (a = !0), e.identifierPrefix !== void 0 && (l = e.identifierPrefix), e.onUncaughtError !== void 0 && (r = e.onUncaughtError), e.onCaughtError !== void 0 && (c = e.onCaughtError), e.onRecoverableError !== void 0 && (y = e.onRecoverableError)), e = Iy(t, 1, !1, null, null, a, l, null, r, c, y, rm), t[Ua] = e.current, Dc(t), new Pc(e)
    }, _l.hydrateRoot = function(t, e, a) {
        if (!o(t)) throw Error(u(299));
        var l = !1,
            r = "",
            c = ph,
            y = gh,
            S = vh,
            T = null;
        return a != null && (a.unstable_strictMode === !0 && (l = !0), a.identifierPrefix !== void 0 && (r = a.identifierPrefix), a.onUncaughtError !== void 0 && (c = a.onUncaughtError), a.onCaughtError !== void 0 && (y = a.onCaughtError), a.onRecoverableError !== void 0 && (S = a.onRecoverableError), a.formState !== void 0 && (T = a.formState)), e = Iy(t, 1, !0, e, a ? ? null, l, r, T, c, y, S, rm), e.context = Wy(null), a = e.current, l = Oe(), l = Yu(l), r = qn(l), r.callback = null, Yn(a, r, l), a = l, e.current.lanes = a, Ci(e, a), Je(e), t[Ua] = e.current, Dc(t), new eu(e)
    }, _l.version = "19.2.5", _l
}
var Sm;

function ZS() {
    if (Sm) return $c.exports;
    Sm = 1;

    function n() {
        if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function")) try {
            __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)
        } catch (i) {
            console.error(i)
        }
    }
    return n(), $c.exports = KS(), $c.exports
}
var kS = ZS(),
    FS = "__TSS_CONTEXT",
    Eo = Symbol.for("TSS_SERVER_FUNCTION"),
    JS = "application/x-tss-framed",
    Ap = () => window.__TSS_START_OPTIONS__;

function Na(n) {
    return n ? .isNotFound === !0
}

function Op(n) {
    n.statusCode = n.statusCode || n.code || 307;
    const i = new Headers(n.headers);
    n.href && i.get("Location") === null && i.set("Location", n.href);
    const s = new Response(null, {
        status: n.statusCode,
        headers: i
    });
    if (s.options = n, n.throw) throw s;
    return s
}

function Rp(n) {
    return n instanceof Response && !!n.options
}

function PS(n) {
    if (n !== null && typeof n == "object" && n.isSerializedRedirect) return Op(n)
}

function IS(n) {
    return n.replaceAll("\0", "/").replaceAll("�", "/").replace(/~([~0r])/g, (i, s) => s === "0" ? "\0" : s === "r" ? "�" : s)
}
const bm = !1;

function la(n) {
    return n[n.length - 1]
}

function wp(n, i) {
    return typeof n == "function" ? n(i) : n
}
const Yo = Object.prototype.hasOwnProperty;

function Mp(n) {
    for (const i in n)
        if (Yo.call(n, i)) return !0;
    return !1
}
const du = () => Object.create(null),
    Si = (n, i) => aa(n, i, !0);

function aa(n, i, s, u = 0) {
    if (n === i) return n;
    if (u++ > 500) return i;
    const o = Array.isArray(n) && Array.isArray(i);
    if (!o && !(gu(n) && gu(i))) return i;
    const f = Object.keys(n),
        d = f.length,
        h = Object.keys(i),
        p = h.length;
    if (o ? d !== n.length || p !== i.length || d && la(f) !== `${d-1}` || p && la(h) !== `${p-1}` : d !== Object.getOwnPropertyNames(n).length || p !== Object.getOwnPropertyNames(i).length || Object.getOwnPropertySymbols(i).length) return i;
    let m = 0,
        v, g, b;
    if (o) {
        for (; m < p && (b = m, g = n[b], v = i[b], v = g === v ? g : typeof g == "object" ? aa(g, v, s, u) : v, v === g); m++);
        if (m === p && d === p) return n
    } else {
        let A = d === p,
            E = !0;
        for (; m < p; m++) {
            b = h[m], g = n[b];
            const C = i[b];
            v = g === C ? g : typeof g == "object" ? aa(g, C, s, u) : C, A && = v === g && (f[m] === b || Yo.call(n, b)), E && = Object.is(v, C), f[m] = v
        }
        if (A) return Object.getOwnPropertySymbols(n).length ? i : n;
        if (E) return i
    }
    const _ = o ? h.fill(0) : s ? du() : {};
    for (let A = 0; A < p; A++) b = o ? A : h[A], o ? (g = n[b], A > m && (v = i[b], v = g === v ? g : typeof g == "object" ? aa(g, v, s, u) : v), _[b] = A < m ? g : v) : _[b] = f[A];
    return _
}

function gu(n) {
    return !n || typeof n != "object" ? !1 : (Object.getPrototypeOf(n) ? .constructor ? ? Object) === Object
}

function Xe(n, i, s, u) {
    if (n === i) return !0;
    if (Array.isArray(n) && Array.isArray(i)) {
        if (n.length !== i.length) return !1;
        for (let o = 0, f = n.length; o < f; o++) {
            const d = n[o],
                h = i[o];
            if (d !== h && !Xe(d, h, s, u)) return !1
        }
        return !0
    }
    if (gu(n) && gu(i)) {
        if (s) {
            for (const f in i)
                if ((u || i[f] !== void 0) && !Xe(n[f], i[f], s, u)) return !1;
            return !0
        }
        let o = 0;
        if (u) o = Object.keys(n).length;
        else
            for (const f in n) n[f] !== void 0 && o++;
        for (const f in i)
            if ((u || i[f] !== void 0) && (o-- === 0 || !Xe(n[f], i[f], s, u))) return !1;
        return o === 0
    }
    return !1
}

function WS(n) {
    return typeof n ? .message != "string" ? !1 : n.message.startsWith("Failed to fetch dynamically imported module") || n.message.startsWith("error loading dynamically imported module") || n.message.startsWith("Importing a module script failed")
}
const $S = /[\x00-\x1f\x7f"<>`{}]/g;

function tb(n) {
    return n.replace($S, i => "%" + i.charCodeAt(0).toString(16).toUpperCase().padStart(2, "0"))
}

function _m(n) {
    let i;
    try {
        i = decodeURI(n)
    } catch {
        i = n.replaceAll(/%[0-9A-F]{2}/gi, s => {
            try {
                return decodeURI(s)
            } catch {
                return s
            }
        })
    }
    return tb(i)
}
const eb = ["http:", "https:", "mailto:", "tel:"];

function Ml(n) {
    if (n[0] !== "/" && n.includes(":")) return /^[\x00-\x20]*([a-z][a-z\d+.\t\n\r-]*:)/i.exec(n) ? .[1] ? .replace(/[\t\n\r]/g, "").toLowerCase()
}
const zp = /^[\x00-\x20]*[\\/][\t\n\r]*[\\/]/;

function Cp(n, i) {
    if (!n) return !1;
    if (zp.test(n)) return !0;
    const s = Ml(n);
    return s ? !i.has(s) : !1
}
const nb = {
        "&": "\\u0026",
        ">": "\\u003e",
        "<": "\\u003c",
        "\u2028": "\\u2028",
        "\u2029": "\\u2029"
    },
    ab = /[&><\u2028\u2029]/g;

function ib(n) {
    return n.replace(ab, i => nb[i])
}

function El(n) {
    if (!n) return n;
    let i = n;
    if (/[%\\\x00-\x1f\x7f]/.test(n)) {
        const s = /%25|%5C/gi;
        let u = 0,
            o;
        for (i = "";
            (o = s.exec(n)) !== null;) i += _m(n.slice(u, o.index)) + o[0], u = s.lastIndex;
        i += _m(u ? n.slice(u) : n)
    }
    return i
}

function lb(n) {
    return /[\s\u0080-\uFFFF]/.test(n) ? n.replace(/\s|[^\u0000-\u007F]/gu, encodeURIComponent) : n
}

function sb(n, i) {
    if (n === i) return !0;
    if (n.length !== i.length) return !1;
    for (let s = 0; s < n.length; s++)
        if (n[s] !== i[s]) return !1;
    return !0
}

function Ai(n) {
    return n.replace(/\/{2,}/g, "/")
}

function Dp(n) {
    return n === "/" ? n : n.replace(/^\/+/, "")
}

function We(n) {
    const i = n.length;
    return i > 1 && n[i - 1] === "/" ? n.replace(/\/+$/, "") : n
}

function xp(n) {
    return We(Dp(n))
}

function Em(n, i) {
    return n ? .endsWith("/") && n !== "/" && n !== `${i}/` ? n.slice(0, -1) : n
}

function Tm(n, i, s = "never", u) {
    if (i.includes("//") && (i = Ai(i)), i.startsWith("/")) return i.length === 1 || s === "preserve" ? i : s === "always" ? i.endsWith("/") ? i : `${i}/` : i.endsWith("/") ? i.slice(0, -1) : i;
    const o = i === ".";
    let f;
    if (u) {
        f = o ? n : n + "\0" + i;
        const m = u.get(f);
        if (m) return m
    }
    let d;
    if (o) d = n.split("/");
    else {
        for (n.includes("//") && (n = Ai(n)), d = n.split("/"); d.length > 1 && la(d) === "";) d.pop();
        const m = i.split("/");
        for (let v = 0, g = m.length; v < g; v++) {
            const b = m[v];
            b === "" ? v ? v === g - 1 && d.push(b) : d = [b] : b === ".." ? d.length > 1 ? d.pop() : d = [""] : b === "." || d.push(b)
        }
    }
    d.length > 1 && (la(d) === "" ? s === "never" && d.pop() : s === "always" && d.push(""));
    const h = d.join("/"),
        p = (o ? Ai(h) : h) || "/";
    return f && u && u.set(f, p), p
}

function ub(n) {
    const i = new Map(n.map(u => [encodeURIComponent(u), u])),
        s = new RegExp([...i.keys()].join("|").replace(/[.*()]/g, "\\$&"), "g");
    return u => u.replace(s, o => i.get(o) ? ? o)
}

function rb(n) {
    return n == null || n === ""
}

function cb(n, i, s) {
    if (typeof i != "string") return "" + (i ? ? void 0);
    const u = n === "_splat";
    if (u && (!i || /^[a-zA-Z0-9\-._~!/]*$/.test(i))) return i;
    let o = encodeURIComponent(i);
    return u && (o = o.replaceAll("%2F", "/")), s ? s(o) : o
}

function Am(n, i, s, u, o) {
    const f = n.endsWith("/") ? "/" : "";
    let d = "";
    for (const h of i) {
        if (typeof h == "string") {
            d += h;
            continue
        }
        const [p, m, v, g] = h, b = p === 2, _ = b && g !== void 0 ? g + f : g;
        let A = s[m];
        if (!(p === 3 && A == null)) {
            if (o && (o[m] = A, b && (o["*"] = A)), b && rb(A)) {
                if (v === "/" && !_) continue;
                A = ""
            }
            d += v + cb(m, A, u) + (_ || "")
        }
    }
    return d + f || "/"
}

function vu(n) {
    const i = new Map;
    let s, u;
    return {
        get(o) {
            const f = i.get(o);
            if (f) return f.visited = !0, f.value
        },
        set(o, f) {
            const d = i.get(o);
            if (d) {
                d.value = f;
                return
            }
            if (i.size >= n) {
                let p = s ? .next().value;
                for (; !p || p.visited;) p ? p.visited = !1 : s = i.values(), p = s.next().value;
                p === u && (s = void 0), i.delete(p.key)
            }
            const h = {
                key: o,
                value: f,
                visited: !1
            };
            u = h, i.set(o, h)
        },
        clear() {
            i.clear(), s = void 0, u = void 0
        }
    }
}

function zl() {
    throw new Error("Invariant failed")
}
const na = 4,
    Np = 5;

function ob(n) {
    const i = n.names;
    if (i) return i;
    const s = [];
    for (const u of n) typeof u != "string" && s.push(u[1]);
    return n.names = s
}

function fb(n, i, s) {
    const u = n.substring(i, s);
    if (u.charCodeAt(0) === 36) return u.length === 1 ? [2, "_splat", "", void 0] : [1, u.substring(1), "", ""];
    const o = u.indexOf("{");
    if (o >= 0) {
        const f = u.indexOf("}", o),
            d = u.charCodeAt(o + 1) === 45,
            h = o + (d ? 3 : 2);
        if (f >= 0 && u.charCodeAt(h - 1) === 36 && (!d || h < f)) {
            const p = u.substring(h, f);
            return [d ? 3 : p ? 1 : 2, p || "_splat", u.substring(0, o), n.substring(i + f + 1, p ? s : n.length)]
        }
    }
    return u
}

function Cl(n, i, s, u, o, f) {
    let d = s;
    const h = i.fullPath ? ? i.from,
        p = i.options,
        m = h.length,
        v = h.endsWith("/") ? m - 1 : m,
        g = p ? .caseSensitive ? ? n,
        b = p ? .params ? .parse ? ? p ? .parseParams;
    let _, A = f ? s - 1 : 0;
    if (!u || h.includes("$")) {
        _ = f ? .slice() ? ? [];
        const x = la(_);
        x && typeof x != "string" && x[0] === 2 && (_[_.length - 1] = [x[0], x[1], x[2], x[3] === void 0 ? void 0 : x[3] + h.substring(s - (h[s - 2] === "/" ? 2 : 1), v)], A = m)
    }
    for (; d < m;) {
        const x = d,
            B = h.indexOf("/", x);
        let H = B === -1 ? m : B;
        const K = fb(h, x, H);
        d = H + 1;
        let $;
        if (typeof K == "string") {
            if (!u) continue;
            let Q = K,
                L;
            g ? L = u.static ? ? = new Map : (Q = K.toLowerCase(), L = u.staticInsensitive ? ? = new Map);
            const F = L.get(Q);
            if (F) $ = F;
            else {
                const at = Ca(u);
                $ = at, L.set(Q, at)
            }
        } else {
            const Q = K[0];
            let L = K[2],
                F = K[3] ? ? "";
            if (Q === 2 && (H = m, d = H + 1), _ && A < H && (A < x - 1 && _.push(h.substring(A, x - 1)), K[2] = "/" + L, Q === 2 && K[3] !== void 0 && v < m && (K[3] = F.slice(0, -1)), _.push(K), A = H), !u) continue;
            const at = g && !!(L || F);
            g || (L = L.toLowerCase(), F = F.toLowerCase());
            const rt = Q === 1 ? u.dynamic ? ? = [] : Q === 3 ? u.optional ? ? = [] : u.wildcard ? ? = [],
                X = Q !== 2 && !b && rt.find(V => !V.parse && V.caseSensitive === at && V.prefix === L && V.suffix === F);
            if (X) $ = X;
            else {
                const V = Ca(u, Q, at, L, F);
                $ = V, rt.push(V), rt.length === 2 && o ? .push(rt)
            }
        }
        u = $
    }
    _ && A < v && _.push(h.substring(A, v));
    const E = _ ? .slice();
    if (!u) return E;
    if (b && i.children && !i.isRoot && i.id && i.id.charCodeAt(i.id.lastIndexOf("/") + 1) === 95) {
        const x = Ca(u, Np);
        (u.pathless ? ? = []).push(x), u = x
    }
    const C = (i.path || !i.children) && !i.isRoot;
    if (C && v < m) {
        const x = Ca(u, na);
        u.index = x, u = x
    }
    return u.parse = b ? ? null, u.priority = p ? .params ? .priority ? ? 0, u.route || (u.data = E, C && (u.route = i)), [u, d, E]
}

function Lp(n, i) {
    if (n.parse && !i.parse) return -1;
    if (!n.parse && i.parse) return 1;
    if (n.parse && i.parse && (n.priority || i.priority)) return i.priority - n.priority;
    if (n.prefix && i.prefix && n.prefix !== i.prefix) {
        if (n.prefix.startsWith(i.prefix)) return -1;
        if (i.prefix.startsWith(n.prefix)) return 1
    }
    if (n.suffix && i.suffix && n.suffix !== i.suffix) {
        if (n.suffix.endsWith(i.suffix)) return -1;
        if (i.suffix.endsWith(n.suffix)) return 1
    }
    return n.prefix && !i.prefix ? -1 : !n.prefix && i.prefix ? 1 : n.suffix && !i.suffix ? -1 : !n.suffix && i.suffix ? 1 : n.caseSensitive && !i.caseSensitive ? -1 : !n.caseSensitive && i.caseSensitive ? 1 : 0
}

function Ca(n, i = 0, s, u, o) {
    return {
        kind: i,
        depth: n ? n.depth + 1 : 0,
        pathless: null,
        index: null,
        static: null,
        staticInsensitive: null,
        dynamic: null,
        optional: null,
        wildcard: null,
        route: null,
        data: void 0,
        parent: n,
        parse: null,
        priority: 0,
        caseSensitive: s,
        prefix: u,
        suffix: o
    }
}

function db(n, i) {
    const s = Ca(),
        u = [];

    function o(f, d, h, p) {
        const [m, v, g] = Cl(!1, f, d, h, u, p);
        if (f.children)
            for (const b of f.children) o(b, v, m, g)
    }
    for (const f of n) o(f, 1, s);
    for (const f of u) f.sort(Lp);
    i.masksTree = s, i.flatCache = vu(1e3)
}

function hb(n, i) {
    n || = "/";
    const s = i.flatCache.get(n);
    if (s !== void 0) return s;
    const u = Go(n, i.masksTree);
    return i.flatCache.set(n, u), u
}

function yb(n, i, s, u, o) {
    n || = "/", u || = "/";
    const f = i ? `case\0${n}` : n;
    let d = o.singleCache.get(f);
    return d || (d = Ca(), Cl(i, {
        from: n
    }, 1, d), o.singleCache.set(f, d)), Go(u, d, s)
}

function mb(n, i, s = !1) {
    const u = s ? n : `nofuzz\0${n}`,
        o = i.matchCache.get(u);
    if (o !== void 0) return o;
    n || = "/";
    let f;
    try {
        f = Go(n, i.segmentTree, s)
    } catch (d) {
        if (d instanceof URIError) f = null;
        else throw d
    }
    return f && (f.branch = jp(f.route)), i.matchCache.set(u, f), f
}

function pb(n, i = !1) {
    const s = Ca(),
        u = [],
        o = {},
        f = {};
    let d = 0;

    function h(p, m, v, g) {
        if (p.init(d), p.id in o && zl(), o[p.id] = p, d !== 0 && p.path) {
            const E = We(p.fullPath);
            (!f[E] || p.fullPath.endsWith("/")) && (f[E] = p)
        }
        d++;
        const [b, _, A] = Cl(i, p, m, v, u, g);
        if (p._interpolation = A, p.children)
            for (const E of p.children) h(E, _, b, A)
    }
    h(n, 1, s);
    for (const p of u) p.sort(Lp);
    return {
        processedTree: {
            segmentTree: s,
            singleCache: vu(1e3),
            matchCache: vu(1e3),
            flatCache: null,
            masksTree: null
        },
        routesById: o,
        routesByPath: f
    }
}

function Go(n, i, s = !1) {
    const u = n.split("/"),
        o = vb(n, u, i, s);
    if (!o) return null;
    const [f] = Up(n, u, o);
    return {
        route: o.node.route,
        rawParams: f
    }
}

function Up(n, i, s) {
    const u = gb(s.node),
        o = s.node.data && ob(s.node.data),
        f = Object.create(null);
    let d = s.extract ? .part ? ? 0,
        h = s.extract ? .node ? ? 0,
        p = s.extract ? .path ? ? 0,
        m = s.extract ? .param ? ? 0;
    for (; h < u.length; d++, h++, p++) {
        const v = u[h];
        if (v.kind === na) break;
        if (v.kind === Np) {
            d--, p--;
            continue
        }
        const g = i[d],
            b = p;
        if (g && (p += g.length), v.kind === 1 || v.kind === 3) {
            const _ = o[m++];
            if (v.kind === 3 && s.skipped & 1 << h) {
                d--, p = b - 1;
                continue
            }
            const A = v.suffix || v.prefix ? g.substring(v.prefix.length, g.length - v.suffix.length) : g;
            (A || v.kind === 1) && (f[_] = decodeURIComponent(A))
        } else if (v.kind === 2) {
            const _ = v,
                A = n.substring(b + _.prefix.length, n.length - _.suffix.length),
                E = decodeURIComponent(A);
            f["*"] = E, f._splat = E;
            break
        }
    }
    return s.rawParams && Object.assign(f, s.rawParams), [f, {
        part: d,
        node: h,
        path: p,
        param: m
    }]
}

function jp(n) {
    const i = [n];
    for (; n.parentRoute;) n = n.parentRoute, i.push(n);
    return i.reverse(), i
}

function gb(n) {
    const i = Array(n.depth + 1);
    do i[n.depth] = n, n = n.parent; while (n);
    return i
}

function vb(n, i, s, u) {
    if (n === "/" && s.index) return {
        node: s.index,
        skipped: 0
    };
    const o = !la(i),
        f = o && n !== "/",
        d = i.length - (o ? 1 : 0),
        h = [{
            node: s,
            index: 1,
            skipped: 0,
            statics: 0,
            dynamics: 0,
            optionals: 0
        }];
    let p = null,
        m = null;
    for (; h.length;) {
        const v = h.pop(),
            {
                node: g,
                index: b,
                skipped: _,
                statics: A,
                dynamics: E,
                optionals: C
            } = v;
        let {
            extract: x,
            rawParams: B
        } = v;
        if (g.kind === 2 && g.route && !iu(m, v)) continue;
        if (g.parse) {
            if (!Om(n, i, v)) continue;
            B = v.rawParams, x = v.extract
        }
        u && g.route && g.kind !== na && iu(p, v) && (p = v);
        const H = b === d;
        if (H && (g.route && (!f || g.kind === na || g.kind === 2) && iu(m, v) && (m = v), !g.optional && !g.wildcard && !g.index && !g.pathless)) continue;
        const K = H ? void 0 : i[b];
        let $;
        if (H && g.index) {
            const Q = {
                node: g.index,
                index: b,
                skipped: _,
                statics: A,
                dynamics: E,
                optionals: C,
                extract: x,
                rawParams: B
            };
            let L = !0;
            if (g.index.parse && (Om(n, i, Q) || (L = !1)), L) {
                if (!E && !C && !_ && Sb(A, d)) return Q;
                iu(m, Q) && (m = Q)
            }
        }
        if (g.wildcard)
            for (let Q = g.wildcard.length - 1; Q >= 0; Q--) {
                const L = g.wildcard[Q],
                    {
                        prefix: F,
                        suffix: at
                    } = L;
                if (!(F && (H || !(L.caseSensitive ? K : $ ? ? = K.toLowerCase()).startsWith(F)))) {
                    if (at) {
                        if (H) continue;
                        const rt = i.slice(b).join("/"),
                            X = rt.slice(-at.length);
                        if ((L.caseSensitive ? X : X.toLowerCase()) !== at || rt.length - at.length < F.length) continue
                    }
                    h.push({
                        node: L,
                        index: d,
                        skipped: _,
                        statics: A,
                        dynamics: E,
                        optionals: C,
                        extract: x,
                        rawParams: B
                    })
                }
            }
        if (g.optional) {
            const Q = _ | 1 << g.depth + 1;
            for (let L = g.optional.length - 1; L >= 0; L--) {
                const F = g.optional[L];
                h.push({
                    node: F,
                    index: b,
                    skipped: Q,
                    statics: A,
                    dynamics: E,
                    optionals: C,
                    extract: x,
                    rawParams: B
                })
            }
            if (!H)
                for (let L = g.optional.length - 1; L >= 0; L--) {
                    const F = g.optional[L],
                        {
                            prefix: at,
                            suffix: rt
                        } = F;
                    if (at || rt) {
                        const X = F.caseSensitive ? K : $ ? ? = K.toLowerCase();
                        if (at && !X.startsWith(at) || rt && X.indexOf(rt, X.length - rt.length) < at.length) continue
                    }
                    h.push({
                        node: F,
                        index: b + 1,
                        skipped: _,
                        statics: A,
                        dynamics: E,
                        optionals: C + au(d, b),
                        extract: x,
                        rawParams: B
                    })
                }
        }
        if (!H && g.dynamic && K)
            for (let Q = g.dynamic.length - 1; Q >= 0; Q--) {
                const L = g.dynamic[Q],
                    {
                        prefix: F,
                        suffix: at
                    } = L;
                if (F || at) {
                    const rt = L.caseSensitive ? K : $ ? ? = K.toLowerCase();
                    if (F && !rt.startsWith(F) || at && rt.indexOf(at, rt.length - at.length) < F.length) continue
                }
                h.push({
                    node: L,
                    index: b + 1,
                    skipped: _,
                    statics: A,
                    dynamics: E + au(d, b),
                    optionals: C,
                    extract: x,
                    rawParams: B
                })
            }
        if (!H && g.staticInsensitive) {
            const Q = g.staticInsensitive.get($ ? ? = K.toLowerCase());
            Q && h.push({
                node: Q,
                index: b + 1,
                skipped: _,
                statics: A + au(d, b),
                dynamics: E,
                optionals: C,
                extract: x,
                rawParams: B
            })
        }
        if (!H && g.static) {
            const Q = g.static.get(K);
            Q && h.push({
                node: Q,
                index: b + 1,
                skipped: _,
                statics: A + au(d, b),
                dynamics: E,
                optionals: C,
                extract: x,
                rawParams: B
            })
        }
        if (g.pathless)
            for (let Q = g.pathless.length - 1; Q >= 0; Q--) {
                const L = g.pathless[Q];
                h.push({
                    node: L,
                    index: b,
                    skipped: _,
                    statics: A,
                    dynamics: E,
                    optionals: C,
                    extract: x,
                    rawParams: B
                })
            }
    }
    if (m) return m;
    if (u && p) {
        let v = p.index;
        for (let b = 0; b < p.index; b++) v += i[b].length;
        const g = v === n.length ? "/" : n.slice(v);
        return p.rawParams ? ? = Object.create(null), p.rawParams["**"] = decodeURIComponent(g), p
    }
    return null
}

function au(n, i) {
    return 2 ** (n - i - 1)
}

function Sb(n, i) {
    return n === 2 ** (i - 1) - 1
}

function Om(n, i, s) {
    let u, o;
    try {
        [u, o] = Up(n, i, s)
    } catch {
        return null
    }
    if (s.rawParams = u, s.extract = o, !s.node.parse) return !0;
    try {
        if (s.node.parse(u) === !1) return null
    } catch {}
    return !0
}

function iu(n, i) {
    return n ? i.statics > n.statics || i.statics === n.statics && (i.dynamics > n.dynamics || i.dynamics === n.dynamics && (i.optionals > n.optionals || i.optionals === n.optionals && ((i.node.kind === na) > (n.node.kind === na) || i.node.kind === na == (n.node.kind === na) && i.node.depth > n.node.depth))) : !0
}

function bb() {
    try {
        return sessionStorage
    } catch {
        return
    }
}
const _b = "tsr-scroll-restoration-v1_3",
    Bp = bb();

function Eb() {
    try {
        return JSON.parse(Bp ? .getItem("tsr-scroll-restoration-v1_3") || "{}")
    } catch {
        return {}
    }
}
const bi = Eb(),
    Rm = "data-scroll-restoration-id",
    Tb = n => n.state.__TSR_key || n.href;

function Ab(n) {
    const i = n.getAttribute(Rm);
    if (i) return `[${Rm}="${i}"]`;
    let s = "",
        u = n,
        o;
    for (; o = u.parentNode;) {
        let f = 1,
            d = u;
        for (; d = d.previousElementSibling;) f++;
        const h = `${u.localName}:nth-child(${f})`;
        s = s ? `${h} > ${s}` : h, u = o
    }
    return s
}
let lu = !1;
const hu = "window";

function To(n) {
    try {
        return typeof n == "function" ? n() : document.querySelector(n)
    } catch {}
}

function wm(n) {
    const i = new Set;
    for (const s of n) {
        if (s === hu) continue;
        const u = To(s);
        u && i.add(u)
    }
    return i
}

function Ob(n, i) {
    const s = n.options.scrollRestoration,
        u = n._scroll;
    s && (u.e = !0);
    const o = n.options.getScrollRestorationKey || Tb,
        f = new Set,
        d = h => {
            const p = bi[h] || = {};
            for (const m of f) m === document ? p[hu] = {
                scrollX,
                scrollY
            } : m.isConnected && (p[Ab(m)] = {
                scrollX: m.scrollLeft,
                scrollY: m.scrollTop
            })
        };
    s && !u.s && (u.s = !0, lu = !1, history.scrollRestoration = "manual", document.addEventListener("scroll", h => {
        lu || f.add(h.target)
    }, !0), n.subscribe("onBeforeLoad", h => {
        h.fromLocation && d(o(h.fromLocation)), f.clear()
    }), addEventListener("pagehide", () => {
        history.scrollRestoration = "auto", d(o(n.stores.resolvedLocation.get() ? ? n.stores.location.get()));
        try {
            Bp ? .setItem(_b, JSON.stringify(bi))
        } catch {}
    }), addEventListener("pageshow", h => {
        h.persisted && (history.scrollRestoration = "manual")
    })), !u.r && (u.r = !0, n.subscribe("onRendered", h => {
        const p = n.options.scrollRestorationBehavior,
            m = n.options.scrollToTopSelectors,
            v = u.n,
            g = u.h;
        let b;
        if (f.clear(), u.n = !0, u.h = !1, typeof n.options.scrollRestoration == "function" && !n.options.scrollRestoration({
                location: n.latestLocation
            })) return;
        const _ = o(h.toLocation),
            A = h.fromLocation && o(h.fromLocation);
        if (u.e && A && A !== _) {
            const E = bi[A];
            if (E) {
                let C = bi[_];
                for (const x in E) {
                    if (x === hu) {
                        if (v) continue
                    } else {
                        const B = To(x);
                        if (!B || v && m && (b ? ? = wm(m), b.has(B))) continue
                    }
                    C || (C = bi[_] = {}), C[x] ? ? = E[x]
                }
            }
        }
        lu = !0;
        try {
            const E = h.toLocation.hash,
                C = h.toLocation.state.__hashScrollIntoViewOptions ? ? !0;
            let x = !1;
            if (v) {
                !E && m && (b ? ? = wm(m));
                const B = E && C && g,
                    H = u.e ? bi[_] : void 0;
                if (H)
                    for (const K in H) {
                        const {
                            scrollX: $,
                            scrollY: Q
                        } = H[K];
                        if (K === hu) {
                            if (B) continue;
                            scrollTo({
                                top: Q,
                                left: $,
                                behavior: p
                            }), x = !0
                        } else {
                            const L = To(K);
                            L && (L.scrollLeft = $, L.scrollTop = Q, b ? .delete(L))
                        }
                    }
                if (!E) {
                    const K = {
                        top: 0,
                        left: 0,
                        behavior: p
                    };
                    if (x || scrollTo(K), b)
                        for (const $ of b) $.scrollTo(K)
                }
            }!x && E && C && document.getElementById(E) ? .scrollIntoView(C)
        } finally {
            lu = !1
        }
    }))
}

function Hp(n, i = String) {
    let s;
    for (const u in n) {
        const o = n[u];
        o !== void 0 && (s || = new URLSearchParams).set(u, i(o))
    }
    return s ? s.toString() : ""
}

function ao(n) {
    return n ? n === "false" ? !1 : n === "true" ? !0 : +n * 0 === 0 && +n + "" === n ? +n : n : ""
}

function Rb(n) {
    const i = new URLSearchParams(n),
        s = Object.create(null);
    for (const [u, o] of i.entries()) {
        const f = s[u];
        f == null ? s[u] = ao(o) : Array.isArray(f) ? f.push(ao(o)) : s[u] = [f, ao(o)]
    }
    return s
}
const qp = /^(?:\s|["[{\d-]|fa|nu|tr)/,
    wb = zb(JSON.parse),
    Mb = Cb(JSON.stringify, JSON.parse);

function zb(n) {
    const i = n === JSON.parse;
    return s => {
        s[0] === "?" && (s = s.substring(1));
        const u = Rb(s);
        for (const o in u) {
            const f = u[o];
            if (typeof f == "string") {
                if (i && !qp.test(f)) continue;
                try {
                    u[o] = n(f)
                } catch {}
            }
        }
        return u
    }
}

function Cb(n, i) {
    const s = i === JSON.parse;

    function u(o) {
        if (o && typeof o == "object") try {
            return n(o)
        } catch {} else if (i && typeof o == "string") {
            if (s && !qp.test(o)) return o;
            try {
                return i(o), n(o)
            } catch {}
        }
        return o
    }
    return o => {
        const f = Hp(o, u);
        return f ? `?${f}` : ""
    }
}
const Oi = "__root__";

function Db(n, i, s) {
    const u = xp(n),
        o = `/${u}`,
        f = i ? o : o.toLowerCase(),
        d = `${f}/`,
        h = {
            input: ({
                url: p
            }) => {
                const m = i ? p.pathname : p.pathname.toLowerCase();
                return m === f ? p.pathname = "/" : m.startsWith(d) && (p.pathname = p.pathname.slice(o.length)), p
            },
            output: ({
                url: p
            }) => (p.pathname = Ai(`/${u}${p.pathname}`), p)
        };
    return s ? {
        input: ({
            url: p
        }) => Ao(s, h.input({
            url: p
        })),
        output: ({
            url: p
        }) => h.output({
            url: Yp(s, p)
        })
    } : h
}

function Ao(n, i) {
    const s = n ? .input ? .({
        url: i
    });
    if (s) {
        if (typeof s == "string") return new URL(s);
        if (s instanceof URL) return s
    }
    return i
}

function Yp(n, i) {
    const s = n ? .output ? .({
        url: i
    });
    if (s) {
        if (typeof s == "string") return new URL(s);
        if (s instanceof URL) return s
    }
    return i
}

function xb(n, i) {
    const {
        createMutableStore: s,
        createReadonlyStore: u,
        batch: o
    } = i, f = new Map, d = s("idle"), h = s(n), p = s(void 0), m = s([]), v = u(() => m.get().map(E => f.get(E).get())), g = u(() => ({
        status: d.get(),
        isLoading: d.get() === "pending",
        matches: v.get(),
        location: h.get(),
        resolvedLocation: p.get()
    }));

    function b(E) {
        let C = f.get(E);
        return C || (C = s(void 0), f.set(E, C)), C
    }
    const _ = {
        status: d,
        location: h,
        resolvedLocation: p,
        ids: m,
        matches: v,
        byRoute: f,
        __store: g,
        getMatchStore: b,
        setMatches: A
    };

    function A(E) {
        const C = m.get(),
            x = E.map(B => B.routeId);
        o(() => {
            sb(C, x) || m.set(x);
            for (const B of C) x.includes(B) || f.get(B).set(() => {});
            for (const B of E) {
                const H = b(B.routeId);
                H.get() !== B && H.set(B)
            }
        })
    }
    return _
}
var ia = "__TSR_index",
    Mm = "popstate",
    zm = "beforeunload",
    Nb = /^[\x00-\x20]*(?:[\\/][\t\n\r]*){2,}/;

function yu(n) {
    const i = Nb.exec(n);
    return i ? "/" + n.slice(i[0].length) : n
}

function Gp(n) {
    return /[\x00-\x1f\x7f]/.test(n) && (n = n.replace(/[\x00-\x1f\x7f]/g, i => `	
\r`.includes(i) ? "" : encodeURIComponent(i))), yu(n)
}

function Lb(n) {
    let i = n.getLocation();
    const s = new Set,
        u = d => {
            i = n.getLocation(), s.forEach(h => h({
                location: i,
                action: d
            }))
        },
        o = d => {
            n.notifyOnIndexChange ? ? !0 ? u(d) : i = n.getLocation()
        },
        f = async ({
            task: d,
            navigateOpts: h,
            ...p
        }) => {
            if (h ? .ignoreBlocker ? ? !1) {
                d();
                return
            }
            const m = n.getBlockers ? .() ? ? [],
                v = p.type === "PUSH" || p.type === "REPLACE";
            if (typeof document < "u" && m.length && v)
                for (const g of m) {
                    const b = Su(p.path, p.state);
                    if (await g.blockerFn({
                            currentLocation: i,
                            nextLocation: b,
                            action: p.type
                        })) {
                        n.onBlocked ? .();
                        return
                    }
                }
            d()
        };
    return {
        get location() {
            return i
        },
        get length() {
            return n.getLength()
        },
        subscribers: s,
        subscribe: d => (s.add(d), () => {
            s.delete(d)
        }),
        push: (d, h, p) => {
            const m = i.state[ia];
            h = Cm(m + 1, h), f({
                task: () => {
                    n.pushState(d, h), u({
                        type: "PUSH"
                    })
                },
                navigateOpts: p,
                type: "PUSH",
                path: d,
                state: h
            })
        },
        replace: (d, h, p) => {
            const m = i.state[ia];
            h = Cm(m, h), f({
                task: () => {
                    n.replaceState(d, h), u({
                        type: "REPLACE"
                    })
                },
                navigateOpts: p,
                type: "REPLACE",
                path: d,
                state: h
            })
        },
        go: (d, h) => {
            f({
                task: () => {
                    n.go(d, h ? .ignoreBlocker ? ? !1), o({
                        type: "GO",
                        index: d
                    })
                },
                navigateOpts: h,
                type: "GO"
            })
        },
        back: d => {
            f({
                task: () => {
                    n.back(d ? .ignoreBlocker ? ? !1), o({
                        type: "BACK"
                    })
                },
                navigateOpts: d,
                type: "BACK"
            })
        },
        forward: d => {
            f({
                task: () => {
                    n.forward(d ? .ignoreBlocker ? ? !1), o({
                        type: "FORWARD"
                    })
                },
                navigateOpts: d,
                type: "FORWARD"
            })
        },
        canGoBack: () => i.state[ia] !== 0,
        createHref: d => n.createHref(d),
        block: d => {
            if (!n.setBlockers) return () => {};
            const h = n.getBlockers ? .() ? ? [];
            return n.setBlockers([...h, d]), () => {
                const p = n.getBlockers ? .() ? ? [];
                n.setBlockers ? .(p.filter(m => m !== d))
            }
        },
        flush: () => n.flush ? .(),
        destroy: () => n.destroy ? .(),
        notify: u,
        _getBlockers: () => n.getBlockers ? .() ? ? []
    }
}

function Cm(n, i) {
    const s = Qo();
    return { ...i,
        key: s,
        __TSR_key: s,
        [ia]: n
    }
}

function Ub(n) {
    const i = typeof document < "u" ? window : void 0,
        s = i.history.pushState,
        u = i.history.replaceState;
    let o = [];
    const f = () => o,
        d = L => o = L,
        h = L => Gp(L),
        p = (() => Su(`${i.location.pathname}${i.location.search}${i.location.hash}`, i.history.state));
    if (!i.history.state ? .__TSR_key && !i.history.state ? .key) {
        const L = Qo();
        i.history.replaceState({
            [ia]: 0,
            key: L,
            __TSR_key: L
        }, "")
    }
    let m = p(),
        v, g = !1,
        b = !1,
        _ = !1,
        A = !1;
    const E = () => m;
    let C;
    const x = () => {
            C && (Q._ignoreSubscribers = !0, (C[2] ? i.history.pushState : i.history.replaceState)(C[1], "", C[0]), Q._ignoreSubscribers = !1, C = void 0, v = void 0)
        },
        B = (L, F, at) => {
            const rt = !!C;
            rt || (v = m), m = Su(F, at), C = [m.href, at, C ? .[2] || L], rt || queueMicrotask(() => x())
        },
        H = L => {
            m = p(), Q.notify({
                type: L
            })
        },
        K = async () => {
            if (A = !1, b) {
                b = !1;
                return
            }
            const L = p(),
                F = L.state[ia] - m.state[ia],
                at = F === 1,
                rt = F === -1,
                X = !at && !rt || g;
            g = !1;
            const V = X ? "GO" : rt ? "BACK" : "FORWARD",
                P = X ? {
                    type: "GO",
                    index: F
                } : {
                    type: rt ? "BACK" : "FORWARD"
                };
            if (_) _ = !1;
            else {
                const ct = f();
                if (typeof document < "u" && ct.length) {
                    for (const et of ct)
                        if (await et.blockerFn({
                                currentLocation: m,
                                nextLocation: L,
                                action: V
                            })) {
                            b = !0, i.history.go(-F), Q.notify(P);
                            return
                        }
                }
            }
            m = p(), Q.notify(P)
        },
        $ = L => {
            if (A) {
                A = !1;
                return
            }
            let F = !1;
            const at = f();
            if (typeof document < "u" && at.length)
                for (const rt of at) {
                    const X = rt.enableBeforeUnload ? ? !0;
                    if (X === !0) {
                        F = !0;
                        break
                    }
                    if (typeof X == "function" && X() === !0) {
                        F = !0;
                        break
                    }
                }
            if (F) return L.preventDefault(), L.returnValue = ""
        },
        Q = Lb({
            getLocation: E,
            getLength: () => i.history.length,
            pushState: (L, F) => B(!0, L, F),
            replaceState: (L, F) => B(!1, L, F),
            back: L => (L && (_ = !0, A = !0), i.history.back()),
            forward: L => {
                L && (_ = !0, A = !0), i.history.forward()
            },
            go: (L, F) => {
                g = !0, F && (_ = !0, A = !0), i.history.go(L)
            },
            createHref: L => h(L),
            flush: x,
            destroy: () => {
                i.history.pushState = s, i.history.replaceState = u, i.removeEventListener(zm, $, {
                    capture: !0
                }), i.removeEventListener(Mm, K)
            },
            onBlocked: () => {
                v && m !== v && (m = v)
            },
            getBlockers: f,
            setBlockers: d,
            notifyOnIndexChange: !1
        });
    return Q._ignoreNextBeforeUnload = L => {
        A = !1;
        try {
            L = new URL(L, i.document.baseURI).href, A = /^https?:/.test(L) && (!L.includes("#") || L.split("#")[0] !== i.location.href.split("#")[0])
        } catch {}
    }, i.addEventListener(zm, $, {
        capture: !0
    }), i.addEventListener(Mm, K), i.history.pushState = function(...L) {
        const F = s.apply(i.history, L);
        return Q._ignoreSubscribers || H("PUSH"), F
    }, i.history.replaceState = function(...L) {
        const F = u.apply(i.history, L);
        return Q._ignoreSubscribers || H("REPLACE"), F
    }, Q
}

function Su(n, i) {
    const s = Gp(n),
        u = s.indexOf("#"),
        o = s.indexOf("?");
    if (!i) {
        const f = Qo();
        i = {
            [ia]: 0,
            key: f,
            __TSR_key: f
        }
    }
    return {
        href: s,
        pathname: s.substring(0, u > 0 ? o > 0 ? Math.min(u, o) : u : o > 0 ? o : s.length),
        hash: u > -1 ? s.substring(u) : "",
        search: o > -1 ? s.slice(o, u === -1 ? void 0 : u) : "",
        state: i
    }
}

function Qo() {
    return (Math.random() + 1).toString(36).substring(7)
}

function io(n, i) {
    return n.protocol !== "http:" && n.protocol !== "https:" || n.origin !== i || !!n.username || !!n.password
}

function lo(n) {
    return n.pathname + n.search + n.hash
}

function Dm(n) {
    return n.options.loader || n.options.beforeLoad || n.lazyFn || n.options.component ? .preload || n.options.pendingComponent ? .preload
}

function jb(n) {
    return n instanceof Error ? {
        name: n.name,
        message: n.message
    } : {
        data: n
    }
}

function Ru(n, i) {
    return {
        fromLocation: i,
        toLocation: n,
        pathChanged: i ? .pathname !== n.pathname,
        hrefChanged: i ? .href !== n.href,
        hashChanged: i ? .hash !== n.hash
    }
}

function xm({
    key: n,
    __TSR_key: i,
    __TSR_index: s,
    __hashScrollIntoViewOptions: u,
    ...o
}) {
    return o
}

function Qp(n) {
    return n.findIndex(i => i.status === "error" || i.status === "notFound" || i._notFound) + 1
}

function Bb(n, i, s, u, o, f) {
    u && (i = i.slice(0, u)), o && (s = s.slice(0, o));
    for (const d of i) {
        if (f && n._tx !== f) return;
        s.some(h => h.routeId === d.routeId) || n.routesById[d.routeId].options.onLeave ? .(d)
    }
    for (const d of s) {
        if (f && n._tx !== f) return;
        n.routesById[d.routeId].options[i.some(h => h.routeId === d.routeId) ? "onStay" : "onEnter"] ? .(d)
    }
}
var Hb = class {
    constructor(n, i) {
        this.tempLocationKey = `${Math.round(Math.random()*1e7)}`, this._scroll = {
            n: !0
        }, this.subscribers = new Set, this._cache = new Map, this._committed = [], this.startTransition = async s => (s(), !1), this.update = s => {
            const u = this.options;
            this.options = { ...u,
                ...s
            }, this.isServer = this.options.isServer ? ? bm ? ? typeof document > "u", this.staticLocations = new WeakMap, this.protocolAllowlist = new Set(this.options.protocolAllowlist), (!this.history || this.options.history && this.options.history !== this.history) && (this.options.history ? this.history = this.options.history : this.history = Ub()), this.origin = this.options.origin, this.origin || (window ? .origin && window.origin !== "null" ? this.origin = window.origin : this.origin = "http://localhost");
            const o = this.options.basepath ? ? "/",
                f = this.options.rewrite,
                d = this.basepath !== o || u ? .rewrite !== f || u ? .caseSensitive !== this.options.caseSensitive;
            if (d && (this.basepath = o, this.rewrite = o !== "/" && xp(o) ? Db(o, this.options.caseSensitive, f) : f), this.history && this.updateLatestLocation(), this.options.routeTree !== this.routeTree || bm) {
                this.routeTree = this.options.routeTree;
                let h;
                h = this.buildRouteTree(), this.setRoutes(h)
            }
            if (this.stores) d && this.stores.location.set(this.latestLocation);
            else if (this.latestLocation) {
                const h = this.getStoreConfig(this);
                this.batch = h.batch, this.stores = xb(this.latestLocation, h), Ob(this)
            }
        }, this.updateLatestLocation = () => {
            this.latestLocation = this.parseLocation(this.history.location, this.latestLocation)
        }, this.buildRouteTree = () => {
            const s = pb(this.routeTree, this.options.caseSensitive);
            return this.options.routeMasks && db(this.options.routeMasks, s.processedTree), { ...s,
                resolvePathCache: vu(1e3)
            }
        }, this.subscribe = (s, u) => {
            const o = {
                eventType: s,
                fn: u
            };
            return this.subscribers.add(o), () => {
                this.subscribers.delete(o)
            }
        }, this.emit = s => {
            for (const u of this.subscribers)
                if (u.eventType === s.type) try {
                    u.fn(s)
                } catch (o) {
                    console.error(o)
                }
        }, this.parseLocation = (s, u) => {
            const o = ({
                    pathname: p,
                    search: m,
                    hash: v,
                    href: g
                }, b) => {
                    if (!this.rewrite && !/[ \x00-\x1f\x7f\u0080-\uffff]/.test(p)) {
                        const C = this.options.parseSearch(m),
                            x = this.options.stringifySearch(C);
                        return {
                            href: p + x + v,
                            publicHref: p + x + v,
                            pathname: El(p),
                            external: !1,
                            searchStr: x,
                            search: Si(u ? .search, C),
                            hash: El(v.slice(1)),
                            state: aa(u ? .state, b)
                        }
                    }
                    const _ = Ao(this.rewrite, new URL(g, this.origin)),
                        A = this.options.parseSearch(_.search),
                        E = this.options.stringifySearch(A);
                    return _.search = E, {
                        href: _.href.replace(_.origin, ""),
                        publicHref: g,
                        pathname: El(yu(_.pathname)),
                        external: !!this.rewrite && io(_, this.origin),
                        searchStr: E,
                        search: Si(u ? .search, A),
                        hash: El(_.hash.slice(1)),
                        state: aa(u ? .state, b)
                    }
                },
                f = o(s, s.state),
                {
                    __tempLocation: d,
                    __tempKey: h
                } = f.state;
            if (d && (!h || h === this.tempLocationKey)) {
                const p = o(d, { ...d.state,
                    __tempLocation: void 0,
                    key: f.state.key,
                    __TSR_key: f.state.__TSR_key
                });
                return p.maskedLocation = f, p
            }
            return f
        }, this.matchRoutes = (s, u, o) => typeof s == "string" ? this.matchRoutesInternal({
            pathname: s,
            search: u
        }, o) : this.matchRoutesInternal(s, u), this.getMatchedRoutes = s => {
            const u = Object.create(null),
                o = mb(We(s), this.processedTree, !0);
            return o && Object.assign(u, o.rawParams), [o ? .branch || [this.routesById.__root__], u, o ? .route]
        }, this.buildLocation = s => {
            {
                const d = this.staticLocations.get(s);
                if (d) return d
            }
            let u = !1;
            const o = (d = {}) => {
                    if (d.href) {
                        const ct = Su(d.href, {});
                        d = { ...d,
                            to: Ao(this.rewrite, new URL(ct.pathname, this.origin)).pathname,
                            search: this.options.parseSearch(ct.search),
                            hash: ct.hash.slice(1)
                        }
                    }
                    const h = d._fromLocation || this._pendingLocation || this.latestLocation;
                    let p;
                    const m = () => (u = !0, h),
                        v = () => (u = !0, p ? ? = this.matchRoutesLightweight(h)),
                        g = d.to ? `${d.to}` : ".",
                        b = Tm(g[0] === "/" ? "" : d.unsafeRelative === "path" ? m().pathname : d.from ? ? v()[1], g, this.options.trailingSlash, this.resolvePathCache),
                        _ = this.routesByPath[We(b)],
                        A = b.includes("$");
                    let E;
                    if (_) E = _._branch ? ? = jp(_);
                    else if (A) E = [];
                    else {
                        const [ct, et, N] = this.getMatchedRoutes(b);
                        E = ct, this.options.notFoundRoute && (!N || N.path !== "/" && et["**"]) && (E = [...E, this.options.notFoundRoute])
                    }
                    const C = A ? _ ? ._interpolation ? ? Cl(!1, {
                        fullPath: b
                    }, 0) : void 0;
                    let x;
                    for (const ct of E) {
                        const et = ct.options.params ? .stringify ? ? ct.options.stringifyParams;
                        if (et) {
                            const N = v()[3];
                            if (x ? ? = so(d.params, N), !Mp(x)) break;
                            x === N && (x = Object.assign(du(), x));
                            try {
                                Object.assign(x, et(x))
                            } catch {}
                        }
                    }
                    x ? ? = so(d.params, Yb(d.params, C) ? v()[3] : uo);
                    const B = s.leaveParams ? b : yu(El(C ? Am(b, C, x, this.pathParamsDecoder) : b)),
                        H = Gb(E, s._includeValidateSearch),
                        K = () => {
                            let ct = v()[2];
                            if (s._includeValidateSearch && this.options.search ? .strict) {
                                const et = {};
                                E.forEach(N => {
                                    if (N.options.validateSearch) try {
                                        Object.assign(et, mu(N.options.validateSearch, { ...et,
                                            ...ct
                                        }))
                                    } catch {}
                                }), ct = et
                            }
                            return ct
                        },
                        $ = H.length ? Qb(H, K(), d) : d.search === !0 ? K() : typeof d.search == "function" ? d.search(K()) : d.search || uo,
                        Q = this.options.stringifySearch($),
                        L = d.hash === !0 ? m().hash : typeof d.hash == "function" ? d.hash(m().hash) : d.hash || void 0,
                        F = L ? `#${L}` : "",
                        at = d.state ? d.state === !0 ? m().state : typeof d.state == "function" ? d.state(m().state) : d.state : uo,
                        rt = `${B}${Q}${F}`;
                    let X, V, P = !1;
                    if (this.rewrite) {
                        const ct = new URL(rt, this.origin),
                            et = ct.origin,
                            N = Yp(this.rewrite, ct);
                        X = lo(ct), io(N, et) ? (V = N.href, P = !0) : V = yu(lo(N))
                    } else X = lb(rt), V = X;
                    return {
                        publicHref: V,
                        href: X,
                        pathname: B,
                        search: $,
                        searchStr: Q,
                        state: at,
                        hash: L ? ? "",
                        external: P,
                        unmaskOnReload: d.unmaskOnReload
                    }
                },
                f = o(s);
            if (s.mask) f.maskedLocation = o({
                from: s.from,
                ...s.mask
            });
            else if (this.options.routeMasks) {
                const d = hb(f.pathname, this.processedTree);
                if (d) {
                    const h = Object.assign(du(), d.rawParams),
                        {
                            from: p,
                            params: m,
                            ...v
                        } = d.route,
                        g = so(m, h);
                    f.maskedLocation = o({
                        from: s.from,
                        ...v,
                        params: g
                    })
                }
            }
            return !u && s._fromLocation && !f.maskedLocation && this.staticLocations.set(s, f), f
        }, this.commitLocation = async ({
            viewTransition: s,
            ignoreBlocker: u,
            ...o
        }) => {
            const f = o.maskedLocation ? ? o;
            if (f.external) return Nm(this, f.publicHref, {
                replace: o.replace,
                ignoreBlocker: u
            });
            let d;
            const h = We(this.latestLocation.href) === We(o.href) && Xe(xm(o.state), xm(this.latestLocation.state)),
                p = this._commitPromise;
            let m;
            const v = new Promise(g => {
                m = g
            });
            if (v.resolve = () => {
                    m(), p ? .resolve()
                }, this._commitPromise = v, h) this.load();
            else {
                let {
                    maskedLocation: g,
                    hashScrollIntoView: b,
                    ..._
                } = o;
                g && (_ = { ...g,
                    state: { ...g.state,
                        __tempKey: void 0,
                        __tempLocation: { ..._,
                            search: _.searchStr,
                            state: { ..._.state,
                                __tempKey: void 0,
                                __tempLocation: void 0,
                                __TSR_key: void 0,
                                key: void 0
                            }
                        }
                    }
                }, (_.unmaskOnReload ? ? this.options.unmaskOnReload ? ? !1) && (_.state.__tempKey = this.tempLocationKey)), _.state = { ..._.state,
                    __hashScrollIntoViewOptions: b ? ? this.options.defaultHashScrollIntoView ? ? !0
                }, this.shouldViewTransition = s, d = o.replace ? "REPLACE" : "PUSH", this.history[d === "REPLACE" ? "replace" : "push"](_.publicHref, _.state, {
                    ignoreBlocker: u
                }), this.history.subscribers.size || this.load({
                    action: {
                        type: d
                    }
                })
            }
            return this._scroll.n = o.resetScroll ? ? !0, this._commitPromise
        }, this.buildAndCommitLocation = ({
            replace: s,
            resetScroll: u,
            hashScrollIntoView: o,
            viewTransition: f,
            ignoreBlocker: d,
            ...h
        } = {}) => {
            const p = this.buildLocation({ ...h,
                _includeValidateSearch: !0
            });
            this._pendingLocation = p;
            const m = this.commitLocation({ ...p,
                viewTransition: f,
                replace: s,
                resetScroll: u,
                hashScrollIntoView: o,
                ignoreBlocker: d
            });
            return queueMicrotask(() => {
                this._pendingLocation === p && (this._pendingLocation = void 0)
            }), m
        }, this.navigate = async ({
            to: s,
            reloadDocument: u,
            href: o,
            publicHref: f,
            ...d
        }) => {
            const h = o ? Ml(o) : void 0;
            if (h || u) {
                if (s !== void 0 || !o) {
                    const m = this.buildLocation({
                            to: s,
                            ...d
                        }),
                        v = m.maskedLocation ? ? m;
                    o ? ? = v.publicHref, f ? ? = v.publicHref
                }
                return Nm(this, !h && f ? f : o, d)
            }
            return this.buildAndCommitLocation({ ...d,
                href: o,
                to: s,
                _isNavigate: !0
            })
        }, this.load = async s => {
            this.updateLatestLocation(), s ? .action && (this._scroll.h = s.action.type === "PUSH" || s.action.type === "REPLACE"), await Pb(this, s)
        }, this.startViewTransition = s => {
            const u = this.shouldViewTransition ? ? this.options.defaultViewTransition;
            if (this.shouldViewTransition = void 0, u && typeof document.startViewTransition == "function") {
                let o;
                if (typeof u == "object" && window.CSS ? .supports ? .("selector(:active-view-transition-type(a))")) {
                    const f = this.latestLocation,
                        d = this.stores.resolvedLocation.get(),
                        h = typeof u.types == "function" ? u.types(Ru(f, d)) : u.types;
                    if (h === !1) return s();
                    o = {
                        update: s,
                        types: h
                    }
                } else o = s;
                return document.startViewTransition(o).updateCallbackDone
            }
            return s()
        }, this.invalidate = s => {
            const u = this._committed,
                o = s ? .filter,
                f = this._preloads,
                d = new Set,
                h = v => {
                    (!o || o(v)) && d.add(v.id)
                };
            u.forEach(h), this._cache.forEach(h), f ? .forEach(v => v.forEach(h)), this._tx ? .[3].forEach(h);
            const p = [];
            for (const [v, g] of f ? ? []) g.some(b => d.has(b.id)) && (f.delete(v), p.push(v));
            const m = v => {
                if (d.has(v.id)) {
                    const g = this.routesById[v.routeId],
                        b = { ...v,
                            invalid: !0,
                            ...(s ? .forcePending || v.status === "error" || v.status === "notFound") && Dm(g) ? {
                                status: "pending",
                                error: void 0
                            } : void 0
                        };
                    return v._flight = void 0, b
                }
                return v
            };
            this._committed = u.map(m);
            for (const [v, g] of this._cache) d.has(v) && (g.invalid = !0, s ? .forcePending && (g.status = "pending"));
            for (const v of d) {
                const g = this._flights ? .get(v);
                this._flights ? .delete(v), g && !g[2] && p.push(g[1])
            }
            for (const v of p) v.abort();
            return this.shouldViewTransition = !1, this.load({
                sync: s ? .sync
            })
        }, this.resolveRedirect = s => {
            const u = s.options;
            let o = s.headers.get("Location") || u.href;
            if (!o) {
                const d = this.buildLocation(u);
                o = (d.maskedLocation ? ? d).publicHref || "/"
            }
            let f;
            if (zp.test(o) || (f = Ml(o)) && !this.protocolAllowlist.has(f)) throw new Error("Redirect blocked: unsafe protocol");
            if (f === "http:" || f === "https:") {
                const d = new URL(o);
                d.pathname.startsWith("//") ? o = d.href : io(d, this.origin) || (o = lo(d), f = void 0)
            }
            return f && (u.reloadDocument = !0), u.href = o, s.headers.set("Location", o), s
        }, this.clearCache = s => {
            const u = this._cache,
                o = this._preloads,
                f = s ? .filter,
                d = [],
                h = [];
            for (const [m, v] of u)(!f || f(v)) && (h.push(m), d.push(v));
            const p = [];
            for (const [m, v] of o ? ? [])(!f || v.some(f)) && (p.push(m), d.push(...v));
            for (const m of h) u.delete(m);
            for (const m of p) o.delete(m);
            for (const m of d) {
                const v = m._flight;
                m._flight = void 0, v && !--v[2] && (this._flights ? .get(m.id) === v && this._flights.delete(m.id), p.push(v[1]))
            }
            for (const m of p) m.abort()
        }, this.loadRouteChunk = Tn, this.preloadRoute = s => Ib(this, s), this.matchRoute = (s, u) => {
            const o = { ...s,
                    to: s.to ? Tm(s.from || "", s.to, this.options.trailingSlash, this.resolvePathCache) : void 0,
                    params: s.params || {},
                    leaveParams: !0
                },
                f = this.buildLocation(o),
                d = this.stores.status.get() === "pending";
            if (u ? .pending && !d) return !1;
            const h = u ? .pending ? ? !d ? this.latestLocation : this.stores.resolvedLocation.get() || this.stores.location.get(),
                p = yb(f.pathname, u ? .caseSensitive ? ? !1, u ? .fuzzy ? ? !1, h.pathname, this.processedTree);
            return !p || s.params && !Xe(p.rawParams, s.params, !0) ? !1 : u ? .includeSearch ? ? !0 ? Xe(h.search, f.search, !0) ? p.rawParams : !1 : p.rawParams
        }, this.getStoreConfig = i, n.pathParamsAllowedCharacters ? .length && (this.pathParamsDecoder = ub(n.pathParamsAllowedCharacters)), this.update({
            defaultPreloadDelay: 50,
            defaultPendingMs: 1e3,
            defaultPendingMinMs: 500,
            context: void 0,
            ...n,
            caseSensitive: n.caseSensitive ? ? !1,
            notFoundMode: n.notFoundMode ? ? "fuzzy",
            stringifySearch: n.stringifySearch ? ? Mb,
            parseSearch: n.parseSearch ? ? wb,
            protocolAllowlist: n.protocolAllowlist ? ? eb
        }), self.__TSR_ROUTER__ = this
    }
    isShell() {
        return !!this.options.isShell
    }
    get state() {
        return this.stores.__store.get()
    }
    setRoutes(n) {
        Object.assign(this, n), this.lightweightCache = new WeakMap, this.staticLocations = new WeakMap;
        const i = this.options.notFoundRoute;
        i && (i.init(99999999999), this.routesById[i.id] !== i && (i._interpolation = Cl(!1, i, 0)), this.routesById[i.id] = i)
    }
    matchRoutesInternal(n, i) {
        const [s, u, o] = this.getMatchedRoutes(n.pathname);
        let f = s,
            d = !1;
        (o ? o.path !== "/" && u["**"] : We(n.pathname)) && (this.options.notFoundRoute ? f = [...f, this.options.notFoundRoute] : d = !0);
        const h = d ? Vb(this.options.notFoundMode, f) : void 0,
            p = new Array(f.length),
            m = this._committed,
            v = (b, _) => {
                const A = m[_];
                return A ? .routeId === b.id ? A : b === this.options.notFoundRoute ? m.find(E => E.routeId === b.id) : void 0
            };
        let g;
        for (let b = 0; b < f.length; b++) {
            const _ = f[b],
                A = p[b - 1];
            let E, C, x; {
                const P = A ? .search ? ? n.search,
                    ct = A ? ._strictSearch ? ? void 0;
                try {
                    const et = mu(_.options.validateSearch, { ...P
                    }) ? ? void 0;
                    E = { ...P,
                        ...et
                    }, C = { ...ct,
                        ...et
                    }
                } catch (et) {
                    let N = et;
                    if (et instanceof bu || (N = new bu(et.message, {
                            cause: et
                        })), i ? .throwOnError) throw N;
                    E = P, C = {}, x = N
                }
            }
            let B = "",
                H = "";
            try {
                B = _.options.loaderDeps ? .({
                    search: E
                }) ? ? "", H = B && JSON.stringify(B) || ""
            } catch (P) {
                if (i ? .throwOnError) throw P;
                x ? ? = P
            }
            const K = du(),
                $ = _._interpolation ? Am(_.fullPath, _._interpolation, u, this.pathParamsDecoder, K) : _.fullPath,
                Q = _.id + $ + H,
                L = v(_, b),
                F = this._cache.get(Q) ? ? (L ? .id === Q ? L : void 0);
            g = F ? ._strictParams ? ? Object.assign(K, g);
            let at;
            if (!F) try {
                Lm(_, g)
            } catch (P) {
                if (Na(P) || Rp(P) ? at = P : at = new qb(P.message, {
                        cause: P
                    }), i ? .throwOnError) throw at
            }
            const rt = L ? "stay" : "enter";
            let X;
            if (F) X = { ...F,
                cause: rt,
                search: Si(L ? L.search : F.search, E),
                _strictSearch: C,
                searchError: x
            };
            else {
                const P = Dm(_) ? "pending" : "success";
                X = {
                    id: Q,
                    ssr: _.options.ssr,
                    index: b,
                    routeId: _.id,
                    params: L ? .params ? ? g,
                    _strictParams: g,
                    pathname: $,
                    updatedAt: Date.now(),
                    search: L ? Si(L.search, E) : E,
                    _strictSearch: C,
                    searchError: x,
                    status: P,
                    isFetching: !1,
                    error: void 0,
                    paramsError: at,
                    context: {},
                    abortController: i ? ._controller ? ? new AbortController,
                    cause: rt,
                    loaderDeps: L ? aa(L.loaderDeps, B) : B,
                    invalid: !1,
                    preload: !1,
                    staticData: _.options.staticData || {},
                    fullPath: _.fullPath
                }
            }
            const V = h === _.id;
            X._notFound && !V && (X.error = void 0), X._notFound = V, p[b] = X
        }
        for (let b = 0; b < p.length; b++) {
            const _ = p[b];
            _.params = _.cause === "stay" ? Si(_.params, g) : g, i ? ._controller && (_.context = {})
        }
        return p
    }
    matchRoutesLightweight(n) {
        const i = la(this.stores.ids.get()),
            s = i ? this.stores.byRoute.get(i).get() : void 0,
            u = s ? .id,
            o = this.lightweightCache.get(n);
        if (o && o[0] === u) return o[1];
        const [f, d] = this.getMatchedRoutes(n.pathname), h = la(f), p = { ...n.search
        };
        for (const b of f) try {
            Object.assign(p, mu(b.options.validateSearch, p))
        } catch {}
        const m = s && s.routeId === h.id && s.pathname === n.pathname;
        let v;
        if (m) v = s.params;
        else {
            const b = d;
            for (const _ of f) try {
                Lm(_, b)
            } catch {}
            v = b
        }
        const g = [f, h.fullPath, p, v];
        return this.lightweightCache.set(n, [u, g]), g
    }
};
async function Nm(n, i, {
    replace: s,
    ignoreBlocker: u
}) {
    if (!Cp(i, n.protocolAllowlist)) {
        if (!u) {
            const o = n.history._getBlockers();
            for (const f of o)
                if (f ? .blockerFn && await f.blockerFn({
                        currentLocation: n.history.location,
                        nextLocation: n.history.location,
                        action: s ? "REPLACE" : "PUSH"
                    })) return
        }
        n.history._ignoreNextBeforeUnload ? .(i), s ? window.location.replace(i) : window.location.href = i
    }
}
var bu = class extends Error {},
    qb = class extends Error {};

function mu(n, i) {
    if (n == null) return {};
    if ("~standard" in n) {
        const s = n["~standard"].validate(i);
        if (s instanceof Promise) throw new bu("Async validation not supported");
        if (s.issues) throw new bu(JSON.stringify(s.issues, void 0, 2), {
            cause: s
        });
        return s.value
    }
    return "parse" in n ? n.parse(i) : typeof n == "function" ? n(i) : {}
}

function so(n, i) {
    if (n === void 0 || n === !0) return i;
    const s = Object.create(null);
    return n === !1 || n === null ? s : typeof n == "function" ? (Object.assign(s, i), Object.assign(s, n(s))) : Object.assign(s, i, n)
}

function Yb(n, i) {
    return typeof n == "function" ? !0 : !i || n === !1 || n === null ? !1 : n === void 0 || n === !0 || i.some(s => typeof s != "string" && !Yo.call(n, s[1]))
}
const uo = Object.freeze({});

function Gb(n, i) {
    const s = [];
    for (let u = 0; u < n.length; u++) {
        const o = n[u].options;
        if ("search" in o) o.search ? .middlewares && s.push(...o.search.middlewares);
        else if (o.preSearchFilters || o.postSearchFilters) {
            const d = ({
                search: h,
                next: p
            }) => {
                const m = p(o.preSearchFilters ? o.preSearchFilters.reduce((v, g) => g(v), h) : h);
                return o.postSearchFilters ? o.postSearchFilters.reduce((v, g) => g(v), m) : m
            };
            s.push(d)
        }
        const f = o.validateSearch;
        if (i && f) {
            const d = ({
                search: h,
                next: p,
                meta: m
            }) => {
                const v = p(h);
                try {
                    const g = mu(f, v);
                    if (m && g)
                        for (const b in g) b in v || (m.defaulted || = new Map).set(b, g[b]);
                    return { ...v,
                        ...g
                    }
                } catch {}
                return v
            };
            s.push(d)
        }
    }
    return s
}

function Qb(n, i, s) {
    const u = (o, f, d) => {
        if (o >= n.length) {
            if (!s.search) return {};
            if (s.search === !0) return f;
            const p = wp(s.search, f);
            return d && (d.explicit = p), p
        }
        const h = (p, m) => {
            if (m) {
                const v = d || {};
                return {
                    search: u(o + 1, p, v),
                    meta: v
                }
            }
            return u(o + 1, p, d)
        };
        return n[o]({
            search: f,
            next: h,
            meta: d
        })
    };
    return u(0, i)
}

function Vb(n, i) {
    if (n !== "root") {
        let s;
        for (let u = i.length - 1; u >= 0; u--) {
            const o = i[u];
            if (o.options.notFoundComponent) return o.id;
            s || = o.children && o.id
        }
        if (s) return s
    }
    return Oi
}

function Lm(n, i) {
    const s = n.options.params ? .parse ? ? n.options.parseParams;
    s && Object.assign(i, s(i))
}

function Oo(n, i) {
    return n.options[i] ? .preload ? .()
}

function Xb(n, i) {
    const s = Oo(n, "component");
    let u = Oo(n, "pendingComponent");
    return i && (u ? u = u.then(i) : i()), s && u ? Promise.all([s, u]).then(() => {}) : s ? ? u
}

function Tn(n, i, s) {
    const u = () => i === !1 ? void 0 : i ? Oo(n, i) : Xb(n, s),
        o = n._lazy;
    if (o) return o === !0 ? u() : o.then(u);
    if (!n.lazyFn) return u();
    const f = n.lazyFn().then(d => {
        {
            const {
                id: h,
                ...p
            } = d.options;
            Object.assign(n.options, p), n._lazy = !0
        }
    }, d => {
        throw n._lazy = void 0, d
    });
    return n._lazy = f, f.then(u)
}

function Vo(n) {
    const i = n.findIndex(s => s.status !== "success" || s._notFound) + 1;
    return i && i < n.length ? n.slice(0, i) : n
}

function Vp(n) {
    let i = n.length;
    for (let s = 0; s < i; s++) {
        const u = n[s];
        if (u._assetEnd !== void 0) {
            i = Math.min(i, Math.max(s + 1, u._assetEnd));
            continue
        }
        if (u.status !== "success" || u._notFound) {
            i = s + 1;
            break
        }
    }
    return i < n.length ? n.slice(0, i) : n
}
const $e = 0,
    An = 1,
    wu = 2,
    ue = 3,
    sa = [4];

function Dl(n) {
    return typeof n[0] == "number"
}

function On(n, i) {
    return i.aborted ? Promise.race([Promise.reject(i), n]) : new Promise((s, u) => {
        const o = () => u(i);
        i.addEventListener("abort", o, {
            once: !0
        }), Promise.resolve(n).then(s, u).then(() => i.removeEventListener("abort", o))
    })
}

function Ve(n, i) {
    return n.routesById[i.routeId]
}

function xl(n, i, s) {
    return Rp(n) ? [ue, n] : Na(n) ? (n.routeId || = s, [wu, n]) : i ? (typeof n ? .then == "function" && (n = new Error("A Promise was thrown", {
        cause: n
    })), [An, n]) : [$e, n]
}

function Xo(n, i) {
    let s = xl(i, !0, n.id);
    if (s[0] !== An) return s;
    try {
        n.options.onError ? .(s[1])
    } catch (u) {
        s = xl(u, !0, n.id)
    }
    return s
}

function Al(n, i, s, u, o) {
    return o[0].signal.aborted ? sa : ko(n, i, s, Xo(s, u), o)
}
async function Kb(n, i, s, u, o, f) {
    const [d, h] = i, p = s[0].signal, m = !!s[3];
    for (let v = s[6] ? ? 0; v < u; v++) {
        const g = h[v],
            b = Ve(n, g);
        g.abortController = s[0];
        const _ = h[v - 1] ? .context ? ? n.options.context ? ? {},
            A = {
                params: g.params,
                location: d,
                navigate: B => n.navigate({ ...B,
                    _fromLocation: d
                }),
                buildLocation: n.buildLocation,
                cause: m ? "preload" : g.cause,
                abortController: s[0],
                preload: m,
                matches: h,
                routeId: b.id
            };
        try {
            const B = g._ctx || = b.options.context ? b.options.context({ ...A,
                deps: g.loaderDeps,
                context: _
            }) || {} : void 0;
            g.context = { ..._,
                ...B
            }
        } catch (B) {
            return En(n, g), [v, Al(n, i, b, B, s)]
        }
        if (p.aborted) return [v, sa];
        const E = g.paramsError ? ? g.searchError;
        if (E !== void 0) return En(n, g), [v, Al(n, i, b, E, s)];
        const C = b.options.beforeLoad;
        if (!C) continue;
        const x = g.status;
        v >= f && (g.status = "pending", s[7] ? .());
        try {
            Nl(n, g, "beforeLoad", s[0]);
            const B = C({ ...A,
                    search: g.search,
                    context: g.context,
                    ...n.options.additionalContext
                }),
                H = await (typeof B ? .then == "function" ? On(B, p) : B);
            if (p.aborted) return [v, sa];
            const K = ko(n, i, b, xl(H, !1, b.id), s);
            if (K[0] !== $e) return En(n, g), [v, K];
            g.context = { ...g.context,
                ...H
            }
        } catch (B) {
            return En(n, g), [v, Al(n, i, b, B, s)]
        } finally {
            g.status = x, Nl(n, g, !1, s[0])
        }
    }
    o()
}

function Ko(n, i, s) {
    if (!(!s || --s[2])) {
        if (n._flights ? .get(i.id) === s) {
            const u = n._tx;
            if (u && !u[0].signal.aborted && !u[3].includes(i) && u[3].some(o => o.id === i.id) && u[3].some(o => o.isFetching === "beforeLoad")) return;
            n._flights.delete(i.id)
        }
        return s[1]
    }
}

function En(n, i) {
    const s = i._flight;
    i._flight = void 0, Ko(n, i, s) ? .abort()
}

function ie(n, i, s, u) {
    const o = [];
    for (const f of i)
        if (!s ? .includes(f)) {
            const d = f._flight;
            if (f._flight = void 0, u && d ? .[2] === 1 && n._flights ? .get(f.id) === d && s ? .some(h => h.id === f.id)) d[2] = 0;
            else {
                const h = Ko(n, f, d);
                h && o.push(h)
            }
        }
    for (const f of o) f.abort()
}

function Zo(n) {
    for (const i of n) {
        const s = i._flight;
        s && s[2]++
    }
}

function Nl(n, i, s, u) {
    if (i.isFetching = s, u && n._tx ? .[0] !== u) return;
    const o = n.stores.byRoute.get(i.routeId),
        f = o ? .get();
    f ? .id === i.id && o.set({ ...f,
        isFetching: s
    })
}

function Xp(n, i, s, u, o, f, d) {
    const h = i[0];
    return {
        params: s.params,
        location: h,
        navigate: p => n.navigate({ ...p,
            _fromLocation: h
        }),
        cause: d ? "preload" : s.cause,
        abortController: o,
        preload: d,
        deps: s.loaderDeps,
        parentMatchPromise: f,
        context: s.context,
        route: u,
        ...n.options.additionalContext
    }
}
async function Um(n, i, s, u, o, f, d) {
    const h = d[0],
        p = h.signal;
    if (p.aborted) return sa;
    if (!o) return [$e, void 0];
    let m = s._flight;
    Nl(n, s, "loader", h);
    try {
        if (!m) {
            const v = new AbortController;
            m = [Promise.resolve().then(() => o(Xp(n, i, s, u, v, f, !!d[3]))).then(g => xl(g, !1, u.id), g => xl(g, !0, u.id)).then(g => (g[0] !== $e && n._flights ? .get(s.id) === m && (n._flights.delete(s.id), m[2] || v.abort()), g[0] === An && m[2] ? Xo(u, g[1]) : g)), v, 1], (n._flights ? ? = new Map).set(s.id, m)
        }
        return s._flight = m, s.abortController = m[1], ko(n, i, u, await On(m[0], p), d)
    } catch (v) {
        if (v !== p || !p.aborted) throw v;
        return En(n, s), sa
    } finally {
        Nl(n, s, !1, h)
    }
}

function jm(n, i, s) {
    i[0] !== ue && (n.status = "success", n.error = void 0, i[0] === $e ? (n.loaderData = i[1], n.invalid = !1, n.updatedAt = Date.now(), n.preload = s) : n.invalid = !0)
}

function Kp(n, i, s) {
    const u = n._cache.get(i.id);
    if (u !== s || n._committed.some(f => f.id === i.id && f._flight === i._flight)) return;
    const o = { ...i,
        _notFound: void 0,
        context: {}
    };
    o._flight && o._flight[2]++, n._cache.set(i.id, o), u && En(n, u)
}

function Bm(n, i) {
    return i[0] === An || i[0] === wu ? { ...n,
        status: i[0] === An ? "error" : "notFound",
        error: i[1],
        _flight: void 0
    } : n
}

function Zb(n, i, s, u, o, f, d) {
    const h = i[1][s],
        p = Ve(n, h),
        m = !!f[3],
        v = n._cache.get(h.id);
    let g, b = !1,
        _;
    try {
        if (h.status === "success" && (g = p.options.shouldReload, typeof g == "function" && (g = g(Xp(n, i, h, p, f[0], o, m))), f[0].signal.aborted && (_ = sa)), !_)
            if (h.status !== "success") b = !0;
            else {
                const V = m || h.preload ? p.options.preloadStaleTime ? ? n.options.defaultPreloadStaleTime ? ? 3e4 : p.options.staleTime ? ? n.options.defaultStaleTime ? ? 0;
                b = !!(h.invalid || g || g === void 0 && Date.now() - h.updatedAt >= V && (f[5] || h.cause === "enter" || f[2].some(P => P.routeId === h.routeId && P.id !== h.id)))
            }
    } catch (V) {
        h.invalid = !0, En(n, h), _ = Al(n, i, p, V, f)
    }
    const A = p.options.loader,
        E = typeof A == "function",
        C = E ? A : A ? .handler,
        x = !m || p.options.preload !== !1;
    let B = x && A ? n._flights ? .get(h.id) : void 0;
    B === h._flight || _ ? B = void 0 : B && !b && !m && g === void 0 ? b = !0 : b || (B = void 0);
    const H = !!(A && b && h.status === "success" && !m && !f[4] && ((E ? void 0 : A.staleReloadMode) ? ? n.options.defaultStaleReloadMode) !== "blocking"),
        K = b && x,
        $ = K && !H && (h.status !== "success" || !!A),
        Q = s >= d ? f[7] : void 0,
        L = p.lazyFn && p._lazy !== !0 ? Q : void 0;
    if (K && !A && (h.invalid = !1, h.updatedAt = Date.now()), B && B[2]++, $) {
        const V = h._flight;
        h._flight = B, Ko(n, h, V) ? .abort(), s >= d && (h.status = "pending"), Q ? .()
    }
    K || (h.isFetching = !1);
    const F = !_ && $ ? Um(n, i, h, p, C, o, f).then(V => (jm(h, V, m), V[0] === $e && (A && !f[0].signal.aborted && Kp(n, h, v), s >= d && (h.status = "pending")), V)) : Promise.resolve(_ ? ? [$e, h.loaderData]),
        at = (async () => {
            try {
                const P = Tn(p, void 0, L);
                P && await On(P, f[0].signal)
            } catch (P) {
                if (!i[1].some((ct, et) => et <= s && (ct.status === "error" || ct.status === "notFound" || ct._notFound))) return [s, Al(n, i, p, P, f)]
            }
            const V = await F;
            $ && V[0] === $e && h.status === "pending" && !f[0].signal.aborted && (h.status = "success", Q ? .())
        })();
    if (u.push([s, F, at]), !H) return F.then(V => Bm(h, V));
    const rt = { ...h,
        status: "pending",
        preload: !1,
        _flight: B
    };
    h.invalid = !1, h.isFetching = "loader";
    const X = Um(n, i, rt, p, C, o, f).then(V => (h.isFetching = !1, jm(rt, V, !1), V));
    return (i[2] ? ? = []).push([s, X, at, rt]), X.then(V => Bm(rt, V))
}
async function Ro(n, i, s, u, o = 0) {
    const f = s ? .[1][1];
    let d = f ? .routeId ? i.findIndex(h => h.routeId === f.routeId) : s ? .[0] ? ? i.length - 1;
    d < 0 && (d = 0);
    for (let h = d; h >= 0; h--) {
        const p = Ve(n, i[h]);
        try {
            const m = Tn(p, !1);
            m && await On(m, u)
        } catch (m) {
            if (m === u && u.aborted) throw m
        }
        if (p.options.notFoundComponent) return h
    }
    return f ? .routeId ? d : o
}

function xa(n, i) {
    i[2] && (ie(n, i[2].map(s => s[3])), i[2] = void 0)
}
async function Hm(n, i, s, u) {
    let o;
    try {
        await Promise.all(n.map(f => f[1].then(async d => {
            const h = f[0];
            if (!(u && h >= await u)) {
                if (d[0] >= ue) throw [h, d];
                !o && d[0] !== $e && (o = [h, d], await Promise.all((s ? ? []).map(p => {
                    if (!(p[0] <= h)) return p[1].then(m => {
                        if (m[0] === ue) throw [p[0], m]
                    })
                })))
            }
        })))
    } catch (f) {
        return f
    }
    return i ? ? o
}

function ko(n, i, s, u, o, f) {
    for (; u[0] === ue;) {
        const d = u[1],
            h = d.options;
        try {
            if ((h.href || d.headers.has("Location")) && (n.resolveRedirect(d), h.reloadDocument) || (h.reloadDocument ? o[3] : o[1] >= 20)) return u;
            const p = n.buildLocation({ ...h,
                    _fromLocation: i[0],
                    _includeValidateSearch: !0
                }),
                m = p.maskedLocation ? ? p;
            if (m.external) {
                const v = d.clone();
                return v.options = { ...h
                }, v.headers.set("Location", m.publicHref), n.resolveRedirect(v), o[3] ? [ue, v] : [ue, v, m]
            }
            return [ue, d, p]
        } catch (p) {
            u = f ? [An, p] : Xo(s, p), f = !0
        }
    }
    return u
}
async function Zp(n, i, s, u, o, f) {
    const d = i[1];
    let h = await o,
        p = !1;
    const m = d.findIndex(_ => _._notFound),
        v = _ => _[1][0] === wu ? Ro(n, d, _, u.signal) : _[0];
    let g = m < 0 ? d.length : m;
    if ((h ? .[1][0] ? ? 0) >= ue) g = 0;
    else if (h) {
        g = h[2] ? ? = await v(h);
        for (const _ of s) {
            if (_[0] >= g) break;
            const A = await _[1];
            if (A[0] !== $e && A[0] < ue && !("loaderData" in d[_[0]])) {
                h = [_[0], A], g = h[2] = await v(h);
                break
            }
        }
    }
    for (const _ of s) {
        if (_[0] >= g) break;
        const A = await _[2];
        if (A) {
            h = A;
            break
        }
    }
    if ((h ? .[1][0] ? ? 0) >= ue) {
        const _ = h[1];
        if (_[0] !== ue || _[1].options.reloadDocument || _[2]) return xa(n, i), _;
        p = !0, h = [0, [An, new Error("Too many redirects")]]
    }
    const b = h ? h[2] ? ? await v(h) : m;
    if (b >= 0) {
        const _ = h ? .[1],
            A = _ ? .[0],
            E = d[b],
            C = _ ? .[1],
            x = () => {
                _ && (E._notFound = void 0, A === An ? E.status = "error" : (C.routeId = E.routeId, E.routeId === n.routeTree.id ? (E.status = "success", E._notFound = !0) : E.status = "notFound"), E.error = C, E.isFetching = !1)
            };
        x(), _ || f ? .();
        const B = Ve(n, E);
        try {
            await On(_ ? Promise.resolve().then(() => Tn(B, A === An ? "errorComponent" : "notFoundComponent")) : Promise.all([Tn(B), Tn(B, "notFoundComponent")]), u.signal)
        } catch (H) {
            if (H === u.signal && u.signal.aborted) return xa(n, i), sa
        }
        _ ? p && (u.abort(), await Promise.all([...s.map(H => H[1]), ...s.map(H => H[2]), ...(i[2] ? ? []).map(H => H[1])]), xa(n, i), ie(n, d), x()) : E.status = "success"
    }
    return i
}
async function Fo(n, i, s, u = 0, o = i[1].length) {
    const f = i[1];
    for (let d = u; d < o; d++) {
        const h = f[d],
            p = Ve(n, h).options;
        if (p.head || p.scripts) try {
            const m = {
                    ssr: n.options.ssr,
                    matches: f,
                    match: h,
                    params: h.params,
                    loaderData: h.loaderData
                },
                [v, g] = await On(Promise.all([p.head ? .(m), p.scripts ? .(m)]), s);
            h.meta = v ? .meta, h.links = v ? .links, h.headScripts = v ? .scripts, h.styles = v ? .styles, h.scripts = g
        } catch (m) {
            if (m === s && s.aborted) break;
            console.error(m)
        }
        if (h.status !== "success" || h._notFound) break
    }
    return i
}
async function kp(n, i, s, u) {
    const o = [i, s],
        f = u[0].signal;
    let d;
    try {
        const h = n.stores.matches.get();
        let p = s.findIndex(x => x._notFound);
        if (n.options.notFoundMode !== "root" && p >= 0) {
            const x = await Ro(n, s, void 0, f, p);
            s[p]._notFound = void 0, s[x]._notFound = !0, p = x
        }
        let m = p < 0 ? s.length : p + 1,
            v = 0;
        for (; v < m && v !== p;) {
            const x = s[v],
                B = u[2][v],
                H = h[v];
            if (B ? .id !== x.id || B.status !== "success" || x.preload || H ? .id !== x.id || H.status !== "success" || (v++, B._notFound || H._notFound)) break
        }
        const g = [],
            b = u[6] ? ? 0;
        let _ = b ? Promise.resolve(s[b - 1]) : void 0;
        const A = () => {
                for (let x = b; x < m && !f.aborted; x++) _ = Zb(n, o, x, g, _, u, v)
            },
            E = await Kb(n, o, u, m, A, v);
        if (E) {
            if (u[4] = !0, m = E[0], E[1][0] === wu) {
                const x = await Ro(n, s, E, f);
                E[2] = x, m = Math.min(m, x + 1)
            } else E[1][0] >= ue && (m = 0);
            A()
        }
        if (!f.aborted && !u[3]) {
            const x = [];
            for (const [B, H] of n._flights ? ? []) H[2] || (n._flights.delete(B), x.push(H[1]));
            for (const B of x) B.abort()
        }
        const C = Zp(n, o, g, u[0], Hm(g, E, o[2]), u[7]);
        o[2] ? .length && (o[3] = Hm(o[2], void 0, void 0, C.then(x => Dl(x) ? 0 : Vo(s).length, () => 0))), d = await C
    } catch (h) {
        if (xa(n, o), h === f && f.aborted) return sa;
        throw h
    }
    return Dl(d) ? d : Fo(n, d, f, u[6] === s.length ? u[6] : 0)
}

function wo(n, i) {
    if (n._tx !== i) return;
    const s = i[3],
        u = n.stores.matches.get();
    let o = n._pending;
    for (let f = 0; f < s.length; f++) {
        const d = s[f],
            h = d.status === "success" && !d._notFound,
            p = u[f] ? .id === d.id && u[f] ? .status === "pending";
        if (h && !p) continue;
        const m = Ve(n, d),
            v = h || d.invalid ? 0 : m.options.pendingMs ? ? n.options.defaultPendingMs,
            g = m.options.pendingComponent ? ? n.options.defaultPendingComponent;
        if (!g || typeof v != "number" || v === 1 / 0) {
            o && (o[0] = i, o[2] = 0, o[4] = !0);
            return
        }
        const b = m.options.pendingMinMs ? ? n.options.defaultPendingMinMs ? ? 0;
        let _ = !1;
        if (o ? .[1] === d.id ? (_ = o[0] !== i, o[0] = i) : (clearTimeout(o ? .[3]), n._pending = o = void 0), o || (n._pending = o = [i, d.id, p ? Date.now() + b : i[4] + v, void 0, p || void 0, g]), o[4] && !_ && o[5] === g) return;
        if (o[5] = g, !o[4]) {
            clearTimeout(o[3]);
            const C = o[2] - Date.now();
            if (C > 0) {
                o[3] = setTimeout(() => wo(n, i), C);
                return
            }
            o[2] = 0
        }
        const A = s.map(C => ({ ...C,
            _flight: void 0
        }));
        A[f].status = "pending";
        const E = o[4] = n.startTransition(() => n.stores.setMatches(A), A).then(C => (C && n._pending === o && o[4] === E && !o[2] && (o[2] = Date.now() + b), C));
        return
    }
}

function Tl(n, i) {
    const s = n._pending;
    (n._tx === i || !n._tx ? .[3].some(u => u.id === s ? .[1])) && (clearTimeout(s ? .[3]), n._pending = void 0)
}
async function qm(n, i) {
    const s = n._pending;
    if (!s) return;
    clearTimeout(s[3]);
    const u = s[2] - Date.now();
    if (!s[4] || u <= 0 || !Vo(i[3]).some(f => f.id === s[1])) return;
    let o;
    try {
        await On(new Promise(f => {
            o = setTimeout(f, u)
        }), i[0].signal)
    } catch {}
    clearTimeout(o)
}

function Fp(n, i) {
    n._committed = i, n.stores.setMatches(i)
}

function kb(n, i, s, u) {
    const o = n._committed,
        f = n._lifecycleEnd,
        d = n._cache;
    for (const v of s) v.preload = !1, u && (v._assetEnd = void 0);
    const h = Vo(s).length,
        p = new Map; {
        const v = Date.now(),
            g = new Set;
        for (let b = 0; b < s.length; b++) {
            const _ = s[b];
            (b < h || _.status === "success") && g.add(_.id)
        }
        for (const b of [...o, ...d.values()]) {
            if (b.status !== "success" || g.has(b.id)) continue;
            const _ = Ve(n, b);
            !_.options.loader || v - b.updatedAt >= (b.preload ? _.options.preloadGcTime ? ? n.options.defaultPreloadGcTime ? ? 3e5 : _.options.gcTime ? ? n.options.defaultGcTime ? ? 3e5) || p.set(b.id, d.get(b.id) === b ? b : { ...b,
                _flight: void 0,
                isFetching: !1,
                context: {}
            })
        }
    }
    i[3] = [], n._cache = p;
    const m = n._lifecycleEnd = Qp(s);
    Fp(n, s), ie(n, [...d.values(), ...o].filter(v => v._flight && p.get(v.id) !== v), s), Bb(n, o, s, f, m, i)
}
async function su(n, i) {
    let s = n._tx;
    for (; s && s !== i;) i = s, await s[5], s = n._tx
}

function Jp(n, i, s) {
    const u = s[1].options,
        o = s[2];
    if (!o) return n.navigate({ ...u,
        replace: !0,
        ignoreBlocker: !0
    });
    if (u.reloadDocument) return n.navigate({
        href: (o.maskedLocation ? ? o).publicHref,
        reloadDocument: !0,
        replace: !0,
        ignoreBlocker: !0
    });
    o._redirects = i[1] + 1, n._pendingLocation = o;
    const f = n.commitLocation({ ...o,
        viewTransition: u.viewTransition,
        replace: !0,
        resetScroll: u.resetScroll,
        hashScrollIntoView: u.hashScrollIntoView,
        ignoreBlocker: !0
    });
    return queueMicrotask(() => {
        n._pendingLocation === o && (n._pendingLocation = void 0)
    }), f
}
async function Fb(n, i, s, u, o) {
    const f = s.map(p => ({ ...p
    }));
    Zo(f);
    for (const p of u) En(n, f[p[0]]), f[p[0]] = p[3];
    const d = [i[2], f];
    let h;
    try {
        h = await Zp(n, d, u, i[0], o)
    } catch (p) {
        throw ie(n, f), p
    }
    if (Dl(h)) {
        ie(n, f), h[0] === ue && n._tx === i && n._committed === s && await Jp(n, i, h);
        return
    }
    if (await Fo(n, h, i[0].signal), n._tx !== i || n._committed !== s) {
        ie(n, f);
        return
    }
    for (const p of f) {
        const m = n._cache.get(p.id);
        m ? ._flight && m._flight === p._flight && (n._cache.delete(p.id), En(n, m))
    }
    Fp(n, f), ie(n, s, f)
}
async function Jb(n, i, s, u, o, f) {
    const d = await kp(n, i[2], i[3], [i[0], i[1], n._committed, void 0, o, s, f, u]);
    if (Dl(d)) {
        const g = d[0] === ue && n._tx === i;
        if ((!g || d[1].options.reloadDocument) && Tl(n, i), ie(n, i[3]), i[3] = [], !g) return;
        if (n._tx !== i) {
            Tl(n, i);
            return
        }
        await Jp(n, i, d);
        return
    }
    const h = d[1];
    if (n._tx === i && await qm(n, i), n._tx !== i) {
        Tl(n, i), ie(n, h), xa(n, d);
        return
    }
    const p = i[2],
        m = Ru(p, n.stores.resolvedLocation.get()),
        v = d[2];
    await n.startViewTransition(async () => {
        if (n._tx === i && await qm(n, i), n._tx !== i) {
            Tl(n, i), ie(n, h), xa(n, d);
            return
        }
        const g = () => {
                Tl(n, i), kb(n, i, h, f), n._tx === i && (n.emit({
                    type: "onLoad",
                    ...m
                }), n._tx === i && n.emit({
                    type: "onBeforeRouteMount",
                    ...m
                }))
            },
            b = await n.startTransition(g, h);
        if (n._tx !== i) {
            xa(n, d);
            return
        }
        v ? .length && Fb(n, i, h, v, d[3]).catch(console.error), n.batch(() => {
            n.stores.resolvedLocation.set(p), n.stores.status.set("idle"), n._tx === i && n.emit({
                type: "onResolved",
                ...m
            }), b && n._tx === i && n.emit({
                type: "onRendered",
                ...m
            })
        }), n._tx === i && (n._commitPromise ? .resolve(), n._commitPromise = void 0)
    })
}
async function Pb(n, i) {
    const s = n._tx,
        u = n.stores.resolvedLocation.get(),
        o = u ? ? n.stores.location.get(),
        f = n.latestLocation,
        d = n._pendingLocation,
        h = d ? .href === f.href ? d._redirects ? ? 0 : 0,
        p = n._handoff,
        m = p ? .[0](),
        v = new AbortController,
        g = n._preflight;
    if (n._preflight = v, m || p ? .[1](), g ? .abort(), !v.signal.aborted) {
        const K = Ru(f, u);
        n.emit({
            type: "onBeforeNavigate",
            ...K
        }), v.signal.aborted || n.emit({
            type: "onBeforeLoad",
            ...K
        })
    }
    if (v.signal.aborted) {
        await su(n, s);
        return
    }
    const b = o.href === f.href;
    let _ = v;
    const A = n.matchRoutes(f, {
        _controller: v
    });
    Zo(A);
    const E = m ? p[1](A) : void 0;
    if (E ? _ = m : m ? .abort(), v.signal.aborted) {
        ie(n, A), await su(n, s);
        return
    }
    n._preflight = void 0;
    let C;
    const x = () => Jb(n, H, b, () => wo(n, H), i ? .sync, E),
        B = i ? .sync ? new Promise(K => C = K) : Promise.resolve().then(x),
        H = [_, h, f, A, Date.now(), B.then(() => su(n, H))];
    if (n._tx = H, s) {
        for (const K of n.stores.matches.get()) {
            if (n._tx !== H) break;
            K.isFetching && Nl(n, K, !1)
        }
        s[0].abort(), ie(n, s[3], H[3], !0)
    }
    if (n._tx !== H) {
        ie(n, H[3]), H[3] = [], C ? .(), await su(n, H);
        return
    }
    n.batch(() => {
        n.stores.status.set("pending"), n.stores.location.set(f)
    }), (E || !n._committed.length && A[0] ? .status !== "success" && !A.some(K => K._notFound)) && wo(n, H), C ? .(x()), await H[5]
}
async function Ib(n, i) {
    let s = n.buildLocation(i);
    for (let u = 0;; u++) {
        const o = n._committed,
            f = new AbortController;
        let d, h, p;
        try {
            try {
                d = n.matchRoutes(s, {
                    _controller: f
                }), Zo(d), h = (n._preloads ? ? = new Map).set(f, d), p = await kp(n, s, d, [f, u, o, !0])
            } finally {
                h && (h = h.delete(f), ie(n, d)), f.abort()
            }
            if (!Dl(p)) return p[1];
            if (!h || p.length < 3) return;
            s = p[2]
        } catch (m) {
            Na(m) || console.error(m);
            return
        }
    }
}
async function Wb(n) {
    const i = window.$_TSR,
        s = n.options.serializationAdapters;
    s ? .length && (i.t = new Map(s.map(X => [X.key, X.fromSerializable])), i.buffer.forEach(X => X())), i.initialized = !0;
    const u = i.router;
    n.ssr = {
        manifest: u.manifest
    }, n.options.ssr = {
        nonce: document.querySelector('meta[property="csp-nonce"]') ? .content
    };
    const o = u.matches,
        f = new AbortController,
        d = n._preflight;
    n._preflight = f, d ? .abort();
    const h = () => n._preflight === f;
    let p, m, v, g;
    try {
        if (await On(n.options.hydrate ? .(u.dehydratedData), f.signal), !h()) return;
        const X = n.history.location;
        v = X.href, g = X.state, n.updateLatestLocation(), p = n.latestLocation, n.stores.location.set(p), m = n.matchRoutes(p, {
            _controller: f
        })
    } catch (X) {
        if (h() && (n._preflight = void 0), f.abort(X), X !== f.signal) throw X
    }
    if (!h()) return;
    const b = [];
    let _, A = 0;
    const E = X => {
            A = Math.min(A, X + 1);
            const V = b.splice(X);
            for (const P of V) Ve(n, P).options.loader && (P.status === "success" || !P.invalid && "loaderData" in P) && Kp(n, { ...P,
                status: "success",
                error: void 0,
                preload: !0
            }, n._cache.get(P.id));
            ie(n, V)
        },
        C = o.length > m.length ? m.findIndex(X => X._notFound) + 1 : o.length;
    let x = !1;
    for (let X = 0; X < C; X++) {
        const V = m[X],
            P = o[X];
        if (typeof P.i != "string" || IS(P.i) !== V.id) {
            _ ? ? = X;
            break
        }
        A = X + 1;
        const ct = Ve(n, V);
        if (("l" in P || P.s === "success" && P.e === void 0 && ct.options.loader) && (V.loaderData = P.l), V.status = P.s, V.ssr = P.ssr, ct.options.ssr = V.ssr, V.updatedAt = P.u, V.error = P.e, V._notFound || = P.g, V.status === "error" || V.status === "notFound" || V._notFound) {
            x = !0, b.push(V), (V.ssr === !1 || V.ssr === "data-only") && (_ ? ? = X);
            break
        }
        if (V.status === "pending") {
            _ ? ? = X;
            break
        }
        b.push(V), V.ssr === "data-only" && (_ ? ? = X)
    }!x && b.length === C && C < m.length && (_ = C);
    const B = b.map(async X => {
        try {
            const V = Ve(n, X);
            return await (X._notFound ? Promise.all([Tn(V), Tn(V, "notFoundComponent")]) : Tn(V, X.status === "error" ? "errorComponent" : X.status === "notFound" ? "notFoundComponent" : void 0)), !0
        } catch {
            return !1
        }
    });
    let H = 0;
    try {
        for (; H < B.length && await On(B[H], f.signal);) H++
    } catch {
        return
    }
    if (!h()) return;
    H < b.length && E(H);
    const K = Math.max(_ === b.length ? b.length + 1 : b.length, H < B.length ? H : A);
    for (let X = 0; X < K; X++) {
        const V = m[X],
            P = Ve(n, V),
            ct = m[X - 1] ? .context ? ? n.options.context ? ? {};
        let et;
        if (P.options.context) {
            try {
                et = V._ctx = P.options.context({
                    deps: V.loaderDeps,
                    params: V.params,
                    context: ct,
                    location: p,
                    navigate: N => n.navigate({ ...N,
                        _fromLocation: p
                    }),
                    buildLocation: n.buildLocation,
                    cause: V.cause,
                    abortController: f,
                    preload: !1,
                    matches: m,
                    routeId: P.id
                }) || {}
            } catch {
                if (!h()) return;
                if (V.status !== "error" && V.status !== "notFound" && !V._notFound) {
                    _ = Math.min(_ ? ? X, X), E(X);
                    break
                }
            }
            if (!h()) return
        }
        V.context = { ...ct,
            ...et,
            ...b[X] && o[X].b
        }
    }
    if (await Fo(n, [p, m], f.signal, 0, A), !h()) return;
    const $ = _ !== void 0 || b.length < C,
        Q = x && b.length === C ? m : b;
    let L = $ ? m : Q,
        F;
    if ($ && _ !== void 0) {
        const X = L[_];
        F = X.ssr === "data-only" && A > _ + 1 ? A : void 0, L = L.slice(), L[_] = { ...X,
            status: "pending",
            ssr: X.ssr === "data-only" ? "data-only" : !1,
            _assetEnd: F
        }
    }
    const at = () => {
            const X = n.history.location;
            return $ && !n._tx && X.href === v && X.state === g && n._committed === Q && Q.length && !f.signal.aborted ? f : void 0
        },
        rt = [at, X => {
            if (n._handoff !== rt) return;
            n._handoff = void 0;
            const V = Q.length;
            if (!X || !at() || Q.some((et, N) => et.id !== X[N] ? .id)) {
                f.abort();
                return
            }
            let P = F;
            if (P !== void 0) {
                for (let et = V; et < P; et++)
                    if (m[et] ? .id !== X[et] ? .id) {
                        P = et > _ + 1 ? et : void 0;
                        break
                    }
            }
            const ct = Q.map(et => ({ ...et
            }));
            P !== void 0 && (ct[_]._assetEnd = P), ie(n, X.splice(0, V, ...ct));
            for (let et = V; et < X.length; et++) {
                const N = X[et],
                    J = m[et];
                J ? .id === N.id && J._ctx && (N._ctx = J._ctx), N.abortController = f
            }
            return V
        }];
    n._committed = Q, n._lifecycleEnd = Qp(Q), n._handoff = rt, n._preflight = void 0, n.batch(() => {
        n.stores.setMatches(L), n.stores.status.set("idle"), $ || n.stores.resolvedLocation.set(n.stores.location.get())
    })
}
const Jo = () => {
        const n = {
            p: 0,
            s: 0,
            f: 0
        };
        return n.p = new Promise((i, s) => {
            n.s = i, n.f = s
        }), n
    },
    $b = n => i => () => {
        let s = 0;
        const u = {
            [n]() {
                return u
            },
            next() {
                if (s > i.d) return {
                    done: !0,
                    value: void 0
                };
                const o = s++,
                    f = i.v[o];
                if (o === i.t) throw f;
                return {
                    done: o === i.d,
                    value: f
                }
            }
        };
        return u
    },
    t1 = (n, i) => s => () => {
        let u = 0,
            o = -1,
            f = !1;
        const d = [],
            h = [],
            p = {
                finalize(v = 0, g = h.length) {
                    for (; v < g; v++) h[v].s({
                        done: !0,
                        value: void 0
                    })
                }
            };
        s.on({
            next(v) {
                const g = h.shift();
                g && g.s({
                    done: !1,
                    value: v
                }), d.push(v)
            },
            throw (v) {
                const g = h.shift();
                g && g.f(v), p.finalize(), o = d.length, f = !0, d.push(v)
            },
            return (v) {
                const g = h.shift();
                g && g.s({
                    done: !0,
                    value: v
                }), p.finalize(), o = d.length, d.push(v)
            }
        });
        const m = {
            [n]() {
                return m
            },
            next() {
                if (o === -1) {
                    const b = u++;
                    if (b >= d.length) {
                        const _ = i();
                        return h.push(_), _.p
                    }
                    return {
                        done: !1,
                        value: d[b]
                    }
                }
                if (u > o) return {
                    done: !0,
                    value: void 0
                };
                const v = u++,
                    g = d[v];
                return v !== o ? {
                    done: !1,
                    value: g
                } : f ? Promise.reject(g) : {
                    done: !0,
                    value: g
                }
            }
        };
        return m
    },
    e1 = n => {
        const i = atob(n),
            s = i.length,
            u = new Uint8Array(s);
        for (let o = 0; o < s; o++) u[o] = i.charCodeAt(o);
        return u.buffer
    },
    n1 = 64,
    a1 = /["\\\n\r\b\t\f<\u2028\u2029]/,
    i1 = /[\x00-\x07\x0b\x0e-\x1f\ud800-\udfff]/,
    l1 = /</g,
    s1 = /\u2028/g,
    u1 = /\u2029/g;

function r1(n) {
    switch (n) {
        case 34:
            return '\\"';
        case 92:
            return "\\\\";
        case 10:
            return "\\n";
        case 13:
            return "\\r";
        case 8:
            return "\\b";
        case 9:
            return "\\t";
        case 12:
            return "\\f";
        case 60:
            return "\\x3C";
        case 8232:
            return "\\u2028";
        case 8233:
            return "\\u2029";
        default:
            return
    }
}

function Ri(n) {
    const i = "" + n;
    if (!a1.test(i)) return i;
    if (i.length >= n1 && !i1.test(i)) {
        let f = JSON.stringify(i).slice(1, -1);
        return f.includes("<") && (f = f.replace(l1, "\\x3C")), f.includes("\u2028") && (f = f.replace(s1, "\\u2028")), f.includes("\u2029") && (f = f.replace(u1, "\\u2029")), f
    }
    let s = "",
        u = 0,
        o;
    for (let f = 0, d = i.length; f < d; f++) o = r1(i.charCodeAt(f)), o && (s += i.slice(u, f) + o, u = f + 1);
    return s + i.slice(u)
}
const c1 = /^(?:[^"\\\x00-\x1f]|\\["\\nrbtf])*$/,
    o1 = /(\\\\|\\"|\\n|\\r|\\b|\\t|\\f|\\u2028|\\u2029|\\x3C)/g;

function zn(n) {
    if (typeof n != "string") return n.replace(o1, zn);
    let i = n.indexOf("\\");
    if (i === -1) return n;
    if (c1.test(n)) return JSON.parse('"' + n + '"');
    let s = "",
        u = 0;
    const o = n.length - 1;
    for (; i !== -1 && i < o;) {
        let f, d = 2;
        switch (n.charCodeAt(i + 1)) {
            case 92:
                f = "\\";
                break;
            case 34:
                f = '"';
                break;
            case 110:
                f = `
`;
                break;
            case 114:
                f = "\r";
                break;
            case 98:
                f = "\b";
                break;
            case 116:
                f = "	";
                break;
            case 102:
                f = "\f";
                break;
            case 120:
                n.startsWith("3C", i + 2) && (f = "<", d = 4);
                break;
            case 117:
                n.startsWith("2028", i + 2) ? (f = "\u2028", d = 6) : n.startsWith("2029", i + 2) && (f = "\u2029", d = 6)
        }
        f ? (s += n.slice(u, i) + f, u = i + d, i = n.indexOf("\\", u)) : i = n.indexOf("\\", i + 1)
    }
    return s + n.slice(u)
}

function Pp(n, i) {
    return "Seroval " + n + (i ? " (" + i + ")" : "") + ": https://seroval.pages.dev/docs/errors/" + n
}
const f1 = {
        parsing: "parse",
        serialization: "serialize",
        deserialization: "deserialize"
    },
    Ym = {
        parse: "SRV014",
        serialize: "SRV015",
        deserialize: "SRV016"
    };

function d1(n) {
    return Pp(n.code, n.step)
}

function h1(n, i) {
    const s = f1[n];
    return s ? i instanceof ne ? {
        code: i.code,
        step: s,
        details: {
            cause: i
        },
        message: void 0,
        path: Array.isArray(i.path) ? i.path.slice() : void 0,
        nodeType: i.nodeType,
        nodeId: i.nodeId,
        tag: i.tag,
        limit: i.limit,
        detail: i.detail
    } : {
        code: Ym[s],
        step: s,
        details: {
            cause: i
        }
    } : {
        code: Ym.parse,
        details: {
            cause: i
        },
        message: void 0
    }
}

function Be(n, i, s) {
    return {
        code: n,
        details: i,
        ...s
    }
}

function y1(n) {
    return typeof n == "object" && n !== null && typeof n.t == "number"
}
var ne = class Ip extends Error {
        constructor(i, s, u) {
            const o = u ? ? h1(i, s);
            super(d1(o), {
                cause: s
            }), this.name = "SerovalError", this.cause = s, this.code = o.code, o.step && (this.step = o.step), o.path && (this.path = o.path), o.nodeType !== void 0 && (this.nodeType = o.nodeType), o.nodeId !== void 0 && (this.nodeId = o.nodeId), o.tag !== void 0 && (this.tag = o.tag), o.limit !== void 0 && (this.limit = o.limit), o.detail !== void 0 && (this.detail = o.detail), !u && s instanceof Ip && s.step === void 0 && Object.isExtensible(s) && (s.step = o.step)
        }
    },
    Mo = class extends ne {
        constructor(n) {
            super("parsing", n), this.name = "SerovalParserError"
        }
    },
    m1 = class extends ne {
        constructor(n) {
            super("deserialization", n), this.name = "SerovalDeserializationError"
        }
    },
    wi = class extends ne {
        constructor(n) {
            super("", void 0, Be("SRV001", {
                value: n
            })), this.value = n, this.name = "SerovalUnsupportedTypeError"
        }
    },
    Po = class extends ne {
        constructor(n, i) {
            const s = {
                nodeType: n.t,
                detail: i
            };
            typeof n.i == "number" && (s.nodeId = n.i), super("", void 0, Be("SRV002", {
                nodeType: n.t,
                nodeId: s.nodeId,
                detail: i
            }, s)), this.name = "SerovalUnsupportedNodeError"
        }
    },
    p1 = class extends ne {
        constructor(n) {
            super("", void 0, Be("SRV003", {
                tag: n
            }, {
                tag: n
            })), this.name = "SerovalMissingPluginError"
        }
    },
    Wp = class extends ne {
        constructor(n, i) {
            super("", void 0, Be("SRV013", {
                tag: n,
                field: i
            }, {
                tag: n
            })), this.field = i, this.name = "SerovalPluginValidationError"
        }
    },
    $p = class extends ne {
        constructor(n) {
            super("", void 0, Be("SRV004", {
                tag: n
            }, {
                tag: n
            })), this.name = "SerovalMissingInstanceError"
        }
    },
    g1 = class extends ne {
        constructor(n) {
            super("", void 0, Be("SRV006", {
                id: n
            })), this.name = "SerovalMissingReferenceForIdError"
        }
    },
    tg = class extends ne {
        constructor(n) {
            super("", void 0, Be("SRV007", {
                name: n
            })), this.name = "SerovalUnknownTypedArrayError"
        }
    },
    Ht = class extends ne {
        constructor(n, i) {
            const s = {
                detail: i
            };
            y1(n) && (s.nodeType = n.t, typeof n.i == "number" && (s.nodeId = n.i)), super("", void 0, Be("SRV008", {
                nodeType: s.nodeType,
                nodeId: s.nodeId,
                detail: i
            }, s)), this.name = "SerovalMalformedNodeError"
        }
    },
    v1 = class extends ne {
        constructor(n) {
            const i = n.i;
            super("", void 0, Be("SRV009", {
                nodeId: i
            }, {
                nodeId: i
            })), this.name = "SerovalConflictedNodeIdError"
        }
    },
    Mu = class extends ne {
        constructor(n) {
            super("", void 0, Be("SRV010", {
                limit: n
            }, {
                limit: n
            })), this.name = "SerovalDepthLimitError"
        }
    },
    S1 = class extends ne {
        constructor() {
            super("", void 0, Be("SRV017", {})), this.name = "SerovalStreamConsumedError"
        }
    },
    b1 = class extends ne {
        constructor(n) {
            super("", void 0, Be("SRV020", {
                limit: n
            }, {
                limit: n
            })), this.name = "SerovalBase64LimitError"
        }
    };
const Rn = Symbol.asyncIterator,
    _1 = Symbol.hasInstance,
    Ol = Symbol.isConcatSpreadable,
    wn = Symbol.iterator,
    E1 = Symbol.match,
    T1 = Symbol.matchAll,
    A1 = Symbol.replace,
    O1 = Symbol.search,
    R1 = Symbol.species,
    w1 = Symbol.split,
    M1 = Symbol.toPrimitive,
    Rl = Symbol.toStringTag,
    z1 = Symbol.unscopables,
    C1 = {
        0: "Instant",
        1: "Duration",
        2: "PlainDate",
        3: "PlainDateTime",
        4: "PlainMonthDay",
        5: "PlainTime",
        6: "PlainYearMonth",
        7: "ZonedDateTime"
    },
    eg = {
        0: Rn,
        1: _1,
        2: Ol,
        3: wn,
        4: E1,
        5: T1,
        6: A1,
        7: O1,
        8: R1,
        9: w1,
        10: M1,
        11: Rl,
        12: z1
    };

function D1() {
    const n = {};
    for (let i = 0; i <= 12; i++) n[eg[i]] = i;
    return n
}
const ng = D1(),
    x1 = {
        2: !0,
        3: !1,
        1: void 0,
        0: null,
        4: -0,
        5: 1 / 0,
        6: -1 / 0,
        7: NaN
    },
    Io = {
        0: Error,
        1: EvalError,
        2: RangeError,
        3: ReferenceError,
        4: SyntaxError,
        5: TypeError,
        6: URIError
    };

function N1() {
    const n = {};
    for (let i = 0; i <= 6; i++) n[i] = Io[i].name;
    return n
}
const L1 = N1();

function U1(n) {
    return n in ng
}
const j1 = {
        8: Float32Array,
        9: Float64Array,
        2: Int16Array,
        3: Int32Array,
        1: Int8Array,
        5: Uint16Array,
        6: Uint32Array,
        4: Uint8Array,
        7: Uint8ClampedArray
    },
    B1 = {
        1: BigInt64Array,
        2: BigUint64Array
    };

function H1(n) {
    if (n instanceof Int8Array) return 1;
    if (n instanceof Int16Array) return 2;
    if (n instanceof Int32Array) return 3;
    if (n instanceof Uint8Array) return 4;
    if (n instanceof Uint16Array) return 5;
    if (n instanceof Uint32Array) return 6;
    if (n instanceof Uint8ClampedArray) return 7;
    if (n instanceof Float32Array) return 8;
    if (n instanceof Float64Array) return 9;
    throw new tg
}

function q1(n) {
    if (n instanceof BigInt64Array) return 1;
    if (n instanceof BigUint64Array) return 2;
    throw new tg
}
const Y1 = new Map,
    ag = new Map;

function G1(n) {
    return ag.has(n)
}

function Q1(n) {
    return Y1.get(n)
}

function V1(n) {
    if (G1(n)) return ag.get(n);
    throw new g1(n)
}
var ig = class {
    constructor(n, i, s) {
        this.v = n, this.t = i, this.d = s
    }
};

function lg(n) {
    return n instanceof ig
}

function sg(n, i, s) {
    return new ig(n, i, s)
}

function X1(n) {
    const i = [];
    let s = -1,
        u = -1;
    const o = n[wn]();
    for (;;) try {
        const f = o.next();
        if (i.push(f.value), f.done) {
            u = i.length - 1;
            break
        }
    } catch (f) {
        s = i.length, u = s, i.push(f);
        break
    }
    return sg(i, s, u)
}
const K1 = $b(wn);

function Z1(n) {
    return K1(n)
}
const k1 = Symbol("LiveStream");

function ug(n) {
    return n != null && n[k1] === !0
}

function Gm(n, i, s) {
    try {
        n[i](s)
    } catch (u) {
        return [u]
    }
}
var Wo = class {
    constructor(n) {
        this.buffer = [], this.listeners = [], this.queue = [], this.alive = !0, this.success = !1, this.busy = !1, this.dead = 0, this.live = n
    }
    pack() {
        let n = 0;
        for (let i = 0; i < this.listeners.length; i++) {
            const s = this.listeners[i];
            s.listener && (this.listeners[n++] = s)
        }
        this.listeners.length = n, this.dead = 0
    }
    emit(n, i) {
        this.live > 1 || this.buffer.push(i);
        let s = this.listeners,
            u = s.length;
        if (n !== "next" && (this.alive = !1, this.success = n === "return", this.listeners = [], this.dead = 0), this.busy) {
            this.queue.push([n, i, s, u]);
            return
        }
        this.busy = !0;
        let o;
        for (;;) {
            for (let f = 0; f < u; f++) {
                const d = s[f].listener;
                if (d) {
                    const h = Gm(d, n, i);
                    o ? ? (o = h)
                }
            }
            if (!this.queue.length) break;
            [n, i, s, u] = this.queue.shift()
        }
        if (this.busy = !1, this.dead && this.pack(), o) throw o[0]
    }
    on(n) {
        if (this.live > 1) throw new S1;
        let i;
        for (let u = 0; u < this.buffer.length; u++) {
            let o = "next";
            !this.alive && u === this.buffer.length - 1 && (o = this.success ? "return" : "throw");
            const f = Gm(n, o, this.buffer[u]);
            i ? ? (i = f)
        }
        let s;
        if (this.alive && (s = {
                listener: n
            }, this.listeners.push(s)), this.live && (this.live = 2, this.buffer.length = 0), i) throw i[0];
        return () => {
            this.alive && s ? .listener && (s.listener = void 0, this.dead++, this.busy || this.pack())
        }
    }
    endedEvents() {
        if (!(this.alive || this.live > 1)) return {
            values: this.buffer.slice(),
            success: this.success
        }
    }
    next(n) {
        this.alive && this.emit("next", n)
    }
    throw (n) {
        this.alive && this.emit("throw", n)
    }
    return (n) {
        this.alive && this.emit("return", n)
    }
};

function _u(n) {
    return n instanceof Wo || ug(n)
}

function F1() {
    return new Wo
}
const J1 = t1(Rn, Jo);

function P1(n) {
    return J1(n)
}

function rg(n, i) {
    for (let s = 0, u = i.length; s < u; s++) {
        const o = i[s];
        n.has(o) || (n.add(o), o.extends && rg(n, o.extends))
    }
}
const Qm = new WeakMap;

function cg(n, i, s) {
    for (let u = 0, o = i.length; u < o; u++) {
        const f = i[u];
        if (f === n[s]) {
            if (s++, f.extends && (s = cg(n, f.extends, s), s === -1)) return -1
        } else {
            const d = n.indexOf(f);
            if (d === -1 || d >= s) return -1
        }
    }
    return s
}

function og(n) {
    if (n) {
        const i = Qm.get(n);
        if (i && cg(i, n, 0) === i.length) return i;
        const s = new Set;
        rg(s, n);
        const u = [...s];
        return Qm.set(n, u), u
    }
}

function I1(n) {
    if (n) {
        for (let i = 0, s = n.length; i < s; i++)
            if (n[i].skipPlainObjects) {
                const u = n.filter(o => !o.skipPlainObjects);
                return u.length ? u : void 0
            }
    }
    return n
}
var W1 = class {
    constructor(n, i) {
        this.value = n, this.replacement = i
    }
};

function $1(n) {
    const i = new Uint8Array(n);
    if (typeof i.toBase64 == "function") return i.toBase64();
    let s = "";
    for (let u = 0, o = i.length; u < o; u++) s += String.fromCharCode(i[u]);
    return btoa(s)
}
const t_ = 512;

function e_(n) {
    return typeof Buffer < "u" ? Buffer.from(n).toString("base64") : $1(n)
}

function n_(n) {
    if (n.length < t_ || typeof Buffer > "u") return e1(n);
    const i = atob(n),
        s = new ArrayBuffer(i.length);
    return Buffer.from(s).write(i, "latin1"), s
}

function fg(n) {
    for (let i = 1; i <= 6; i++)
        if (n instanceof Io[i]) return i;
    return 0
}

function a_(n, i, s) {
    const u = Object.create(null),
        o = s ? "AggregateError" : L1[fg(n)];
    n.name !== o ? u.name = n.name : !Object.hasOwn(n, "name") && n.constructor.name !== o && (u.name = n.constructor.name);
    for (const f of Object.getOwnPropertyNames(n)) f !== "name" && f !== "message" && (f !== "stack" || i & 4) && (u[f] = n[f]);
    return u
}

function dg(n) {
    const i = Error.stackTraceLimit;
    if (typeof i != "number") return n();
    Reflect.set(Error, "stackTraceLimit", 0);
    try {
        return n()
    } finally {
        Reflect.set(Error, "stackTraceLimit", i)
    }
}

function hg(n) {
    return !!n && (typeof n == "object" || typeof n == "function") && "then" in n && typeof n.then == "function"
}

function i_(n) {
    return n instanceof Promise && Object.getPrototypeOf(n) === Promise.prototype && !Object.hasOwn(n, "then")
}

function yg(n) {
    return hg(n) && !i_(n)
}

function l_(n, i) {
    return n === "then" && typeof i == "function"
}
const s_ = 2 ** 20;

function u_(n, i) {
    return n < s_ + 4 * i
}

function r_(n) {
    switch (n) {
        case "constructor":
        case "__proto__":
        case "prototype":
        case "__defineGetter__":
        case "__defineSetter__":
        case "__lookupGetter__":
        case "__lookupSetter__":
            return !1;
        default:
            return !0
    }
}

function c_(n) {
    switch (n) {
        case Rn:
        case Ol:
        case Rl:
        case wn:
            return !0;
        default:
            return !1
    }
}
const o_ = 1e6,
    f_ = 1e4,
    d_ = 2e4;

function zu(n, i) {
    switch (i) {
        case 3:
            return Object.freeze(n);
        case 1:
            return Object.preventExtensions(n);
        case 2:
            return Object.seal(n);
        default:
            return n
    }
}
const mg = 32,
    h_ = /\\[pP]\{/g,
    y_ = /\\p\{RGI_Emoji/g;

function m_(n) {
    const i = n.maxBase64Length ? ? o_;
    if (!Number.isSafeInteger(i) || i < 0) {
        const u = new RangeError(Pp("SRV019"));
        throw Object.assign(u, {
            code: "SRV019"
        })
    }
    const s = n.refs ? ? new Map;
    return "types" in s || Object.assign(s, {
        types: new Map
    }), {
        plugins: n.plugins,
        refs: s,
        features: n.features ? ? 127 ^ (n.disabledFeatures ? ? 0),
        depthLimit: n.depthLimit || 64,
        maxBase64Length: i,
        regexpPropertyEscapes: mg,
        settlements: [],
        declaredIds: s.size
    }
}

function p_(n) {
    return {
        base: m_(n),
        marked: void 0
    }
}

function g_(n, i) {
    const s = {
        t: 4,
        i
    };
    if (i < 0 || !Number.isInteger(i)) throw new Ht(s, "id must be a non-negative integer");
    if (!u_(i, n.declaredIds)) throw new Ht(s, "id is too far past the ids declared before it");
    if (n.refs.has(i)) throw new v1(s);
    n.declaredIds++
}
const v_ = () => {};

function Gt(n, i, s) {
    g_(n.base, i), s instanceof Promise && s.catch(v_);
    const u = n.marked;
    return (!u || u.has(i)) && n.base.refs.set(i, s), s
}

function S_(n, i) {
    const s = n.base.refs;
    if (!s.has(i.i)) throw new Ht(i, "reference to an id that is not declared");
    return s.get(i.i)
}

function Ei(n, i, s) {
    if (Object.hasOwn(i, s)) return i[s];
    throw new Ht(n, "value is not a known one")
}

function b_(n, i) {
    const s = V1(zn(i.s));
    if (yg(s)) throw new Ht(i, "a reference cannot be a thenable");
    return Gt(n, i.i, s)
}

function ua(n, i) {
    if (!Array.isArray(i)) throw new Ht(n, "expected a list")
}

function __(n, i, s) {
    const u = s.a;
    ua(s, u);
    const o = u.length,
        f = Gt(n, s.i, new Array(o));
    for (let d = 0, h; d < o; d++) h = u[d], h && (f[d] = Bt(n, i, h));
    return zu(f, s.o), f
}

function Vm(n, i, s, u) {
    if (l_(s, u)) throw new Ht(n, "an object cannot have a then method");
    r_(s) ? i[s] = u : Object.defineProperty(i, s, {
        value: u,
        configurable: !0,
        enumerable: !0,
        writable: !0
    })
}
const Xm = Symbol();

function ro(n, i) {
    if (i.t === 28 && n !== wn || i.t === 30 && n !== Rn) throw new Ht(i)
}

function E_(n, i, s, u, o) {
    if (typeof u == "string") ro(Xm, o), Vm(o, s, zn(u), Bt(n, i, o));
    else {
        const f = Bt(n, i, u);
        switch (typeof f) {
            case "string":
                ro(Xm, o), Vm(o, s, f, Bt(n, i, o));
                break;
            case "symbol":
                c_(f) && (ro(f, o), s[f] = Bt(n, i, o));
                break;
            default:
                throw new Ht(u, "property key must be a string or a symbol")
        }
    }
}

function $o(n, i, s) {
    n.base.refs.types.set(i, s)
}

function pg(n, i, s, u) {
    if (n.base.refs.types.get(s) !== u) throw new Ht(i, "the node it refers to has a different type")
}

function gg(n, i, s, u) {
    const o = s.k;
    ua(s, o), ua(s, s.v);
    const f = o.length;
    if (f > 0)
        for (let d = 0, h = s.v; d < f; d++) E_(n, i, u, o[d], h[d]);
    return u
}

function T_(n, i, s) {
    const u = Gt(n, s.i, s.t === 10 ? {} : Object.create(null));
    return gg(n, i, s.p, u), zu(u, s.o), u
}

function A_(n, i) {
    return Gt(n, i.i, new Date(i.s))
}

function O_(n, i) {
    if (!(n.base.features & 64)) throw new Po(i, "Temporal is not enabled");
    const s = Temporal[Ei(i, C1, i.c)];
    return Gt(n, i.i, s.from(i.s))
}

function R_(n, i) {
    if (n.base.features & 32) {
        const s = zn(i.c);
        if (s.length > d_) throw new Ht(i, "regexp source is too long");
        if (/[uv]/.test(String(i.m))) {
            const u = s.match(h_);
            if (u) {
                const o = s.match(y_);
                if (n.base.regexpPropertyEscapes -= u.length + (o ? o.length * 15 : 0), n.base.regexpPropertyEscapes < 0) throw new Ht(i, "too many regexp property escapes")
            }
        }
        return Gt(n, i.i, new RegExp(s, i.m))
    }
    throw new Po(i, "RegExp is not enabled")
}

function w_(n, i, s) {
    const u = Gt(n, s.i, new Set);
    ua(s, s.a);
    for (let o = 0, f = s.a, d = f.length; o < d; o++) u.add(Bt(n, i, f[o]));
    return zu(u, s.o), u
}

function M_(n, i, s) {
    const u = Gt(n, s.i, new Map);
    ua(s, s.e.k), ua(s, s.e.v);
    for (let o = 0, f = s.e.k, d = s.e.v, h = f.length; o < h; o++) u.set(Bt(n, i, f[o]), Bt(n, i, d[o]));
    return zu(u, s.o), u
}

function z_(n, i) {
    if (typeof i.s != "string") throw new Ht(i, "source must be a string");
    if (i.s.length > n.base.maxBase64Length) throw new b1(n.base.maxBase64Length);
    const s = zn(i.s),
        u = n_(s);
    return Gt(n, i.i, u)
}

function co(n, i, s, u) {
    const o = Bt(n, i, s.f);
    if (!(o instanceof ArrayBuffer)) throw new Ht(s, "buffer must be an ArrayBuffer");
    const f = s.b ? ? 0;
    if (f < 0 || f > o.byteLength) throw new Ht(s, "byte offset is out of range");
    return Gt(n, s.i, u ? new u(o, f, s.l) : new DataView(o, f, s.l))
}

function vg(n, i, s, u) {
    if (s.p) {
        const o = gg(n, i, s.p, {});
        Object.defineProperties(u, Object.getOwnPropertyDescriptors(o))
    }
    return u
}

function C_(n, i, s) {
    const u = zn(s.m);
    return vg(n, i, s, Gt(n, s.i, dg(() => new AggregateError([], u))))
}

function D_(n, i, s) {
    const u = Ei(s, Io, s.s),
        o = zn(s.m);
    return vg(n, i, s, Gt(n, s.i, dg(() => new u(o))))
}

function x_(n, i, s) {
    const u = Jo(),
        o = Gt(n, s.i, u.p);
    return n.base.settlements.push({
        resolver: u,
        success: !!s.s,
        value: Bt(n, i, s.f),
        node: s.f,
        id: void 0
    }), o
}

function N_(n, i, s) {
    const u = Bt(n, i, s.f);
    switch (typeof u) {
        case "boolean":
        case "number":
        case "string":
        case "bigint":
            return Gt(n, s.i, Object(u));
        default:
            throw new Ht(s.f, "a boxed value must wrap a boolean, number, string or bigint")
    }
}

function L_(n, i) {
    const s = n.s;
    if (s == null || typeof s != "object") throw new Ht(n, "plugin payload must be an object");
    const u = [];
    for (const o of Object.keys(i)) {
        const f = i[o];
        f && u.push([Reflect.get(s, o), o, f])
    }
    return u
}

function U_(n, i, s) {
    const u = n.base.plugins;
    if (u) {
        const o = zn(s.c);
        for (let f = 0, d = u.length; f < d; f++) {
            const h = u[f];
            if (h.tag === o) {
                const p = h.validate ? L_(s, h.validate) : void 0,
                    m = h.deserialize(s.s, {
                        deserialize: v => {
                            const g = Bt(n, i, v);
                            if (p) {
                                for (const [b, _, A] of p)
                                    if (b === v && !A(g)) throw new Wp(o, _)
                            }
                            return g
                        }
                    }, {
                        id: s.i
                    });
                if (yg(m)) throw new Ht(s, "a plugin cannot return a thenable");
                return Gt(n, s.i, m)
            }
        }
    }
    throw new p1(s.c)
}

function j_(n, i) {
    const s = Gt(n, i.i, Gt(n, i.s, Jo()).p);
    return $o(n, i.s, 22), n.base.pending ? .add(i.s), s
}

function B_(n, i, s) {
    const u = n.base.refs.get(s.i);
    if (u) {
        pg(n, s, s.i, 22), n.base.settlements.push({
            resolver: u,
            success: s.t === 23,
            value: Bt(n, i, s.a[1]),
            node: s.a[1],
            id: s.i
        });
        return
    }
    throw new $p("Promise")
}

function H_(n, i, s) {
    Bt(n, i, s.a[0]);
    const u = Bt(n, i, s.a[1]);
    if (!lg(u)) throw new Ht(s.a[1], "source must be a sequence");
    return Z1(u)
}

function q_(n, i, s) {
    Bt(n, i, s.a[0]);
    const u = Bt(n, i, s.a[1]);
    if (!_u(u)) throw new Ht(s.a[1], "source must be a stream");
    return P1(u)
}

function Y_(n, i, s) {
    const u = Gt(n, s.i, new Wo(s.l === 1 ? 1 : void 0));
    $o(n, s.i, 31), n.base.pending ? .add(s.i);
    const o = s.a;
    ua(s, o);
    const f = o.length;
    if (f)
        for (let d = 0; d < f; d++) Bt(n, i, o[d]);
    return u
}

function oo(n, i, s, u) {
    const o = n.base.refs.get(s.i);
    if (o) {
        pg(n, s, s.i, 31), o[u](Bt(n, i, s.f)), u !== "next" && n.base.pending ? .delete(s.i);
        return
    }
    throw new $p("Stream")
}

function G_(n, i, s) {
    Gt(n, s.i, void 0), Bt(n, i, s.f)
}

function Q_(n, i, s) {
    Gt(n, s.i, void 0), Bt(n, i, s.a[1])
}

function Km(n, i) {
    return Number.isInteger(n) && n >= -1 && n < i
}

function V_(n, i, s) {
    ua(s, s.a);
    const u = s.a.length;
    if (!(Km(s.s, u) && Km(s.l, u))) throw new Ht(s, "start and end must be integers within the list");
    const o = Gt(n, s.i, sg([], s.s, s.l));
    $o(n, s.i, 35);
    for (let f = 0; f < u; f++) o.v[f] = Bt(n, i, s.a[f]);
    return o
}

function Bt(n, i, s) {
    if (i > n.base.depthLimit) throw new Mu(n.base.depthLimit);
    switch (i += 1, s.t) {
        case 2:
            return Ei(s, x1, s.s);
        case 0:
            return Number(s.s);
        case 1:
            return zn(String(s.s));
        case 3:
            if (String(s.s).length > f_) throw new Ht(s, "value is too long");
            return BigInt(s.s);
        case 4:
            return S_(n, s);
        case 18:
            return b_(n, s);
        case 9:
            return __(n, i, s);
        case 10:
        case 11:
            return T_(n, i, s);
        case 5:
            return A_(n, s);
        case 6:
            return R_(n, s);
        case 7:
            return w_(n, i, s);
        case 8:
            return M_(n, i, s);
        case 19:
            return z_(n, s);
        case 16:
            return co(n, i, s, Ei(s, B1, s.s));
        case 15:
            return co(n, i, s, Ei(s, j1, s.s));
        case 20:
            return co(n, i, s);
        case 14:
            return C_(n, i, s);
        case 13:
            return D_(n, i, s);
        case 12:
            return x_(n, i, s);
        case 17:
            return Gt(n, s.i, Ei(s, eg, s.s));
        case 21:
            return N_(n, i, s);
        case 25:
            return U_(n, i, s);
        case 22:
            return j_(n, s);
        case 23:
        case 24:
            return B_(n, i, s);
        case 28:
            return H_(n, i, s);
        case 30:
            return q_(n, i, s);
        case 31:
            return Y_(n, i, s);
        case 32:
            return oo(n, i, s, "next");
        case 33:
            return oo(n, i, s, "throw");
        case 34:
            return oo(n, i, s, "return");
        case 27:
            return G_(n, i, s);
        case 29:
            return Q_(n, i, s);
        case 35:
            return V_(n, i, s);
        case 36:
            return O_(n, s);
        default:
            throw new Po(s, "unknown node type")
    }
}

function X_(n) {
    const i = n.base.settlements;
    for (const s of i)
        if (hg(s.value)) throw new Ht(s.node, "a promise cannot resolve to a thenable");
    for (const s of i) s.success ? s.resolver.s(s.value) : s.resolver.f(s.value), s.id !== void 0 && n.base.pending ? .delete(s.id)
}

function K_(n, i) {
    n.base.regexpPropertyEscapes = mg, n.base.settlements = [];
    try {
        const s = Bt(n, 0, i);
        return X_(n), s
    } catch (s) {
        throw new m1(s)
    } finally {
        n.base.settlements = []
    }
}

function Z_(n) {
    return p_({
        maxBase64Length: n.maxBase64Length,
        plugins: og(n.plugins),
        refs: n.refs,
        features: n.features,
        disabledFeatures: n.disabledFeatures,
        depthLimit: n.depthLimit
    })
}

function k_(n, i) {
    return K_(Z_(i), n)
}

function xt(n, i, s, u, o, f, d, h, p, m, v, g) {
    return u === void 0 && o === void 0 && f === void 0 && d === void 0 && h === void 0 && p === void 0 && m === void 0 && v === void 0 && g === void 0 ? {
        t: n,
        i,
        s
    } : {
        t: n,
        i,
        s,
        c: u,
        m: o,
        p: f,
        e: d,
        a: h,
        f: p,
        b: m,
        o: v,
        l: g
    }
}

function ca(n) {
    return xt(2, void 0, n)
}
const Sg = ca(2),
    bg = ca(3),
    F_ = ca(1),
    J_ = ca(0),
    P_ = ca(4),
    I_ = ca(5),
    W_ = ca(6),
    $_ = ca(7);

function Cu(n) {
    return Object.isExtensible(n) ? 0 : Object.isFrozen(n) ? 3 : Object.isSealed(n) ? 2 : 1
}

function t2(n) {
    switch (n) {
        case Number.POSITIVE_INFINITY:
            return I_;
        case Number.NEGATIVE_INFINITY:
            return W_
    }
    return n !== n ? $_ : Object.is(n, -0) ? P_ : xt(0, void 0, n)
}

function _g(n) {
    return xt(1, void 0, Ri(n))
}

function e2(n) {
    return xt(3, void 0, "" + n)
}

function n2(n) {
    return xt(4, n)
}
const a2 = Date.prototype.getTime,
    i2 = Date.prototype.toISOString;

function l2(n, i) {
    const s = a2.call(i);
    return xt(5, n, s === s ? i2.call(i) : "")
}

function s2(n, i, s, u) {
    return xt(36, n, s.prototype.toString.call(u), i)
}
const u2 = Object.getOwnPropertyDescriptor(RegExp.prototype, "source").get,
    r2 = Object.getOwnPropertyDescriptor(RegExp.prototype, "flags").get;

function c2(n, i) {
    return xt(6, n, void 0, Ri(u2.call(i)), r2.call(i))
}

function o2(n, i) {
    return xt(17, n, ng[i])
}

function f2(n, i) {
    return xt(18, n, Ri(i))
}

function d2(n, i, s) {
    return xt(25, n, s, Ri(i))
}

function h2(n, i, s) {
    return xt(9, n, void 0, void 0, void 0, void 0, void 0, s, void 0, void 0, Cu(i))
}

function y2(n, i) {
    return xt(21, n, void 0, void 0, void 0, void 0, void 0, void 0, i)
}
const zo = 1e6;

function m2(n) {
    const i = n.length;
    if (i > zo && i - Object.keys(n).length > zo) throw new wi(n)
}

function p2(n, i, s, u, o) {
    const f = n === 20,
        d = u.length;
    if (d > zo) throw new wi(s);
    return xt(n, i, f ? void 0 : n === 16 ? q1(s) : H1(s), void 0, void 0, void 0, void 0, void 0, o, u.byteOffset, void 0, d)
}

function g2(n, i, s, u) {
    return xt(n, i, fg(s), void 0, Ri(s.message), u)
}

function v2(n, i, s) {
    return xt(7, n, void 0, void 0, void 0, void 0, void 0, s, void 0, void 0, Cu(i))
}

function Zm(n, i, s) {
    return xt(n, void 0, void 0, void 0, void 0, void 0, void 0, [i, s])
}

function Eg(n, i, s, u) {
    return xt(31, n, void 0, void 0, void 0, void 0, void 0, s, i, void 0, void 0, u)
}

function Co(n, i, s) {
    return xt(n, i, void 0, void 0, void 0, void 0, void 0, void 0, s)
}

function S2(n, i, s, u) {
    return xt(35, n, s, void 0, void 0, void 0, void 0, i, void 0, void 0, void 0, u)
}
const b2 = {},
    _2 = {},
    E2 = {
        0: {},
        1: {},
        2: {},
        3: {},
        4: {},
        5: {}
    };
let km, Fm;

function uu(n, i) {
    return Object.getOwnPropertyDescriptor(n, i).get
}

function Jm(n, i) {
    return {
        buffer: uu(n, "buffer"),
        byteOffset: uu(n, "byteOffset"),
        byteLength: uu(n, "byteLength"),
        length: uu(n, i)
    }
}

function T2(n, i) {
    let s;
    return i ? s = Fm ? ? (Fm = Jm(DataView.prototype, "byteLength")) : s = km ? ? (km = Jm(Object.getPrototypeOf(Int8Array.prototype), "length")), {
        buffer: s.buffer.call(n),
        byteOffset: s.byteOffset.call(n),
        byteLength: s.byteLength.call(n),
        length: s.length.call(n)
    }
}

function A2(n, i) {
    const s = Object.getPrototypeOf(n);
    return i ? s !== DataView.prototype : s == null || Object.getPrototypeOf(s) !== Object.getPrototypeOf(Int8Array.prototype)
}

function O2(n) {
    return {
        plugins: n.plugins,
        plainObjectPlugins: I1(n.plugins),
        marked: new Set,
        sharedRefs: 0,
        features: 127 ^ (n.disabledFeatures ? ? 0),
        refs: n.refs ? ? new Map,
        depthLimit: n.depthLimit || 64,
        compactArrayBufferViews: n.compactArrayBufferViews ? ? !1
    }
}

function R2(n, i, s) {
    return s === Object && Object.getPrototypeOf(i) === Object.prototype ? n.plainObjectPlugins : n.plugins
}

function w2(n, i) {
    n.sharedRefs++, n.marked.add(i)
}

function Tg(n, i) {
    const s = n.refs.size;
    return n.refs.set(i, s), s
}

function M2(n, i) {
    if (n.size > i)
        for (const [s, u] of n) u >= i && n.delete(s)
}
const z2 = new WeakSet;

function C2(n) {
    if (!Object.isExtensible(n)) return !1;
    const i = n.path;
    return i === void 0 || Array.isArray(i) && Object.isExtensible(i)
}

function Cn(n, i, s) {
    let u;
    return n instanceof ne && C2(n) ? u = n : (u = new Mo(n), n instanceof ne || z2.add(u)), s === void 0 ? u.path ? u.path.unshift(i) : u.path = [i] : u.path ? u.path.unshift(i, s) : u.path = [i, s], u
}

function Du(n, i) {
    const s = n.refs.get(i);
    return s != null ? (w2(n, s), n2(s)) : Tg(n, i)
}

function tf(n, i) {
    const s = Du(n, i);
    if (typeof s != "number") return s;
    const u = Q1(i);
    return u === void 0 ? s : f2(s, u)
}

function Da(n, i) {
    const s = tf(n, i);
    if (typeof s != "number") return s;
    if (U1(i)) return o2(s, i);
    throw new wi(i)
}

function ql(n, i) {
    const s = Du(n, E2[i]);
    return typeof s != "number" ? s : xt(26, s, i)
}

function D2(n) {
    const i = Du(n, b2);
    return typeof i != "number" ? i : xt(27, i, void 0, void 0, void 0, void 0, void 0, void 0, Da(n, wn))
}

function x2(n) {
    const i = Du(n, _2);
    return typeof i != "number" ? i : xt(29, i, void 0, void 0, void 0, void 0, void 0, [ql(n, 1), Da(n, Rn)])
}

function Ag(n) {
    switch (n) {
        case Temporal.Instant:
            return 0;
        case Temporal.Duration:
            return 1;
        case Temporal.PlainDate:
            return 2;
        case Temporal.PlainDateTime:
            return 3;
        case Temporal.PlainMonthDay:
            return 4;
        case Temporal.PlainTime:
            return 5;
        case Temporal.PlainYearMonth:
            return 6;
        case Temporal.ZonedDateTime:
            return 7;
        default:
            return
    }
}

function N2(n) {
    const i = Object.getPrototypeOf(n);
    if (i === null) return;
    if (i === Object.prototype) return Object;
    const s = i.constructor;
    return typeof s != "function" || s === Object || s.prototype === i ? s : i
}

function L2(n, i, s) {
    switch (i) {
        case Object:
            return 1;
        case void 0:
            return 2;
        case Date:
            return 3;
        case Error:
        case EvalError:
        case RangeError:
        case ReferenceError:
        case SyntaxError:
        case TypeError:
        case URIError:
            return 4;
        case Number:
        case Boolean:
        case String:
        case BigInt:
            return 6;
        case ArrayBuffer:
            return 7;
        case Int8Array:
        case Int16Array:
        case Int32Array:
        case Uint8Array:
        case Uint16Array:
        case Uint32Array:
        case Uint8ClampedArray:
        case Float32Array:
        case Float64Array:
            return 8;
        case DataView:
            return 10;
        case Map:
            return 11;
        case Set:
            return 12
    }
    if (i === Promise || n instanceof Promise) return 13;
    if (s & 32 && i === RegExp) return 14;
    if (s & 16 && (i === BigInt64Array || i === BigUint64Array)) return 9;
    if (s & 1 && typeof AggregateError < "u" && (i === AggregateError || n instanceof AggregateError)) return 5;
    if (s & 64 && typeof Temporal < "u" && Ag(i) != null) return 15;
    if (ArrayBuffer.isView(n)) {
        if (n instanceof DataView) return 10;
        if (!(n instanceof BigInt64Array || n instanceof BigUint64Array)) return 8;
        if (s & 16) return 9
    }
    return n instanceof Error ? 4 : wn in n || Rn in n ? 16 : 0
}

function U2(n, i, s, u) {
    return xt(s ? 11 : 10, n, void 0, void 0, void 0, u, void 0, void 0, void 0, void 0, Cu(i))
}

function j2(n) {
    return ql(n, 0)
}

function B2(n, i, s, u, o) {
    return xt(8, n, void 0, void 0, void 0, void 0, {
        k: u,
        v: o
    }, void 0, s, void 0, Cu(i))
}

function H2(n, i, s) {
    const u = T2(i, s);
    return !n.compactArrayBufferViews && !A2(i, s) ? u : {
        buffer: new Uint8Array(u.buffer, u.byteOffset, u.byteLength).slice().buffer,
        byteOffset: 0,
        byteLength: u.byteLength,
        length: u.length
    }
}

function q2(n, i, s) {
    return xt(19, i, e_(s), void 0, void 0, void 0, void 0, void 0, ql(n, 5))
}
async function Y2(n) {
    try {
        return [1, await n]
    } catch (i) {
        return [0, i]
    }
}

function Pm(n) {
    return typeof n == "object" && n !== null && "t" in n && typeof n.t == "number"
}

function G2(n) {
    return n.t !== 4 && n.t !== 32 && n.t !== 33 && n.t !== 34 && typeof n.i == "number"
}

function Im(n, i, s) {
    const u = i;
    for (let o = 0; o < i.length; o++) Re(n, u, o, s)
}

function Wm(n, i, s) {
    const u = i.k,
        o = i.v,
        f = u;
    for (let d = 0; d < u.length; d++) typeof u[d] != "string" && Re(n, f, d, s), Re(n, o, d, s)
}

function Q2(n, i, s) {
    const u = i.k,
        o = i.v;
    for (let f = 0; f < i.k.length; f++) Re(n, u, f, s), Re(n, o, f, s)
}

function Og(n) {
    if (typeof n != "object" || n === null) return !1;
    if (Array.isArray(n)) return !0;
    const i = Object.getPrototypeOf(n);
    return i === Object.prototype || i === null
}

function Rg(n, i, s, u) {
    u.add(i);
    const o = i;
    for (const f of Object.keys(i)) {
        const d = Object.getOwnPropertyDescriptor(i, f);
        if (!d || !("value" in d)) continue;
        const h = d.value;
        typeof h != "object" || h === null || (n.pluginNodes.has(h) ? Re(n, o, f, s) : Og(h) && !u.has(h) && Rg(n, h, s, u))
    }
}

function V2(n, i, s) {
    const u = i.s;
    typeof u != "object" || u === null || (n.pluginNodes.has(u) ? Re(n, i, "s", s) : Og(u) && Rg(n, u, s, new Set))
}

function X2(n, i, s) {
    const u = s + 1;
    switch (i.t) {
        case 9:
        case 7:
        case 35:
        case 28:
        case 30:
        case 29:
            Im(n, i.a, u);
            break;
        case 10:
        case 11:
            Wm(n, i.p, u);
            break;
        case 13:
        case 14:
            i.p && Wm(n, i.p, u);
            break;
        case 8:
            Re(n, i, "f", s), Q2(n, i.e, u);
            break;
        case 31:
            Re(n, i, "f", s), Im(n, i.a, u);
            break;
        case 19:
            Re(n, i, "f", s);
            break;
        case 25:
            V2(n, i, u);
            break;
        case 12:
        case 21:
        case 15:
        case 16:
        case 20:
        case 32:
        case 33:
        case 34:
        case 27:
            Re(n, i, "f", u)
    }
}

function Re(n, i, s, u) {
    const o = i[s];
    if (!Pm(o)) return;
    let f = o,
        d = !1;
    if (f.t === 4) {
        if (n.indexing || n.seen.has(f.i)) return;
        const h = n.defs.get(f.i);
        if (!h) return;
        n.defs.delete(f.i);
        const p = h.holder[h.key];
        if (h.holder[h.key] = f, i[s] = p, !Pm(p)) return;
        f = p, d = !0
    }
    if (G2(f) && (n.indexing ? n.defs.has(f.i) || n.defs.set(f.i, {
            holder: i,
            key: s
        }) : n.seen.add(f.i)), d && n.moving++, n.moving > 0 && u > n.depthLimit) throw new Mu(n.depthLimit);
    X2(n, f, u), d && n.moving--
}

function K2(n, i, s) {
    const u = {
            indexing: !0,
            seen: new Set,
            defs: new Map,
            pluginNodes: i,
            depthLimit: s,
            moving: 0
        },
        o = {
            root: n
        };
    Re(u, o, "root", 0), u.indexing = !1, Re(u, o, "root", 0)
}

function Z2(n) {
    return {
        base: O2(n),
        overlapped: !1,
        pluginNodes: new WeakSet
    }
}

function wg() {}

function Ll(n) {
    for (const i of n) i instanceof Promise && Promise.prototype.then.call(i, void 0, wg)
}
async function k2(n, i, s) {
    m2(s);
    const u = s.length,
        o = new Array(u),
        f = new Array(u),
        d = new Array(u);
    let h = 0;
    try {
        for (; h < u; h++) d[h] = h in s, d[h] && (f[h] = s[h]);
        for (Ll(f), h = 0; h < u; h++) {
            let p;
            d[h] ? (p = ra(n, i, f[h]), o[h] = p instanceof Promise ? await p : p) : o[h] = 0
        }
    } catch (p) {
        throw Cn(p, h)
    }
    return o
}
async function F2(n, i, s, u) {
    return h2(s, u, await k2(n, i, u))
}
async function J2(n, i, s) {
    try {
        return await Mn(n, i, X1(s))
    } catch (u) {
        throw Cn(u, "Symbol.iterator")
    }
}
async function P2(n, i, s) {
    try {
        return await Cg(n, i, s)
    } catch (u) {
        throw Cn(u, "Symbol.asyncIterator")
    }
}
async function Mg(n, i, s) {
    const u = Object.keys(s),
        o = u.length,
        f = new Array(o),
        d = new Array(o),
        h = new Array(o);
    let p = 0;
    try {
        for (; p < o; p++) h[p] = s[u[p]];
        for (Ll(h), p = 0; p < o; p++) {
            f[p] = Ri(u[p]);
            const m = ra(n, i, h[p]);
            d[p] = m instanceof Promise ? await m : m
        }
    } catch (m) {
        throw Cn(m, u[p])
    }
    return wn in s && (f.push(Da(n.base, wn)), d.push(Zm(28, D2(n.base), await J2(n, i, s)))), Rn in s && (f.push(Da(n.base, Rn)), d.push(Zm(30, x2(n.base), await P2(n, i, s)))), Rl in s && (f.push(Da(n.base, Rl)), d.push(_g(s[Rl]))), Ol in s && (f.push(Da(n.base, Ol)), d.push(s[Ol] ? Sg : bg)), {
        k: f,
        v: d
    }
}
async function fo(n, i, s, u, o) {
    return U2(s, u, o, await Mg(n, i, u))
}
async function I2(n, i, s, u) {
    try {
        const o = ra(n, i, u.valueOf());
        return y2(s, o instanceof Promise ? await o : o)
    } catch (o) {
        throw Cn(o, "valueOf")
    }
}
async function ho(n, i, s, u, o) {
    const f = H2(n.base, o, s === 20);
    try {
        return p2(s, u, o, f, await Mn(n, i, f.buffer))
    } catch (d) {
        throw Cn(d, "buffer")
    }
}
async function $m(n, i, s, u, o) {
    const f = a_(o, n.base.features, s === 14);
    return g2(s, u, o, f ? await Mg(n, i, f) : void 0)
}
async function W2(n, i, s, u) {
    const o = j2(n.base),
        f = [...u.entries()],
        d = new Array(f.length),
        h = new Array(f.length),
        p = new Array(f.length),
        m = new Array(f.length);
    for (let g = 0; g < f.length; g++) p[g] = f[g][0], m[g] = f[g][1];
    Ll(p), Ll(m);
    let v = 0;
    try {
        for (let g; v < f.length; v++) g = ra(n, i, p[v]), d[v] = g instanceof Promise ? await g : g, g = ra(n, i, m[v]), h[v] = g instanceof Promise ? await g : g
    } catch (g) {
        throw Cn(g, v, v in d ? "value" : "key")
    }
    return B2(s, u, o, d, h)
}
async function $2(n, i, s, u) {
    const o = [...u.keys()],
        f = new Array(o.length);
    Ll(o);
    let d = 0;
    try {
        for (let h; d < o.length; d++) h = ra(n, i, o[d]), f[d] = h instanceof Promise ? await h : h
    } catch (h) {
        throw Cn(h, d)
    }
    return v2(s, u, f)
}

function tp(n, i) {
    return i.then(s => {
        n.add(s)
    }, wg), i
}
async function zg(n, i, s, u, o) {
    if (o)
        for (let f = 0, d = o.length; f < d; f++) {
            const h = o[f];
            if (h.parse.async && h.test(u)) {
                const p = await h.parse.async(u, {
                    parse: m => tp(n.pluginNodes, Mn(n, i, m)),
                    parseStreamSource(m) {
                        if (i >= n.base.depthLimit) throw new Mu(n.base.depthLimit);
                        return tp(n.pluginNodes, Cg(n, i + 1, m))
                    }
                }, {
                    id: s
                });
                return d2(s, h.tag, p)
            }
        }
}
async function tE(n, i, s, u) {
    const [o, f] = await Y2(u);
    return xt(12, s, o, void 0, void 0, void 0, void 0, void 0, await Mn(n, i, f))
}

function eE(n, i, s, u, o) {
    const f = [];
    let d = 0,
        h = !1,
        p = !1;
    const m = _ => {
            if (!p) {
                p = !0;
                try {
                    b(_)
                } catch {}
                o(_)
            }
        },
        v = _ => (A, E) => {
            if (p) return;
            this.base.marked.add(i), d > 0 && (this.overlapped = !0);
            const C = f.push(void 0) - 1;
            d++, _ !== 32 && (h = !0), Mn(this, n, A).then(x => {
                if (!p && (f[C] = Co(_, i, x), d--, E ? .(), h && d === 0)) {
                    p = !0;
                    try {
                        b()
                    } catch (B) {
                        o(B);
                        return
                    }
                    u(f)
                }
            }, m)
        },
        g = {
            next: v(32),
            throw: v(33),
            return: v(34)
        },
        b = ug(s) ? s.pump(g) : s.on(g)
}
async function nE(n, i, s, u) {
    return Eg(s, ql(n.base, 4), await new Promise(eE.bind(n, i, s, u)))
}
async function Cg(n, i, s) {
    const u = Tg(n.base, {}),
        o = ql(n.base, 4),
        f = s[Rn](),
        d = [];
    for (;;) {
        let h;
        n.base.marked.add(u);
        try {
            h = await f.next()
        } catch (m) {
            d.push(Co(33, u, await Mn(n, i, m)));
            break
        }
        let p;
        try {
            p = await Mn(n, i, h.value)
        } catch (m) {
            throw Promise.resolve().then(() => f.return ? .()).catch(() => {}), m
        }
        if (d.push(Co(h.done ? 34 : 32, u, p)), h.done) break
    }
    return Eg(u, o, d)
}
async function aE(n, i, s, u) {
    const o = u.v.length,
        f = new Array(o);
    let d = 0;
    try {
        for (let h; d < o; d++) h = ra(n, i, u.v[d]), f[d] = h instanceof Promise ? await h : h
    } catch (h) {
        throw Cn(h, d)
    }
    return S2(s, f, u.t, u.d)
}
async function iE(n, i, s, u) {
    if (Array.isArray(u)) return F2(n, i, s, u);
    if (_u(u)) return nE(n, i, s, u);
    if (lg(u)) return aE(n, i, s, u);
    const o = N2(u);
    if (o === W1) return Mn(n, i, u.replacement);
    const f = await zg(n, i, s, u, R2(n.base, u, o));
    if (f) return f;
    if (o === Object) return fo(n, i, s, u, !1);
    switch (L2(u, o, n.base.features)) {
        case 2:
            return fo(n, i, s, u, !0);
        case 3:
            return l2(s, u);
        case 4:
            return $m(n, i, 13, s, u);
        case 5:
            return $m(n, i, 14, s, u);
        case 6:
            return I2(n, i, s, u);
        case 7:
            return q2(n.base, s, u);
        case 8:
            return ho(n, i, 15, s, u);
        case 9:
            return ho(n, i, 16, s, u);
        case 10:
            return ho(n, i, 20, s, u);
        case 11:
            return W2(n, i, s, u);
        case 12:
            return $2(n, i, s, u);
        case 13:
            return tE(n, i, s, u);
        case 14:
            return c2(s, u);
        case 15:
            return s2(s, Ag(o), o, u);
        case 16:
            return fo(n, i, s, u, !!o);
        default:
            throw new wi(u)
    }
}
async function lE(n, i, s) {
    const u = tf(n.base, s);
    if (typeof u != "number") return u;
    const o = await zg(n, i, u, s, n.base.plugins);
    if (o) return o;
    throw new wi(s)
}

function ra(n, i, s) {
    if (i >= n.base.depthLimit) throw new Mu(n.base.depthLimit);
    switch (typeof s) {
        case "boolean":
            return s ? Sg : bg;
        case "undefined":
            return F_;
        case "string":
            return _g(s);
        case "number":
            return t2(s);
        case "bigint":
            return e2(s);
        case "object":
            if (s) {
                const u = tf(n.base, s);
                return typeof u == "number" ? iE(n, i + 1, u, s) : u
            }
            return J_;
        case "symbol":
            return Da(n.base, s);
        case "function":
            return lE(n, i, s);
        default:
            throw new wi(s)
    }
}
async function Mn(n, i, s) {
    return await ra(n, i, s)
}
async function sE(n, i) {
    const s = n.base.refs,
        u = s.size;
    try {
        const o = await Mn(n, 0, i);
        return n.overlapped && n.base.sharedRefs > 0 && K2(o, n.pluginNodes, n.base.depthLimit), o
    } catch (o) {
        throw M2(s, u), o instanceof Mo ? o : new Mo(o)
    }
}
async function uE(n, i = {}) {
    const s = og(i.plugins),
        u = Z2({
            compactArrayBufferViews: i.compactArrayBufferViews,
            depthLimit: i.depthLimit,
            plugins: s,
            disabledFeatures: i.disabledFeatures
        });
    return {
        t: await sE(u, n),
        f: u.base.features,
        m: Array.from(u.base.marked)
    }
}

function rE(n) {
    return {
        tag: "$TSR/t/" + n.key,
        test: n.test,
        parse: {
            sync(i, s) {
                return {
                    v: s.parse(n.toSerializable(i))
                }
            },
            async async (i, s) {
                return {
                    v: await s.parse(n.toSerializable(i))
                }
            },
            stream(i, s) {
                return {
                    v: s.parse(n.toSerializable(i))
                }
            }
        },
        serialize: void 0,
        deserialize(i, s) {
            return n.fromSerializable(s.deserialize(i.v))
        }
    }
}
const cE = {
    tag: "$TSR/Error",
    test(n) {
        return n instanceof Error
    },
    parse: {
        sync(n, i) {
            return {
                message: i.parse(n.message)
            }
        },
        async async (n, i) {
            return {
                message: await i.parse(n.message)
            }
        },
        stream(n, i) {
            return {
                message: i.parse(n.message)
            }
        }
    },
    serialize(n, i) {
        return "new Error(" + i.serialize(n.message) + ")"
    },
    deserialize(n, i) {
        return new Error(i.deserialize(n.message))
    }
};
var oE = class {
    constructor(n, i) {
        this.stream = n, this.hint = i ? .hint ? ? "binary"
    }
};

function Dg(n) {
    const i = [];
    for (let s = 0; s < n.length; s += 32768) i.push(String.fromCharCode.apply(null, n.subarray(s, s + 32768)));
    return btoa(i.join(""))
}

function xg(n) {
    const i = atob(n),
        s = new Uint8Array(i.length);
    for (let u = 0; u < i.length; u++) s[u] = i.charCodeAt(u);
    return s
}
const fE = new TextDecoder("utf-8", {
    fatal: !0,
    ignoreBOM: !0
});

function dE(n) {
    try {
        return "t" + fE.decode(n)
    } catch {
        return "b" + Dg(n)
    }
}
const hE = new TextEncoder;

function yE(n) {
    const i = n.slice(1);
    return n[0] === "t" ? hE.encode(i) : xg(i)
}

function mE(n, i, s) {
    s ? .throwIfAborted();
    const u = F1(),
        o = n.getReader();
    let f = !0;
    const d = () => {
            f = !1, s ? .removeEventListener("abort", p), o.releaseLock()
        },
        h = m => f ? (o.cancel(m).catch(() => {}), d(), !0) : !1,
        p = () => {
            h(s.reason) && u.throw(s.reason)
        };
    return s ? .addEventListener("abort", p), (async () => {
        try {
            for (; f;) {
                const {
                    done: m,
                    value: v
                } = await o.read();
                if (!f) return;
                if (m) {
                    d(), u.return(void 0);
                    return
                }
                u.next(i(v))
            }
        } catch (m) {
            h(m) && u.throw(m)
        }
    })(), [u, h]
}

function pE(n, i) {
    let s, u = !1;
    return new ReadableStream({
        start(o) {
            const f = n.on({
                next(d) {
                    if (!u) try {
                        o.enqueue(i(d))
                    } catch (h) {
                        u = !0;
                        const p = s;
                        s = void 0, p ? .(), o.error(h)
                    }
                },
                throw (d) {
                    u || (u = !0, s = void 0, o.error(d))
                },
                return () {
                    u || (u = !0, s = void 0, o.close())
                }
            });
            u ? f() : s = f
        },
        cancel() {
            const o = s;
            s = void 0, o ? .()
        }
    })
}

function Ng(n) {
    return {
        tag: "tss/RawStream",
        test: i => i instanceof oE,
        parse: {
            async: async (i, s) => {
                const u = await s.parse(i.hint === "text"),
                    [o] = mE(i.stream, i.hint === "text" ? dE : Dg, n);
                return {
                    text: u,
                    stream: await s.parse(o)
                }
            }
        },
        serialize: void 0,
        deserialize: void 0
    }
}
const gE = Ng(),
    vE = {
        tag: "tss/RawStream",
        test: () => !1,
        parse: {},
        serialize: void 0,
        deserialize(n, i) {
            return pE(i.deserialize(n.stream), i.deserialize(n.text) ? yE : xg)
        }
    },
    ep = new WeakSet;

function yo(n, i, s) {
    if (typeof n == "object" && n !== null) {
        if (ep.has(n)) throw new Wp(i, s);
        ep.add(n)
    }
    return n
}
const _n = {},
    Do = n => new ReadableStream({
        start(i) {
            n.on({
                next(s) {
                    try {
                        i.enqueue(s)
                    } catch {}
                },
                throw (s) {
                    i.error(s)
                },
                return () {
                    try {
                        i.close()
                    } catch {}
                }
            })
        }
    }),
    SE = {
        tag: "seroval-plugins/web/ReadableStreamFactory",
        test(n) {
            return n === _n
        },
        parse: {
            sync() {
                return _n
            },
            async async () {
                return await Promise.resolve(_n)
            },
            stream() {
                return _n
            }
        },
        serialize() {
            return Do.toString()
        },
        deserialize() {
            return _n
        },
        binary: {
            serialize() {
                return _n
            },
            deserialize() {
                return _n
            }
        }
    };

function mo(n) {
    return {
        [Symbol.asyncIterator]() {
            const i = n.getReader();
            let s = !0,
                u = !1;
            const o = () => {
                try {
                    i.releaseLock()
                } catch {}
            };
            return {
                async next() {
                    if (!s) return {
                        done: !0,
                        value: void 0
                    };
                    u = !0;
                    let f;
                    try {
                        f = await i.read()
                    } catch (d) {
                        if (u = !1, o(), !s) return {
                            done: !0,
                            value: void 0
                        };
                        throw s = !1, d
                    }
                    return u = !1, !s || f.done ? (s = !1, o(), {
                        done: !0,
                        value: void 0
                    }) : f
                },
                return (f) {
                    if (s) {
                        s = !1;
                        try {
                            i.cancel(f).catch(() => {})
                        } catch {}
                        u || o()
                    }
                    return Promise.resolve({
                        done: !0,
                        value: void 0
                    })
                }
            }
        }
    }
}
const bE = {
    tag: "seroval/plugins/web/ReadableStream",
    extends: [SE],
    skipPlainObjects: !0,
    test(n) {
        return typeof ReadableStream > "u" ? !1 : n instanceof ReadableStream
    },
    parse: {
        async async (n, i) {
            return {
                factory: await i.parse(_n),
                stream: await i.parseStreamSource(mo(n))
            }
        },
        stream(n, i) {
            return {
                factory: i.parse(_n),
                stream: i.parseStreamSource(mo(n))
            }
        }
    },
    serialize(n, i) {
        return "(" + i.serialize(n.factory) + ")(" + i.serialize(n.stream) + ")"
    },
    validate: {
        stream: _u
    },
    deserialize(n, i) {
        const s = i.deserialize(n.stream);
        return Do(yo(s, "seroval/plugins/web/ReadableStream", "stream"))
    },
    binary: {
        serialize(n, i) {
            return {
                stream: i.streamSource(mo(n))
            }
        },
        validate: {
            stream: _u
        },
        deserialize(n) {
            return Do(yo(yo(n, "seroval/plugins/web/ReadableStream", "stream").stream, "seroval/plugins/web/ReadableStream", "stream"))
        }
    }
};

function Lg(n) {
    return [cE, n ? Ng(n) : gE, bE]
}
const _E = Lg();
[..._E];

function EE(n) {
    return {
        tag: "tss/RawStream",
        test: () => !1,
        parse: {},
        serialize: void 0,
        deserialize(i, s) {
            return n(s.deserialize(i.streamId))
        }
    }
}

function TE(n) {
    return [...Ap() ? .serializationAdapters ? .map(rE) ? ? [], ...n]
}

function Ug(n) {
    return TE(Lg(n))
}
var np = new TextDecoder,
    Pe = new Uint8Array,
    AE = new ByteLengthQueuingStrategy({
        highWaterMark: 0
    });

function OE(n) {
    const i = n.getReader(),
        s = new Map;
    let u = 0,
        o, f;
    const d = () => {
            o ? .(), o = void 0
        },
        h = (g, b) => {
            const _ = g[1];
            g[1] = !1, _ && (b === 1 ? _.close() : _.error(b[0]))
        },
        p = new ReadableStream({
            start(g) {
                f = g
            },
            pull: d,
            cancel(g) {
                const b = [g === void 0 ? new Error("Framed response cancelled") : g];
                u = b, d(), i.cancel(g).catch(() => {});
                for (const _ of s.values()) h(_, b)
            }
        });

    function m(g) {
        const b = s.get(g);
        if (b) return b;
        if (s.size >= 1024) throw new Error("Too many raw streams");
        let _;
        const A = [new ReadableStream({
            start(E) {
                _ = E
            },
            cancel() {
                A[1] !== !1 && (A[1] = null)
            }
        }, AE), _];
        return s.set(g, A), u !== 0 && h(A, u), A
    }

    function v(g) {
        if (g === 0 || g >>> 0 !== g) throw new RangeError("Invalid raw stream ID");
        return m(g)[0]
    }
    return (async () => {
        let g = Pe,
            b = 0;
        async function _() {
            for (; b === g.byteLength;) {
                g = Pe, b = 0;
                const E = await i.read();
                if (u !== 0 || E.done) return !1;
                g = E.value
            }
            return !0
        }
        async function A(E, C) {
            if (E === 0) return Pe;
            if (!await _()) {
                if (C) return;
                throw new Error("Incomplete frame")
            }
            if (g.byteLength - b >= E) {
                const H = g.subarray(b, b + E);
                return b += E, b === g.byteLength && (g = Pe, b = 0), H
            }
            const x = new Uint8Array(E);
            let B = 0;
            for (; B < E;) {
                if (!await _()) throw new Error("Incomplete frame");
                const H = Math.min(E - B, g.byteLength - b);
                x.set(g.subarray(b, b + H), B), b += H, B += H
            }
            return b === g.byteLength && (g = Pe, b = 0), x
        }
        try {
            for (; u === 0;) {
                let E = await A(9, !0);
                if (u !== 0) return;
                if (!E) {
                    for (const $ of s.values())
                        if ($[1]) throw new Error("Incomplete raw stream");
                    u = 1, f.close();
                    return
                }
                const C = E[0],
                    x = (E[1] << 24 | E[2] << 16 | E[3] << 8 | E[4]) >>> 0,
                    B = (E[5] << 24 | E[6] << 16 | E[7] << 8 | E[8]) >>> 0;
                if (E = Pe, C > 3 || C === 0 != (x === 0) || B > 16777216 || C === 2 && B !== 0) throw new Error("Invalid frame");
                const H = C === 0 ? void 0 : m(x);
                if (H ? .[1] === !1) throw new Error("Raw stream already ended");
                let K = await A(B);
                if (u !== 0) return;
                if (!H) {
                    const $ = np.decode(K);
                    for (K = Pe, f.enqueue($); u === 0 && f.desiredSize <= 0;) await new Promise(Q => {
                        o = Q
                    });
                    continue
                }
                if (C === 1) {
                    const $ = H[1];
                    if ($) {
                        if (-$.desiredSize > 134217728) {
                            $.error(new Error(`Raw stream ${x} has too many unread bytes`)), H[1] = null, K = Pe;
                            continue
                        }
                        const Q = K.byteLength * 4 < K.buffer.byteLength ? K.slice() : K;
                        K = Pe, $.enqueue(Q)
                    }
                } else h(H, C === 2 ? 1 : [new Error(np.decode(K))])
            }
        } catch (E) {
            if (u === 0) {
                const C = [E];
                u = C, i.cancel(E).catch(() => {}), f.error(E);
                for (const x of s.values()) h(x, C)
            }
        } finally {
            g = Pe, i.releaseLock()
        }
    })(), [p, v]
}
const Ie = Symbol.for("TSR_DEFERRED_PROMISE");

function RE(n, i) {
    const s = n;
    return s[Ie] || (s[Ie] = {
        status: "pending"
    }, s.then(u => {
        s[Ie].status = "success", s[Ie].data = u
    }).catch(u => {
        s[Ie].status = "error", s[Ie].error = {
            data: jb(u),
            __isServerError: !0
        }
    })), s
}
const wE = "Error preloading route! ☝️";

function jg(n, i) {
    if (n) return typeof n == "string" ? n : n[i]
}

function ME(n) {
    return n ? .scriptFormat ? ? "module"
}

function zE(n, i, s) {
    const u = CE(i),
        o = jg(s, "script") ? ? u.crossOrigin;
    return { ...ME(n) === "iife" ? {
            rel: "preload",
            as: "script"
        } : {
            rel: "modulepreload"
        },
        href: u.href,
        ...o ? {
            crossOrigin: o
        } : {}
    }
}

function CE(n) {
    return typeof n == "string" ? {
        href: n,
        crossOrigin: void 0
    } : n
}

function ru(n, i) {
    if (i.length === 0) return;
    if (i.length === 1) {
        n.push(i[0]);
        return
    }
    const s = new Set;
    for (const u of i) {
        const o = JSON.stringify(u);
        s.has(o) || (s.add(o), n.push(u))
    }
}

function DE(n) {
    return typeof n == "string" ? {
        href: n,
        crossOrigin: void 0
    } : n
}

function xE(n, i, s, u) {
    const o = Vp(n),
        f = [],
        d = [];
    for (const h of o)
        for (const p of Array.isArray(h.scripts) ? h.scripts : []) {
            if (!p) continue;
            const {
                children: m,
                ...v
            } = p;
            f.push({
                tag: "script",
                attrs: { ...v,
                    ...u,
                    nonce: s
                },
                children: m
            })
        }
    if (i)
        for (const h of o)
            for (const p of i.routes[h.routeId] ? .scripts ? ? []) d.push({
                tag: "script",
                attrs: { ...p.attrs,
                    nonce: s
                },
                children: p.children
            });
    return [f, d]
}

function NE([n, i], s) {
    return [...n, ...i]
}
var Bg = class {
        get to() {
            return this._to
        }
        get id() {
            return this._id
        }
        get path() {
            return this._path
        }
        get fullPath() {
            return this._fullPath
        }
        constructor(n) {
            if (this.init = i => {
                    this.originalIndex = i, this._branch = void 0;
                    const s = this.options,
                        u = !s ? .path && !s ? .id;
                    this.parentRoute = this.options.getParentRoute ? .(), u ? this._path = Oi : this.parentRoute || zl();
                    let o = u ? Oi : s ? .path;
                    o && o !== "/" && (o = Dp(o));
                    const f = s ? .id || o,
                        d = u ? Oi : Ai((this.parentRoute.id === "__root__" ? "" : this.parentRoute.id) + "/" + (f ? ? ""));
                    o === "__root__" && (o = "/");
                    const h = d === "__root__" ? "/" : o === void 0 ? this.parentRoute.fullPath : Ai(this.parentRoute.fullPath + "/" + o);
                    this._path = o, this._id = d, this._fullPath = h, this._to = We(h)
                }, this.addChildren = i => this._addFileChildren(i), this._addFileChildren = i => (Array.isArray(i) && (this.children = i), typeof i == "object" && i !== null && (this.children = Object.values(i)), this), this._addFileTypes = () => this, this.updateLoader = i => (Object.assign(this.options, i), this), this.update = i => (Object.assign(this.options, i), this), this.lazy = i => (this.lazyFn = i, this), this.redirect = i => Op({
                    from: this.fullPath,
                    ...i
                }), this.options = n || {}, this.isRoot = !n ? .getParentRoute, n ? .id && n ? .path) throw new Error("Route cannot have both an 'id' and a 'path' option.")
        }
    },
    LE = class extends Bg {
        constructor(n) {
            super(n)
        }
    };
var Ul;

function xo(n, i, s) {
    try {
        return k_(n, i)
    } catch (u) {
        throw qg(s), u
    }
}
async function Hg(n) {
    n.length > 0 && (await Promise.allSettled(n), n.length = 0)
}

function qg(n) {
    for (const i of n) i.catch(() => {});
    n.length = 0
}
var UE = Object.prototype.hasOwnProperty;

function Yg(n) {
    for (const i in n)
        if (UE.call(n, i)) return !0;
    return !1
}
async function jE(n, i, s) {
    Ul || (Ul = Ug());
    const u = i[0],
        o = u.fetch ? ? s,
        f = u.data instanceof FormData,
        d = new Headers(u.headers);
    if (d.set("x-tsr-serverFn", "true"), f || d.set("accept", `${JS}, application/x-ndjson, application/json`), u.method === "GET") {
        if (f) throw new Error("FormData is not supported with GET requests");
        const p = await Gg(u);
        if (p !== void 0) {
            const m = Hp({
                payload: p
            });
            n.includes("?") ? n += `&${m}` : n += `?${m}`
        }
    }
    let h;
    return u.method === "POST" && (h = await BE(u), typeof h == "string" && d.set("content-type", "application/json")), HE(() => o(n, {
        method: u.method,
        headers: d,
        signal: u.signal,
        body: h
    }))
}
async function Gg(n) {
    let i;
    return n.data !== void 0 && (i = {
        data: n.data
    }), n.context && Yg(n.context) && ((i ? ? = {}).context = n.context), i ? Qg(i, n.signal) : void 0
}
async function Qg(n, i) {
    i ? .throwIfAborted();
    let s;
    try {
        s = await uE(n, {
            plugins: i ? Ug(i) : Ul
        })
    } finally {
        i ? .throwIfAborted()
    }
    return JSON.stringify(s)
}
async function BE(n) {
    if (n.data instanceof FormData) {
        let i;
        return n.context && Yg(n.context) && (i = await Qg(n.context, n.signal)), i !== void 0 && n.data.set(FS, i), n.data
    }
    return Gg(n)
}
async function HE(n) {
    let i;
    try {
        i = await n()
    } catch (u) {
        if (u instanceof Response) i = u;
        else throw u
    }
    if (i.headers.get("x-tss-raw") === "true") return i;
    const s = i.headers.get("content-type");
    if (s || zl(), i.headers.get("x-tss-serialized")) {
        let u;
        if (s.includes("application/x-tss-framed")) {
            const o = /;\s*v=(\d+)/.exec(s) ? .[1];
            if (o && +o != 1) throw new Error(`Unsupported framed protocol version ${o}`);
            if (!i.body) throw new Error("No response body for framed response");
            const [f, d] = OE(i.body);
            u = await qE(f, [EE(d), ...Ul])
        } else if (s.includes("application/json")) {
            const o = await i.json(),
                f = [];
            u = xo(o, {
                plugins: Ul
            }, f), await Hg(f)
        }
        if (u || zl(), u instanceof Error) throw u;
        return u
    }
    if (s.includes("application/json")) {
        const u = await i.json(),
            o = PS(u);
        if (o) throw o;
        if (Na(u)) throw u;
        return u
    }
    if (!i.ok) throw new Error(await i.text());
    return i
}
async function qE(n, i) {
    const s = n.getReader(),
        u = {
            refs: new Map,
            plugins: i
        },
        o = h => {
            s.cancel(h).catch(() => {})
        };
    let f;
    const d = [];
    try {
        const h = await s.read();
        if (h.done) throw new Error("Stream ended before first object");
        f = xo(JSON.parse(h.value), u, d)
    } catch (h) {
        throw o(h), s.releaseLock(), h
    }
    return (async () => {
        const h = [];
        try {
            for (;;) {
                const p = await s.read();
                if (p.done) return;
                xo(JSON.parse(p.value), u, h), qg(h)
            }
        } catch (p) {
            o(p), console.error("Stream processing error:", p)
        } finally {
            s.releaseLock()
        }
    })(), await Hg(d), f
}

function YE(n) {
    const i = "/_serverFn/" + n;
    return Object.assign((...o) => {
        const f = Ap() ? .serverFns ? .fetch;
        return jE(i, o, f ? ? fetch)
    }, {
        url: i,
        serverFnMeta: {
            id: n
        },
        [Eo]: !0
    })
}
var GE = {
        key: "$TSS/serverfn",
        test: n => typeof n != "function" || !(Eo in n) ? !1 : !!n[Eo],
        toSerializable: ({
            serverFnMeta: n
        }) => ({
            functionId: n.id
        }),
        fromSerializable: ({
            functionId: n
        }) => YE(n)
    },
    Eu = ut.use,
    Vg = ut.useLayoutEffect;

function QE({
    promise: n
}) {
    if (Eu) return Eu(n);
    const i = RE(n);
    if (i[Ie].status === "pending") throw i;
    if (i[Ie].status === "error") throw i[Ie].error;
    return i[Ie].data
}

function VE(n) {
    const i = Z.jsx(XE, { ...n
    });
    return n.fallback ? Z.jsx(ut.Suspense, {
        fallback: n.fallback,
        children: i
    }) : i
}

function XE(n) {
    const i = QE(n);
    return n.children(i)
}
var ef = class extends ut.Component {
    constructor(...n) {
        super(...n), this.state = {
            error: 0
        }, this.reset = () => {
            this.setState({
                error: 0
            })
        }
    }
    static getDerivedStateFromProps(n, i) {
        const s = n.getResetKey();
        return i.error && i.resetKey !== s ? {
            resetKey: s,
            error: 0
        } : {
            resetKey: s
        }
    }
    static getDerivedStateFromError(n) {
        return {
            error: [n]
        }
    }
    componentDidCatch(n, i) {
        this.props.onCatch ? .(n, i)
    }
    render() {
        const n = this.state.error;
        return n ? ut.createElement(this.props.errorComponent ? ? KE, {
            error: n[0],
            reset: this.reset
        }) : this.props.children
    }
};

function KE({
    error: n
}) {
    const [i, s] = ut.useState(!1);
    return Z.jsxs("div", {
        style: {
            padding: ".5rem",
            maxWidth: "100%"
        },
        children: [Z.jsxs("div", {
            style: {
                display: "flex",
                alignItems: "center",
                gap: ".5rem"
            },
            children: [Z.jsx("strong", {
                style: {
                    fontSize: "1rem"
                },
                children: "Something went wrong!"
            }), Z.jsx("button", {
                style: {
                    appearance: "none",
                    fontSize: ".6em",
                    border: "1px solid currentColor",
                    padding: ".1rem .2rem",
                    fontWeight: "bold",
                    borderRadius: ".25rem"
                },
                onClick: () => s(u => !u),
                children: i ? "Hide Error" : "Show Error"
            })]
        }), Z.jsx("div", {
            style: {
                height: ".25rem"
            }
        }), i ? Z.jsx("div", {
            children: Z.jsx("pre", {
                style: {
                    fontSize: ".7em",
                    border: "1px solid red",
                    borderRadius: ".25rem",
                    padding: ".3rem",
                    color: "red",
                    overflow: "auto"
                },
                children: n ? .message ? Z.jsx("code", {
                    children: n.message
                }) : null
            })
        }) : null]
    })
}
var ap = () => !0,
    ZE = () => !1;

function kE({
    children: n,
    fallback: i = null
}) {
    return Z.jsx(Ou.Fragment, {
        children: nf() ? n : i
    })
}

function nf(n = !0) {
    return Ou.useSyncExternalStore(FE, ap, n ? ZE : ap)
}

function FE() {
    return () => {}
}
var Xg = ut.createContext(null);

function re(n) {
    return ut.useContext(Xg)
}
var af = ut.createContext(void 0),
    JE = ut.createContext(void 0);

function PE({
    update: n,
    notify: i,
    unwatched: s
}) {
    return {
        link: u,
        unlink: o,
        propagate: f,
        checkDirty: d,
        shallowPropagate: h
    };

    function u(m, v, g) {
        const b = v.depsTail;
        if (b !== void 0 && b.dep === m) return;
        const _ = b !== void 0 ? b.nextDep : v.deps;
        if (_ !== void 0 && _.dep === m) {
            _.version = g, v.depsTail = _;
            return
        }
        const A = m.subsTail;
        if (A !== void 0 && A.version === g && A.sub === v) return;
        const E = v.depsTail = m.subsTail = {
            version: g,
            dep: m,
            sub: v,
            prevDep: b,
            nextDep: _,
            prevSub: A,
            nextSub: void 0
        };
        _ !== void 0 && (_.prevDep = E), b !== void 0 ? b.nextDep = E : v.deps = E, A !== void 0 ? A.nextSub = E : m.subs = E
    }

    function o(m, v = m.sub) {
        const g = m.dep,
            b = m.prevDep,
            _ = m.nextDep,
            A = m.nextSub,
            E = m.prevSub;
        return _ !== void 0 ? _.prevDep = b : v.depsTail = b, b !== void 0 ? b.nextDep = _ : v.deps = _, A !== void 0 ? A.prevSub = E : g.subsTail = E, E !== void 0 ? E.nextSub = A : (g.subs = A) === void 0 && s(g), _
    }

    function f(m) {
        let v = m.nextSub,
            g;
        t: do {
            const b = m.sub;
            let _ = b.flags;
            if (_ & 60 ? _ & 12 ? _ & 4 ? !(_ & 48) && p(m, b) ? (b.flags = _ | 40, _ &= 1) : _ = 0 : b.flags = _ & -9 | 32 : _ = 0 : b.flags = _ | 32, _ & 2 && i(b), _ & 1) {
                const A = b.subs;
                if (A !== void 0) {
                    const E = (m = A).nextSub;
                    E !== void 0 && (g = {
                        value: v,
                        prev: g
                    }, v = E);
                    continue
                }
            }
            if ((m = v) !== void 0) {
                v = m.nextSub;
                continue
            }
            for (; g !== void 0;)
                if (m = g.value, g = g.prev, m !== void 0) {
                    v = m.nextSub;
                    continue t
                }
            break
        } while (!0)
    }

    function d(m, v) {
        let g, b = 0,
            _ = !1;
        t: do {
            const A = m.dep,
                E = A.flags;
            if (v.flags & 16) _ = !0;
            else if ((E & 17) === 17) {
                if (n(A)) {
                    const C = A.subs;
                    C.nextSub !== void 0 && h(C), _ = !0
                }
            } else if ((E & 33) === 33) {
                (m.nextSub !== void 0 || m.prevSub !== void 0) && (g = {
                    value: m,
                    prev: g
                }), m = A.deps, v = A, ++b;
                continue
            }
            if (!_) {
                const C = m.nextDep;
                if (C !== void 0) {
                    m = C;
                    continue
                }
            }
            for (; b--;) {
                const C = v.subs,
                    x = C.nextSub !== void 0;
                if (x ? (m = g.value, g = g.prev) : m = C, _) {
                    if (n(v)) {
                        x && h(C), v = m.sub;
                        continue
                    }
                    _ = !1
                } else v.flags &= -33;
                v = m.sub;
                const B = m.nextDep;
                if (B !== void 0) {
                    m = B;
                    continue t
                }
            }
            return _
        } while (!0)
    }

    function h(m) {
        do {
            const v = m.sub,
                g = v.flags;
            (g & 48) === 32 && (v.flags = g | 16, (g & 6) === 2 && i(v))
        } while ((m = m.nextSub) !== void 0)
    }

    function p(m, v) {
        let g = v.depsTail;
        for (; g !== void 0;) {
            if (g === m) return !0;
            g = g.prevDep
        }
        return !1
    }
}

function IE(n, i, s) {
    const u = typeof n == "object",
        o = u ? n : void 0;
    return {
        next: (u ? n.next : n) ? .bind(o),
        error: (u ? n.error : i) ? .bind(o),
        complete: (u ? n.complete : s) ? .bind(o)
    }
}
const No = [];
let pu = 0;
const {
    link: ip,
    unlink: WE,
    propagate: $E,
    checkDirty: Kg,
    shallowPropagate: lp
} = PE({
    update(n) {
        return n._update()
    },
    notify(n) {
        No[Lo++] = n, n.flags &= -3
    },
    unwatched(n) {
        n.depsTail !== void 0 && (n.depsTail = void 0, n.flags = 17, Tu(n))
    }
});
let cu = 0,
    Lo = 0,
    Ge, Uo = 0;

function tT(n) {
    try {
        ++Uo, n()
    } finally {
        --Uo || Zg()
    }
}

function Tu(n) {
    const i = n.depsTail;
    let s = i !== void 0 ? i.nextDep : n.deps;
    for (; s !== void 0;) s = WE(s, n)
}

function Zg() {
    if (!(Uo > 0)) {
        for (; cu < Lo;) {
            const n = No[cu];
            No[cu++] = void 0, n.notify()
        }
        cu = 0, Lo = 0
    }
}

function sp(n, i) {
    const s = typeof n == "function",
        u = n,
        o = {
            _snapshot: s ? void 0 : n,
            subs: void 0,
            subsTail: void 0,
            deps: void 0,
            depsTail: void 0,
            flags: s ? 0 : 1,
            get() {
                return Ge !== void 0 && ip(o, Ge, pu), o._snapshot
            },
            subscribe(f) {
                const d = IE(f),
                    h = {
                        current: !1
                    },
                    p = eT(() => {
                        o.get(), h.current ? (Ge = void 0, d.next ? .(o._snapshot)) : h.current = !0
                    });
                return {
                    unsubscribe: () => {
                        p.stop()
                    }
                }
            },
            _update(f) {
                const d = Ge,
                    h = i ? .compare ? ? Object.is;
                if (s) Ge = o, ++pu, o.depsTail = void 0;
                else if (f === void 0) return !1;
                s && (o.flags = 5);
                try {
                    const p = o._snapshot,
                        m = typeof f == "function" ? f(p) : f === void 0 && s ? u(p) : f;
                    return p === void 0 || !h(p, m) ? (o._snapshot = m, !0) : !1
                } finally {
                    Ge = d, s && (o.flags &= -5), Tu(o)
                }
            }
        };
    return s ? (o.flags = 17, o.get = function() {
        const f = o.flags;
        if (f & 16 || f & 32 && Kg(o.deps, o)) {
            if (o._update()) {
                const d = o.subs;
                d !== void 0 && lp(d)
            }
        } else f & 32 && (o.flags = f & -33);
        return Ge !== void 0 && ip(o, Ge, pu), o._snapshot
    }) : o.set = function(f) {
        if (o._update(f)) {
            const d = o.subs;
            d !== void 0 && ($E(d), lp(d), Zg())
        }
    }, o
}

function eT(n) {
    const i = () => {
            const u = Ge;
            Ge = s, ++pu, s.depsTail = void 0, s.flags = 6;
            try {
                return n()
            } finally {
                Ge = u, s.flags &= -5, Tu(s)
            }
        },
        s = {
            deps: void 0,
            depsTail: void 0,
            subs: void 0,
            subsTail: void 0,
            flags: 6,
            notify() {
                const u = this.flags;
                u & 16 || u & 32 && Kg(this.deps, this) ? i() : this.flags = 2
            },
            stop() {
                this.flags = 0, this.depsTail = void 0, Tu(this)
            }
        };
    return i(), s
}
var po = {
        exports: {}
    },
    go = {},
    vo = {
        exports: {}
    },
    So = {};
var up;

function nT() {
    if (up) return So;
    up = 1;
    var n = Hl();

    function i(g, b) {
        return g === b && (g !== 0 || 1 / g === 1 / b) || g !== g && b !== b
    }
    var s = typeof Object.is == "function" ? Object.is : i,
        u = n.useState,
        o = n.useEffect,
        f = n.useLayoutEffect,
        d = n.useDebugValue;

    function h(g, b) {
        var _ = b(),
            A = u({
                inst: {
                    value: _,
                    getSnapshot: b
                }
            }),
            E = A[0].inst,
            C = A[1];
        return f(function() {
            E.value = _, E.getSnapshot = b, p(E) && C({
                inst: E
            })
        }, [g, _, b]), o(function() {
            return p(E) && C({
                inst: E
            }), g(function() {
                p(E) && C({
                    inst: E
                })
            })
        }, [g]), d(_), _
    }

    function p(g) {
        var b = g.getSnapshot;
        g = g.value;
        try {
            var _ = b();
            return !s(g, _)
        } catch {
            return !0
        }
    }

    function m(g, b) {
        return b()
    }
    var v = typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u" ? m : h;
    return So.useSyncExternalStore = n.useSyncExternalStore !== void 0 ? n.useSyncExternalStore : v, So
}
var rp;

function aT() {
    return rp || (rp = 1, vo.exports = nT()), vo.exports
}
var cp;

function iT() {
    if (cp) return go;
    cp = 1;
    var n = Hl(),
        i = aT();

    function s(m, v) {
        return m === v && (m !== 0 || 1 / m === 1 / v) || m !== m && v !== v
    }
    var u = typeof Object.is == "function" ? Object.is : s,
        o = i.useSyncExternalStore,
        f = n.useRef,
        d = n.useEffect,
        h = n.useMemo,
        p = n.useDebugValue;
    return go.useSyncExternalStoreWithSelector = function(m, v, g, b, _) {
        var A = f(null);
        if (A.current === null) {
            var E = {
                hasValue: !1,
                value: null
            };
            A.current = E
        } else E = A.current;
        A = h(function() {
            function x(Q) {
                if (!B) {
                    if (B = !0, H = Q, Q = b(Q), _ !== void 0 && E.hasValue) {
                        var L = E.value;
                        if (_(L, Q)) return K = L
                    }
                    return K = Q
                }
                if (L = K, u(H, Q)) return L;
                var F = b(Q);
                return _ !== void 0 && _(L, F) ? (H = Q, L) : (H = Q, K = F)
            }
            var B = !1,
                H, K, $ = g === void 0 ? null : g;
            return [function() {
                return x(v())
            }, $ === null ? void 0 : function() {
                return x($())
            }]
        }, [v, g, b, _]);
        var C = o(m, A[0], A[1]);
        return d(function() {
            E.hasValue = !0, E.value = C
        }, [C]), p(C), C
    }, go
}
var op;

function lT() {
    return op || (op = 1, po.exports = iT()), po.exports
}
var sT = lT();

function uT(n, i) {
    return n === i
}

function tn(n, i = u => u, s) {
    const u = s ? .compare ? ? uT,
        o = ut.useCallback(d => {
            const {
                unsubscribe: h
            } = n.subscribe(d);
            return h
        }, [n]),
        f = ut.useCallback(() => n.get(), [n]);
    return sT.useSyncExternalStoreWithSelector(o, f, f, i, u)
}
var fp = {};

function rT(n, i) {
    const s = ut.useRef();
    return u => {
        const o = n ? .select ? n.select(u) : u;
        return n ? .structuralSharing ? ? i.options.defaultStructuralSharing ? s.current = aa(s.current, o) : o
    }
}

function La(n) {
    const i = re(),
        s = ut.useContext(n.from ? JE : af),
        u = n.from ? ? s,
        o = i.stores.getMatchStore(u),
        f = rT(n, i),
        d = tn(o, h => h ? f(h) : fp);
    if (d !== fp) return d;
    (n.shouldThrow ? ? !0) && zl()
}

function kg(n) {
    return La({
        from: n.from,
        strict: n.strict,
        structuralSharing: n.structuralSharing,
        select: i => n.select ? n.select(i.loaderData) : i.loaderData
    })
}

function Fg(n) {
    const {
        select: i,
        ...s
    } = n;
    return La({ ...s,
        select: u => i ? i(u.loaderDeps) : u.loaderDeps
    })
}

function Jg(n) {
    return La({
        from: n.from,
        shouldThrow: n.shouldThrow,
        structuralSharing: n.structuralSharing,
        strict: n.strict,
        select: i => {
            const s = n.strict === !1 ? i.params : i._strictParams;
            return n.select ? n.select(s) : s
        }
    })
}

function Pg(n) {
    return La({
        from: n.from,
        strict: n.strict,
        shouldThrow: n.shouldThrow,
        structuralSharing: n.structuralSharing,
        select: i => n.select ? n.select(i.search) : i.search
    })
}

function Ig(n) {
    const i = re();
    return ut.useCallback(s => i.navigate({ ...s,
        from: s.from ? ? n ? .from
    }), [n ? .from, i])
}

function Wg(n) {
    return La({ ...n,
        select: i => n.select ? n.select(i.context) : i.context
    })
}

function cT(...n) {
    const i = ut.useRef(n),
        s = i.current;
    return n.forEach((u, o) => {
        Xe(s[o], u, !1, !0) || (s[o] = u)
    }), i.current
}

function ou(n, i) {
    n.preloadRoute(i).catch(s => {
        console.warn(s), console.warn(wE)
    })
}
var oT = {
    compare: (n, i) => n[0] === i[0] && n[1] === i[1]
};

function fT(n, i) {
    const s = typeof n == "string" && Ml(n);
    if (s) return i.has(s) ? n : null
}

function dT(n, i, s, u, o) {
    const f = Em(n.pathname, u),
        d = Em(i.pathname, u);
    return (s ? .exact ? f !== d : !(f.startsWith(d) && (f.length === d.length || f[d.length] === "/"))) || (s ? .includeSearch ? ? !0) && !Xe(n.search, i.search, !s ? .exact, s ? .explicitUndefined) ? !1 : s ? .includeHash ? o && n.hash === i.hash : !0
}

function hT(n, i, s) {
    const u = re(),
        o = ut.useRef(null),
        f = ut.useCallback(lt => {
            if (o.current = lt, typeof i == "function") return i(lt);
            i && (i.current = lt)
        }, [i]),
        {
            activeOptions: d,
            to: h,
            preload: p,
            preloadDelay: m,
            hashScrollIntoView: v,
            replace: g,
            startTransition: b,
            resetScroll: _,
            viewTransition: A,
            ignoreBlocker: E,
            disabled: C,
            target: x,
            onClick: B,
            onBlur: H,
            onFocus: K,
            onMouseEnter: $,
            onMouseLeave: Q,
            onTouchStart: L
        } = n,
        F = nf(!!d ? .includeHash),
        [at, rt, X] = cT(n.search, n.params, d),
        [V, P] = ut.useMemo(() => [n, { ...n
        }], [u, n.from, n._fromLocation, n.hash, n.to, at, rt, n.state, n.mask, n.unsafeRelative]),
        ct = ut.useMemo(() => {
            const lt = fT(h, u.protocolAllowlist);
            if (lt !== void 0) {
                const Ke = [lt ? ? void 0];
                return () => Ke
            }
            let At, Nt;
            return Ke => {
                V._fromLocation || (P._fromLocation = Ke);
                const oa = u.buildLocation(P),
                    en = vT(oa, u, C);
                return (!At || At[0] !== en) && (At = [en, !(C || en && !Ml(en)) && void 0], Nt = [en, !0]), At[1] !== void 0 && dT(Ke, oa, X, u.basepath, F) ? Nt : At
            }
        }, [X, C, F, V, P, u, h]),
        [et, N] = tn(u.stores.location, ct, oT),
        J = N === void 0 && et,
        it = C || et === void 0,
        Tt = ut.useRef(!1),
        gt = n.reloadDocument || J || it ? !1 : p ? ? u.options.defaultPreload,
        R = m ? ? u.options.defaultPreloadDelay ? ? 0,
        Y = ut.useCallback(lt => {
            const At = lt ? .isIntersecting;
            if (!(At ? ? gt === "intent")) {
                At === !1 && bo(o);
                return
            }
            if (!R) {
                ou(u, V);
                return
            }
            wl.has(o) || wl.set(o, setTimeout(() => {
                wl.delete(o), ou(u, V)
            }, R))
        }, [u, V, o, gt, R]);
    ut.useEffect(() => {
        if (!gt) return;
        gt === "render" && !Tt.current && (Tt.current = !0, ou(u, V));
        let lt = !0,
            At;
        return gt === "viewport" && o.current && typeof IntersectionObserver == "function" && (At = new IntersectionObserver(Nt => {
            lt && Y(Nt.pop())
        }, {
            rootMargin: "100px"
        }), At.observe(o.current)), () => {
            lt = !1, At ? .disconnect(), bo(o)
        }
    }, [u, V, gt, Y, o]);
    const k = pT(n, s);
    if (k.ref = i ? f : o, J) return k.href = J, k;
    const W = lt => {
            const At = x ? ? lt.currentTarget.getAttribute("target");
            !it && !(lt.metaKey || lt.altKey || lt.ctrlKey || lt.shiftKey) && !lt.defaultPrevented && (!At || At === "_self") && lt.button === 0 && (lt.preventDefault(), u.navigate({ ...V,
                replace: g,
                resetScroll: _,
                hashScrollIntoView: v,
                startTransition: b,
                viewTransition: A,
                ignoreBlocker: E
            }))
        },
        ot = () => {
            gt === "intent" && ou(u, V)
        },
        yt = () => {
            gt === "intent" && bo(o)
        };
    return k.onClick = _i(B, W), k.onBlur = _i(H, yt), k.onFocus = _i(K, Y), k.onMouseEnter = _i($, Y), k.onMouseLeave = _i(Q, yt), k.onTouchStart = _i(L, ot), gT(k, n, N, et, it, s)
}
var yT = {},
    mT = {
        className: "active"
    },
    $g = new Set(["to", "params", "search", "hash", "state", "mask", "from", "unsafeRelative", "_fromLocation", "reloadDocument", "preload", "preloadDelay", "preloadIntentProximity", "hashScrollIntoView", "replace", "startTransition", "resetScroll", "viewTransition", "ignoreBlocker", "activeProps", "inactiveProps", "activeOptions", "_asChild"]);

function pT(n, i) {
    const s = {};
    for (const u in n) $g.has(u) || u === "type" && i !== void 0 || u === "disabled" && i === "a" || (s[u] = n[u]);
    return s
}

function gT(n, i, s, u, o, f) {
    const {
        activeProps: d,
        inactiveProps: h,
        className: p,
        style: m,
        target: v
    } = i, g = wp(s ? d : h, {}) ? ? (s ? mT : yT);
    Object.assign(n, g), n.href = u, f !== "a" && (n.disabled = o), n.target = v;
    const b = g.style;
    (m || b) && (n.style = m && b ? { ...m,
        ...b
    } : m || b);
    const _ = g.className;
    return (p || _) && (n.className = p ? _ ? `${p} ${_}` : p : _), o && (n.role = "link", n["aria-disabled"] = !0), s && (n["data-status"] = "active", n["aria-current"] = "page"), n
}
var wl = new WeakMap,
    bo = n => {
        clearTimeout(wl.get(n)), wl.delete(n)
    },
    _i = (n, i) => n ? s => s.defaultPrevented || (n(s), s.defaultPrevented || i(s)) : i;

function vT(n, i, s) {
    if (s) return;
    const u = n.maskedLocation ? ? n,
        o = u.external ? u.publicHref : i.history.createHref(u.publicHref) || "/";
    if (!((u.external || o !== u.publicHref) && Cp(o, i.protocolAllowlist))) return o
}
var lf = ut.memo(ut.forwardRef((n, i) => {
    const s = n._asChild || "a",
        u = hT(n, i, s),
        o = typeof n.children == "function" ? n.children({
            isActive: u["data-status"] === "active"
        }) : n.children;
    return ut.createElement(s, u, o)
}), ST);

function ST(n, i) {
    let s = 0;
    for (const u in i)
        if (s++, n[u] !== i[u] && (!$g.has(u) || !Xe(n[u], i[u], !1, !0))) return !1;
    for (const u in n) s--;
    return s === 0
}
var bT = class extends Bg {
    constructor(i) {
        super(i), this.useMatch = s => La({ ...s,
            from: this.id
        }), this.useRouteContext = s => Wg({ ...s,
            from: this.id
        }), this.useSearch = s => Pg({ ...s,
            from: this.id
        }), this.useParams = s => Jg({ ...s,
            from: this.id
        }), this.useLoaderDeps = s => Fg({ ...s,
            from: this.id
        }), this.useLoaderData = s => kg({ ...s,
            from: this.id
        }), this.useNavigate = () => Ig({
            from: this.fullPath
        }), this.Link = Ou.forwardRef((s, u) => Z.jsx(lf, {
            ref: u,
            from: this.fullPath,
            ...s
        }))
    }
};

function _T(n) {
    return new bT(n)
}

function ET() {
    return n => AT(n)
}
var TT = class extends LE {
    constructor(n) {
        super(n), this.useMatch = i => La({ ...i,
            from: this.id
        }), this.useRouteContext = i => Wg({ ...i,
            from: this.id
        }), this.useSearch = i => Pg({ ...i,
            from: this.id
        }), this.useParams = i => Jg({ ...i,
            from: this.id
        }), this.useLoaderDeps = i => Fg({ ...i,
            from: this.id
        }), this.useLoaderData = i => kg({ ...i,
            from: this.id
        }), this.useNavigate = () => Ig({
            from: this.fullPath
        }), this.Link = Ou.forwardRef((i, s) => Z.jsx(lf, {
            ref: s,
            from: this.fullPath,
            ...i
        }))
    }
};

function AT(n) {
    return new TT(n)
}

function OT(n) {
    return i => {
        const s = _T(i);
        return s.isRoot = !1, s
    }
}

function RT(n, i) {
    let s, u, o;
    const f = () => (s || (o = void 0, s = n().then(h => {
            s = void 0, d.preload = void 0, u = h[i]
        }).catch(h => {
            s = void 0, o = h
        })), s),
        d = function(p) {
            if (o) {
                if (WS(o) && typeof sessionStorage < "u") {
                    const m = `tanstack_router_reload:${o.message}`;
                    if (!sessionStorage.getItem(m)) throw sessionStorage.setItem(m, "1"), window.location.reload(), new Promise(() => {})
                }
                throw o
            }
            if (!u)
                if (Eu) Eu(f());
                else throw f();
            return ut.createElement(u, p)
        };
    return d.preload = f, d
}

function wT(n) {
    const i = re(),
        s = `not-found-${tn(i.stores.location,u=>u.pathname)}-${tn(i.stores.status)}`;
    return Z.jsx(ef, {
        getResetKey: () => s,
        onCatch: (u, o) => {
            if (Na(u)) n.onCatch ? .(u, o);
            else throw u
        },
        errorComponent: ({
            error: u
        }) => {
            if (Na(u)) return n.fallback ? .(u);
            throw u
        },
        children: n.children
    })
}

function MT() {
    return Z.jsx("p", {
        children: "Not Found"
    })
}

function t0(n, i, s) {
    return i.options.notFoundComponent ? Z.jsx(i.options.notFoundComponent, { ...s
    }) : n.options.defaultNotFoundComponent ? Z.jsx(n.options.defaultNotFoundComponent, { ...s
    }) : Z.jsx(MT, {})
}

function xu(n, i) {
    const s = i ? .options.pendingComponent ? ? n.options.defaultPendingComponent;
    return s ? Z.jsx(s, {}) : null
}
var zT = (n, i) => n[0] === i[0] && n[1] === i[1],
    e0 = (n, i, s) => !i.isRoot || i.options.shellComponent || i.options.wrapInSuspense || s === !1 || s === "data-only" || !n.ssr,
    n0 = ut.memo(function({
        routeId: i
    }) {
        const s = re();
        return Z.jsx(CT, {
            router: s,
            match: tn(s.stores.getMatchStore(i))
        })
    });

function CT({
    router: n,
    match: i
}) {
    const s = n.routesById[i.routeId],
        u = xu(n, s),
        o = s.options.errorComponent ? ? n.options.defaultErrorComponent,
        f = s.options.onCatch ? ? n.options.defaultOnCatch,
        d = s.isRoot ? s.options.notFoundComponent ? ? n.options.notFoundRoute ? .options.component : s.options.notFoundComponent,
        h = i.ssr === !1 || i.ssr === "data-only",
        p = e0(n, s, i.ssr) && (s.options.wrapInSuspense ? ? u ? ? (s.options.errorComponent ? .preload || h));
    let m = Z.jsx(DT, {
        match: i
    });
    h && (m = Z.jsx(kE, {
        fallback: u,
        children: m
    })), d && (m = Z.jsx(wT, {
        fallback: b => {
            if (b.routeId ? ? = i.routeId, b.routeId !== i.routeId) throw b;
            return ut.createElement(d, b)
        },
        children: m
    })), o && (m = Z.jsx(ef, {
        getResetKey: () => i,
        errorComponent: o,
        onCatch: (b, _) => {
            if (Na(b)) throw b.routeId ? ? = i.routeId, b;
            f ? .(b, _)
        },
        children: m
    })), p && (m = Z.jsx(ut.Suspense, {
        fallback: u,
        children: m
    }));
    const v = null,
        g = s.isRoot ? s.options.shellComponent : void 0;
    return Z.jsx(af.Provider, {
        value: i.routeId,
        children: g ? Z.jsxs(g, {
            children: [m, v]
        }) : Z.jsxs(Z.Fragment, {
            children: [m, v]
        })
    })
}
var DT = ut.memo(function({
        match: i
    }) {
        const s = re(),
            u = i.routeId,
            o = s.routesById[u],
            f = ut.useMemo(() => {
                const h = (o.options.remountDeps ? ? s.options.defaultRemountDeps) ? .({
                    routeId: u,
                    loaderDeps: i.loaderDeps,
                    params: i._strictParams,
                    search: i._strictSearch
                });
                return h ? JSON.stringify(h) : void 0
            }, [u, i.loaderDeps, i._strictParams, i._strictSearch, o.options.remountDeps, s.options.defaultRemountDeps]),
            d = ut.useMemo(() => {
                const h = o.options.component ? ? s.options.defaultComponent;
                return h ? Z.jsx(h, {}, f) : Z.jsx(a0, {})
            }, [f, o.options.component, s.options.defaultComponent]);
        if (i.status === "pending") {
            if (s.ssr && !e0(s, o, i.ssr)) return d;
            if (s._tx) throw s._tx[5];
            return xu(s, o)
        }
        if (i.status === "notFound") return t0(s, o, i.error);
        if (i.status === "error") throw i.error;
        return d
    }),
    a0 = ut.memo(function() {
        const i = re(),
            s = ut.useContext(af);
        let u, o, f; {
            const h = i.stores.getMatchStore(s);
            [u, o] = tn(h, p => [!!p._notFound, p.error], {
                compare: zT
            }), f = tn(i.stores.ids, p => p[p.indexOf(s) + 1])
        }
        if (u) return t0(i, i.routesById[s], o);
        if (!f) return null;
        const d = Z.jsx(n0, {
            routeId: f
        });
        return s === Oi ? Z.jsx(ut.Suspense, {
            fallback: xu(i),
            children: d
        }) : d
    });

function i0(n, i) {
    const s = n[1];
    n.length = 0, s ? .(i)
}

function xT({
    t: n
}) {
    const i = re(),
        s = i._rendered ? ? = [];
    return i.startTransition = (u, o) => new Promise(f => {
        i0(s, !1), s.push(o, f), n(i), ut.startTransition(u)
    }), Vg(() => {
        const u = i.history.subscribe(i.load);
        i.updateLatestLocation();
        const o = i.latestLocation,
            f = i.buildLocation({
                to: o.pathname,
                search: !0,
                params: !0,
                hash: !0,
                state: !0,
                _includeValidateSearch: !0
            });
        if (We(o.publicHref) !== We(f.publicHref)) return i.commitLocation({ ...f,
            replace: !0,
            ignoreBlocker: !0
        }), u;
        const d = i.stores.resolvedLocation.get();
        return d ? .href === o.href && d.state.__TSR_key === o.state.__TSR_key ? s.push(i.stores.matches.get(), h => {
            h && i.emit({
                type: "onRendered",
                ...Ru(d, d)
            })
        }) : i._tx || i.load({
            sync: !0
        }).catch(console.error), u
    }, [i, i.history]), null
}

function NT() {
    const n = re(),
        i = n.routesById[Oi],
        s = xu(n, i),
        u = Z.jsxs(Z.Fragment, {
            children: [Z.jsx(xT, {
                t: ut.useState()[1]
            }), n.ssr ? Z.jsx(dp, {}) : Z.jsx(ut.Suspense, {
                fallback: s,
                children: Z.jsx(dp, {})
            })]
        });
    return n.options.InnerWrap ? Z.jsx(n.options.InnerWrap, {
        children: u
    }) : u
}

function dp() {
    const n = re(),
        i = n._rendered,
        s = tn(n.stores.matches, d => i[0] ? ? d),
        u = s[0],
        o = u ? .routeId;
    Vg(() => {
        i[0] === s && i0(i, !0)
    }, [i, s]);
    const f = o ? Z.jsx(n0, {
        routeId: o
    }) : null;
    return n.options.disableGlobalCatchBoundary ? f : Z.jsx(ef, {
        getResetKey: () => u,
        onCatch: void 0,
        children: f
    })
}
var LT = n => ({
        createMutableStore: sp,
        createReadonlyStore: sp,
        batch: tT
    }),
    UT = n => new jT(n),
    jT = class extends Hb {
        constructor(n) {
            super(n, LT)
        }
    };

function BT({
    router: n,
    children: i,
    ...s
}) {
    Mp(s) && n.update({ ...n.options,
        ...s,
        context: { ...n.options.context,
            ...s.context
        }
    });
    const u = Z.jsx(Xg.Provider, {
        value: n,
        children: i
    });
    return n.options.Wrap ? Z.jsx(n.options.Wrap, {
        children: u
    }) : u
}

function HT({
    router: n,
    ...i
}) {
    return Z.jsx(BT, {
        router: n,
        ...i,
        children: Z.jsx(NT, {})
    })
}

function hp(n, i) {
    if (i)
        for (const [s, u] of Object.entries(i)) s !== "suppressHydrationWarning" && u !== void 0 && u !== !1 && n.setAttribute(s, typeof u == "boolean" ? "" : String(u))
}

function l0(n) {
    const {
        attrs: i,
        children: s,
        nonce: u,
        preventScriptHoist: o
    } = n, f = ut.useMemo(() => s === void 0 ? void 0 : {
        __html: s
    }, [s]);
    switch (n.tag) {
        case "title":
            return Z.jsx("title", { ...i,
                suppressHydrationWarning: !0,
                children: s
            });
        case "meta":
            return Z.jsx("meta", { ...i,
                suppressHydrationWarning: !0
            });
        case "link":
            return Z.jsx("link", { ...i,
                precedence: i ? .precedence ? ? (i ? .rel === "stylesheet" ? "default" : void 0),
                nonce: u,
                suppressHydrationWarning: !0
            });
        case "style":
            return n.inlineCss, Z.jsx("style", { ...i,
                dangerouslySetInnerHTML: f,
                nonce: u
            });
        case "script":
            return Z.jsx(qT, {
                attrs: i,
                preventScriptHoist: o,
                children: s
            });
        default:
            return null
    }
}

function qT({
    attrs: n,
    children: i,
    preventScriptHoist: s
}) {
    re();
    const u = nf(),
        o = ut.useMemo(() => i === void 0 ? void 0 : {
            __html: i
        }, [i]),
        f = typeof n ? .type == "string" && n.type !== "" && n.type !== "text/javascript" && n.type !== "module";
    if (ut.useEffect(() => {
            if (!f) {
                if (n ? .src) {
                    const d = document.createElement("a");
                    d.href = n.src;
                    const h = d.href;
                    for (const m of document.scripts)
                        if (m.src === h) return;
                    const p = document.createElement("script");
                    return hp(p, n), document.head.appendChild(p), () => p.remove()
                }
                if (typeof i == "string") {
                    const d = typeof n ? .type == "string" ? n.type : "text/javascript",
                        h = typeof n ? .nonce == "string" ? n.nonce : void 0;
                    for (const m of document.scripts) {
                        if (m.hasAttribute("src")) continue;
                        const v = m.getAttribute("type") ? ? "text/javascript",
                            g = m.getAttribute("nonce") ? ? void 0;
                        if (m.textContent === i && v === d && g === h) return
                    }
                    const p = document.createElement("script");
                    return p.textContent = i, hp(p, n), document.head.appendChild(p), () => p.remove()
                }
            }
        }, [n, i, f]), f && typeof i == "string") return Z.jsx("script", { ...n,
        suppressHydrationWarning: !0,
        dangerouslySetInnerHTML: o
    });
    if (!u) {
        if (n ? .src) return Z.jsx("script", { ...n,
            suppressHydrationWarning: !0
        });
        if (typeof i == "string") return Z.jsx("script", { ...n,
            dangerouslySetInnerHTML: o,
            suppressHydrationWarning: !0
        })
    }
    return null
}

function YT(n, i, s, u) {
    s = Vp(s);
    const o = s.map(E => E.meta).filter(E => E !== void 0),
        f = [],
        d = {};
    let h;
    for (let E = o.length - 1; E >= 0; E--) {
        const C = o[E];
        for (let x = C.length - 1; x >= 0; x--) {
            const B = C[x];
            if (B)
                if (B.title) h || (h = {
                    tag: "title",
                    children: B.title
                });
                else if ("script:ld+json" in B) try {
                const H = JSON.stringify(B["script:ld+json"]);
                f.push({
                    tag: "script",
                    attrs: {
                        type: "application/ld+json"
                    },
                    children: ib(H)
                })
            } catch {} else {
                const H = B.name ? ? B.property;
                if (H) {
                    if (d[H]) continue;
                    d[H] = !0
                }
                f.push({
                    tag: "meta",
                    attrs: { ...B,
                        nonce: i
                    }
                })
            }
        }
    }
    h && f.push(h), i && f.push({
        tag: "meta",
        attrs: {
            property: "csp-nonce",
            content: i
        }
    }), f.reverse();
    const p = s.flatMap(E => E.links ? ? []).filter(E => E !== void 0).map(E => ({
            tag: "link",
            attrs: { ...E,
                nonce: i
            }
        })),
        m = n.ssr ? .manifest,
        v = [];
    m && (s.forEach(E => {
        m.routes[E.routeId] ? .css ? .forEach(C => {
            const x = DE(C);
            v.push({
                tag: "link",
                attrs: {
                    rel: "stylesheet",
                    ...x,
                    crossOrigin: jg(u, "stylesheet") ? ? x.crossOrigin,
                    suppressHydrationWarning: !0,
                    nonce: i
                }
            })
        })
    }), m.inlineStyle && v.push({
        tag: "style",
        attrs: { ...m.inlineStyle.attrs,
            nonce: i
        },
        children: m.inlineStyle.children,
        inlineCss: !0
    }));
    const g = [];
    m && s.forEach(E => {
        m.routes[E.routeId] ? .preloads ? .forEach(C => {
            g.push({
                tag: "link",
                attrs: { ...zE(m, C, u),
                    nonce: i
                }
            })
        })
    });
    const b = s.flatMap(E => E.styles ? ? []).filter(E => E !== void 0).map(({
            children: E,
            ...C
        }) => ({
            tag: "style",
            attrs: { ...C,
                nonce: i
            },
            children: E
        })),
        _ = s.flatMap(E => E.headScripts ? ? []).filter(E => E !== void 0).map(({
            children: E,
            ...C
        }) => ({
            tag: "script",
            attrs: { ...C,
                nonce: i
            },
            children: E
        })),
        A = [];
    return ru(A, f), A.push(...g), ru(A, p), A.push(...v), ru(A, b), ru(A, _), A
}
var GT = n => {
    const i = re(),
        s = i.options.ssr ? .nonce,
        u = ut.useCallback(o => YT(i, s, o, n), [n, s, i]);
    return tn(i.stores.matches, u, {
        compare: Xe
    })
};

function QT(n) {
    const i = GT(n.assetCrossOrigin),
        s = re().options.ssr ? .nonce;
    return Z.jsx(Z.Fragment, {
        children: i.map(u => ut.createElement(l0, { ...u,
            key: `tsr-meta-${JSON.stringify(u)}`,
            nonce: s
        }))
    })
}
var VT = {
        suppressHydrationWarning: !0
    },
    XT = () => {
        const n = re(),
            i = n.options.ssr ? .nonce,
            s = o => {
                const f = xE(o, n.ssr ? .manifest, i, VT);
                for (const d of f[1])
                    if (typeof d.attrs ? .src == "string") {
                        const h = d;
                        h.preventScriptHoist = !0
                    }
                return f
            },
            u = o => NE(s(o));
        return KT(tn(n.stores.matches, u, {
            compare: Xe
        }))
    };

function KT(n) {
    return Z.jsx(Z.Fragment, {
        children: n.map((i, s) => ut.createElement(l0, { ...i,
            key: `tsr-scripts-${i.tag}-${s}`
        }))
    })
}
var Ti = (n, i) => {
    const s = {
            type: "request",
            ...i || n
        },
        u = o => Ti({}, Object.assign(s, {
            validator: o,
            inputValidator: o
        }));
    return {
        options: s,
        middleware: o => Ti({}, Object.assign(s, {
            middleware: o
        })),
        validator: u,
        inputValidator: u,
        client: o => Ti({}, Object.assign(s, {
            client: o
        })),
        server: o => Ti({}, Object.assign(s, {
            server: o
        }))
    }
};

function s0(n, i) {
    for (let s = 0, u = i.length; s < u; s++) {
        const o = i[s];
        n.has(o) || (n.add(o), o.extends && s0(n, o.extends))
    }
}
var ZT = n => ({
    getOptions: async () => {
        const i = await n();
        if (i.serializationAdapters) {
            const s = new Set;
            s0(s, i.serializationAdapters), i.serializationAdapters = Array.from(s)
        }
        return i
    },
    createMiddleware: Ti
});
const kT = Ti(),
    yp = ZT(() => ({
        requestMiddleware: [kT]
    }));
var Nu = class {
        constructor() {
            this.listeners = new Set, this.subscribe = this.subscribe.bind(this)
        }
        subscribe(n) {
            return this.listeners.add(n), this.onSubscribe(), () => {
                this.listeners.delete(n), this.onUnsubscribe()
            }
        }
        hasListeners() {
            return this.listeners.size > 0
        }
        onSubscribe() {}
        onUnsubscribe() {}
    },
    FT = class extends Nu {#
        t;#
        n;#
        e;
        constructor() {
            super(), this.#e = n => {
                if (typeof window < "u" && window.addEventListener) {
                    const i = () => n();
                    return window.addEventListener("visibilitychange", i, !1), () => {
                        window.removeEventListener("visibilitychange", i)
                    }
                }
            }
        }
        onSubscribe() {
            this.#n || this.setEventListener(this.#e)
        }
        onUnsubscribe() {
            this.hasListeners() || (this.#n ? .(), this.#n = void 0)
        }
        setEventListener(n) {
            this.#e = n, this.#n ? .(), this.#n = n(i => {
                typeof i == "boolean" ? this.setFocused(i) : this.onFocus()
            })
        }
        setFocused(n) {
            this.#t !== n && (this.#t = n, this.onFocus())
        }
        onFocus() {
            const n = this.isFocused();
            this.listeners.forEach(i => {
                i(n)
            })
        }
        isFocused() {
            return typeof this.#t == "boolean" ? this.#t : globalThis.document ? .visibilityState !== "hidden"
        }
    },
    u0 = new FT,
    JT = {
        setTimeout: (n, i) => setTimeout(n, i),
        clearTimeout: n => clearTimeout(n),
        setInterval: (n, i) => setInterval(n, i),
        clearInterval: n => clearInterval(n)
    },
    PT = class {#
        t = JT;#
        n = !1;
        setTimeoutProvider(n) {
            this.#t = n
        }
        setTimeout(n, i) {
            return this.#t.setTimeout(n, i)
        }
        clearTimeout(n) {
            this.#t.clearTimeout(n)
        }
        setInterval(n, i) {
            return this.#t.setInterval(n, i)
        }
        clearInterval(n) {
            this.#t.clearInterval(n)
        }
    },
    jo = new PT;

function IT(n) {
    setTimeout(n, 0)
}
var WT = typeof window > "u" || "Deno" in globalThis;

function Qe() {}

function $T(n, i) {
    return typeof n == "function" ? n(i) : n
}

function tA(n) {
    return typeof n == "number" && n >= 0 && n !== 1 / 0
}

function eA(n, i) {
    return Math.max(n + (i || 0) - Date.now(), 0)
}

function Bo(n, i) {
    return typeof n == "function" ? n(i) : n
}

function nA(n, i) {
    return typeof n == "function" ? n(i) : n
}

function mp(n, i) {
    const {
        type: s = "all",
        exact: u,
        fetchStatus: o,
        predicate: f,
        queryKey: d,
        stale: h
    } = n;
    if (d) {
        if (u) {
            if (i.queryHash !== sf(d, i.options)) return !1
        } else if (!Bl(i.queryKey, d)) return !1
    }
    if (s !== "all") {
        const p = i.isActive();
        if (s === "active" && !p || s === "inactive" && p) return !1
    }
    return !(typeof h == "boolean" && i.isStale() !== h || o && o !== i.state.fetchStatus || f && !f(i))
}

function pp(n, i) {
    const {
        exact: s,
        status: u,
        predicate: o,
        mutationKey: f
    } = n;
    if (f) {
        if (!i.options.mutationKey) return !1;
        if (s) {
            if (jl(i.options.mutationKey) !== jl(f)) return !1
        } else if (!Bl(i.options.mutationKey, f)) return !1
    }
    return !(u && i.state.status !== u || o && !o(i))
}

function sf(n, i) {
    return (i ? .queryKeyHashFn || jl)(n)
}

function jl(n) {
    return JSON.stringify(n, (i, s) => Ho(s) ? Object.keys(s).sort().reduce((u, o) => (u[o] = s[o], u), {}) : s)
}

function Bl(n, i) {
    return n === i ? !0 : typeof n != typeof i ? !1 : n && i && typeof n == "object" && typeof i == "object" ? Object.keys(i).every(s => Bl(n[s], i[s])) : !1
}
var aA = Object.prototype.hasOwnProperty;

function r0(n, i, s = 0) {
    if (n === i) return n;
    if (s > 500) return i;
    const u = gp(n) && gp(i);
    if (!u && !(Ho(n) && Ho(i))) return i;
    const f = (u ? n : Object.keys(n)).length,
        d = u ? i : Object.keys(i),
        h = d.length,
        p = u ? new Array(h) : {};
    let m = 0;
    for (let v = 0; v < h; v++) {
        const g = u ? v : d[v],
            b = n[g],
            _ = i[g];
        if (b === _) {
            p[g] = b, (u ? v < f : aA.call(n, g)) && m++;
            continue
        }
        if (b === null || _ === null || typeof b != "object" || typeof _ != "object") {
            p[g] = _;
            continue
        }
        const A = r0(b, _, s + 1);
        p[g] = A, A === b && m++
    }
    return f === h && m === f ? n : p
}

function gp(n) {
    return Array.isArray(n) && n.length === Object.keys(n).length
}

function Ho(n) {
    if (!vp(n)) return !1;
    const i = n.constructor;
    if (i === void 0) return !0;
    const s = i.prototype;
    return !(!vp(s) || !s.hasOwnProperty("isPrototypeOf") || Object.getPrototypeOf(n) !== Object.prototype)
}

function vp(n) {
    return Object.prototype.toString.call(n) === "[object Object]"
}

function iA(n) {
    return new Promise(i => {
        jo.setTimeout(i, n)
    })
}

function lA(n, i, s) {
    return typeof s.structuralSharing == "function" ? s.structuralSharing(n, i) : s.structuralSharing !== !1 ? r0(n, i) : i
}

function sA(n, i, s = 0) {
    const u = [...n, i];
    return s && u.length > s ? u.slice(1) : u
}

function uA(n, i, s = 0) {
    const u = [i, ...n];
    return s && u.length > s ? u.slice(0, -1) : u
}
var uf = Symbol();

function c0(n, i) {
    return !n.queryFn && i ? .initialPromise ? () => i.initialPromise : !n.queryFn || n.queryFn === uf ? () => Promise.reject(new Error(`Missing queryFn: '${n.queryHash}'`)) : n.queryFn
}

function rA(n, i, s) {
    let u = !1,
        o;
    return Object.defineProperty(n, "signal", {
        enumerable: !0,
        get: () => (o ? ? = i(), u || (u = !0, o.aborted ? s() : o.addEventListener("abort", s, {
            once: !0
        })), o)
    }), n
}
var o0 = (() => {
    let n = () => WT;
    return {
        isServer() {
            return n()
        },
        setIsServer(i) {
            n = i
        }
    }
})();

function cA() {
    let n, i;
    const s = new Promise((o, f) => {
        n = o, i = f
    });
    s.status = "pending", s.catch(() => {});

    function u(o) {
        Object.assign(s, o), delete s.resolve, delete s.reject
    }
    return s.resolve = o => {
        u({
            status: "fulfilled",
            value: o
        }), n(o)
    }, s.reject = o => {
        u({
            status: "rejected",
            reason: o
        }), i(o)
    }, s
}
var oA = IT;

function fA() {
    let n = [],
        i = 0,
        s = h => {
            h()
        },
        u = h => {
            h()
        },
        o = oA;
    const f = h => {
            i ? n.push(h) : o(() => {
                s(h)
            })
        },
        d = () => {
            const h = n;
            n = [], h.length && o(() => {
                u(() => {
                    h.forEach(p => {
                        s(p)
                    })
                })
            })
        };
    return {
        batch: h => {
            let p;
            i++;
            try {
                p = h()
            } finally {
                i--, i || d()
            }
            return p
        },
        batchCalls: h => (...p) => {
            f(() => {
                h(...p)
            })
        },
        schedule: f,
        setNotifyFunction: h => {
            s = h
        },
        setBatchNotifyFunction: h => {
            u = h
        },
        setScheduler: h => {
            o = h
        }
    }
}
var se = fA(),
    dA = class extends Nu {#
        t = !0;#
        n;#
        e;
        constructor() {
            super(), this.#e = n => {
                if (typeof window < "u" && window.addEventListener) {
                    const i = () => n(!0),
                        s = () => n(!1);
                    return window.addEventListener("online", i, !1), window.addEventListener("offline", s, !1), () => {
                        window.removeEventListener("online", i), window.removeEventListener("offline", s)
                    }
                }
            }
        }
        onSubscribe() {
            this.#n || this.setEventListener(this.#e)
        }
        onUnsubscribe() {
            this.hasListeners() || (this.#n ? .(), this.#n = void 0)
        }
        setEventListener(n) {
            this.#e = n, this.#n ? .(), this.#n = n(this.setOnline.bind(this))
        }
        setOnline(n) {
            this.#t !== n && (this.#t = n, this.listeners.forEach(s => {
                s(n)
            }))
        }
        isOnline() {
            return this.#t
        }
    },
    Au = new dA;

function hA(n) {
    return Math.min(1e3 * 2 ** n, 3e4)
}

function f0(n) {
    return (n ? ? "online") === "online" ? Au.isOnline() : !0
}
var qo = class extends Error {
    constructor(n) {
        super("CancelledError"), this.revert = n ? .revert, this.silent = n ? .silent
    }
};

function d0(n) {
    let i = !1,
        s = 0,
        u;
    const o = cA(),
        f = () => o.status !== "pending",
        d = E => {
            if (!f()) {
                const C = new qo(E);
                b(C), n.onCancel ? .(C)
            }
        },
        h = () => {
            i = !0
        },
        p = () => {
            i = !1
        },
        m = () => u0.isFocused() && (n.networkMode === "always" || Au.isOnline()) && n.canRun(),
        v = () => f0(n.networkMode) && n.canRun(),
        g = E => {
            f() || (u ? .(), o.resolve(E))
        },
        b = E => {
            f() || (u ? .(), o.reject(E))
        },
        _ = () => new Promise(E => {
            u = C => {
                (f() || m()) && E(C)
            }, n.onPause ? .()
        }).then(() => {
            u = void 0, f() || n.onContinue ? .()
        }),
        A = () => {
            if (f()) return;
            let E;
            const C = s === 0 ? n.initialPromise : void 0;
            try {
                E = C ? ? n.fn()
            } catch (x) {
                E = Promise.reject(x)
            }
            Promise.resolve(E).then(g).catch(x => {
                if (f()) return;
                const B = n.retry ? ? (o0.isServer() ? 0 : 3),
                    H = n.retryDelay ? ? hA,
                    K = typeof H == "function" ? H(s, x) : H,
                    $ = B === !0 || typeof B == "number" && s < B || typeof B == "function" && B(s, x);
                if (i || !$) {
                    b(x);
                    return
                }
                s++, n.onFail ? .(s, x), iA(K).then(() => m() ? void 0 : _()).then(() => {
                    i ? b(x) : A()
                })
            })
        };
    return {
        promise: o,
        status: () => o.status,
        cancel: d,
        continue: () => (u ? .(), o),
        cancelRetry: h,
        continueRetry: p,
        canStart: v,
        start: () => (v() ? A() : _().then(A), o)
    }
}
var h0 = class {#
        t;
        destroy() {
            this.clearGcTimeout()
        }
        scheduleGc() {
            this.clearGcTimeout(), tA(this.gcTime) && (this.#t = jo.setTimeout(() => {
                this.optionalRemove()
            }, this.gcTime))
        }
        updateGcTime(n) {
            this.gcTime = Math.max(this.gcTime || 0, n ? ? (o0.isServer() ? 1 / 0 : 300 * 1e3))
        }
        clearGcTimeout() {
            this.#t !== void 0 && (jo.clearTimeout(this.#t), this.#t = void 0)
        }
    },
    yA = class extends h0 {#
        t;#
        n;#
        e;#
        i;#
        a;#
        l;#
        s;
        constructor(n) {
            super(), this.#s = !1, this.#l = n.defaultOptions, this.setOptions(n.options), this.observers = [], this.#i = n.client, this.#e = this.#i.getQueryCache(), this.queryKey = n.queryKey, this.queryHash = n.queryHash, this.#t = bp(this.options), this.state = n.state ? ? this.#t, this.scheduleGc()
        }
        get meta() {
            return this.options.meta
        }
        get promise() {
            return this.#a ? .promise
        }
        setOptions(n) {
            if (this.options = { ...this.#l,
                    ...n
                }, this.updateGcTime(this.options.gcTime), this.state && this.state.data === void 0) {
                const i = bp(this.options);
                i.data !== void 0 && (this.setState(Sp(i.data, i.dataUpdatedAt)), this.#t = i)
            }
        }
        optionalRemove() {
            !this.observers.length && this.state.fetchStatus === "idle" && this.#e.remove(this)
        }
        setData(n, i) {
            const s = lA(this.state.data, n, this.options);
            return this.#u({
                data: s,
                type: "success",
                dataUpdatedAt: i ? .updatedAt,
                manual: i ? .manual
            }), s
        }
        setState(n, i) {
            this.#u({
                type: "setState",
                state: n,
                setStateOptions: i
            })
        }
        cancel(n) {
            const i = this.#a ? .promise;
            return this.#a ? .cancel(n), i ? i.then(Qe).catch(Qe) : Promise.resolve()
        }
        destroy() {
            super.destroy(), this.cancel({
                silent: !0
            })
        }
        get resetState() {
            return this.#t
        }
        reset() {
            this.destroy(), this.setState(this.resetState)
        }
        isActive() {
            return this.observers.some(n => nA(n.options.enabled, this) !== !1)
        }
        isDisabled() {
            return this.getObserversCount() > 0 ? !this.isActive() : this.options.queryFn === uf || !this.isFetched()
        }
        isFetched() {
            return this.state.dataUpdateCount + this.state.errorUpdateCount > 0
        }
        isStatic() {
            return this.getObserversCount() > 0 ? this.observers.some(n => Bo(n.options.staleTime, this) === "static") : !1
        }
        isStale() {
            return this.getObserversCount() > 0 ? this.observers.some(n => n.getCurrentResult().isStale) : this.state.data === void 0 || this.state.isInvalidated
        }
        isStaleByTime(n = 0) {
            return this.state.data === void 0 ? !0 : n === "static" ? !1 : this.state.isInvalidated ? !0 : !eA(this.state.dataUpdatedAt, n)
        }
        onFocus() {
            this.observers.find(i => i.shouldFetchOnWindowFocus()) ? .refetch({
                cancelRefetch: !1
            }), this.#a ? .continue()
        }
        onOnline() {
            this.observers.find(i => i.shouldFetchOnReconnect()) ? .refetch({
                cancelRefetch: !1
            }), this.#a ? .continue()
        }
        addObserver(n) {
            this.observers.includes(n) || (this.observers.push(n), this.clearGcTimeout(), this.#e.notify({
                type: "observerAdded",
                query: this,
                observer: n
            }))
        }
        removeObserver(n) {
            this.observers.includes(n) && (this.observers = this.observers.filter(i => i !== n), this.observers.length || (this.#a && (this.#s || this.#r() ? this.#a.cancel({
                revert: !0
            }) : this.#a.cancelRetry()), this.scheduleGc()), this.#e.notify({
                type: "observerRemoved",
                query: this,
                observer: n
            }))
        }
        getObserversCount() {
            return this.observers.length
        }#
        r() {
            return this.state.fetchStatus === "paused" && this.state.status === "pending"
        }
        invalidate() {
            this.state.isInvalidated || this.#u({
                type: "invalidate"
            })
        }
        async fetch(n, i) {
            if (this.state.fetchStatus !== "idle" && this.#a ? .status() !== "rejected") {
                if (this.state.data !== void 0 && i ? .cancelRefetch) this.cancel({
                    silent: !0
                });
                else if (this.#a) return this.#a.continueRetry(), this.#a.promise
            }
            if (n && this.setOptions(n), !this.options.queryFn) {
                const h = this.observers.find(p => p.options.queryFn);
                h && this.setOptions(h.options)
            }
            const s = new AbortController,
                u = h => {
                    Object.defineProperty(h, "signal", {
                        enumerable: !0,
                        get: () => (this.#s = !0, s.signal)
                    })
                },
                o = () => {
                    const h = c0(this.options, i),
                        m = (() => {
                            const v = {
                                client: this.#i,
                                queryKey: this.queryKey,
                                meta: this.meta
                            };
                            return u(v), v
                        })();
                    return this.#s = !1, this.options.persister ? this.options.persister(h, m, this) : h(m)
                },
                d = (() => {
                    const h = {
                        fetchOptions: i,
                        options: this.options,
                        queryKey: this.queryKey,
                        client: this.#i,
                        state: this.state,
                        fetchFn: o
                    };
                    return u(h), h
                })();
            this.options.behavior ? .onFetch(d, this), this.#n = this.state, (this.state.fetchStatus === "idle" || this.state.fetchMeta !== d.fetchOptions ? .meta) && this.#u({
                type: "fetch",
                meta: d.fetchOptions ? .meta
            }), this.#a = d0({
                initialPromise: i ? .initialPromise,
                fn: d.fetchFn,
                onCancel: h => {
                    h instanceof qo && h.revert && this.setState({ ...this.#n,
                        fetchStatus: "idle"
                    }), s.abort()
                },
                onFail: (h, p) => {
                    this.#u({
                        type: "failed",
                        failureCount: h,
                        error: p
                    })
                },
                onPause: () => {
                    this.#u({
                        type: "pause"
                    })
                },
                onContinue: () => {
                    this.#u({
                        type: "continue"
                    })
                },
                retry: d.options.retry,
                retryDelay: d.options.retryDelay,
                networkMode: d.options.networkMode,
                canRun: () => !0
            });
            try {
                const h = await this.#a.start();
                if (h === void 0) throw new Error(`${this.queryHash} data is undefined`);
                return this.setData(h), this.#e.config.onSuccess ? .(h, this), this.#e.config.onSettled ? .(h, this.state.error, this), h
            } catch (h) {
                if (h instanceof qo) {
                    if (h.silent) return this.#a.promise;
                    if (h.revert) {
                        if (this.state.data === void 0) throw h;
                        return this.state.data
                    }
                }
                throw this.#u({
                    type: "error",
                    error: h
                }), this.#e.config.onError ? .(h, this), this.#e.config.onSettled ? .(this.state.data, h, this), h
            } finally {
                this.scheduleGc()
            }
        }#
        u(n) {
            const i = s => {
                switch (n.type) {
                    case "failed":
                        return { ...s,
                            fetchFailureCount: n.failureCount,
                            fetchFailureReason: n.error
                        };
                    case "pause":
                        return { ...s,
                            fetchStatus: "paused"
                        };
                    case "continue":
                        return { ...s,
                            fetchStatus: "fetching"
                        };
                    case "fetch":
                        return { ...s,
                            ...mA(s.data, this.options),
                            fetchMeta: n.meta ? ? null
                        };
                    case "success":
                        const u = { ...s,
                            ...Sp(n.data, n.dataUpdatedAt),
                            dataUpdateCount: s.dataUpdateCount + 1,
                            ...!n.manual && {
                                fetchStatus: "idle",
                                fetchFailureCount: 0,
                                fetchFailureReason: null
                            }
                        };
                        return this.#n = n.manual ? u : void 0, u;
                    case "error":
                        const o = n.error;
                        return { ...s,
                            error: o,
                            errorUpdateCount: s.errorUpdateCount + 1,
                            errorUpdatedAt: Date.now(),
                            fetchFailureCount: s.fetchFailureCount + 1,
                            fetchFailureReason: o,
                            fetchStatus: "idle",
                            status: "error",
                            isInvalidated: !0
                        };
                    case "invalidate":
                        return { ...s,
                            isInvalidated: !0
                        };
                    case "setState":
                        return { ...s,
                            ...n.state
                        }
                }
            };
            this.state = i(this.state), se.batch(() => {
                this.observers.forEach(s => {
                    s.onQueryUpdate()
                }), this.#e.notify({
                    query: this,
                    type: "updated",
                    action: n
                })
            })
        }
    };

function mA(n, i) {
    return {
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchStatus: f0(i.networkMode) ? "fetching" : "paused",
        ...n === void 0 && {
            error: null,
            status: "pending"
        }
    }
}

function Sp(n, i) {
    return {
        data: n,
        dataUpdatedAt: i ? ? Date.now(),
        error: null,
        isInvalidated: !1,
        status: "success"
    }
}

function bp(n) {
    const i = typeof n.initialData == "function" ? n.initialData() : n.initialData,
        s = i !== void 0,
        u = s ? typeof n.initialDataUpdatedAt == "function" ? n.initialDataUpdatedAt() : n.initialDataUpdatedAt : 0;
    return {
        data: i,
        dataUpdateCount: 0,
        dataUpdatedAt: s ? u ? ? Date.now() : 0,
        error: null,
        errorUpdateCount: 0,
        errorUpdatedAt: 0,
        fetchFailureCount: 0,
        fetchFailureReason: null,
        fetchMeta: null,
        isInvalidated: !1,
        status: s ? "success" : "pending",
        fetchStatus: "idle"
    }
}

function _p(n) {
    return {
        onFetch: (i, s) => {
            const u = i.options,
                o = i.fetchOptions ? .meta ? .fetchMore ? .direction,
                f = i.state.data ? .pages || [],
                d = i.state.data ? .pageParams || [];
            let h = {
                    pages: [],
                    pageParams: []
                },
                p = 0;
            const m = async () => {
                let v = !1;
                const g = A => {
                        rA(A, () => i.signal, () => v = !0)
                    },
                    b = c0(i.options, i.fetchOptions),
                    _ = async (A, E, C) => {
                        if (v) return Promise.reject();
                        if (E == null && A.pages.length) return Promise.resolve(A);
                        const B = (() => {
                                const Q = {
                                    client: i.client,
                                    queryKey: i.queryKey,
                                    pageParam: E,
                                    direction: C ? "backward" : "forward",
                                    meta: i.options.meta
                                };
                                return g(Q), Q
                            })(),
                            H = await b(B),
                            {
                                maxPages: K
                            } = i.options,
                            $ = C ? uA : sA;
                        return {
                            pages: $(A.pages, H, K),
                            pageParams: $(A.pageParams, E, K)
                        }
                    };
                if (o && f.length) {
                    const A = o === "backward",
                        E = A ? pA : Ep,
                        C = {
                            pages: f,
                            pageParams: d
                        },
                        x = E(u, C);
                    h = await _(C, x, A)
                } else {
                    const A = n ? ? f.length;
                    do {
                        const E = p === 0 ? d[0] ? ? u.initialPageParam : Ep(u, h);
                        if (p > 0 && E == null) break;
                        h = await _(h, E), p++
                    } while (p < A)
                }
                return h
            };
            i.options.persister ? i.fetchFn = () => i.options.persister ? .(m, {
                client: i.client,
                queryKey: i.queryKey,
                meta: i.options.meta,
                signal: i.signal
            }, s) : i.fetchFn = m
        }
    }
}

function Ep(n, {
    pages: i,
    pageParams: s
}) {
    const u = i.length - 1;
    return i.length > 0 ? n.getNextPageParam(i[u], i, s[u], s) : void 0
}

function pA(n, {
    pages: i,
    pageParams: s
}) {
    return i.length > 0 ? n.getPreviousPageParam ? .(i[0], i, s[0], s) : void 0
}
var gA = class extends h0 {#
    t;#
    n;#
    e;#
    i;
    constructor(n) {
        super(), this.#t = n.client, this.mutationId = n.mutationId, this.#e = n.mutationCache, this.#n = [], this.state = n.state || vA(), this.setOptions(n.options), this.scheduleGc()
    }
    setOptions(n) {
        this.options = n, this.updateGcTime(this.options.gcTime)
    }
    get meta() {
        return this.options.meta
    }
    addObserver(n) {
        this.#n.includes(n) || (this.#n.push(n), this.clearGcTimeout(), this.#e.notify({
            type: "observerAdded",
            mutation: this,
            observer: n
        }))
    }
    removeObserver(n) {
        this.#n = this.#n.filter(i => i !== n), this.scheduleGc(), this.#e.notify({
            type: "observerRemoved",
            mutation: this,
            observer: n
        })
    }
    optionalRemove() {
        this.#n.length || (this.state.status === "pending" ? this.scheduleGc() : this.#e.remove(this))
    }
    continue () {
        return this.#i ? .continue() ? ? this.execute(this.state.variables)
    }
    async execute(n) {
        const i = () => {
                this.#a({
                    type: "continue"
                })
            },
            s = {
                client: this.#t,
                meta: this.options.meta,
                mutationKey: this.options.mutationKey
            };
        this.#i = d0({
            fn: () => this.options.mutationFn ? this.options.mutationFn(n, s) : Promise.reject(new Error("No mutationFn found")),
            onFail: (f, d) => {
                this.#a({
                    type: "failed",
                    failureCount: f,
                    error: d
                })
            },
            onPause: () => {
                this.#a({
                    type: "pause"
                })
            },
            onContinue: i,
            retry: this.options.retry ? ? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => this.#e.canRun(this)
        });
        const u = this.state.status === "pending",
            o = !this.#i.canStart();
        try {
            if (u) i();
            else {
                this.#a({
                    type: "pending",
                    variables: n,
                    isPaused: o
                }), this.#e.config.onMutate && await this.#e.config.onMutate(n, this, s);
                const d = await this.options.onMutate ? .(n, s);
                d !== this.state.context && this.#a({
                    type: "pending",
                    context: d,
                    variables: n,
                    isPaused: o
                })
            }
            const f = await this.#i.start();
            return await this.#e.config.onSuccess ? .(f, n, this.state.context, this, s), await this.options.onSuccess ? .(f, n, this.state.context, s), await this.#e.config.onSettled ? .(f, null, this.state.variables, this.state.context, this, s), await this.options.onSettled ? .(f, null, n, this.state.context, s), this.#a({
                type: "success",
                data: f
            }), f
        } catch (f) {
            try {
                await this.#e.config.onError ? .(f, n, this.state.context, this, s)
            } catch (d) {
                Promise.reject(d)
            }
            try {
                await this.options.onError ? .(f, n, this.state.context, s)
            } catch (d) {
                Promise.reject(d)
            }
            try {
                await this.#e.config.onSettled ? .(void 0, f, this.state.variables, this.state.context, this, s)
            } catch (d) {
                Promise.reject(d)
            }
            try {
                await this.options.onSettled ? .(void 0, f, n, this.state.context, s)
            } catch (d) {
                Promise.reject(d)
            }
            throw this.#a({
                type: "error",
                error: f
            }), f
        } finally {
            this.#e.runNext(this)
        }
    }#
    a(n) {
        const i = s => {
            switch (n.type) {
                case "failed":
                    return { ...s,
                        failureCount: n.failureCount,
                        failureReason: n.error
                    };
                case "pause":
                    return { ...s,
                        isPaused: !0
                    };
                case "continue":
                    return { ...s,
                        isPaused: !1
                    };
                case "pending":
                    return { ...s,
                        context: n.context,
                        data: void 0,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        isPaused: n.isPaused,
                        status: "pending",
                        variables: n.variables,
                        submittedAt: Date.now()
                    };
                case "success":
                    return { ...s,
                        data: n.data,
                        failureCount: 0,
                        failureReason: null,
                        error: null,
                        status: "success",
                        isPaused: !1
                    };
                case "error":
                    return { ...s,
                        data: void 0,
                        error: n.error,
                        failureCount: s.failureCount + 1,
                        failureReason: n.error,
                        isPaused: !1,
                        status: "error"
                    }
            }
        };
        this.state = i(this.state), se.batch(() => {
            this.#n.forEach(s => {
                s.onMutationUpdate(n)
            }), this.#e.notify({
                mutation: this,
                type: "updated",
                action: n
            })
        })
    }
};

function vA() {
    return {
        context: void 0,
        data: void 0,
        error: null,
        failureCount: 0,
        failureReason: null,
        isPaused: !1,
        status: "idle",
        variables: void 0,
        submittedAt: 0
    }
}
var SA = class extends Nu {
    constructor(n = {}) {
        super(), this.config = n, this.#t = new Set, this.#n = new Map, this.#e = 0
    }#
    t;#
    n;#
    e;
    build(n, i, s) {
        const u = new gA({
            client: n,
            mutationCache: this,
            mutationId: ++this.#e,
            options: n.defaultMutationOptions(i),
            state: s
        });
        return this.add(u), u
    }
    add(n) {
        this.#t.add(n);
        const i = fu(n);
        if (typeof i == "string") {
            const s = this.#n.get(i);
            s ? s.push(n) : this.#n.set(i, [n])
        }
        this.notify({
            type: "added",
            mutation: n
        })
    }
    remove(n) {
        if (this.#t.delete(n)) {
            const i = fu(n);
            if (typeof i == "string") {
                const s = this.#n.get(i);
                if (s)
                    if (s.length > 1) {
                        const u = s.indexOf(n);
                        u !== -1 && s.splice(u, 1)
                    } else s[0] === n && this.#n.delete(i)
            }
        }
        this.notify({
            type: "removed",
            mutation: n
        })
    }
    canRun(n) {
        const i = fu(n);
        if (typeof i == "string") {
            const u = this.#n.get(i) ? .find(o => o.state.status === "pending");
            return !u || u === n
        } else return !0
    }
    runNext(n) {
        const i = fu(n);
        return typeof i == "string" ? this.#n.get(i) ? .find(u => u !== n && u.state.isPaused) ? .continue() ? ? Promise.resolve() : Promise.resolve()
    }
    clear() {
        se.batch(() => {
            this.#t.forEach(n => {
                this.notify({
                    type: "removed",
                    mutation: n
                })
            }), this.#t.clear(), this.#n.clear()
        })
    }
    getAll() {
        return Array.from(this.#t)
    }
    find(n) {
        const i = {
            exact: !0,
            ...n
        };
        return this.getAll().find(s => pp(i, s))
    }
    findAll(n = {}) {
        return this.getAll().filter(i => pp(n, i))
    }
    notify(n) {
        se.batch(() => {
            this.listeners.forEach(i => {
                i(n)
            })
        })
    }
    resumePausedMutations() {
        const n = this.getAll().filter(i => i.state.isPaused);
        return se.batch(() => Promise.all(n.map(i => i.continue().catch(Qe))))
    }
};

function fu(n) {
    return n.options.scope ? .id
}
var bA = class extends Nu {
        constructor(n = {}) {
            super(), this.config = n, this.#t = new Map
        }#
        t;
        build(n, i, s) {
            const u = i.queryKey,
                o = i.queryHash ? ? sf(u, i);
            let f = this.get(o);
            return f || (f = new yA({
                client: n,
                queryKey: u,
                queryHash: o,
                options: n.defaultQueryOptions(i),
                state: s,
                defaultOptions: n.getQueryDefaults(u)
            }), this.add(f)), f
        }
        add(n) {
            this.#t.has(n.queryHash) || (this.#t.set(n.queryHash, n), this.notify({
                type: "added",
                query: n
            }))
        }
        remove(n) {
            const i = this.#t.get(n.queryHash);
            i && (n.destroy(), i === n && this.#t.delete(n.queryHash), this.notify({
                type: "removed",
                query: n
            }))
        }
        clear() {
            se.batch(() => {
                this.getAll().forEach(n => {
                    this.remove(n)
                })
            })
        }
        get(n) {
            return this.#t.get(n)
        }
        getAll() {
            return [...this.#t.values()]
        }
        find(n) {
            const i = {
                exact: !0,
                ...n
            };
            return this.getAll().find(s => mp(i, s))
        }
        findAll(n = {}) {
            const i = this.getAll();
            return Object.keys(n).length > 0 ? i.filter(s => mp(n, s)) : i
        }
        notify(n) {
            se.batch(() => {
                this.listeners.forEach(i => {
                    i(n)
                })
            })
        }
        onFocus() {
            se.batch(() => {
                this.getAll().forEach(n => {
                    n.onFocus()
                })
            })
        }
        onOnline() {
            se.batch(() => {
                this.getAll().forEach(n => {
                    n.onOnline()
                })
            })
        }
    },
    _A = class {#
        t;#
        n;#
        e;#
        i;#
        a;#
        l;#
        s;#
        r;
        constructor(n = {}) {
            this.#t = n.queryCache || new bA, this.#n = n.mutationCache || new SA, this.#e = n.defaultOptions || {}, this.#i = new Map, this.#a = new Map, this.#l = 0
        }
        mount() {
            this.#l++, this.#l === 1 && (this.#s = u0.subscribe(async n => {
                n && (await this.resumePausedMutations(), this.#t.onFocus())
            }), this.#r = Au.subscribe(async n => {
                n && (await this.resumePausedMutations(), this.#t.onOnline())
            }))
        }
        unmount() {
            this.#l--, this.#l === 0 && (this.#s ? .(), this.#s = void 0, this.#r ? .(), this.#r = void 0)
        }
        isFetching(n) {
            return this.#t.findAll({ ...n,
                fetchStatus: "fetching"
            }).length
        }
        isMutating(n) {
            return this.#n.findAll({ ...n,
                status: "pending"
            }).length
        }
        getQueryData(n) {
            const i = this.defaultQueryOptions({
                queryKey: n
            });
            return this.#t.get(i.queryHash) ? .state.data
        }
        ensureQueryData(n) {
            const i = this.defaultQueryOptions(n),
                s = this.#t.build(this, i),
                u = s.state.data;
            return u === void 0 ? this.fetchQuery(n) : (n.revalidateIfStale && s.isStaleByTime(Bo(i.staleTime, s)) && this.prefetchQuery(i), Promise.resolve(u))
        }
        getQueriesData(n) {
            return this.#t.findAll(n).map(({
                queryKey: i,
                state: s
            }) => {
                const u = s.data;
                return [i, u]
            })
        }
        setQueryData(n, i, s) {
            const u = this.defaultQueryOptions({
                    queryKey: n
                }),
                f = this.#t.get(u.queryHash) ? .state.data,
                d = $T(i, f);
            if (d !== void 0) return this.#t.build(this, u).setData(d, { ...s,
                manual: !0
            })
        }
        setQueriesData(n, i, s) {
            return se.batch(() => this.#t.findAll(n).map(({
                queryKey: u
            }) => [u, this.setQueryData(u, i, s)]))
        }
        getQueryState(n) {
            const i = this.defaultQueryOptions({
                queryKey: n
            });
            return this.#t.get(i.queryHash) ? .state
        }
        removeQueries(n) {
            const i = this.#t;
            se.batch(() => {
                i.findAll(n).forEach(s => {
                    i.remove(s)
                })
            })
        }
        resetQueries(n, i) {
            const s = this.#t;
            return se.batch(() => (s.findAll(n).forEach(u => {
                u.reset()
            }), this.refetchQueries({
                type: "active",
                ...n
            }, i)))
        }
        cancelQueries(n, i = {}) {
            const s = {
                    revert: !0,
                    ...i
                },
                u = se.batch(() => this.#t.findAll(n).map(o => o.cancel(s)));
            return Promise.all(u).then(Qe).catch(Qe)
        }
        invalidateQueries(n, i = {}) {
            return se.batch(() => (this.#t.findAll(n).forEach(s => {
                s.invalidate()
            }), n ? .refetchType === "none" ? Promise.resolve() : this.refetchQueries({ ...n,
                type: n ? .refetchType ? ? n ? .type ? ? "active"
            }, i)))
        }
        refetchQueries(n, i = {}) {
            const s = { ...i,
                    cancelRefetch: i.cancelRefetch ? ? !0
                },
                u = se.batch(() => this.#t.findAll(n).filter(o => !o.isDisabled() && !o.isStatic()).map(o => {
                    let f = o.fetch(void 0, s);
                    return s.throwOnError || (f = f.catch(Qe)), o.state.fetchStatus === "paused" ? Promise.resolve() : f
                }));
            return Promise.all(u).then(Qe)
        }
        fetchQuery(n) {
            const i = this.defaultQueryOptions(n);
            i.retry === void 0 && (i.retry = !1);
            const s = this.#t.build(this, i);
            return s.isStaleByTime(Bo(i.staleTime, s)) ? s.fetch(i) : Promise.resolve(s.state.data)
        }
        prefetchQuery(n) {
            return this.fetchQuery(n).then(Qe).catch(Qe)
        }
        fetchInfiniteQuery(n) {
            return n.behavior = _p(n.pages), this.fetchQuery(n)
        }
        prefetchInfiniteQuery(n) {
            return this.fetchInfiniteQuery(n).then(Qe).catch(Qe)
        }
        ensureInfiniteQueryData(n) {
            return n.behavior = _p(n.pages), this.ensureQueryData(n)
        }
        resumePausedMutations() {
            return Au.isOnline() ? this.#n.resumePausedMutations() : Promise.resolve()
        }
        getQueryCache() {
            return this.#t
        }
        getMutationCache() {
            return this.#n
        }
        getDefaultOptions() {
            return this.#e
        }
        setDefaultOptions(n) {
            this.#e = n
        }
        setQueryDefaults(n, i) {
            this.#i.set(jl(n), {
                queryKey: n,
                defaultOptions: i
            })
        }
        getQueryDefaults(n) {
            const i = [...this.#i.values()],
                s = {};
            return i.forEach(u => {
                Bl(n, u.queryKey) && Object.assign(s, u.defaultOptions)
            }), s
        }
        setMutationDefaults(n, i) {
            this.#a.set(jl(n), {
                mutationKey: n,
                defaultOptions: i
            })
        }
        getMutationDefaults(n) {
            const i = [...this.#a.values()],
                s = {};
            return i.forEach(u => {
                Bl(n, u.mutationKey) && Object.assign(s, u.defaultOptions)
            }), s
        }
        defaultQueryOptions(n) {
            if (n._defaulted) return n;
            const i = { ...this.#e.queries,
                ...this.getQueryDefaults(n.queryKey),
                ...n,
                _defaulted: !0
            };
            return i.queryHash || (i.queryHash = sf(i.queryKey, i)), i.refetchOnReconnect === void 0 && (i.refetchOnReconnect = i.networkMode !== "always"), i.throwOnError === void 0 && (i.throwOnError = !!i.suspense), !i.networkMode && i.persister && (i.networkMode = "offlineFirst"), i.queryFn === uf && (i.enabled = !1), i
        }
        defaultMutationOptions(n) {
            return n ? ._defaulted ? n : { ...this.#e.mutations,
                ...n ? .mutationKey && this.getMutationDefaults(n.mutationKey),
                ...n,
                _defaulted : !0
            }
        }
        clear() {
            this.#t.clear(), this.#n.clear()
        }
    },
    EA = ut.createContext(void 0),
    TA = ({
        client: n,
        children: i
    }) => (ut.useEffect(() => (n.mount(), () => {
        n.unmount()
    }), [n]), Z.jsx(EA.Provider, {
        value: n,
        children: i
    }));
const AA = "/assets/styles-BETfm3Ae.css";

function OA() {
    return Z.jsx("div", {
        className: "flex min-h-screen items-center justify-center bg-background px-4",
        children: Z.jsxs("div", {
            className: "max-w-md text-center",
            children: [Z.jsx("h1", {
                className: "text-7xl font-bold text-foreground",
                children: "404"
            }), Z.jsx("h2", {
                className: "mt-4 text-xl font-semibold text-foreground",
                children: "Page not found"
            }), Z.jsx("p", {
                className: "mt-2 text-sm text-muted-foreground",
                children: "The page you're looking for doesn't exist or has been moved."
            }), Z.jsx("div", {
                className: "mt-6",
                children: Z.jsx(lf, {
                    to: "/",
                    className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
                    children: "Go home"
                })
            })]
        })
    })
}

function RA({
    error: n,
    reset: i
}) {
    console.error(n);
    const s = re();
    return Z.jsx("div", {
        className: "flex min-h-screen items-center justify-center bg-background px-4",
        children: Z.jsxs("div", {
            className: "max-w-md text-center",
            children: [Z.jsx("h1", {
                className: "text-xl font-semibold tracking-tight text-foreground",
                children: "This page didn't load"
            }), Z.jsx("p", {
                className: "mt-2 text-sm text-muted-foreground",
                children: "Something went wrong on our end. You can try refreshing or head back home."
            }), Z.jsxs("div", {
                className: "mt-6 flex flex-wrap justify-center gap-2",
                children: [Z.jsx("button", {
                    onClick: () => {
                        s.invalidate(), i()
                    },
                    className: "inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90",
                    children: "Try again"
                }), Z.jsx("a", {
                    href: "/",
                    className: "inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent",
                    children: "Go home"
                })]
            })]
        })
    })
}
const rf = ET()({
    head: () => ({
        meta: [{
            charSet: "utf-8"
        }, {
            name: "viewport",
            content: "width=device-width, initial-scale=1"
        }, {
            title: "Motoboy Urgente Curitiba - Montanha"
        }, {
            name: "description",
            content: "Urgent Delivery Curitiba is a website for a motorcycle courier service offering fast, reliable deliveries in Curitiba."
        }, {
            name: "author",
            content: "Lovable"
        }, {
            property: "og:title",
            content: "Motoboy Urgente Curitiba - Montanha"
        }, {
            property: "og:description",
            content: "Urgent Delivery Curitiba is a website for a motorcycle courier service offering fast, reliable deliveries in Curitiba."
        }, {
            property: "og:type",
            content: "website"
        }, {
            name: "twitter:card",
            content: "summary"
        }, {
            name: "twitter:site",
            content: "@Lovable"
        }, {
            name: "twitter:title",
            content: "Motoboy Urgente Curitiba - Montanha"
        }, {
            name: "twitter:description",
            content: "Urgent Delivery Curitiba is a website for a motorcycle courier service offering fast, reliable deliveries in Curitiba."
        }, {
            property: "og:image",
            content: "https://storage.googleapis.com/gpt-engineer-file-uploads/Km3pPE8MT2ZyUpfaoiLQyCH1LaB2/social-images/social-1779846198201-inve-removebg-preview.webp"
        }, {
            name: "twitter:image",
            content: "https://storage.googleapis.com/gpt-engineer-file-uploads/Km3pPE8MT2ZyUpfaoiLQyCH1LaB2/social-images/social-1779846198201-inve-removebg-preview.webp"
        }],
        links: [{
            rel: "icon",
            type: "image/png",
            href: "/favicon.png"
        }, {
            rel: "stylesheet",
            href: AA
        }]
    }),
    shellComponent: wA,
    component: MA,
    notFoundComponent: OA,
    errorComponent: RA
});

function wA({
    children: n
}) {
    return Z.jsxs("html", {
        lang: "en",
        children: [Z.jsxs("head", {
            children: [Z.jsx(QT, {}), Z.jsx("script", {
                async: !0,
                src: "https://www.googletagmanager.com/gtag/js?id=G-GBRWR57DKT"
            }), Z.jsx("script", {
                dangerouslySetInnerHTML: {
                    __html: `window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-GBRWR57DKT');`
                }
            })]
        }), Z.jsxs("body", {
            children: [n, Z.jsx(XT, {})]
        })]
    })
}

function MA() {
    const {
        queryClient: n
    } = rf.useRouteContext();
    return Z.jsx(TA, {
        client: n,
        children: Z.jsx(a0, {})
    })
}
const zA = "modulepreload",
    CA = function(n) {
        return "/" + n
    },
    Tp = {},
    DA = function(i, s, u) {
        let o = Promise.resolve();
        if (s && s.length > 0) {
            let p = function(m) {
                return Promise.all(m.map(v => Promise.resolve(v).then(g => ({
                    status: "fulfilled",
                    value: g
                }), g => ({
                    status: "rejected",
                    reason: g
                }))))
            };
            document.getElementsByTagName("link");
            const d = document.querySelector("meta[property=csp-nonce]"),
                h = d ? .nonce || d ? .getAttribute("nonce");
            o = p(s.map(m => {
                if (m = CA(m), m in Tp) return;
                Tp[m] = !0;
                const v = m.endsWith(".css"),
                    g = v ? '[rel="stylesheet"]' : "";
                if (document.querySelector(`link[href="${m}"]${g}`)) return;
                const b = document.createElement("link");
                if (b.rel = v ? "stylesheet" : zA, v || (b.as = "script"), b.crossOrigin = "", b.href = m, h && b.setAttribute("nonce", h), document.head.appendChild(b), v) return new Promise((_, A) => {
                    b.addEventListener("load", _), b.addEventListener("error", () => A(new Error(`Unable to preload CSS for ${m}`)))
                })
            }))
        }

        function f(d) {
            const h = new Event("vite:preloadError", {
                cancelable: !0
            });
            if (h.payload = d, window.dispatchEvent(h), !h.defaultPrevented) throw d
        }
        return o.then(d => {
            for (const h of d || []) h.status === "rejected" && f(h.reason);
            return i().catch(f)
        })
    },
    xA = () => DA(() =>
        import ("./index-D54RJm5S.js"), []),
    NA = OT()({
        component: RT(xA, "component"),
        head: () => ({
            meta: [{
                title: "Motoboy Urgente em Curitiba 🏍 | Montanha Motoboy"
            }, {
                name: "description",
                content: "Motoboy particular em Curitiba com retirada imediata, rastreio total e emissão de NF-e. Solicite seu frete urgente agora!"
            }, {
                property: "og:title",
                content: "Motoboy Urgente em Curitiba 🏍"
            }, {
                property: "og:description",
                content: "Entregas rápidas e seguras em Curitiba com rastreio total e NF-e."
            }]
        })
    }),
    LA = NA.update({
        id: "/",
        path: "/",
        getParentRoute: () => rf
    }),
    UA = {
        IndexRoute: LA
    },
    jA = rf._addFileChildren(UA),
    BA = () => {
        const n = new _A;
        return UT({
            routeTree: jA,
            context: {
                queryClient: n
            },
            scrollRestoration: !0,
            defaultPreloadStaleTime: 0
        })
    };
async function HA() {
    const n = await BA();
    let i;
    if (yp) {
        const s = await yp.getOptions();
        s.serializationAdapters = s.serializationAdapters ? ? [], window.__TSS_START_OPTIONS__ = s, i = s.serializationAdapters, n.options.defaultSsr = s.defaultSsr
    } else i = [], window.__TSS_START_OPTIONS__ = {
        serializationAdapters: i
    };
    return i.push(GE), n.options.serializationAdapters && i.push(...n.options.serializationAdapters), n.update({
        basepath: "",
        serializationAdapters: i
    }), n.stores.ids.get().length || await Wb(n), n
}
var qA = HA;

function YA() {
    return qA().finally(() => window.$_TSR ? .h())
}
var _o;

function GA() {
    return _o || (_o = YA()), Z.jsx(VE, {
        promise: _o,
        children: n => Z.jsx(HT, {
            router: n
        })
    })
}
ut.startTransition(() => {
    kS.hydrateRoot(document, Z.jsx(ut.StrictMode, {
        children: Z.jsx(GA, {})
    }))
});
export {
    Z as j, ut as r
};