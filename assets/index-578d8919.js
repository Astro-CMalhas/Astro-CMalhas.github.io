const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = m.f || (m.f = ["./judge-signup.js", "./Debate-CdvTVN5-.css"]),
) => i.map((i) => d[i]);
function ld(e, t) {
  for (var n = 0; n < t.length; n++) {
    const r = t[n];
    if (typeof r != "string" && !Array.isArray(r)) {
      for (const l in r)
        if (l !== "default" && !(l in e)) {
          const i = Object.getOwnPropertyDescriptor(r, l);
          i &&
            Object.defineProperty(
              e,
              l,
              i.get ? i : { enumerable: !0, get: () => r[l] },
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
  );
}
(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const l of document.querySelectorAll('link[rel="modulepreload"]')) r(l);
  new MutationObserver((l) => {
    for (const i of l)
      if (i.type === "childList")
        for (const o of i.addedNodes)
          o.tagName === "LINK" && o.rel === "modulepreload" && r(o);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(l) {
    const i = {};
    return (
      l.integrity && (i.integrity = l.integrity),
      l.referrerPolicy && (i.referrerPolicy = l.referrerPolicy),
      l.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : l.crossOrigin === "anonymous"
          ? (i.credentials = "omit")
          : (i.credentials = "same-origin"),
      i
    );
  }
  function r(l) {
    if (l.ep) return;
    l.ep = !0;
    const i = n(l);
    fetch(l.href, i);
  }
})();
function id(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var su = { exports: {} },
  $l = {},
  uu = { exports: {} },
  F = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Cr = Symbol.for("react.element"),
  od = Symbol.for("react.portal"),
  ad = Symbol.for("react.fragment"),
  sd = Symbol.for("react.strict_mode"),
  ud = Symbol.for("react.profiler"),
  cd = Symbol.for("react.provider"),
  fd = Symbol.for("react.context"),
  dd = Symbol.for("react.forward_ref"),
  pd = Symbol.for("react.suspense"),
  hd = Symbol.for("react.memo"),
  md = Symbol.for("react.lazy"),
  Fa = Symbol.iterator;
function gd(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Fa && e[Fa]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var cu = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  fu = Object.assign,
  du = {};
function Rn(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = du),
    (this.updater = n || cu));
}
Rn.prototype.isReactComponent = {};
Rn.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
Rn.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function pu() {}
pu.prototype = Rn.prototype;
function zo(e, t, n) {
  ((this.props = e),
    (this.context = t),
    (this.refs = du),
    (this.updater = n || cu));
}
var Io = (zo.prototype = new pu());
Io.constructor = zo;
fu(Io, Rn.prototype);
Io.isPureReactComponent = !0;
var $a = Array.isArray,
  hu = Object.prototype.hasOwnProperty,
  Fo = { current: null },
  mu = { key: !0, ref: !0, __self: !0, __source: !0 };
function gu(e, t, n) {
  var r,
    l = {},
    i = null,
    o = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (o = t.ref),
    t.key !== void 0 && (i = "" + t.key),
    t))
      hu.call(t, r) && !mu.hasOwnProperty(r) && (l[r] = t[r]);
  var a = arguments.length - 2;
  if (a === 1) l.children = n;
  else if (1 < a) {
    for (var s = Array(a), c = 0; c < a; c++) s[c] = arguments[c + 2];
    l.children = s;
  }
  if (e && e.defaultProps)
    for (r in ((a = e.defaultProps), a)) l[r] === void 0 && (l[r] = a[r]);
  return {
    $$typeof: Cr,
    type: e,
    key: i,
    ref: o,
    props: l,
    _owner: Fo.current,
  };
}
function vd(e, t) {
  return {
    $$typeof: Cr,
    type: e.type,
    key: t,
    ref: e.ref,
    props: e.props,
    _owner: e._owner,
  };
}
function $o(e) {
  return typeof e == "object" && e !== null && e.$$typeof === Cr;
}
function yd(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var Aa = /\/+/g;
function ri(e, t) {
  return typeof e == "object" && e !== null && e.key != null
    ? yd("" + e.key)
    : t.toString(36);
}
function Xr(e, t, n, r, l) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var o = !1;
  if (e === null) o = !0;
  else
    switch (i) {
      case "string":
      case "number":
        o = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case Cr:
          case od:
            o = !0;
        }
    }
  if (o)
    return (
      (o = e),
      (l = l(o)),
      (e = r === "" ? "." + ri(o, 0) : r),
      $a(l)
        ? ((n = ""),
          e != null && (n = e.replace(Aa, "$&/") + "/"),
          Xr(l, t, n, "", function (c) {
            return c;
          }))
        : l != null &&
          ($o(l) &&
            (l = vd(
              l,
              n +
                (!l.key || (o && o.key === l.key)
                  ? ""
                  : ("" + l.key).replace(Aa, "$&/") + "/") +
                e,
            )),
          t.push(l)),
      1
    );
  if (((o = 0), (r = r === "" ? "." : r + ":"), $a(e)))
    for (var a = 0; a < e.length; a++) {
      i = e[a];
      var s = r + ri(i, a);
      o += Xr(i, t, n, s, l);
    }
  else if (((s = gd(e)), typeof s == "function"))
    for (e = s.call(e), a = 0; !(i = e.next()).done;)
      ((i = i.value), (s = r + ri(i, a++)), (o += Xr(i, t, n, s, l)));
  else if (i === "object")
    throw (
      (t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t) +
          "). If you meant to render a collection of children, use an array instead.",
      )
    );
  return o;
}
function Mr(e, t, n) {
  if (e == null) return e;
  var r = [],
    l = 0;
  return (
    Xr(e, r, "", "", function (i) {
      return t.call(n, i, l++);
    }),
    r
  );
}
function xd(e) {
  if (e._status === -1) {
    var t = e._result;
    ((t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = n));
        },
      ),
      e._status === -1 && ((e._status = 0), (e._result = t)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var ve = { current: null },
  Jr = { transition: null },
  wd = {
    ReactCurrentDispatcher: ve,
    ReactCurrentBatchConfig: Jr,
    ReactCurrentOwner: Fo,
  };
function vu() {
  throw Error("act(...) is not supported in production builds of React.");
}
F.Children = {
  map: Mr,
  forEach: function (e, t, n) {
    Mr(
      e,
      function () {
        t.apply(this, arguments);
      },
      n,
    );
  },
  count: function (e) {
    var t = 0;
    return (
      Mr(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      Mr(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!$o(e))
      throw Error(
        "React.Children.only expected to receive a single React element child.",
      );
    return e;
  },
};
F.Component = Rn;
F.Fragment = ad;
F.Profiler = ud;
F.PureComponent = zo;
F.StrictMode = sd;
F.Suspense = pd;
F.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = wd;
F.act = vu;
F.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        ".",
    );
  var r = fu({}, e.props),
    l = e.key,
    i = e.ref,
    o = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((i = t.ref), (o = Fo.current)),
      t.key !== void 0 && (l = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var a = e.type.defaultProps;
    for (s in t)
      hu.call(t, s) &&
        !mu.hasOwnProperty(s) &&
        (r[s] = t[s] === void 0 && a !== void 0 ? a[s] : t[s]);
  }
  var s = arguments.length - 2;
  if (s === 1) r.children = n;
  else if (1 < s) {
    a = Array(s);
    for (var c = 0; c < s; c++) a[c] = arguments[c + 2];
    r.children = a;
  }
  return { $$typeof: Cr, type: e.type, key: l, ref: i, props: r, _owner: o };
};
F.createContext = function (e) {
  return (
    (e = {
      $$typeof: fd,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: cd, _context: e }),
    (e.Consumer = e)
  );
};
F.createElement = gu;
F.createFactory = function (e) {
  var t = gu.bind(null, e);
  return ((t.type = e), t);
};
F.createRef = function () {
  return { current: null };
};
F.forwardRef = function (e) {
  return { $$typeof: dd, render: e };
};
F.isValidElement = $o;
F.lazy = function (e) {
  return { $$typeof: md, _payload: { _status: -1, _result: e }, _init: xd };
};
F.memo = function (e, t) {
  return { $$typeof: hd, type: e, compare: t === void 0 ? null : t };
};
F.startTransition = function (e) {
  var t = Jr.transition;
  Jr.transition = {};
  try {
    e();
  } finally {
    Jr.transition = t;
  }
};
F.unstable_act = vu;
F.useCallback = function (e, t) {
  return ve.current.useCallback(e, t);
};
F.useContext = function (e) {
  return ve.current.useContext(e);
};
F.useDebugValue = function () {};
F.useDeferredValue = function (e) {
  return ve.current.useDeferredValue(e);
};
F.useEffect = function (e, t) {
  return ve.current.useEffect(e, t);
};
F.useId = function () {
  return ve.current.useId();
};
F.useImperativeHandle = function (e, t, n) {
  return ve.current.useImperativeHandle(e, t, n);
};
F.useInsertionEffect = function (e, t) {
  return ve.current.useInsertionEffect(e, t);
};
F.useLayoutEffect = function (e, t) {
  return ve.current.useLayoutEffect(e, t);
};
F.useMemo = function (e, t) {
  return ve.current.useMemo(e, t);
};
F.useReducer = function (e, t, n) {
  return ve.current.useReducer(e, t, n);
};
F.useRef = function (e) {
  return ve.current.useRef(e);
};
F.useState = function (e) {
  return ve.current.useState(e);
};
F.useSyncExternalStore = function (e, t, n) {
  return ve.current.useSyncExternalStore(e, t, n);
};
F.useTransition = function () {
  return ve.current.useTransition();
};
F.version = "18.3.1";
uu.exports = F;
var S = uu.exports;
const yu = id(S),
  Sd = ld({ __proto__: null, default: yu }, [S]);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var kd = S,
  Nd = Symbol.for("react.element"),
  Ed = Symbol.for("react.fragment"),
  Cd = Object.prototype.hasOwnProperty,
  jd = kd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  _d = { key: !0, ref: !0, __self: !0, __source: !0 };
function xu(e, t, n) {
  var r,
    l = {},
    i = null,
    o = null;
  (n !== void 0 && (i = "" + n),
    t.key !== void 0 && (i = "" + t.key),
    t.ref !== void 0 && (o = t.ref));
  for (r in t) Cd.call(t, r) && !_d.hasOwnProperty(r) && (l[r] = t[r]);
  if (e && e.defaultProps)
    for (r in ((t = e.defaultProps), t)) l[r] === void 0 && (l[r] = t[r]);
  return {
    $$typeof: Nd,
    type: e,
    key: i,
    ref: o,
    props: l,
    _owner: jd.current,
  };
}
$l.Fragment = Ed;
$l.jsx = xu;
$l.jsxs = xu;
su.exports = $l;
var u = su.exports,
  zi = {},
  wu = { exports: {} },
  Me = {},
  Su = { exports: {} },
  ku = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(C, R) {
    var z = C.length;
    C.push(R);
    e: for (; 0 < z;) {
      var Q = (z - 1) >>> 1,
        W = C[Q];
      if (0 < l(W, R)) ((C[Q] = R), (C[z] = W), (z = Q));
      else break e;
    }
  }
  function n(C) {
    return C.length === 0 ? null : C[0];
  }
  function r(C) {
    if (C.length === 0) return null;
    var R = C[0],
      z = C.pop();
    if (z !== R) {
      C[0] = z;
      e: for (var Q = 0, W = C.length, Ye = W >>> 1; Q < Ye;) {
        var Ee = 2 * (Q + 1) - 1,
          Fn = C[Ee],
          et = Ee + 1,
          tn = C[et];
        if (0 > l(Fn, z))
          et < W && 0 > l(tn, Fn)
            ? ((C[Q] = tn), (C[et] = z), (Q = et))
            : ((C[Q] = Fn), (C[Ee] = z), (Q = Ee));
        else if (et < W && 0 > l(tn, z)) ((C[Q] = tn), (C[et] = z), (Q = et));
        else break e;
      }
    }
    return R;
  }
  function l(C, R) {
    var z = C.sortIndex - R.sortIndex;
    return z !== 0 ? z : C.id - R.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function () {
      return i.now();
    };
  } else {
    var o = Date,
      a = o.now();
    e.unstable_now = function () {
      return o.now() - a;
    };
  }
  var s = [],
    c = [],
    d = 1,
    m = null,
    g = 3,
    x = !1,
    y = !1,
    w = !1,
    E = typeof setTimeout == "function" ? setTimeout : null,
    p = typeof clearTimeout == "function" ? clearTimeout : null,
    f = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function h(C) {
    for (var R = n(c); R !== null;) {
      if (R.callback === null) r(c);
      else if (R.startTime <= C)
        (r(c), (R.sortIndex = R.expirationTime), t(s, R));
      else break;
      R = n(c);
    }
  }
  function v(C) {
    if (((w = !1), h(C), !y))
      if (n(s) !== null) ((y = !0), Z(N));
      else {
        var R = n(c);
        R !== null && q(v, R.startTime - C);
      }
  }
  function N(C, R) {
    ((y = !1), w && ((w = !1), p(L), (L = -1)), (x = !0));
    var z = g;
    try {
      for (
        h(R), m = n(s);
        m !== null && (!(m.expirationTime > R) || (C && !re()));
      ) {
        var Q = m.callback;
        if (typeof Q == "function") {
          ((m.callback = null), (g = m.priorityLevel));
          var W = Q(m.expirationTime <= R);
          ((R = e.unstable_now()),
            typeof W == "function" ? (m.callback = W) : m === n(s) && r(s),
            h(R));
        } else r(s);
        m = n(s);
      }
      if (m !== null) var Ye = !0;
      else {
        var Ee = n(c);
        (Ee !== null && q(v, Ee.startTime - R), (Ye = !1));
      }
      return Ye;
    } finally {
      ((m = null), (g = z), (x = !1));
    }
  }
  var j = !1,
    P = null,
    L = -1,
    I = 5,
    O = -1;
  function re() {
    return !(e.unstable_now() - O < I);
  }
  function Ue() {
    if (P !== null) {
      var C = e.unstable_now();
      O = C;
      var R = !0;
      try {
        R = P(!0, C);
      } finally {
        R ? he() : ((j = !1), (P = null));
      }
    } else j = !1;
  }
  var he;
  if (typeof f == "function")
    he = function () {
      f(Ue);
    };
  else if (typeof MessageChannel < "u") {
    var M = new MessageChannel(),
      A = M.port2;
    ((M.port1.onmessage = Ue),
      (he = function () {
        A.postMessage(null);
      }));
  } else
    he = function () {
      E(Ue, 0);
    };
  function Z(C) {
    ((P = C), j || ((j = !0), he()));
  }
  function q(C, R) {
    L = E(function () {
      C(e.unstable_now());
    }, R);
  }
  ((e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (C) {
      C.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      y || x || ((y = !0), Z(N));
    }),
    (e.unstable_forceFrameRate = function (C) {
      0 > C || 125 < C
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (I = 0 < C ? Math.floor(1e3 / C) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return g;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(s);
    }),
    (e.unstable_next = function (C) {
      switch (g) {
        case 1:
        case 2:
        case 3:
          var R = 3;
          break;
        default:
          R = g;
      }
      var z = g;
      g = R;
      try {
        return C();
      } finally {
        g = z;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (C, R) {
      switch (C) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          C = 3;
      }
      var z = g;
      g = C;
      try {
        return R();
      } finally {
        g = z;
      }
    }),
    (e.unstable_scheduleCallback = function (C, R, z) {
      var Q = e.unstable_now();
      switch (
        (typeof z == "object" && z !== null
          ? ((z = z.delay), (z = typeof z == "number" && 0 < z ? Q + z : Q))
          : (z = Q),
        C)
      ) {
        case 1:
          var W = -1;
          break;
        case 2:
          W = 250;
          break;
        case 5:
          W = 1073741823;
          break;
        case 4:
          W = 1e4;
          break;
        default:
          W = 5e3;
      }
      return (
        (W = z + W),
        (C = {
          id: d++,
          callback: R,
          priorityLevel: C,
          startTime: z,
          expirationTime: W,
          sortIndex: -1,
        }),
        z > Q
          ? ((C.sortIndex = z),
            t(c, C),
            n(s) === null &&
              C === n(c) &&
              (w ? (p(L), (L = -1)) : (w = !0), q(v, z - Q)))
          : ((C.sortIndex = W), t(s, C), y || x || ((y = !0), Z(N))),
        C
      );
    }),
    (e.unstable_shouldYield = re),
    (e.unstable_wrapCallback = function (C) {
      var R = g;
      return function () {
        var z = g;
        g = R;
        try {
          return C.apply(this, arguments);
        } finally {
          g = z;
        }
      };
    }));
})(ku);
Su.exports = ku;
var Pd = Su.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Td = S,
  Le = Pd;
function k(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Nu = new Set(),
  or = {};
function qt(e, t) {
  (En(e, t), En(e + "Capture", t));
}
function En(e, t) {
  for (or[e] = t, e = 0; e < t.length; e++) Nu.add(t[e]);
}
var st = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  Ii = Object.prototype.hasOwnProperty,
  Ld =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  Da = {},
  Ua = {};
function Md(e) {
  return Ii.call(Ua, e)
    ? !0
    : Ii.call(Da, e)
      ? !1
      : Ld.test(e)
        ? (Ua[e] = !0)
        : ((Da[e] = !0), !1);
}
function Rd(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Od(e, t, n, r) {
  if (t === null || typeof t > "u" || Rd(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function ye(e, t, n, r, l, i, o) {
  ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = l),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = i),
    (this.removeEmptyString = o));
}
var ue = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    ue[e] = new ye(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  ue[t] = new ye(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  ue[e] = new ye(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha",
].forEach(function (e) {
  ue[e] = new ye(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    ue[e] = new ye(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  ue[e] = new ye(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  ue[e] = new ye(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  ue[e] = new ye(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  ue[e] = new ye(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Ao = /[\-:]([a-z])/g;
function Do(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Ao, Do);
    ue[t] = new ye(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Ao, Do);
    ue[t] = new ye(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Ao, Do);
  ue[t] = new ye(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  ue[e] = new ye(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
ue.xlinkHref = new ye(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1,
);
["src", "href", "action", "formAction"].forEach(function (e) {
  ue[e] = new ye(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Uo(e, t, n, r) {
  var l = ue.hasOwnProperty(t) ? ue[t] : null;
  (l !== null
    ? l.type !== 0
    : r ||
      !(2 < t.length) ||
      (t[0] !== "o" && t[0] !== "O") ||
      (t[1] !== "n" && t[1] !== "N")) &&
    (Od(t, n, l, r) && (n = null),
    r || l === null
      ? Md(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : l.mustUseProperty
        ? (e[l.propertyName] = n === null ? (l.type === 3 ? !1 : "") : n)
        : ((t = l.attributeName),
          (r = l.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((l = l.type),
              (n = l === 3 || (l === 4 && n === !0) ? "" : "" + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var dt = Td.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  Rr = Symbol.for("react.element"),
  on = Symbol.for("react.portal"),
  an = Symbol.for("react.fragment"),
  Bo = Symbol.for("react.strict_mode"),
  Fi = Symbol.for("react.profiler"),
  Eu = Symbol.for("react.provider"),
  Cu = Symbol.for("react.context"),
  Vo = Symbol.for("react.forward_ref"),
  $i = Symbol.for("react.suspense"),
  Ai = Symbol.for("react.suspense_list"),
  Wo = Symbol.for("react.memo"),
  vt = Symbol.for("react.lazy"),
  ju = Symbol.for("react.offscreen"),
  Ba = Symbol.iterator;
function An(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Ba && e[Ba]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var X = Object.assign,
  li;
function Gn(e) {
  if (li === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      li = (t && t[1]) || "";
    }
  return (
    `
` +
    li +
    e
  );
}
var ii = !1;
function oi(e, t) {
  if (!e || ii) return "";
  ii = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (c) {
          var r = c;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (c) {
          r = c;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (c) {
        r = c;
      }
      e();
    }
  } catch (c) {
    if (c && r && typeof c.stack == "string") {
      for (
        var l = c.stack.split(`
`),
          i = r.stack.split(`
`),
          o = l.length - 1,
          a = i.length - 1;
        1 <= o && 0 <= a && l[o] !== i[a];
      )
        a--;
      for (; 1 <= o && 0 <= a; o--, a--)
        if (l[o] !== i[a]) {
          if (o !== 1 || a !== 1)
            do
              if ((o--, a--, 0 > a || l[o] !== i[a])) {
                var s =
                  `
` + l[o].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    s.includes("<anonymous>") &&
                    (s = s.replace("<anonymous>", e.displayName)),
                  s
                );
              }
            while (1 <= o && 0 <= a);
          break;
        }
    }
  } finally {
    ((ii = !1), (Error.prepareStackTrace = n));
  }
  return (e = e ? e.displayName || e.name : "") ? Gn(e) : "";
}
function zd(e) {
  switch (e.tag) {
    case 5:
      return Gn(e.type);
    case 16:
      return Gn("Lazy");
    case 13:
      return Gn("Suspense");
    case 19:
      return Gn("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((e = oi(e.type, !1)), e);
    case 11:
      return ((e = oi(e.type.render, !1)), e);
    case 1:
      return ((e = oi(e.type, !0)), e);
    default:
      return "";
  }
}
function Di(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case an:
      return "Fragment";
    case on:
      return "Portal";
    case Fi:
      return "Profiler";
    case Bo:
      return "StrictMode";
    case $i:
      return "Suspense";
    case Ai:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case Cu:
        return (e.displayName || "Context") + ".Consumer";
      case Eu:
        return (e._context.displayName || "Context") + ".Provider";
      case Vo:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case Wo:
        return (
          (t = e.displayName || null),
          t !== null ? t : Di(e.type) || "Memo"
        );
      case vt:
        ((t = e._payload), (e = e._init));
        try {
          return Di(e(t));
        } catch {}
    }
  return null;
}
function Id(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Di(t);
    case 8:
      return t === Bo ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function Ot(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function _u(e) {
  var t = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (t === "checkbox" || t === "radio")
  );
}
function Fd(e) {
  var t = _u(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var l = n.get,
      i = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return l.call(this);
        },
        set: function (o) {
          ((r = "" + o), i.call(this, o));
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (o) {
          r = "" + o;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[t]);
        },
      }
    );
  }
}
function Or(e) {
  e._valueTracker || (e._valueTracker = Fd(e));
}
function Pu(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = _u(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function fl(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function Ui(e, t) {
  var n = t.checked;
  return X({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function Va(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  ((n = Ot(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled:
        t.type === "checkbox" || t.type === "radio"
          ? t.checked != null
          : t.value != null,
    }));
}
function Tu(e, t) {
  ((t = t.checked), t != null && Uo(e, "checked", t, !1));
}
function Bi(e, t) {
  Tu(e, t);
  var n = Ot(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  (t.hasOwnProperty("value")
    ? Vi(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && Vi(e, t.type, Ot(t.defaultValue)),
    t.checked == null &&
      t.defaultChecked != null &&
      (e.defaultChecked = !!t.defaultChecked));
}
function Wa(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!(
      (r !== "submit" && r !== "reset") ||
      (t.value !== void 0 && t.value !== null)
    ))
      return;
    ((t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t));
  }
  ((n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n));
}
function Vi(e, t, n) {
  (t !== "number" || fl(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var Yn = Array.isArray;
function yn(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
    for (n = 0; n < e.length; n++)
      ((l = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== l && (e[n].selected = l),
        l && r && (e[n].defaultSelected = !0));
  } else {
    for (n = "" + Ot(n), t = null, l = 0; l < e.length; l++) {
      if (e[l].value === n) {
        ((e[l].selected = !0), r && (e[l].defaultSelected = !0));
        return;
      }
      t !== null || e[l].disabled || (t = e[l]);
    }
    t !== null && (t.selected = !0);
  }
}
function Wi(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(k(91));
  return X({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function Ha(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(k(92));
      if (Yn(n)) {
        if (1 < n.length) throw Error(k(93));
        n = n[0];
      }
      t = n;
    }
    (t == null && (t = ""), (n = t));
  }
  e._wrapperState = { initialValue: Ot(n) };
}
function Lu(e, t) {
  var n = Ot(t.value),
    r = Ot(t.defaultValue);
  (n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r));
}
function Qa(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function Mu(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Hi(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? Mu(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
}
var zr,
  Ru = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, l) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, l);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = t;
    else {
      for (
        zr = zr || document.createElement("div"),
          zr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = zr.firstChild;
        e.firstChild;
      )
        e.removeChild(e.firstChild);
      for (; t.firstChild;) e.appendChild(t.firstChild);
    }
  });
function ar(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Zn = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  $d = ["Webkit", "ms", "Moz", "O"];
Object.keys(Zn).forEach(function (e) {
  $d.forEach(function (t) {
    ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Zn[t] = Zn[e]));
  });
});
function Ou(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (Zn.hasOwnProperty(e) && Zn[e])
      ? ("" + t).trim()
      : t + "px";
}
function zu(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        l = Ou(n, t[n], r);
      (n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : (e[n] = l));
    }
}
var Ad = X(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  },
);
function Qi(e, t) {
  if (t) {
    if (Ad[e] && (t.children != null || t.dangerouslySetInnerHTML != null))
      throw Error(k(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(k(60));
      if (
        typeof t.dangerouslySetInnerHTML != "object" ||
        !("__html" in t.dangerouslySetInnerHTML)
      )
        throw Error(k(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(k(62));
  }
}
function Ki(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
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
      return !0;
  }
}
var Gi = null;
function Ho(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var Yi = null,
  xn = null,
  wn = null;
function Ka(e) {
  if ((e = Pr(e))) {
    if (typeof Yi != "function") throw Error(k(280));
    var t = e.stateNode;
    t && ((t = Vl(t)), Yi(e.stateNode, e.type, t));
  }
}
function Iu(e) {
  xn ? (wn ? wn.push(e) : (wn = [e])) : (xn = e);
}
function Fu() {
  if (xn) {
    var e = xn,
      t = wn;
    if (((wn = xn = null), Ka(e), t)) for (e = 0; e < t.length; e++) Ka(t[e]);
  }
}
function $u(e, t) {
  return e(t);
}
function Au() {}
var ai = !1;
function Du(e, t, n) {
  if (ai) return e(t, n);
  ai = !0;
  try {
    return $u(e, t, n);
  } finally {
    ((ai = !1), (xn !== null || wn !== null) && (Au(), Fu()));
  }
}
function sr(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Vl(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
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
      ((r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r));
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(k(231, t, typeof n));
  return n;
}
var Xi = !1;
if (st)
  try {
    var Dn = {};
    (Object.defineProperty(Dn, "passive", {
      get: function () {
        Xi = !0;
      },
    }),
      window.addEventListener("test", Dn, Dn),
      window.removeEventListener("test", Dn, Dn));
  } catch {
    Xi = !1;
  }
function Dd(e, t, n, r, l, i, o, a, s) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, c);
  } catch (d) {
    this.onError(d);
  }
}
var qn = !1,
  dl = null,
  pl = !1,
  Ji = null,
  Ud = {
    onError: function (e) {
      ((qn = !0), (dl = e));
    },
  };
function Bd(e, t, n, r, l, i, o, a, s) {
  ((qn = !1), (dl = null), Dd.apply(Ud, arguments));
}
function Vd(e, t, n, r, l, i, o, a, s) {
  if ((Bd.apply(this, arguments), qn)) {
    if (qn) {
      var c = dl;
      ((qn = !1), (dl = null));
    } else throw Error(k(198));
    pl || ((pl = !0), (Ji = c));
  }
}
function bt(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return;) t = t.return;
  else {
    e = t;
    do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function Uu(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if (
      (t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)),
      t !== null)
    )
      return t.dehydrated;
  }
  return null;
}
function Ga(e) {
  if (bt(e) !== e) throw Error(k(188));
}
function Wd(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = bt(e)), t === null)) throw Error(k(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ;) {
    var l = n.return;
    if (l === null) break;
    var i = l.alternate;
    if (i === null) {
      if (((r = l.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (l.child === i.child) {
      for (i = l.child; i;) {
        if (i === n) return (Ga(l), e);
        if (i === r) return (Ga(l), t);
        i = i.sibling;
      }
      throw Error(k(188));
    }
    if (n.return !== r.return) ((n = l), (r = i));
    else {
      for (var o = !1, a = l.child; a;) {
        if (a === n) {
          ((o = !0), (n = l), (r = i));
          break;
        }
        if (a === r) {
          ((o = !0), (r = l), (n = i));
          break;
        }
        a = a.sibling;
      }
      if (!o) {
        for (a = i.child; a;) {
          if (a === n) {
            ((o = !0), (n = i), (r = l));
            break;
          }
          if (a === r) {
            ((o = !0), (r = i), (n = l));
            break;
          }
          a = a.sibling;
        }
        if (!o) throw Error(k(189));
      }
    }
    if (n.alternate !== r) throw Error(k(190));
  }
  if (n.tag !== 3) throw Error(k(188));
  return n.stateNode.current === n ? e : t;
}
function Bu(e) {
  return ((e = Wd(e)), e !== null ? Vu(e) : null);
}
function Vu(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null;) {
    var t = Vu(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var Wu = Le.unstable_scheduleCallback,
  Ya = Le.unstable_cancelCallback,
  Hd = Le.unstable_shouldYield,
  Qd = Le.unstable_requestPaint,
  b = Le.unstable_now,
  Kd = Le.unstable_getCurrentPriorityLevel,
  Qo = Le.unstable_ImmediatePriority,
  Hu = Le.unstable_UserBlockingPriority,
  hl = Le.unstable_NormalPriority,
  Gd = Le.unstable_LowPriority,
  Qu = Le.unstable_IdlePriority,
  Al = null,
  qe = null;
function Yd(e) {
  if (qe && typeof qe.onCommitFiberRoot == "function")
    try {
      qe.onCommitFiberRoot(Al, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var Qe = Math.clz32 ? Math.clz32 : Zd,
  Xd = Math.log,
  Jd = Math.LN2;
function Zd(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - ((Xd(e) / Jd) | 0)) | 0);
}
var Ir = 64,
  Fr = 4194304;
function Xn(e) {
  switch (e & -e) {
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
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function ml(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    l = e.suspendedLanes,
    i = e.pingedLanes,
    o = n & 268435455;
  if (o !== 0) {
    var a = o & ~l;
    a !== 0 ? (r = Xn(a)) : ((i &= o), i !== 0 && (r = Xn(i)));
  } else ((o = n & ~l), o !== 0 ? (r = Xn(o)) : i !== 0 && (r = Xn(i)));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & l) &&
    ((l = r & -r), (i = t & -t), l >= i || (l === 16 && (i & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t;)
      ((n = 31 - Qe(t)), (l = 1 << n), (r |= e[n]), (t &= ~l));
  return r;
}
function qd(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function bd(e, t) {
  for (
    var n = e.suspendedLanes,
      r = e.pingedLanes,
      l = e.expirationTimes,
      i = e.pendingLanes;
    0 < i;
  ) {
    var o = 31 - Qe(i),
      a = 1 << o,
      s = l[o];
    (s === -1
      ? (!(a & n) || a & r) && (l[o] = qd(a, t))
      : s <= t && (e.expiredLanes |= a),
      (i &= ~a));
  }
}
function Zi(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function Ku() {
  var e = Ir;
  return ((Ir <<= 1), !(Ir & 4194240) && (Ir = 64), e);
}
function si(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function jr(e, t, n) {
  ((e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - Qe(t)),
    (e[t] = n));
}
function ep(e, t) {
  var n = e.pendingLanes & ~t;
  ((e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements));
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n;) {
    var l = 31 - Qe(n),
      i = 1 << l;
    ((t[l] = 0), (r[l] = -1), (e[l] = -1), (n &= ~i));
  }
}
function Ko(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n;) {
    var r = 31 - Qe(n),
      l = 1 << r;
    ((l & t) | (e[r] & t) && (e[r] |= t), (n &= ~l));
  }
}
var D = 0;
function Gu(e) {
  return (
    (e &= -e),
    1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
  );
}
var Yu,
  Go,
  Xu,
  Ju,
  Zu,
  qi = !1,
  $r = [],
  Et = null,
  Ct = null,
  jt = null,
  ur = new Map(),
  cr = new Map(),
  xt = [],
  tp =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " ",
    );
function Xa(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      Et = null;
      break;
    case "dragenter":
    case "dragleave":
      Ct = null;
      break;
    case "mouseover":
    case "mouseout":
      jt = null;
      break;
    case "pointerover":
    case "pointerout":
      ur.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      cr.delete(t.pointerId);
  }
}
function Un(e, t, n, r, l, i) {
  return e === null || e.nativeEvent !== i
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [l],
      }),
      t !== null && ((t = Pr(t)), t !== null && Go(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      l !== null && t.indexOf(l) === -1 && t.push(l),
      e);
}
function np(e, t, n, r, l) {
  switch (t) {
    case "focusin":
      return ((Et = Un(Et, e, t, n, r, l)), !0);
    case "dragenter":
      return ((Ct = Un(Ct, e, t, n, r, l)), !0);
    case "mouseover":
      return ((jt = Un(jt, e, t, n, r, l)), !0);
    case "pointerover":
      var i = l.pointerId;
      return (ur.set(i, Un(ur.get(i) || null, e, t, n, r, l)), !0);
    case "gotpointercapture":
      return (
        (i = l.pointerId),
        cr.set(i, Un(cr.get(i) || null, e, t, n, r, l)),
        !0
      );
  }
  return !1;
}
function qu(e) {
  var t = Vt(e.target);
  if (t !== null) {
    var n = bt(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = Uu(n)), t !== null)) {
          ((e.blockedOn = t),
            Zu(e.priority, function () {
              Xu(n);
            }));
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Zr(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length;) {
    var n = bi(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ((Gi = r), n.target.dispatchEvent(r), (Gi = null));
    } else return ((t = Pr(n)), t !== null && Go(t), (e.blockedOn = n), !1);
    t.shift();
  }
  return !0;
}
function Ja(e, t, n) {
  Zr(e) && n.delete(t);
}
function rp() {
  ((qi = !1),
    Et !== null && Zr(Et) && (Et = null),
    Ct !== null && Zr(Ct) && (Ct = null),
    jt !== null && Zr(jt) && (jt = null),
    ur.forEach(Ja),
    cr.forEach(Ja));
}
function Bn(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    qi ||
      ((qi = !0),
      Le.unstable_scheduleCallback(Le.unstable_NormalPriority, rp)));
}
function fr(e) {
  function t(l) {
    return Bn(l, e);
  }
  if (0 < $r.length) {
    Bn($r[0], e);
    for (var n = 1; n < $r.length; n++) {
      var r = $r[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    Et !== null && Bn(Et, e),
      Ct !== null && Bn(Ct, e),
      jt !== null && Bn(jt, e),
      ur.forEach(t),
      cr.forEach(t),
      n = 0;
    n < xt.length;
    n++
  )
    ((r = xt[n]), r.blockedOn === e && (r.blockedOn = null));
  for (; 0 < xt.length && ((n = xt[0]), n.blockedOn === null);)
    (qu(n), n.blockedOn === null && xt.shift());
}
var Sn = dt.ReactCurrentBatchConfig,
  gl = !0;
function lp(e, t, n, r) {
  var l = D,
    i = Sn.transition;
  Sn.transition = null;
  try {
    ((D = 1), Yo(e, t, n, r));
  } finally {
    ((D = l), (Sn.transition = i));
  }
}
function ip(e, t, n, r) {
  var l = D,
    i = Sn.transition;
  Sn.transition = null;
  try {
    ((D = 4), Yo(e, t, n, r));
  } finally {
    ((D = l), (Sn.transition = i));
  }
}
function Yo(e, t, n, r) {
  if (gl) {
    var l = bi(e, t, n, r);
    if (l === null) (yi(e, t, r, vl, n), Xa(e, r));
    else if (np(l, e, t, n, r)) r.stopPropagation();
    else if ((Xa(e, r), t & 4 && -1 < tp.indexOf(e))) {
      for (; l !== null;) {
        var i = Pr(l);
        if (
          (i !== null && Yu(i),
          (i = bi(e, t, n, r)),
          i === null && yi(e, t, r, vl, n),
          i === l)
        )
          break;
        l = i;
      }
      l !== null && r.stopPropagation();
    } else yi(e, t, r, null, n);
  }
}
var vl = null;
function bi(e, t, n, r) {
  if (((vl = null), (e = Ho(r)), (e = Vt(e)), e !== null))
    if (((t = bt(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = Uu(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return ((vl = e), null);
}
function bu(e) {
  switch (e) {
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
      return 1;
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
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (Kd()) {
        case Qo:
          return 1;
        case Hu:
          return 4;
        case hl:
        case Gd:
          return 16;
        case Qu:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var St = null,
  Xo = null,
  qr = null;
function ec() {
  if (qr) return qr;
  var e,
    t = Xo,
    n = t.length,
    r,
    l = "value" in St ? St.value : St.textContent,
    i = l.length;
  for (e = 0; e < n && t[e] === l[e]; e++);
  var o = n - e;
  for (r = 1; r <= o && t[n - r] === l[i - r]; r++);
  return (qr = l.slice(e, 1 < r ? 1 - r : void 0));
}
function br(e) {
  var t = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && t === 13 && (e = 13))
      : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Ar() {
  return !0;
}
function Za() {
  return !1;
}
function Re(e) {
  function t(n, r, l, i, o) {
    ((this._reactName = n),
      (this._targetInst = l),
      (this.type = r),
      (this.nativeEvent = i),
      (this.target = o),
      (this.currentTarget = null));
    for (var a in e)
      e.hasOwnProperty(a) && ((n = e[a]), (this[a] = n ? n(i) : i[a]));
    return (
      (this.isDefaultPrevented = (
        i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
      )
        ? Ar
        : Za),
      (this.isPropagationStopped = Za),
      this
    );
  }
  return (
    X(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Ar));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Ar));
      },
      persist: function () {},
      isPersistent: Ar,
    }),
    t
  );
}
var On = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  Jo = Re(On),
  _r = X({}, On, { view: 0, detail: 0 }),
  op = Re(_r),
  ui,
  ci,
  Vn,
  Dl = X({}, _r, {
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
    getModifierState: Zo,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== Vn &&
            (Vn && e.type === "mousemove"
              ? ((ui = e.screenX - Vn.screenX), (ci = e.screenY - Vn.screenY))
              : (ci = ui = 0),
            (Vn = e)),
          ui);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : ci;
    },
  }),
  qa = Re(Dl),
  ap = X({}, Dl, { dataTransfer: 0 }),
  sp = Re(ap),
  up = X({}, _r, { relatedTarget: 0 }),
  fi = Re(up),
  cp = X({}, On, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  fp = Re(cp),
  dp = X({}, On, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  pp = Re(dp),
  hp = X({}, On, { data: 0 }),
  ba = Re(hp),
  mp = {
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
    MozPrintableKey: "Unidentified",
  },
  gp = {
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
    224: "Meta",
  },
  vp = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey",
  };
function yp(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = vp[e]) ? !!t[e] : !1;
}
function Zo() {
  return yp;
}
var xp = X({}, _r, {
    key: function (e) {
      if (e.key) {
        var t = mp[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = br(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? gp[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Zo,
    charCode: function (e) {
      return e.type === "keypress" ? br(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? br(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
  wp = Re(xp),
  Sp = X({}, Dl, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  es = Re(Sp),
  kp = X({}, _r, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Zo,
  }),
  Np = Re(kp),
  Ep = X({}, On, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Cp = Re(Ep),
  jp = X({}, Dl, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  _p = Re(jp),
  Pp = [9, 13, 27, 32],
  qo = st && "CompositionEvent" in window,
  bn = null;
st && "documentMode" in document && (bn = document.documentMode);
var Tp = st && "TextEvent" in window && !bn,
  tc = st && (!qo || (bn && 8 < bn && 11 >= bn)),
  ts = " ",
  ns = !1;
function nc(e, t) {
  switch (e) {
    case "keyup":
      return Pp.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function rc(e) {
  return ((e = e.detail), typeof e == "object" && "data" in e ? e.data : null);
}
var sn = !1;
function Lp(e, t) {
  switch (e) {
    case "compositionend":
      return rc(t);
    case "keypress":
      return t.which !== 32 ? null : ((ns = !0), ts);
    case "textInput":
      return ((e = t.data), e === ts && ns ? null : e);
    default:
      return null;
  }
}
function Mp(e, t) {
  if (sn)
    return e === "compositionend" || (!qo && nc(e, t))
      ? ((e = ec()), (qr = Xo = St = null), (sn = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return tc && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var Rp = {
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
  week: !0,
};
function rs(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!Rp[e.type] : t === "textarea";
}
function lc(e, t, n, r) {
  (Iu(r),
    (t = yl(t, "onChange")),
    0 < t.length &&
      ((n = new Jo("onChange", "change", null, n, r)),
      e.push({ event: n, listeners: t })));
}
var er = null,
  dr = null;
function Op(e) {
  mc(e, 0);
}
function Ul(e) {
  var t = fn(e);
  if (Pu(t)) return e;
}
function zp(e, t) {
  if (e === "change") return t;
}
var ic = !1;
if (st) {
  var di;
  if (st) {
    var pi = "oninput" in document;
    if (!pi) {
      var ls = document.createElement("div");
      (ls.setAttribute("oninput", "return;"),
        (pi = typeof ls.oninput == "function"));
    }
    di = pi;
  } else di = !1;
  ic = di && (!document.documentMode || 9 < document.documentMode);
}
function is() {
  er && (er.detachEvent("onpropertychange", oc), (dr = er = null));
}
function oc(e) {
  if (e.propertyName === "value" && Ul(dr)) {
    var t = [];
    (lc(t, dr, e, Ho(e)), Du(Op, t));
  }
}
function Ip(e, t, n) {
  e === "focusin"
    ? (is(), (er = t), (dr = n), er.attachEvent("onpropertychange", oc))
    : e === "focusout" && is();
}
function Fp(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Ul(dr);
}
function $p(e, t) {
  if (e === "click") return Ul(t);
}
function Ap(e, t) {
  if (e === "input" || e === "change") return Ul(t);
}
function Dp(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var Ge = typeof Object.is == "function" ? Object.is : Dp;
function pr(e, t) {
  if (Ge(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null)
    return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var l = n[r];
    if (!Ii.call(t, l) || !Ge(e[l], t[l])) return !1;
  }
  return !0;
}
function os(e) {
  for (; e && e.firstChild;) e = e.firstChild;
  return e;
}
function as(e, t) {
  var n = os(e);
  e = 0;
  for (var r; n;) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t))
        return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n;) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = os(n);
  }
}
function ac(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
          ? ac(e, t.parentNode)
          : "contains" in e
            ? e.contains(t)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(t) & 16)
              : !1
    : !1;
}
function sc() {
  for (var e = window, t = fl(); t instanceof e.HTMLIFrameElement;) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = fl(e.document);
  }
  return t;
}
function bo(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function Up(e) {
  var t = sc(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (
    t !== n &&
    n &&
    n.ownerDocument &&
    ac(n.ownerDocument.documentElement, n)
  ) {
    if (r !== null && bo(n)) {
      if (
        ((t = r.start),
        (e = r.end),
        e === void 0 && (e = t),
        "selectionStart" in n)
      )
        ((n.selectionStart = t),
          (n.selectionEnd = Math.min(e, n.value.length)));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var l = n.textContent.length,
          i = Math.min(r.start, l);
        ((r = r.end === void 0 ? i : Math.min(r.end, l)),
          !e.extend && i > r && ((l = r), (r = i), (i = l)),
          (l = as(n, i)));
        var o = as(n, r);
        l &&
          o &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== l.node ||
            e.anchorOffset !== l.offset ||
            e.focusNode !== o.node ||
            e.focusOffset !== o.offset) &&
          ((t = t.createRange()),
          t.setStart(l.node, l.offset),
          e.removeAllRanges(),
          i > r
            ? (e.addRange(t), e.extend(o.node, o.offset))
            : (t.setEnd(o.node, o.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode);)
      e.nodeType === 1 &&
        t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      ((e = t[n]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top));
  }
}
var Bp = st && "documentMode" in document && 11 >= document.documentMode,
  un = null,
  eo = null,
  tr = null,
  to = !1;
function ss(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  to ||
    un == null ||
    un !== fl(r) ||
    ((r = un),
    "selectionStart" in r && bo(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (tr && pr(tr, r)) ||
      ((tr = r),
      (r = yl(eo, "onSelect")),
      0 < r.length &&
        ((t = new Jo("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = un))));
}
function Dr(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var cn = {
    animationend: Dr("Animation", "AnimationEnd"),
    animationiteration: Dr("Animation", "AnimationIteration"),
    animationstart: Dr("Animation", "AnimationStart"),
    transitionend: Dr("Transition", "TransitionEnd"),
  },
  hi = {},
  uc = {};
st &&
  ((uc = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete cn.animationend.animation,
    delete cn.animationiteration.animation,
    delete cn.animationstart.animation),
  "TransitionEvent" in window || delete cn.transitionend.transition);
function Bl(e) {
  if (hi[e]) return hi[e];
  if (!cn[e]) return e;
  var t = cn[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in uc) return (hi[e] = t[n]);
  return e;
}
var cc = Bl("animationend"),
  fc = Bl("animationiteration"),
  dc = Bl("animationstart"),
  pc = Bl("transitionend"),
  hc = new Map(),
  us =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
function It(e, t) {
  (hc.set(e, t), qt(t, [e]));
}
for (var mi = 0; mi < us.length; mi++) {
  var gi = us[mi],
    Vp = gi.toLowerCase(),
    Wp = gi[0].toUpperCase() + gi.slice(1);
  It(Vp, "on" + Wp);
}
It(cc, "onAnimationEnd");
It(fc, "onAnimationIteration");
It(dc, "onAnimationStart");
It("dblclick", "onDoubleClick");
It("focusin", "onFocus");
It("focusout", "onBlur");
It(pc, "onTransitionEnd");
En("onMouseEnter", ["mouseout", "mouseover"]);
En("onMouseLeave", ["mouseout", "mouseover"]);
En("onPointerEnter", ["pointerout", "pointerover"]);
En("onPointerLeave", ["pointerout", "pointerover"]);
qt(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(
    " ",
  ),
);
qt(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " ",
  ),
);
qt("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
qt(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" "),
);
qt(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" "),
);
qt(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
);
var Jn =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  Hp = new Set("cancel close invalid load scroll toggle".split(" ").concat(Jn));
function cs(e, t, n) {
  var r = e.type || "unknown-event";
  ((e.currentTarget = n), Vd(r, t, void 0, e), (e.currentTarget = null));
}
function mc(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      l = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (t)
        for (var o = r.length - 1; 0 <= o; o--) {
          var a = r[o],
            s = a.instance,
            c = a.currentTarget;
          if (((a = a.listener), s !== i && l.isPropagationStopped())) break e;
          (cs(l, a, c), (i = s));
        }
      else
        for (o = 0; o < r.length; o++) {
          if (
            ((a = r[o]),
            (s = a.instance),
            (c = a.currentTarget),
            (a = a.listener),
            s !== i && l.isPropagationStopped())
          )
            break e;
          (cs(l, a, c), (i = s));
        }
    }
  }
  if (pl) throw ((e = Ji), (pl = !1), (Ji = null), e);
}
function B(e, t) {
  var n = t[oo];
  n === void 0 && (n = t[oo] = new Set());
  var r = e + "__bubble";
  n.has(r) || (gc(t, e, 2, !1), n.add(r));
}
function vi(e, t, n) {
  var r = 0;
  (t && (r |= 4), gc(n, e, r, t));
}
var Ur = "_reactListening" + Math.random().toString(36).slice(2);
function hr(e) {
  if (!e[Ur]) {
    ((e[Ur] = !0),
      Nu.forEach(function (n) {
        n !== "selectionchange" && (Hp.has(n) || vi(n, !1, e), vi(n, !0, e));
      }));
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Ur] || ((t[Ur] = !0), vi("selectionchange", !1, t));
  }
}
function gc(e, t, n, r) {
  switch (bu(t)) {
    case 1:
      var l = lp;
      break;
    case 4:
      l = ip;
      break;
    default:
      l = Yo;
  }
  ((n = l.bind(null, t, n, e)),
    (l = void 0),
    !Xi ||
      (t !== "touchstart" && t !== "touchmove" && t !== "wheel") ||
      (l = !0),
    r
      ? l !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: l })
        : e.addEventListener(t, n, !0)
      : l !== void 0
        ? e.addEventListener(t, n, { passive: l })
        : e.addEventListener(t, n, !1));
}
function yi(e, t, n, r, l) {
  var i = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var o = r.tag;
      if (o === 3 || o === 4) {
        var a = r.stateNode.containerInfo;
        if (a === l || (a.nodeType === 8 && a.parentNode === l)) break;
        if (o === 4)
          for (o = r.return; o !== null;) {
            var s = o.tag;
            if (
              (s === 3 || s === 4) &&
              ((s = o.stateNode.containerInfo),
              s === l || (s.nodeType === 8 && s.parentNode === l))
            )
              return;
            o = o.return;
          }
        for (; a !== null;) {
          if (((o = Vt(a)), o === null)) return;
          if (((s = o.tag), s === 5 || s === 6)) {
            r = i = o;
            continue e;
          }
          a = a.parentNode;
        }
      }
      r = r.return;
    }
  Du(function () {
    var c = i,
      d = Ho(n),
      m = [];
    e: {
      var g = hc.get(e);
      if (g !== void 0) {
        var x = Jo,
          y = e;
        switch (e) {
          case "keypress":
            if (br(n) === 0) break e;
          case "keydown":
          case "keyup":
            x = wp;
            break;
          case "focusin":
            ((y = "focus"), (x = fi));
            break;
          case "focusout":
            ((y = "blur"), (x = fi));
            break;
          case "beforeblur":
          case "afterblur":
            x = fi;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            x = qa;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            x = sp;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            x = Np;
            break;
          case cc:
          case fc:
          case dc:
            x = fp;
            break;
          case pc:
            x = Cp;
            break;
          case "scroll":
            x = op;
            break;
          case "wheel":
            x = _p;
            break;
          case "copy":
          case "cut":
          case "paste":
            x = pp;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            x = es;
        }
        var w = (t & 4) !== 0,
          E = !w && e === "scroll",
          p = w ? (g !== null ? g + "Capture" : null) : g;
        w = [];
        for (var f = c, h; f !== null;) {
          h = f;
          var v = h.stateNode;
          if (
            (h.tag === 5 &&
              v !== null &&
              ((h = v),
              p !== null && ((v = sr(f, p)), v != null && w.push(mr(f, v, h)))),
            E)
          )
            break;
          f = f.return;
        }
        0 < w.length &&
          ((g = new x(g, y, null, n, d)), m.push({ event: g, listeners: w }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((g = e === "mouseover" || e === "pointerover"),
          (x = e === "mouseout" || e === "pointerout"),
          g &&
            n !== Gi &&
            (y = n.relatedTarget || n.fromElement) &&
            (Vt(y) || y[ut]))
        )
          break e;
        if (
          (x || g) &&
          ((g =
            d.window === d
              ? d
              : (g = d.ownerDocument)
                ? g.defaultView || g.parentWindow
                : window),
          x
            ? ((y = n.relatedTarget || n.toElement),
              (x = c),
              (y = y ? Vt(y) : null),
              y !== null &&
                ((E = bt(y)), y !== E || (y.tag !== 5 && y.tag !== 6)) &&
                (y = null))
            : ((x = null), (y = c)),
          x !== y)
        ) {
          if (
            ((w = qa),
            (v = "onMouseLeave"),
            (p = "onMouseEnter"),
            (f = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((w = es),
              (v = "onPointerLeave"),
              (p = "onPointerEnter"),
              (f = "pointer")),
            (E = x == null ? g : fn(x)),
            (h = y == null ? g : fn(y)),
            (g = new w(v, f + "leave", x, n, d)),
            (g.target = E),
            (g.relatedTarget = h),
            (v = null),
            Vt(d) === c &&
              ((w = new w(p, f + "enter", y, n, d)),
              (w.target = h),
              (w.relatedTarget = E),
              (v = w)),
            (E = v),
            x && y)
          )
            t: {
              for (w = x, p = y, f = 0, h = w; h; h = ln(h)) f++;
              for (h = 0, v = p; v; v = ln(v)) h++;
              for (; 0 < f - h;) ((w = ln(w)), f--);
              for (; 0 < h - f;) ((p = ln(p)), h--);
              for (; f--;) {
                if (w === p || (p !== null && w === p.alternate)) break t;
                ((w = ln(w)), (p = ln(p)));
              }
              w = null;
            }
          else w = null;
          (x !== null && fs(m, g, x, w, !1),
            y !== null && E !== null && fs(m, E, y, w, !0));
        }
      }
      e: {
        if (
          ((g = c ? fn(c) : window),
          (x = g.nodeName && g.nodeName.toLowerCase()),
          x === "select" || (x === "input" && g.type === "file"))
        )
          var N = zp;
        else if (rs(g))
          if (ic) N = Ap;
          else {
            N = Fp;
            var j = Ip;
          }
        else
          (x = g.nodeName) &&
            x.toLowerCase() === "input" &&
            (g.type === "checkbox" || g.type === "radio") &&
            (N = $p);
        if (N && (N = N(e, c))) {
          lc(m, N, n, d);
          break e;
        }
        (j && j(e, g, c),
          e === "focusout" &&
            (j = g._wrapperState) &&
            j.controlled &&
            g.type === "number" &&
            Vi(g, "number", g.value));
      }
      switch (((j = c ? fn(c) : window), e)) {
        case "focusin":
          (rs(j) || j.contentEditable === "true") &&
            ((un = j), (eo = c), (tr = null));
          break;
        case "focusout":
          tr = eo = un = null;
          break;
        case "mousedown":
          to = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((to = !1), ss(m, n, d));
          break;
        case "selectionchange":
          if (Bp) break;
        case "keydown":
        case "keyup":
          ss(m, n, d);
      }
      var P;
      if (qo)
        e: {
          switch (e) {
            case "compositionstart":
              var L = "onCompositionStart";
              break e;
            case "compositionend":
              L = "onCompositionEnd";
              break e;
            case "compositionupdate":
              L = "onCompositionUpdate";
              break e;
          }
          L = void 0;
        }
      else
        sn
          ? nc(e, n) && (L = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (L = "onCompositionStart");
      (L &&
        (tc &&
          n.locale !== "ko" &&
          (sn || L !== "onCompositionStart"
            ? L === "onCompositionEnd" && sn && (P = ec())
            : ((St = d),
              (Xo = "value" in St ? St.value : St.textContent),
              (sn = !0))),
        (j = yl(c, L)),
        0 < j.length &&
          ((L = new ba(L, e, null, n, d)),
          m.push({ event: L, listeners: j }),
          P ? (L.data = P) : ((P = rc(n)), P !== null && (L.data = P)))),
        (P = Tp ? Lp(e, n) : Mp(e, n)) &&
          ((c = yl(c, "onBeforeInput")),
          0 < c.length &&
            ((d = new ba("onBeforeInput", "beforeinput", null, n, d)),
            m.push({ event: d, listeners: c }),
            (d.data = P))));
    }
    mc(m, t);
  });
}
function mr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function yl(e, t) {
  for (var n = t + "Capture", r = []; e !== null;) {
    var l = e,
      i = l.stateNode;
    (l.tag === 5 &&
      i !== null &&
      ((l = i),
      (i = sr(e, n)),
      i != null && r.unshift(mr(e, i, l)),
      (i = sr(e, t)),
      i != null && r.push(mr(e, i, l))),
      (e = e.return));
  }
  return r;
}
function ln(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function fs(e, t, n, r, l) {
  for (var i = t._reactName, o = []; n !== null && n !== r;) {
    var a = n,
      s = a.alternate,
      c = a.stateNode;
    if (s !== null && s === r) break;
    (a.tag === 5 &&
      c !== null &&
      ((a = c),
      l
        ? ((s = sr(n, i)), s != null && o.unshift(mr(n, s, a)))
        : l || ((s = sr(n, i)), s != null && o.push(mr(n, s, a)))),
      (n = n.return));
  }
  o.length !== 0 && e.push({ event: t, listeners: o });
}
var Qp = /\r\n?/g,
  Kp = /\u0000|\uFFFD/g;
function ds(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      Qp,
      `
`,
    )
    .replace(Kp, "");
}
function Br(e, t, n) {
  if (((t = ds(t)), ds(e) !== t && n)) throw Error(k(425));
}
function xl() {}
var no = null,
  ro = null;
function lo(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var io = typeof setTimeout == "function" ? setTimeout : void 0,
  Gp = typeof clearTimeout == "function" ? clearTimeout : void 0,
  ps = typeof Promise == "function" ? Promise : void 0,
  Yp =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof ps < "u"
        ? function (e) {
            return ps.resolve(null).then(e).catch(Xp);
          }
        : io;
function Xp(e) {
  setTimeout(function () {
    throw e;
  });
}
function xi(e, t) {
  var n = t,
    r = 0;
  do {
    var l = n.nextSibling;
    if ((e.removeChild(n), l && l.nodeType === 8))
      if (((n = l.data), n === "/$")) {
        if (r === 0) {
          (e.removeChild(l), fr(t));
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = l;
  } while (n);
  fr(t);
}
function _t(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function hs(e) {
  e = e.previousSibling;
  for (var t = 0; e;) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var zn = Math.random().toString(36).slice(2),
  Ze = "__reactFiber$" + zn,
  gr = "__reactProps$" + zn,
  ut = "__reactContainer$" + zn,
  oo = "__reactEvents$" + zn,
  Jp = "__reactListeners$" + zn,
  Zp = "__reactHandles$" + zn;
function Vt(e) {
  var t = e[Ze];
  if (t) return t;
  for (var n = e.parentNode; n;) {
    if ((t = n[ut] || n[Ze])) {
      if (
        ((n = t.alternate),
        t.child !== null || (n !== null && n.child !== null))
      )
        for (e = hs(e); e !== null;) {
          if ((n = e[Ze])) return n;
          e = hs(e);
        }
      return t;
    }
    ((e = n), (n = e.parentNode));
  }
  return null;
}
function Pr(e) {
  return (
    (e = e[Ze] || e[ut]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function fn(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(k(33));
}
function Vl(e) {
  return e[gr] || null;
}
var ao = [],
  dn = -1;
function Ft(e) {
  return { current: e };
}
function V(e) {
  0 > dn || ((e.current = ao[dn]), (ao[dn] = null), dn--);
}
function U(e, t) {
  (dn++, (ao[dn] = e.current), (e.current = t));
}
var zt = {},
  pe = Ft(zt),
  Se = Ft(!1),
  Gt = zt;
function Cn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return zt;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var l = {},
    i;
  for (i in n) l[i] = t[i];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = l)),
    l
  );
}
function ke(e) {
  return ((e = e.childContextTypes), e != null);
}
function wl() {
  (V(Se), V(pe));
}
function ms(e, t, n) {
  if (pe.current !== zt) throw Error(k(168));
  (U(pe, t), U(Se, n));
}
function vc(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function"))
    return n;
  r = r.getChildContext();
  for (var l in r) if (!(l in t)) throw Error(k(108, Id(e) || "Unknown", l));
  return X({}, n, r);
}
function Sl(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || zt),
    (Gt = pe.current),
    U(pe, e),
    U(Se, Se.current),
    !0
  );
}
function gs(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(k(169));
  (n
    ? ((e = vc(e, t, Gt)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      V(Se),
      V(pe),
      U(pe, e))
    : V(Se),
    U(Se, n));
}
var lt = null,
  Wl = !1,
  wi = !1;
function yc(e) {
  lt === null ? (lt = [e]) : lt.push(e);
}
function qp(e) {
  ((Wl = !0), yc(e));
}
function $t() {
  if (!wi && lt !== null) {
    wi = !0;
    var e = 0,
      t = D;
    try {
      var n = lt;
      for (D = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      ((lt = null), (Wl = !1));
    } catch (l) {
      throw (lt !== null && (lt = lt.slice(e + 1)), Wu(Qo, $t), l);
    } finally {
      ((D = t), (wi = !1));
    }
  }
  return null;
}
var pn = [],
  hn = 0,
  kl = null,
  Nl = 0,
  ze = [],
  Ie = 0,
  Yt = null,
  it = 1,
  ot = "";
function Ut(e, t) {
  ((pn[hn++] = Nl), (pn[hn++] = kl), (kl = e), (Nl = t));
}
function xc(e, t, n) {
  ((ze[Ie++] = it), (ze[Ie++] = ot), (ze[Ie++] = Yt), (Yt = e));
  var r = it;
  e = ot;
  var l = 32 - Qe(r) - 1;
  ((r &= ~(1 << l)), (n += 1));
  var i = 32 - Qe(t) + l;
  if (30 < i) {
    var o = l - (l % 5);
    ((i = (r & ((1 << o) - 1)).toString(32)),
      (r >>= o),
      (l -= o),
      (it = (1 << (32 - Qe(t) + l)) | (n << l) | r),
      (ot = i + e));
  } else ((it = (1 << i) | (n << l) | r), (ot = e));
}
function ea(e) {
  e.return !== null && (Ut(e, 1), xc(e, 1, 0));
}
function ta(e) {
  for (; e === kl;)
    ((kl = pn[--hn]), (pn[hn] = null), (Nl = pn[--hn]), (pn[hn] = null));
  for (; e === Yt;)
    ((Yt = ze[--Ie]),
      (ze[Ie] = null),
      (ot = ze[--Ie]),
      (ze[Ie] = null),
      (it = ze[--Ie]),
      (ze[Ie] = null));
}
var Te = null,
  Pe = null,
  H = !1,
  He = null;
function wc(e, t) {
  var n = Fe(5, null, null, 0);
  ((n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
}
function vs(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t =
          t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase()
            ? null
            : t),
        t !== null
          ? ((e.stateNode = t), (Te = e), (Pe = _t(t.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (Te = e), (Pe = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = Yt !== null ? { id: it, overflow: ot } : null),
            (e.memoizedState = {
              dehydrated: t,
              treeContext: n,
              retryLane: 1073741824,
            }),
            (n = Fe(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (Te = e),
            (Pe = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function so(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function uo(e) {
  if (H) {
    var t = Pe;
    if (t) {
      var n = t;
      if (!vs(e, t)) {
        if (so(e)) throw Error(k(418));
        t = _t(n.nextSibling);
        var r = Te;
        t && vs(e, t)
          ? wc(r, n)
          : ((e.flags = (e.flags & -4097) | 2), (H = !1), (Te = e));
      }
    } else {
      if (so(e)) throw Error(k(418));
      ((e.flags = (e.flags & -4097) | 2), (H = !1), (Te = e));
    }
  }
}
function ys(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;)
    e = e.return;
  Te = e;
}
function Vr(e) {
  if (e !== Te) return !1;
  if (!H) return (ys(e), (H = !0), !1);
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type),
      (t = t !== "head" && t !== "body" && !lo(e.type, e.memoizedProps))),
    t && (t = Pe))
  ) {
    if (so(e)) throw (Sc(), Error(k(418)));
    for (; t;) (wc(e, t), (t = _t(t.nextSibling)));
  }
  if ((ys(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(k(317));
    e: {
      for (e = e.nextSibling, t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Pe = _t(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Pe = null;
    }
  } else Pe = Te ? _t(e.stateNode.nextSibling) : null;
  return !0;
}
function Sc() {
  for (var e = Pe; e;) e = _t(e.nextSibling);
}
function jn() {
  ((Pe = Te = null), (H = !1));
}
function na(e) {
  He === null ? (He = [e]) : He.push(e);
}
var bp = dt.ReactCurrentBatchConfig;
function Wn(e, t, n) {
  if (
    ((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(k(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(k(147, e));
      var l = r,
        i = "" + e;
      return t !== null &&
        t.ref !== null &&
        typeof t.ref == "function" &&
        t.ref._stringRef === i
        ? t.ref
        : ((t = function (o) {
            var a = l.refs;
            o === null ? delete a[i] : (a[i] = o);
          }),
          (t._stringRef = i),
          t);
    }
    if (typeof e != "string") throw Error(k(284));
    if (!n._owner) throw Error(k(290, e));
  }
  return e;
}
function Wr(e, t) {
  throw (
    (e = Object.prototype.toString.call(t)),
    Error(
      k(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(t).join(", ") + "}"
          : e,
      ),
    )
  );
}
function xs(e) {
  var t = e._init;
  return t(e._payload);
}
function kc(e) {
  function t(p, f) {
    if (e) {
      var h = p.deletions;
      h === null ? ((p.deletions = [f]), (p.flags |= 16)) : h.push(f);
    }
  }
  function n(p, f) {
    if (!e) return null;
    for (; f !== null;) (t(p, f), (f = f.sibling));
    return null;
  }
  function r(p, f) {
    for (p = new Map(); f !== null;)
      (f.key !== null ? p.set(f.key, f) : p.set(f.index, f), (f = f.sibling));
    return p;
  }
  function l(p, f) {
    return ((p = Mt(p, f)), (p.index = 0), (p.sibling = null), p);
  }
  function i(p, f, h) {
    return (
      (p.index = h),
      e
        ? ((h = p.alternate),
          h !== null
            ? ((h = h.index), h < f ? ((p.flags |= 2), f) : h)
            : ((p.flags |= 2), f))
        : ((p.flags |= 1048576), f)
    );
  }
  function o(p) {
    return (e && p.alternate === null && (p.flags |= 2), p);
  }
  function a(p, f, h, v) {
    return f === null || f.tag !== 6
      ? ((f = _i(h, p.mode, v)), (f.return = p), f)
      : ((f = l(f, h)), (f.return = p), f);
  }
  function s(p, f, h, v) {
    var N = h.type;
    return N === an
      ? d(p, f, h.props.children, v, h.key)
      : f !== null &&
          (f.elementType === N ||
            (typeof N == "object" &&
              N !== null &&
              N.$$typeof === vt &&
              xs(N) === f.type))
        ? ((v = l(f, h.props)), (v.ref = Wn(p, f, h)), (v.return = p), v)
        : ((v = ol(h.type, h.key, h.props, null, p.mode, v)),
          (v.ref = Wn(p, f, h)),
          (v.return = p),
          v);
  }
  function c(p, f, h, v) {
    return f === null ||
      f.tag !== 4 ||
      f.stateNode.containerInfo !== h.containerInfo ||
      f.stateNode.implementation !== h.implementation
      ? ((f = Pi(h, p.mode, v)), (f.return = p), f)
      : ((f = l(f, h.children || [])), (f.return = p), f);
  }
  function d(p, f, h, v, N) {
    return f === null || f.tag !== 7
      ? ((f = Kt(h, p.mode, v, N)), (f.return = p), f)
      : ((f = l(f, h)), (f.return = p), f);
  }
  function m(p, f, h) {
    if ((typeof f == "string" && f !== "") || typeof f == "number")
      return ((f = _i("" + f, p.mode, h)), (f.return = p), f);
    if (typeof f == "object" && f !== null) {
      switch (f.$$typeof) {
        case Rr:
          return (
            (h = ol(f.type, f.key, f.props, null, p.mode, h)),
            (h.ref = Wn(p, null, f)),
            (h.return = p),
            h
          );
        case on:
          return ((f = Pi(f, p.mode, h)), (f.return = p), f);
        case vt:
          var v = f._init;
          return m(p, v(f._payload), h);
      }
      if (Yn(f) || An(f))
        return ((f = Kt(f, p.mode, h, null)), (f.return = p), f);
      Wr(p, f);
    }
    return null;
  }
  function g(p, f, h, v) {
    var N = f !== null ? f.key : null;
    if ((typeof h == "string" && h !== "") || typeof h == "number")
      return N !== null ? null : a(p, f, "" + h, v);
    if (typeof h == "object" && h !== null) {
      switch (h.$$typeof) {
        case Rr:
          return h.key === N ? s(p, f, h, v) : null;
        case on:
          return h.key === N ? c(p, f, h, v) : null;
        case vt:
          return ((N = h._init), g(p, f, N(h._payload), v));
      }
      if (Yn(h) || An(h)) return N !== null ? null : d(p, f, h, v, null);
      Wr(p, h);
    }
    return null;
  }
  function x(p, f, h, v, N) {
    if ((typeof v == "string" && v !== "") || typeof v == "number")
      return ((p = p.get(h) || null), a(f, p, "" + v, N));
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case Rr:
          return (
            (p = p.get(v.key === null ? h : v.key) || null),
            s(f, p, v, N)
          );
        case on:
          return (
            (p = p.get(v.key === null ? h : v.key) || null),
            c(f, p, v, N)
          );
        case vt:
          var j = v._init;
          return x(p, f, h, j(v._payload), N);
      }
      if (Yn(v) || An(v)) return ((p = p.get(h) || null), d(f, p, v, N, null));
      Wr(f, v);
    }
    return null;
  }
  function y(p, f, h, v) {
    for (
      var N = null, j = null, P = f, L = (f = 0), I = null;
      P !== null && L < h.length;
      L++
    ) {
      P.index > L ? ((I = P), (P = null)) : (I = P.sibling);
      var O = g(p, P, h[L], v);
      if (O === null) {
        P === null && (P = I);
        break;
      }
      (e && P && O.alternate === null && t(p, P),
        (f = i(O, f, L)),
        j === null ? (N = O) : (j.sibling = O),
        (j = O),
        (P = I));
    }
    if (L === h.length) return (n(p, P), H && Ut(p, L), N);
    if (P === null) {
      for (; L < h.length; L++)
        ((P = m(p, h[L], v)),
          P !== null &&
            ((f = i(P, f, L)),
            j === null ? (N = P) : (j.sibling = P),
            (j = P)));
      return (H && Ut(p, L), N);
    }
    for (P = r(p, P); L < h.length; L++)
      ((I = x(P, p, L, h[L], v)),
        I !== null &&
          (e && I.alternate !== null && P.delete(I.key === null ? L : I.key),
          (f = i(I, f, L)),
          j === null ? (N = I) : (j.sibling = I),
          (j = I)));
    return (
      e &&
        P.forEach(function (re) {
          return t(p, re);
        }),
      H && Ut(p, L),
      N
    );
  }
  function w(p, f, h, v) {
    var N = An(h);
    if (typeof N != "function") throw Error(k(150));
    if (((h = N.call(h)), h == null)) throw Error(k(151));
    for (
      var j = (N = null), P = f, L = (f = 0), I = null, O = h.next();
      P !== null && !O.done;
      L++, O = h.next()
    ) {
      P.index > L ? ((I = P), (P = null)) : (I = P.sibling);
      var re = g(p, P, O.value, v);
      if (re === null) {
        P === null && (P = I);
        break;
      }
      (e && P && re.alternate === null && t(p, P),
        (f = i(re, f, L)),
        j === null ? (N = re) : (j.sibling = re),
        (j = re),
        (P = I));
    }
    if (O.done) return (n(p, P), H && Ut(p, L), N);
    if (P === null) {
      for (; !O.done; L++, O = h.next())
        ((O = m(p, O.value, v)),
          O !== null &&
            ((f = i(O, f, L)),
            j === null ? (N = O) : (j.sibling = O),
            (j = O)));
      return (H && Ut(p, L), N);
    }
    for (P = r(p, P); !O.done; L++, O = h.next())
      ((O = x(P, p, L, O.value, v)),
        O !== null &&
          (e && O.alternate !== null && P.delete(O.key === null ? L : O.key),
          (f = i(O, f, L)),
          j === null ? (N = O) : (j.sibling = O),
          (j = O)));
    return (
      e &&
        P.forEach(function (Ue) {
          return t(p, Ue);
        }),
      H && Ut(p, L),
      N
    );
  }
  function E(p, f, h, v) {
    if (
      (typeof h == "object" &&
        h !== null &&
        h.type === an &&
        h.key === null &&
        (h = h.props.children),
      typeof h == "object" && h !== null)
    ) {
      switch (h.$$typeof) {
        case Rr:
          e: {
            for (var N = h.key, j = f; j !== null;) {
              if (j.key === N) {
                if (((N = h.type), N === an)) {
                  if (j.tag === 7) {
                    (n(p, j.sibling),
                      (f = l(j, h.props.children)),
                      (f.return = p),
                      (p = f));
                    break e;
                  }
                } else if (
                  j.elementType === N ||
                  (typeof N == "object" &&
                    N !== null &&
                    N.$$typeof === vt &&
                    xs(N) === j.type)
                ) {
                  (n(p, j.sibling),
                    (f = l(j, h.props)),
                    (f.ref = Wn(p, j, h)),
                    (f.return = p),
                    (p = f));
                  break e;
                }
                n(p, j);
                break;
              } else t(p, j);
              j = j.sibling;
            }
            h.type === an
              ? ((f = Kt(h.props.children, p.mode, v, h.key)),
                (f.return = p),
                (p = f))
              : ((v = ol(h.type, h.key, h.props, null, p.mode, v)),
                (v.ref = Wn(p, f, h)),
                (v.return = p),
                (p = v));
          }
          return o(p);
        case on:
          e: {
            for (j = h.key; f !== null;) {
              if (f.key === j)
                if (
                  f.tag === 4 &&
                  f.stateNode.containerInfo === h.containerInfo &&
                  f.stateNode.implementation === h.implementation
                ) {
                  (n(p, f.sibling),
                    (f = l(f, h.children || [])),
                    (f.return = p),
                    (p = f));
                  break e;
                } else {
                  n(p, f);
                  break;
                }
              else t(p, f);
              f = f.sibling;
            }
            ((f = Pi(h, p.mode, v)), (f.return = p), (p = f));
          }
          return o(p);
        case vt:
          return ((j = h._init), E(p, f, j(h._payload), v));
      }
      if (Yn(h)) return y(p, f, h, v);
      if (An(h)) return w(p, f, h, v);
      Wr(p, h);
    }
    return (typeof h == "string" && h !== "") || typeof h == "number"
      ? ((h = "" + h),
        f !== null && f.tag === 6
          ? (n(p, f.sibling), (f = l(f, h)), (f.return = p), (p = f))
          : (n(p, f), (f = _i(h, p.mode, v)), (f.return = p), (p = f)),
        o(p))
      : n(p, f);
  }
  return E;
}
var _n = kc(!0),
  Nc = kc(!1),
  El = Ft(null),
  Cl = null,
  mn = null,
  ra = null;
function la() {
  ra = mn = Cl = null;
}
function ia(e) {
  var t = El.current;
  (V(El), (e._currentValue = t));
}
function co(e, t, n) {
  for (; e !== null;) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function kn(e, t) {
  ((Cl = e),
    (ra = mn = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & t && (we = !0), (e.firstContext = null)));
}
function Ae(e) {
  var t = e._currentValue;
  if (ra !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), mn === null)) {
      if (Cl === null) throw Error(k(308));
      ((mn = e), (Cl.dependencies = { lanes: 0, firstContext: e }));
    } else mn = mn.next = e;
  return t;
}
var Wt = null;
function oa(e) {
  Wt === null ? (Wt = [e]) : Wt.push(e);
}
function Ec(e, t, n, r) {
  var l = t.interleaved;
  return (
    l === null ? ((n.next = n), oa(t)) : ((n.next = l.next), (l.next = n)),
    (t.interleaved = n),
    ct(e, r)
  );
}
function ct(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;)
    ((e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return));
  return n.tag === 3 ? n.stateNode : null;
}
var yt = !1;
function aa(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Cc(e, t) {
  ((e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      }));
}
function at(e, t) {
  return {
    eventTime: e,
    lane: t,
    tag: 0,
    payload: null,
    callback: null,
    next: null,
  };
}
function Pt(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), $ & 2)) {
    var l = r.pending;
    return (
      l === null ? (t.next = t) : ((t.next = l.next), (l.next = t)),
      (r.pending = t),
      ct(e, n)
    );
  }
  return (
    (l = r.interleaved),
    l === null ? ((t.next = t), oa(r)) : ((t.next = l.next), (l.next = t)),
    (r.interleaved = t),
    ct(e, n)
  );
}
function el(e, t, n) {
  if (
    ((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))
  ) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Ko(e, n));
  }
}
function ws(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var l = null,
      i = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var o = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (i === null ? (l = i = o) : (i = i.next = o), (n = n.next));
      } while (n !== null);
      i === null ? (l = i = t) : (i = i.next = t);
    } else l = i = t;
    ((n = {
      baseState: r.baseState,
      firstBaseUpdate: l,
      lastBaseUpdate: i,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n));
    return;
  }
  ((e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t));
}
function jl(e, t, n, r) {
  var l = e.updateQueue;
  yt = !1;
  var i = l.firstBaseUpdate,
    o = l.lastBaseUpdate,
    a = l.shared.pending;
  if (a !== null) {
    l.shared.pending = null;
    var s = a,
      c = s.next;
    ((s.next = null), o === null ? (i = c) : (o.next = c), (o = s));
    var d = e.alternate;
    d !== null &&
      ((d = d.updateQueue),
      (a = d.lastBaseUpdate),
      a !== o &&
        (a === null ? (d.firstBaseUpdate = c) : (a.next = c),
        (d.lastBaseUpdate = s)));
  }
  if (i !== null) {
    var m = l.baseState;
    ((o = 0), (d = c = s = null), (a = i));
    do {
      var g = a.lane,
        x = a.eventTime;
      if ((r & g) === g) {
        d !== null &&
          (d = d.next =
            {
              eventTime: x,
              lane: 0,
              tag: a.tag,
              payload: a.payload,
              callback: a.callback,
              next: null,
            });
        e: {
          var y = e,
            w = a;
          switch (((g = t), (x = n), w.tag)) {
            case 1:
              if (((y = w.payload), typeof y == "function")) {
                m = y.call(x, m, g);
                break e;
              }
              m = y;
              break e;
            case 3:
              y.flags = (y.flags & -65537) | 128;
            case 0:
              if (
                ((y = w.payload),
                (g = typeof y == "function" ? y.call(x, m, g) : y),
                g == null)
              )
                break e;
              m = X({}, m, g);
              break e;
            case 2:
              yt = !0;
          }
        }
        a.callback !== null &&
          a.lane !== 0 &&
          ((e.flags |= 64),
          (g = l.effects),
          g === null ? (l.effects = [a]) : g.push(a));
      } else
        ((x = {
          eventTime: x,
          lane: g,
          tag: a.tag,
          payload: a.payload,
          callback: a.callback,
          next: null,
        }),
          d === null ? ((c = d = x), (s = m)) : (d = d.next = x),
          (o |= g));
      if (((a = a.next), a === null)) {
        if (((a = l.shared.pending), a === null)) break;
        ((g = a),
          (a = g.next),
          (g.next = null),
          (l.lastBaseUpdate = g),
          (l.shared.pending = null));
      }
    } while (!0);
    if (
      (d === null && (s = m),
      (l.baseState = s),
      (l.firstBaseUpdate = c),
      (l.lastBaseUpdate = d),
      (t = l.shared.interleaved),
      t !== null)
    ) {
      l = t;
      do ((o |= l.lane), (l = l.next));
      while (l !== t);
    } else i === null && (l.shared.lanes = 0);
    ((Jt |= o), (e.lanes = o), (e.memoizedState = m));
  }
}
function Ss(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        l = r.callback;
      if (l !== null) {
        if (((r.callback = null), (r = n), typeof l != "function"))
          throw Error(k(191, l));
        l.call(r);
      }
    }
}
var Tr = {},
  be = Ft(Tr),
  vr = Ft(Tr),
  yr = Ft(Tr);
function Ht(e) {
  if (e === Tr) throw Error(k(174));
  return e;
}
function sa(e, t) {
  switch ((U(yr, t), U(vr, e), U(be, Tr), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : Hi(null, "");
      break;
    default:
      ((e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = Hi(t, e)));
  }
  (V(be), U(be, t));
}
function Pn() {
  (V(be), V(vr), V(yr));
}
function jc(e) {
  Ht(yr.current);
  var t = Ht(be.current),
    n = Hi(t, e.type);
  t !== n && (U(vr, e), U(be, n));
}
function ua(e) {
  vr.current === e && (V(be), V(vr));
}
var K = Ft(0);
function _l(e) {
  for (var t = e; t !== null;) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (
        n !== null &&
        ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!")
      )
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null;) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
  return null;
}
var Si = [];
function ca() {
  for (var e = 0; e < Si.length; e++)
    Si[e]._workInProgressVersionPrimary = null;
  Si.length = 0;
}
var tl = dt.ReactCurrentDispatcher,
  ki = dt.ReactCurrentBatchConfig,
  Xt = 0,
  G = null,
  te = null,
  ie = null,
  Pl = !1,
  nr = !1,
  xr = 0,
  eh = 0;
function ce() {
  throw Error(k(321));
}
function fa(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++)
    if (!Ge(e[n], t[n])) return !1;
  return !0;
}
function da(e, t, n, r, l, i) {
  if (
    ((Xt = i),
    (G = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (tl.current = e === null || e.memoizedState === null ? lh : ih),
    (e = n(r, l)),
    nr)
  ) {
    i = 0;
    do {
      if (((nr = !1), (xr = 0), 25 <= i)) throw Error(k(301));
      ((i += 1),
        (ie = te = null),
        (t.updateQueue = null),
        (tl.current = oh),
        (e = n(r, l)));
    } while (nr);
  }
  if (
    ((tl.current = Tl),
    (t = te !== null && te.next !== null),
    (Xt = 0),
    (ie = te = G = null),
    (Pl = !1),
    t)
  )
    throw Error(k(300));
  return e;
}
function pa() {
  var e = xr !== 0;
  return ((xr = 0), e);
}
function Je() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null,
  };
  return (ie === null ? (G.memoizedState = ie = e) : (ie = ie.next = e), ie);
}
function De() {
  if (te === null) {
    var e = G.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = te.next;
  var t = ie === null ? G.memoizedState : ie.next;
  if (t !== null) ((ie = t), (te = e));
  else {
    if (e === null) throw Error(k(310));
    ((te = e),
      (e = {
        memoizedState: te.memoizedState,
        baseState: te.baseState,
        baseQueue: te.baseQueue,
        queue: te.queue,
        next: null,
      }),
      ie === null ? (G.memoizedState = ie = e) : (ie = ie.next = e));
  }
  return ie;
}
function wr(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Ni(e) {
  var t = De(),
    n = t.queue;
  if (n === null) throw Error(k(311));
  n.lastRenderedReducer = e;
  var r = te,
    l = r.baseQueue,
    i = n.pending;
  if (i !== null) {
    if (l !== null) {
      var o = l.next;
      ((l.next = i.next), (i.next = o));
    }
    ((r.baseQueue = l = i), (n.pending = null));
  }
  if (l !== null) {
    ((i = l.next), (r = r.baseState));
    var a = (o = null),
      s = null,
      c = i;
    do {
      var d = c.lane;
      if ((Xt & d) === d)
        (s !== null &&
          (s = s.next =
            {
              lane: 0,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null,
            }),
          (r = c.hasEagerState ? c.eagerState : e(r, c.action)));
      else {
        var m = {
          lane: d,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null,
        };
        (s === null ? ((a = s = m), (o = r)) : (s = s.next = m),
          (G.lanes |= d),
          (Jt |= d));
      }
      c = c.next;
    } while (c !== null && c !== i);
    (s === null ? (o = r) : (s.next = a),
      Ge(r, t.memoizedState) || (we = !0),
      (t.memoizedState = r),
      (t.baseState = o),
      (t.baseQueue = s),
      (n.lastRenderedState = r));
  }
  if (((e = n.interleaved), e !== null)) {
    l = e;
    do ((i = l.lane), (G.lanes |= i), (Jt |= i), (l = l.next));
    while (l !== e);
  } else l === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Ei(e) {
  var t = De(),
    n = t.queue;
  if (n === null) throw Error(k(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    l = n.pending,
    i = t.memoizedState;
  if (l !== null) {
    n.pending = null;
    var o = (l = l.next);
    do ((i = e(i, o.action)), (o = o.next));
    while (o !== l);
    (Ge(i, t.memoizedState) || (we = !0),
      (t.memoizedState = i),
      t.baseQueue === null && (t.baseState = i),
      (n.lastRenderedState = i));
  }
  return [i, r];
}
function _c() {}
function Pc(e, t) {
  var n = G,
    r = De(),
    l = t(),
    i = !Ge(r.memoizedState, l);
  if (
    (i && ((r.memoizedState = l), (we = !0)),
    (r = r.queue),
    ha(Mc.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || i || (ie !== null && ie.memoizedState.tag & 1))
  ) {
    if (
      ((n.flags |= 2048),
      Sr(9, Lc.bind(null, n, r, l, t), void 0, null),
      oe === null)
    )
      throw Error(k(349));
    Xt & 30 || Tc(n, t, l);
  }
  return l;
}
function Tc(e, t, n) {
  ((e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = G.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (G.updateQueue = t),
        (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
}
function Lc(e, t, n, r) {
  ((t.value = n), (t.getSnapshot = r), Rc(t) && Oc(e));
}
function Mc(e, t, n) {
  return n(function () {
    Rc(t) && Oc(e);
  });
}
function Rc(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !Ge(e, n);
  } catch {
    return !0;
  }
}
function Oc(e) {
  var t = ct(e, 1);
  t !== null && Ke(t, e, 1, -1);
}
function ks(e) {
  var t = Je();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: wr,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = rh.bind(null, G, e)),
    [t.memoizedState, e]
  );
}
function Sr(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = G.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }),
        (G.updateQueue = t),
        (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function zc() {
  return De().memoizedState;
}
function nl(e, t, n, r) {
  var l = Je();
  ((G.flags |= e),
    (l.memoizedState = Sr(1 | t, n, void 0, r === void 0 ? null : r)));
}
function Hl(e, t, n, r) {
  var l = De();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (te !== null) {
    var o = te.memoizedState;
    if (((i = o.destroy), r !== null && fa(r, o.deps))) {
      l.memoizedState = Sr(t, n, i, r);
      return;
    }
  }
  ((G.flags |= e), (l.memoizedState = Sr(1 | t, n, i, r)));
}
function Ns(e, t) {
  return nl(8390656, 8, e, t);
}
function ha(e, t) {
  return Hl(2048, 8, e, t);
}
function Ic(e, t) {
  return Hl(4, 2, e, t);
}
function Fc(e, t) {
  return Hl(4, 4, e, t);
}
function $c(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function Ac(e, t, n) {
  return (
    (n = n != null ? n.concat([e]) : null),
    Hl(4, 4, $c.bind(null, t, e), n)
  );
}
function ma() {}
function Dc(e, t) {
  var n = De();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && fa(t, r[1])
    ? r[0]
    : ((n.memoizedState = [e, t]), e);
}
function Uc(e, t) {
  var n = De();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && fa(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function Bc(e, t, n) {
  return Xt & 21
    ? (Ge(n, t) || ((n = Ku()), (G.lanes |= n), (Jt |= n), (e.baseState = !0)),
      t)
    : (e.baseState && ((e.baseState = !1), (we = !0)), (e.memoizedState = n));
}
function th(e, t) {
  var n = D;
  ((D = n !== 0 && 4 > n ? n : 4), e(!0));
  var r = ki.transition;
  ki.transition = {};
  try {
    (e(!1), t());
  } finally {
    ((D = n), (ki.transition = r));
  }
}
function Vc() {
  return De().memoizedState;
}
function nh(e, t, n) {
  var r = Lt(e);
  if (
    ((n = {
      lane: r,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null,
    }),
    Wc(e))
  )
    Hc(t, n);
  else if (((n = Ec(e, t, n, r)), n !== null)) {
    var l = ge();
    (Ke(n, e, r, l), Qc(n, t, r));
  }
}
function rh(e, t, n) {
  var r = Lt(e),
    l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (Wc(e)) Hc(t, l);
  else {
    var i = e.alternate;
    if (
      e.lanes === 0 &&
      (i === null || i.lanes === 0) &&
      ((i = t.lastRenderedReducer), i !== null)
    )
      try {
        var o = t.lastRenderedState,
          a = i(o, n);
        if (((l.hasEagerState = !0), (l.eagerState = a), Ge(a, o))) {
          var s = t.interleaved;
          (s === null
            ? ((l.next = l), oa(t))
            : ((l.next = s.next), (s.next = l)),
            (t.interleaved = l));
          return;
        }
      } catch {
      } finally {
      }
    ((n = Ec(e, t, l, r)),
      n !== null && ((l = ge()), Ke(n, e, r, l), Qc(n, t, r)));
  }
}
function Wc(e) {
  var t = e.alternate;
  return e === G || (t !== null && t === G);
}
function Hc(e, t) {
  nr = Pl = !0;
  var n = e.pending;
  (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)),
    (e.pending = t));
}
function Qc(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Ko(e, n));
  }
}
var Tl = {
    readContext: Ae,
    useCallback: ce,
    useContext: ce,
    useEffect: ce,
    useImperativeHandle: ce,
    useInsertionEffect: ce,
    useLayoutEffect: ce,
    useMemo: ce,
    useReducer: ce,
    useRef: ce,
    useState: ce,
    useDebugValue: ce,
    useDeferredValue: ce,
    useTransition: ce,
    useMutableSource: ce,
    useSyncExternalStore: ce,
    useId: ce,
    unstable_isNewReconciler: !1,
  },
  lh = {
    readContext: Ae,
    useCallback: function (e, t) {
      return ((Je().memoizedState = [e, t === void 0 ? null : t]), e);
    },
    useContext: Ae,
    useEffect: Ns,
    useImperativeHandle: function (e, t, n) {
      return (
        (n = n != null ? n.concat([e]) : null),
        nl(4194308, 4, $c.bind(null, t, e), n)
      );
    },
    useLayoutEffect: function (e, t) {
      return nl(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return nl(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = Je();
      return (
        (t = t === void 0 ? null : t),
        (e = e()),
        (n.memoizedState = [e, t]),
        e
      );
    },
    useReducer: function (e, t, n) {
      var r = Je();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = nh.bind(null, G, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = Je();
      return ((e = { current: e }), (t.memoizedState = e));
    },
    useState: ks,
    useDebugValue: ma,
    useDeferredValue: function (e) {
      return (Je().memoizedState = e);
    },
    useTransition: function () {
      var e = ks(!1),
        t = e[0];
      return ((e = th.bind(null, e[1])), (Je().memoizedState = e), [t, e]);
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = G,
        l = Je();
      if (H) {
        if (n === void 0) throw Error(k(407));
        n = n();
      } else {
        if (((n = t()), oe === null)) throw Error(k(349));
        Xt & 30 || Tc(r, t, n);
      }
      l.memoizedState = n;
      var i = { value: n, getSnapshot: t };
      return (
        (l.queue = i),
        Ns(Mc.bind(null, r, i, e), [e]),
        (r.flags |= 2048),
        Sr(9, Lc.bind(null, r, i, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = Je(),
        t = oe.identifierPrefix;
      if (H) {
        var n = ot,
          r = it;
        ((n = (r & ~(1 << (32 - Qe(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = xr++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":"));
      } else ((n = eh++), (t = ":" + t + "r" + n.toString(32) + ":"));
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  ih = {
    readContext: Ae,
    useCallback: Dc,
    useContext: Ae,
    useEffect: ha,
    useImperativeHandle: Ac,
    useInsertionEffect: Ic,
    useLayoutEffect: Fc,
    useMemo: Uc,
    useReducer: Ni,
    useRef: zc,
    useState: function () {
      return Ni(wr);
    },
    useDebugValue: ma,
    useDeferredValue: function (e) {
      var t = De();
      return Bc(t, te.memoizedState, e);
    },
    useTransition: function () {
      var e = Ni(wr)[0],
        t = De().memoizedState;
      return [e, t];
    },
    useMutableSource: _c,
    useSyncExternalStore: Pc,
    useId: Vc,
    unstable_isNewReconciler: !1,
  },
  oh = {
    readContext: Ae,
    useCallback: Dc,
    useContext: Ae,
    useEffect: ha,
    useImperativeHandle: Ac,
    useInsertionEffect: Ic,
    useLayoutEffect: Fc,
    useMemo: Uc,
    useReducer: Ei,
    useRef: zc,
    useState: function () {
      return Ei(wr);
    },
    useDebugValue: ma,
    useDeferredValue: function (e) {
      var t = De();
      return te === null ? (t.memoizedState = e) : Bc(t, te.memoizedState, e);
    },
    useTransition: function () {
      var e = Ei(wr)[0],
        t = De().memoizedState;
      return [e, t];
    },
    useMutableSource: _c,
    useSyncExternalStore: Pc,
    useId: Vc,
    unstable_isNewReconciler: !1,
  };
function Ve(e, t) {
  if (e && e.defaultProps) {
    ((t = X({}, t)), (e = e.defaultProps));
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function fo(e, t, n, r) {
  ((t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : X({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n));
}
var Ql = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? bt(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = ge(),
      l = Lt(e),
      i = at(r, l);
    ((i.payload = t),
      n != null && (i.callback = n),
      (t = Pt(e, i, l)),
      t !== null && (Ke(t, e, l, r), el(t, e, l)));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = ge(),
      l = Lt(e),
      i = at(r, l);
    ((i.tag = 1),
      (i.payload = t),
      n != null && (i.callback = n),
      (t = Pt(e, i, l)),
      t !== null && (Ke(t, e, l, r), el(t, e, l)));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = ge(),
      r = Lt(e),
      l = at(n, r);
    ((l.tag = 2),
      t != null && (l.callback = t),
      (t = Pt(e, l, r)),
      t !== null && (Ke(t, e, r, n), el(t, e, r)));
  },
};
function Es(e, t, n, r, l, i, o) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, i, o)
      : t.prototype && t.prototype.isPureReactComponent
        ? !pr(n, r) || !pr(l, i)
        : !0
  );
}
function Kc(e, t, n) {
  var r = !1,
    l = zt,
    i = t.contextType;
  return (
    typeof i == "object" && i !== null
      ? (i = Ae(i))
      : ((l = ke(t) ? Gt : pe.current),
        (r = t.contextTypes),
        (i = (r = r != null) ? Cn(e, l) : zt)),
    (t = new t(n, i)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = Ql),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = l),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    t
  );
}
function Cs(e, t, n, r) {
  ((e = t.state),
    typeof t.componentWillReceiveProps == "function" &&
      t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Ql.enqueueReplaceState(t, t.state, null));
}
function po(e, t, n, r) {
  var l = e.stateNode;
  ((l.props = n), (l.state = e.memoizedState), (l.refs = {}), aa(e));
  var i = t.contextType;
  (typeof i == "object" && i !== null
    ? (l.context = Ae(i))
    : ((i = ke(t) ? Gt : pe.current), (l.context = Cn(e, i))),
    (l.state = e.memoizedState),
    (i = t.getDerivedStateFromProps),
    typeof i == "function" && (fo(e, t, i, n), (l.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof l.getSnapshotBeforeUpdate == "function" ||
      (typeof l.UNSAFE_componentWillMount != "function" &&
        typeof l.componentWillMount != "function") ||
      ((t = l.state),
      typeof l.componentWillMount == "function" && l.componentWillMount(),
      typeof l.UNSAFE_componentWillMount == "function" &&
        l.UNSAFE_componentWillMount(),
      t !== l.state && Ql.enqueueReplaceState(l, l.state, null),
      jl(e, n, l, r),
      (l.state = e.memoizedState)),
    typeof l.componentDidMount == "function" && (e.flags |= 4194308));
}
function Tn(e, t) {
  try {
    var n = "",
      r = t;
    do ((n += zd(r)), (r = r.return));
    while (r);
    var l = n;
  } catch (i) {
    l =
      `
Error generating stack: ` +
      i.message +
      `
` +
      i.stack;
  }
  return { value: e, source: t, stack: l, digest: null };
}
function Ci(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function ho(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var ah = typeof WeakMap == "function" ? WeakMap : Map;
function Gc(e, t, n) {
  ((n = at(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var r = t.value;
  return (
    (n.callback = function () {
      (Ml || ((Ml = !0), (Eo = r)), ho(e, t));
    }),
    n
  );
}
function Yc(e, t, n) {
  ((n = at(-1, n)), (n.tag = 3));
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = t.value;
    ((n.payload = function () {
      return r(l);
    }),
      (n.callback = function () {
        ho(e, t);
      }));
  }
  var i = e.stateNode;
  return (
    i !== null &&
      typeof i.componentDidCatch == "function" &&
      (n.callback = function () {
        (ho(e, t),
          typeof r != "function" &&
            (Tt === null ? (Tt = new Set([this])) : Tt.add(this)));
        var o = t.stack;
        this.componentDidCatch(t.value, {
          componentStack: o !== null ? o : "",
        });
      }),
    n
  );
}
function js(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new ah();
    var l = new Set();
    r.set(t, l);
  } else ((l = r.get(t)), l === void 0 && ((l = new Set()), r.set(t, l)));
  l.has(n) || (l.add(n), (e = Sh.bind(null, e, t, n)), t.then(e, e));
}
function _s(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) &&
        ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Ps(e, t, n, r, l) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = l), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null
              ? (n.tag = 17)
              : ((t = at(-1, 1)), (t.tag = 2), Pt(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var sh = dt.ReactCurrentOwner,
  we = !1;
function me(e, t, n, r) {
  t.child = e === null ? Nc(t, null, n, r) : _n(t, e.child, n, r);
}
function Ts(e, t, n, r, l) {
  n = n.render;
  var i = t.ref;
  return (
    kn(t, l),
    (r = da(e, t, n, r, i, l)),
    (n = pa()),
    e !== null && !we
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~l),
        ft(e, t, l))
      : (H && n && ea(t), (t.flags |= 1), me(e, t, r, l), t.child)
  );
}
function Ls(e, t, n, r, l) {
  if (e === null) {
    var i = n.type;
    return typeof i == "function" &&
      !Na(i) &&
      i.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = i), Xc(e, t, i, r, l))
      : ((e = ol(n.type, null, r, t, t.mode, l)),
        (e.ref = t.ref),
        (e.return = t),
        (t.child = e));
  }
  if (((i = e.child), !(e.lanes & l))) {
    var o = i.memoizedProps;
    if (
      ((n = n.compare), (n = n !== null ? n : pr), n(o, r) && e.ref === t.ref)
    )
      return ft(e, t, l);
  }
  return (
    (t.flags |= 1),
    (e = Mt(i, r)),
    (e.ref = t.ref),
    (e.return = t),
    (t.child = e)
  );
}
function Xc(e, t, n, r, l) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (pr(i, r) && e.ref === t.ref)
      if (((we = !1), (t.pendingProps = r = i), (e.lanes & l) !== 0))
        e.flags & 131072 && (we = !0);
      else return ((t.lanes = e.lanes), ft(e, t, l));
  }
  return mo(e, t, n, r, l);
}
function Jc(e, t, n) {
  var r = t.pendingProps,
    l = r.children,
    i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        U(vn, _e),
        (_e |= n));
    else {
      if (!(n & 1073741824))
        return (
          (e = i !== null ? i.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null,
          }),
          (t.updateQueue = null),
          U(vn, _e),
          (_e |= e),
          null
        );
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = i !== null ? i.baseLanes : n),
        U(vn, _e),
        (_e |= r));
    }
  else
    (i !== null ? ((r = i.baseLanes | n), (t.memoizedState = null)) : (r = n),
      U(vn, _e),
      (_e |= r));
  return (me(e, t, l, n), t.child);
}
function Zc(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function mo(e, t, n, r, l) {
  var i = ke(n) ? Gt : pe.current;
  return (
    (i = Cn(t, i)),
    kn(t, l),
    (n = da(e, t, n, r, i, l)),
    (r = pa()),
    e !== null && !we
      ? ((t.updateQueue = e.updateQueue),
        (t.flags &= -2053),
        (e.lanes &= ~l),
        ft(e, t, l))
      : (H && r && ea(t), (t.flags |= 1), me(e, t, n, l), t.child)
  );
}
function Ms(e, t, n, r, l) {
  if (ke(n)) {
    var i = !0;
    Sl(t);
  } else i = !1;
  if ((kn(t, l), t.stateNode === null))
    (rl(e, t), Kc(t, n, r), po(t, n, r, l), (r = !0));
  else if (e === null) {
    var o = t.stateNode,
      a = t.memoizedProps;
    o.props = a;
    var s = o.context,
      c = n.contextType;
    typeof c == "object" && c !== null
      ? (c = Ae(c))
      : ((c = ke(n) ? Gt : pe.current), (c = Cn(t, c)));
    var d = n.getDerivedStateFromProps,
      m =
        typeof d == "function" ||
        typeof o.getSnapshotBeforeUpdate == "function";
    (m ||
      (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
        typeof o.componentWillReceiveProps != "function") ||
      ((a !== r || s !== c) && Cs(t, o, r, c)),
      (yt = !1));
    var g = t.memoizedState;
    ((o.state = g),
      jl(t, r, o, l),
      (s = t.memoizedState),
      a !== r || g !== s || Se.current || yt
        ? (typeof d == "function" && (fo(t, n, d, r), (s = t.memoizedState)),
          (a = yt || Es(t, n, a, r, g, s, c))
            ? (m ||
                (typeof o.UNSAFE_componentWillMount != "function" &&
                  typeof o.componentWillMount != "function") ||
                (typeof o.componentWillMount == "function" &&
                  o.componentWillMount(),
                typeof o.UNSAFE_componentWillMount == "function" &&
                  o.UNSAFE_componentWillMount()),
              typeof o.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = s)),
          (o.props = r),
          (o.state = s),
          (o.context = c),
          (r = a))
        : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
          (r = !1)));
  } else {
    ((o = t.stateNode),
      Cc(e, t),
      (a = t.memoizedProps),
      (c = t.type === t.elementType ? a : Ve(t.type, a)),
      (o.props = c),
      (m = t.pendingProps),
      (g = o.context),
      (s = n.contextType),
      typeof s == "object" && s !== null
        ? (s = Ae(s))
        : ((s = ke(n) ? Gt : pe.current), (s = Cn(t, s))));
    var x = n.getDerivedStateFromProps;
    ((d =
      typeof x == "function" ||
      typeof o.getSnapshotBeforeUpdate == "function") ||
      (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
        typeof o.componentWillReceiveProps != "function") ||
      ((a !== m || g !== s) && Cs(t, o, r, s)),
      (yt = !1),
      (g = t.memoizedState),
      (o.state = g),
      jl(t, r, o, l));
    var y = t.memoizedState;
    a !== m || g !== y || Se.current || yt
      ? (typeof x == "function" && (fo(t, n, x, r), (y = t.memoizedState)),
        (c = yt || Es(t, n, c, r, g, y, s) || !1)
          ? (d ||
              (typeof o.UNSAFE_componentWillUpdate != "function" &&
                typeof o.componentWillUpdate != "function") ||
              (typeof o.componentWillUpdate == "function" &&
                o.componentWillUpdate(r, y, s),
              typeof o.UNSAFE_componentWillUpdate == "function" &&
                o.UNSAFE_componentWillUpdate(r, y, s)),
            typeof o.componentDidUpdate == "function" && (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof o.componentDidUpdate != "function" ||
              (a === e.memoizedProps && g === e.memoizedState) ||
              (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != "function" ||
              (a === e.memoizedProps && g === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = y)),
        (o.props = r),
        (o.state = y),
        (o.context = s),
        (r = c))
      : (typeof o.componentDidUpdate != "function" ||
          (a === e.memoizedProps && g === e.memoizedState) ||
          (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" ||
          (a === e.memoizedProps && g === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return go(e, t, n, r, i, l);
}
function go(e, t, n, r, l, i) {
  Zc(e, t);
  var o = (t.flags & 128) !== 0;
  if (!r && !o) return (l && gs(t, n, !1), ft(e, t, i));
  ((r = t.stateNode), (sh.current = t));
  var a =
    o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && o
      ? ((t.child = _n(t, e.child, null, i)), (t.child = _n(t, null, a, i)))
      : me(e, t, a, i),
    (t.memoizedState = r.state),
    l && gs(t, n, !0),
    t.child
  );
}
function qc(e) {
  var t = e.stateNode;
  (t.pendingContext
    ? ms(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && ms(e, t.context, !1),
    sa(e, t.containerInfo));
}
function Rs(e, t, n, r, l) {
  return (jn(), na(l), (t.flags |= 256), me(e, t, n, r), t.child);
}
var vo = { dehydrated: null, treeContext: null, retryLane: 0 };
function yo(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function bc(e, t, n) {
  var r = t.pendingProps,
    l = K.current,
    i = !1,
    o = (t.flags & 128) !== 0,
    a;
  if (
    ((a = o) ||
      (a = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
    a
      ? ((i = !0), (t.flags &= -129))
      : (e === null || e.memoizedState !== null) && (l |= 1),
    U(K, l & 1),
    e === null)
  )
    return (
      uo(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1
            ? e.data === "$!"
              ? (t.lanes = 8)
              : (t.lanes = 1073741824)
            : (t.lanes = 1),
          null)
        : ((o = r.children),
          (e = r.fallback),
          i
            ? ((r = t.mode),
              (i = t.child),
              (o = { mode: "hidden", children: o }),
              !(r & 1) && i !== null
                ? ((i.childLanes = 0), (i.pendingProps = o))
                : (i = Yl(o, r, 0, null)),
              (e = Kt(e, r, n, null)),
              (i.return = t),
              (e.return = t),
              (i.sibling = e),
              (t.child = i),
              (t.child.memoizedState = yo(n)),
              (t.memoizedState = vo),
              e)
            : ga(t, o))
    );
  if (((l = e.memoizedState), l !== null && ((a = l.dehydrated), a !== null)))
    return uh(e, t, o, r, a, l, n);
  if (i) {
    ((i = r.fallback), (o = t.mode), (l = e.child), (a = l.sibling));
    var s = { mode: "hidden", children: r.children };
    return (
      !(o & 1) && t.child !== l
        ? ((r = t.child),
          (r.childLanes = 0),
          (r.pendingProps = s),
          (t.deletions = null))
        : ((r = Mt(l, s)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
      a !== null ? (i = Mt(a, i)) : ((i = Kt(i, o, n, null)), (i.flags |= 2)),
      (i.return = t),
      (r.return = t),
      (r.sibling = i),
      (t.child = r),
      (r = i),
      (i = t.child),
      (o = e.child.memoizedState),
      (o =
        o === null
          ? yo(n)
          : {
              baseLanes: o.baseLanes | n,
              cachePool: null,
              transitions: o.transitions,
            }),
      (i.memoizedState = o),
      (i.childLanes = e.childLanes & ~n),
      (t.memoizedState = vo),
      r
    );
  }
  return (
    (i = e.child),
    (e = i.sibling),
    (r = Mt(i, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions),
      n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function ga(e, t) {
  return (
    (t = Yl({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Hr(e, t, n, r) {
  return (
    r !== null && na(r),
    _n(t, e.child, null, n),
    (e = ga(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function uh(e, t, n, r, l, i, o) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = Ci(Error(k(422)))), Hr(e, t, o, r))
      : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((i = r.fallback),
          (l = t.mode),
          (r = Yl({ mode: "visible", children: r.children }, l, 0, null)),
          (i = Kt(i, l, o, null)),
          (i.flags |= 2),
          (r.return = t),
          (i.return = t),
          (r.sibling = i),
          (t.child = r),
          t.mode & 1 && _n(t, e.child, null, o),
          (t.child.memoizedState = yo(o)),
          (t.memoizedState = vo),
          i);
  if (!(t.mode & 1)) return Hr(e, t, o, null);
  if (l.data === "$!") {
    if (((r = l.nextSibling && l.nextSibling.dataset), r)) var a = r.dgst;
    return (
      (r = a),
      (i = Error(k(419))),
      (r = Ci(i, r, void 0)),
      Hr(e, t, o, r)
    );
  }
  if (((a = (o & e.childLanes) !== 0), we || a)) {
    if (((r = oe), r !== null)) {
      switch (o & -o) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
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
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      ((l = l & (r.suspendedLanes | o) ? 0 : l),
        l !== 0 &&
          l !== i.retryLane &&
          ((i.retryLane = l), ct(e, l), Ke(r, e, l, -1)));
    }
    return (ka(), (r = Ci(Error(k(421)))), Hr(e, t, o, r));
  }
  return l.data === "$?"
    ? ((t.flags |= 128),
      (t.child = e.child),
      (t = kh.bind(null, e)),
      (l._reactRetry = t),
      null)
    : ((e = i.treeContext),
      (Pe = _t(l.nextSibling)),
      (Te = t),
      (H = !0),
      (He = null),
      e !== null &&
        ((ze[Ie++] = it),
        (ze[Ie++] = ot),
        (ze[Ie++] = Yt),
        (it = e.id),
        (ot = e.overflow),
        (Yt = t)),
      (t = ga(t, r.children)),
      (t.flags |= 4096),
      t);
}
function Os(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  (r !== null && (r.lanes |= t), co(e.return, t, n));
}
function ji(e, t, n, r, l) {
  var i = e.memoizedState;
  i === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: l,
      })
    : ((i.isBackwards = t),
      (i.rendering = null),
      (i.renderingStartTime = 0),
      (i.last = r),
      (i.tail = n),
      (i.tailMode = l));
}
function ef(e, t, n) {
  var r = t.pendingProps,
    l = r.revealOrder,
    i = r.tail;
  if ((me(e, t, r.children, n), (r = K.current), r & 2))
    ((r = (r & 1) | 2), (t.flags |= 128));
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && Os(e, n, t);
        else if (e.tag === 19) Os(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    r &= 1;
  }
  if ((U(K, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null;)
          ((e = n.alternate),
            e !== null && _l(e) === null && (l = n),
            (n = n.sibling));
        ((n = l),
          n === null
            ? ((l = t.child), (t.child = null))
            : ((l = n.sibling), (n.sibling = null)),
          ji(t, !1, l, n, i));
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null;) {
          if (((e = l.alternate), e !== null && _l(e) === null)) {
            t.child = l;
            break;
          }
          ((e = l.sibling), (l.sibling = n), (n = l), (l = e));
        }
        ji(t, !0, n, null, i);
        break;
      case "together":
        ji(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function rl(e, t) {
  !(t.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function ft(e, t, n) {
  if (
    (e !== null && (t.dependencies = e.dependencies),
    (Jt |= t.lanes),
    !(n & t.childLanes))
  )
    return null;
  if (e !== null && t.child !== e.child) throw Error(k(153));
  if (t.child !== null) {
    for (
      e = t.child, n = Mt(e, e.pendingProps), t.child = n, n.return = t;
      e.sibling !== null;
    )
      ((e = e.sibling),
        (n = n.sibling = Mt(e, e.pendingProps)),
        (n.return = t));
    n.sibling = null;
  }
  return t.child;
}
function ch(e, t, n) {
  switch (t.tag) {
    case 3:
      (qc(t), jn());
      break;
    case 5:
      jc(t);
      break;
    case 1:
      ke(t.type) && Sl(t);
      break;
    case 4:
      sa(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        l = t.memoizedProps.value;
      (U(El, r._currentValue), (r._currentValue = l));
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (U(K, K.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
            ? bc(e, t, n)
            : (U(K, K.current & 1),
              (e = ft(e, t, n)),
              e !== null ? e.sibling : null);
      U(K, K.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return ef(e, t, n);
        t.flags |= 128;
      }
      if (
        ((l = t.memoizedState),
        l !== null &&
          ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
        U(K, K.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((t.lanes = 0), Jc(e, t, n));
  }
  return ft(e, t, n);
}
var tf, xo, nf, rf;
tf = function (e, t) {
  for (var n = t.child; n !== null;) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      ((n.child.return = n), (n = n.child));
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null;) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    ((n.sibling.return = n.return), (n = n.sibling));
  }
};
xo = function () {};
nf = function (e, t, n, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    ((e = t.stateNode), Ht(be.current));
    var i = null;
    switch (n) {
      case "input":
        ((l = Ui(e, l)), (r = Ui(e, r)), (i = []));
        break;
      case "select":
        ((l = X({}, l, { value: void 0 })),
          (r = X({}, r, { value: void 0 })),
          (i = []));
        break;
      case "textarea":
        ((l = Wi(e, l)), (r = Wi(e, r)), (i = []));
        break;
      default:
        typeof l.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = xl);
    }
    Qi(n, r);
    var o;
    n = null;
    for (c in l)
      if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null)
        if (c === "style") {
          var a = l[c];
          for (o in a) a.hasOwnProperty(o) && (n || (n = {}), (n[o] = ""));
        } else
          c !== "dangerouslySetInnerHTML" &&
            c !== "children" &&
            c !== "suppressContentEditableWarning" &&
            c !== "suppressHydrationWarning" &&
            c !== "autoFocus" &&
            (or.hasOwnProperty(c)
              ? i || (i = [])
              : (i = i || []).push(c, null));
    for (c in r) {
      var s = r[c];
      if (
        ((a = l != null ? l[c] : void 0),
        r.hasOwnProperty(c) && s !== a && (s != null || a != null))
      )
        if (c === "style")
          if (a) {
            for (o in a)
              !a.hasOwnProperty(o) ||
                (s && s.hasOwnProperty(o)) ||
                (n || (n = {}), (n[o] = ""));
            for (o in s)
              s.hasOwnProperty(o) &&
                a[o] !== s[o] &&
                (n || (n = {}), (n[o] = s[o]));
          } else (n || (i || (i = []), i.push(c, n)), (n = s));
        else
          c === "dangerouslySetInnerHTML"
            ? ((s = s ? s.__html : void 0),
              (a = a ? a.__html : void 0),
              s != null && a !== s && (i = i || []).push(c, s))
            : c === "children"
              ? (typeof s != "string" && typeof s != "number") ||
                (i = i || []).push(c, "" + s)
              : c !== "suppressContentEditableWarning" &&
                c !== "suppressHydrationWarning" &&
                (or.hasOwnProperty(c)
                  ? (s != null && c === "onScroll" && B("scroll", e),
                    i || a === s || (i = []))
                  : (i = i || []).push(c, s));
    }
    n && (i = i || []).push("style", n);
    var c = i;
    (t.updateQueue = c) && (t.flags |= 4);
  }
};
rf = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function Hn(e, t) {
  if (!H)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null;)
          (t.alternate !== null && (n = t), (t = t.sibling));
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null;)
          (n.alternate !== null && (r = n), (n = n.sibling));
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function fe(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var l = e.child; l !== null;)
      ((n |= l.lanes | l.childLanes),
        (r |= l.subtreeFlags & 14680064),
        (r |= l.flags & 14680064),
        (l.return = e),
        (l = l.sibling));
  else
    for (l = e.child; l !== null;)
      ((n |= l.lanes | l.childLanes),
        (r |= l.subtreeFlags),
        (r |= l.flags),
        (l.return = e),
        (l = l.sibling));
  return ((e.subtreeFlags |= r), (e.childLanes = n), t);
}
function fh(e, t, n) {
  var r = t.pendingProps;
  switch ((ta(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return (fe(t), null);
    case 1:
      return (ke(t.type) && wl(), fe(t), null);
    case 3:
      return (
        (r = t.stateNode),
        Pn(),
        V(Se),
        V(pe),
        ca(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Vr(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), He !== null && (_o(He), (He = null)))),
        xo(e, t),
        fe(t),
        null
      );
    case 5:
      ua(t);
      var l = Ht(yr.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        (nf(e, t, n, r, l),
          e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(k(166));
          return (fe(t), null);
        }
        if (((e = Ht(be.current)), Vr(t))) {
          ((r = t.stateNode), (n = t.type));
          var i = t.memoizedProps;
          switch (((r[Ze] = t), (r[gr] = i), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              (B("cancel", r), B("close", r));
              break;
            case "iframe":
            case "object":
            case "embed":
              B("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < Jn.length; l++) B(Jn[l], r);
              break;
            case "source":
              B("error", r);
              break;
            case "img":
            case "image":
            case "link":
              (B("error", r), B("load", r));
              break;
            case "details":
              B("toggle", r);
              break;
            case "input":
              (Va(r, i), B("invalid", r));
              break;
            case "select":
              ((r._wrapperState = { wasMultiple: !!i.multiple }),
                B("invalid", r));
              break;
            case "textarea":
              (Ha(r, i), B("invalid", r));
          }
          (Qi(n, i), (l = null));
          for (var o in i)
            if (i.hasOwnProperty(o)) {
              var a = i[o];
              o === "children"
                ? typeof a == "string"
                  ? r.textContent !== a &&
                    (i.suppressHydrationWarning !== !0 &&
                      Br(r.textContent, a, e),
                    (l = ["children", a]))
                  : typeof a == "number" &&
                    r.textContent !== "" + a &&
                    (i.suppressHydrationWarning !== !0 &&
                      Br(r.textContent, a, e),
                    (l = ["children", "" + a]))
                : or.hasOwnProperty(o) &&
                  a != null &&
                  o === "onScroll" &&
                  B("scroll", r);
            }
          switch (n) {
            case "input":
              (Or(r), Wa(r, i, !0));
              break;
            case "textarea":
              (Or(r), Qa(r));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = xl);
          }
          ((r = l), (t.updateQueue = r), r !== null && (t.flags |= 4));
        } else {
          ((o = l.nodeType === 9 ? l : l.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = Mu(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = o.createElement("div")),
                  (e.innerHTML = "<script><\/script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                  ? (e = o.createElement(n, { is: r.is }))
                  : ((e = o.createElement(n)),
                    n === "select" &&
                      ((o = e),
                      r.multiple
                        ? (o.multiple = !0)
                        : r.size && (o.size = r.size)))
              : (e = o.createElementNS(e, n)),
            (e[Ze] = t),
            (e[gr] = r),
            tf(e, t, !1, !1),
            (t.stateNode = e));
          e: {
            switch (((o = Ki(n, r)), n)) {
              case "dialog":
                (B("cancel", e), B("close", e), (l = r));
                break;
              case "iframe":
              case "object":
              case "embed":
                (B("load", e), (l = r));
                break;
              case "video":
              case "audio":
                for (l = 0; l < Jn.length; l++) B(Jn[l], e);
                l = r;
                break;
              case "source":
                (B("error", e), (l = r));
                break;
              case "img":
              case "image":
              case "link":
                (B("error", e), B("load", e), (l = r));
                break;
              case "details":
                (B("toggle", e), (l = r));
                break;
              case "input":
                (Va(e, r), (l = Ui(e, r)), B("invalid", e));
                break;
              case "option":
                l = r;
                break;
              case "select":
                ((e._wrapperState = { wasMultiple: !!r.multiple }),
                  (l = X({}, r, { value: void 0 })),
                  B("invalid", e));
                break;
              case "textarea":
                (Ha(e, r), (l = Wi(e, r)), B("invalid", e));
                break;
              default:
                l = r;
            }
            (Qi(n, l), (a = l));
            for (i in a)
              if (a.hasOwnProperty(i)) {
                var s = a[i];
                i === "style"
                  ? zu(e, s)
                  : i === "dangerouslySetInnerHTML"
                    ? ((s = s ? s.__html : void 0), s != null && Ru(e, s))
                    : i === "children"
                      ? typeof s == "string"
                        ? (n !== "textarea" || s !== "") && ar(e, s)
                        : typeof s == "number" && ar(e, "" + s)
                      : i !== "suppressContentEditableWarning" &&
                        i !== "suppressHydrationWarning" &&
                        i !== "autoFocus" &&
                        (or.hasOwnProperty(i)
                          ? s != null && i === "onScroll" && B("scroll", e)
                          : s != null && Uo(e, i, s, o));
              }
            switch (n) {
              case "input":
                (Or(e), Wa(e, r, !1));
                break;
              case "textarea":
                (Or(e), Qa(e));
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Ot(r.value));
                break;
              case "select":
                ((e.multiple = !!r.multiple),
                  (i = r.value),
                  i != null
                    ? yn(e, !!r.multiple, i, !1)
                    : r.defaultValue != null &&
                      yn(e, !!r.multiple, r.defaultValue, !0));
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = xl);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return (fe(t), null);
    case 6:
      if (e && t.stateNode != null) rf(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(k(166));
        if (((n = Ht(yr.current)), Ht(be.current), Vr(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[Ze] = t),
            (i = r.nodeValue !== n) && ((e = Te), e !== null))
          )
            switch (e.tag) {
              case 3:
                Br(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Br(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          i && (t.flags |= 4);
        } else
          ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[Ze] = t),
            (t.stateNode = r));
      }
      return (fe(t), null);
    case 13:
      if (
        (V(K),
        (r = t.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (H && Pe !== null && t.mode & 1 && !(t.flags & 128))
          (Sc(), jn(), (t.flags |= 98560), (i = !1));
        else if (((i = Vr(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!i) throw Error(k(318));
            if (
              ((i = t.memoizedState),
              (i = i !== null ? i.dehydrated : null),
              !i)
            )
              throw Error(k(317));
            i[Ze] = t;
          } else
            (jn(),
              !(t.flags & 128) && (t.memoizedState = null),
              (t.flags |= 4));
          (fe(t), (i = !1));
        } else (He !== null && (_o(He), (He = null)), (i = !0));
        if (!i) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 &&
              (e === null || K.current & 1 ? ne === 0 && (ne = 3) : ka())),
          t.updateQueue !== null && (t.flags |= 4),
          fe(t),
          null);
    case 4:
      return (
        Pn(),
        xo(e, t),
        e === null && hr(t.stateNode.containerInfo),
        fe(t),
        null
      );
    case 10:
      return (ia(t.type._context), fe(t), null);
    case 17:
      return (ke(t.type) && wl(), fe(t), null);
    case 19:
      if ((V(K), (i = t.memoizedState), i === null)) return (fe(t), null);
      if (((r = (t.flags & 128) !== 0), (o = i.rendering), o === null))
        if (r) Hn(i, !1);
        else {
          if (ne !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null;) {
              if (((o = _l(e)), o !== null)) {
                for (
                  t.flags |= 128,
                    Hn(i, !1),
                    r = o.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;
                )
                  ((i = n),
                    (e = r),
                    (i.flags &= 14680066),
                    (o = i.alternate),
                    o === null
                      ? ((i.childLanes = 0),
                        (i.lanes = e),
                        (i.child = null),
                        (i.subtreeFlags = 0),
                        (i.memoizedProps = null),
                        (i.memoizedState = null),
                        (i.updateQueue = null),
                        (i.dependencies = null),
                        (i.stateNode = null))
                      : ((i.childLanes = o.childLanes),
                        (i.lanes = o.lanes),
                        (i.child = o.child),
                        (i.subtreeFlags = 0),
                        (i.deletions = null),
                        (i.memoizedProps = o.memoizedProps),
                        (i.memoizedState = o.memoizedState),
                        (i.updateQueue = o.updateQueue),
                        (i.type = o.type),
                        (e = o.dependencies),
                        (i.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext,
                              })),
                    (n = n.sibling));
                return (U(K, (K.current & 1) | 2), t.child);
              }
              e = e.sibling;
            }
          i.tail !== null &&
            b() > Ln &&
            ((t.flags |= 128), (r = !0), Hn(i, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = _l(o)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              Hn(i, !0),
              i.tail === null && i.tailMode === "hidden" && !o.alternate && !H)
            )
              return (fe(t), null);
          } else
            2 * b() - i.renderingStartTime > Ln &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), Hn(i, !1), (t.lanes = 4194304));
        i.isBackwards
          ? ((o.sibling = t.child), (t.child = o))
          : ((n = i.last),
            n !== null ? (n.sibling = o) : (t.child = o),
            (i.last = o));
      }
      return i.tail !== null
        ? ((t = i.tail),
          (i.rendering = t),
          (i.tail = t.sibling),
          (i.renderingStartTime = b()),
          (t.sibling = null),
          (n = K.current),
          U(K, r ? (n & 1) | 2 : n & 1),
          t)
        : (fe(t), null);
    case 22:
    case 23:
      return (
        Sa(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? _e & 1073741824 && (fe(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : fe(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(k(156, t.tag));
}
function dh(e, t) {
  switch ((ta(t), t.tag)) {
    case 1:
      return (
        ke(t.type) && wl(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        Pn(),
        V(Se),
        V(pe),
        ca(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return (ua(t), null);
    case 13:
      if ((V(K), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(k(340));
        jn();
      }
      return (
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 19:
      return (V(K), null);
    case 4:
      return (Pn(), null);
    case 10:
      return (ia(t.type._context), null);
    case 22:
    case 23:
      return (Sa(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
var Qr = !1,
  de = !1,
  ph = typeof WeakSet == "function" ? WeakSet : Set,
  T = null;
function gn(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        J(e, t, r);
      }
    else n.current = null;
}
function wo(e, t, n) {
  try {
    n();
  } catch (r) {
    J(e, t, r);
  }
}
var zs = !1;
function hh(e, t) {
  if (((no = gl), (e = sc()), bo(e))) {
    if ("selectionStart" in e)
      var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset,
            i = r.focusNode;
          r = r.focusOffset;
          try {
            (n.nodeType, i.nodeType);
          } catch {
            n = null;
            break e;
          }
          var o = 0,
            a = -1,
            s = -1,
            c = 0,
            d = 0,
            m = e,
            g = null;
          t: for (;;) {
            for (
              var x;
              m !== n || (l !== 0 && m.nodeType !== 3) || (a = o + l),
                m !== i || (r !== 0 && m.nodeType !== 3) || (s = o + r),
                m.nodeType === 3 && (o += m.nodeValue.length),
                (x = m.firstChild) !== null;
            )
              ((g = m), (m = x));
            for (;;) {
              if (m === e) break t;
              if (
                (g === n && ++c === l && (a = o),
                g === i && ++d === r && (s = o),
                (x = m.nextSibling) !== null)
              )
                break;
              ((m = g), (g = m.parentNode));
            }
            m = x;
          }
          n = a === -1 || s === -1 ? null : { start: a, end: s };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (ro = { focusedElem: e, selectionRange: n }, gl = !1, T = t; T !== null;)
    if (((t = T), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      ((e.return = t), (T = e));
    else
      for (; T !== null;) {
        t = T;
        try {
          var y = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (y !== null) {
                  var w = y.memoizedProps,
                    E = y.memoizedState,
                    p = t.stateNode,
                    f = p.getSnapshotBeforeUpdate(
                      t.elementType === t.type ? w : Ve(t.type, w),
                      E,
                    );
                  p.__reactInternalSnapshotBeforeUpdate = f;
                }
                break;
              case 3:
                var h = t.stateNode.containerInfo;
                h.nodeType === 1
                  ? (h.textContent = "")
                  : h.nodeType === 9 &&
                    h.documentElement &&
                    h.removeChild(h.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(k(163));
            }
        } catch (v) {
          J(t, t.return, v);
        }
        if (((e = t.sibling), e !== null)) {
          ((e.return = t.return), (T = e));
          break;
        }
        T = t.return;
      }
  return ((y = zs), (zs = !1), y);
}
function rr(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var l = (r = r.next);
    do {
      if ((l.tag & e) === e) {
        var i = l.destroy;
        ((l.destroy = void 0), i !== void 0 && wo(t, n, i));
      }
      l = l.next;
    } while (l !== r);
  }
}
function Kl(e, t) {
  if (
    ((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)
  ) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function So(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function lf(e) {
  var t = e.alternate;
  (t !== null && ((e.alternate = null), lf(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null &&
        (delete t[Ze], delete t[gr], delete t[oo], delete t[Jp], delete t[Zp])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
function of(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Is(e) {
  e: for (;;) {
    for (; e.sibling === null;) {
      if (e.return === null || of(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function ko(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = xl)));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (ko(e, t, n), e = e.sibling; e !== null;)
      (ko(e, t, n), (e = e.sibling));
}
function No(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (No(e, t, n), e = e.sibling; e !== null;)
      (No(e, t, n), (e = e.sibling));
}
var ae = null,
  We = !1;
function gt(e, t, n) {
  for (n = n.child; n !== null;) (af(e, t, n), (n = n.sibling));
}
function af(e, t, n) {
  if (qe && typeof qe.onCommitFiberUnmount == "function")
    try {
      qe.onCommitFiberUnmount(Al, n);
    } catch {}
  switch (n.tag) {
    case 5:
      de || gn(n, t);
    case 6:
      var r = ae,
        l = We;
      ((ae = null),
        gt(e, t, n),
        (ae = r),
        (We = l),
        ae !== null &&
          (We
            ? ((e = ae),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : ae.removeChild(n.stateNode)));
      break;
    case 18:
      ae !== null &&
        (We
          ? ((e = ae),
            (n = n.stateNode),
            e.nodeType === 8
              ? xi(e.parentNode, n)
              : e.nodeType === 1 && xi(e, n),
            fr(e))
          : xi(ae, n.stateNode));
      break;
    case 4:
      ((r = ae),
        (l = We),
        (ae = n.stateNode.containerInfo),
        (We = !0),
        gt(e, t, n),
        (ae = r),
        (We = l));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !de &&
        ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        l = r = r.next;
        do {
          var i = l,
            o = i.destroy;
          ((i = i.tag),
            o !== void 0 && (i & 2 || i & 4) && wo(n, t, o),
            (l = l.next));
        } while (l !== r);
      }
      gt(e, t, n);
      break;
    case 1:
      if (
        !de &&
        (gn(n, t),
        (r = n.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          ((r.props = n.memoizedProps),
            (r.state = n.memoizedState),
            r.componentWillUnmount());
        } catch (a) {
          J(n, t, a);
        }
      gt(e, t, n);
      break;
    case 21:
      gt(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((de = (r = de) || n.memoizedState !== null), gt(e, t, n), (de = r))
        : gt(e, t, n);
      break;
    default:
      gt(e, t, n);
  }
}
function Fs(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    (n === null && (n = e.stateNode = new ph()),
      t.forEach(function (r) {
        var l = Nh.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      }));
  }
}
function Be(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var i = e,
          o = t,
          a = o;
        e: for (; a !== null;) {
          switch (a.tag) {
            case 5:
              ((ae = a.stateNode), (We = !1));
              break e;
            case 3:
              ((ae = a.stateNode.containerInfo), (We = !0));
              break e;
            case 4:
              ((ae = a.stateNode.containerInfo), (We = !0));
              break e;
          }
          a = a.return;
        }
        if (ae === null) throw Error(k(160));
        (af(i, o, l), (ae = null), (We = !1));
        var s = l.alternate;
        (s !== null && (s.return = null), (l.return = null));
      } catch (c) {
        J(l, t, c);
      }
    }
  if (t.subtreeFlags & 12854)
    for (t = t.child; t !== null;) (sf(t, e), (t = t.sibling));
}
function sf(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((Be(t, e), Xe(e), r & 4)) {
        try {
          (rr(3, e, e.return), Kl(3, e));
        } catch (w) {
          J(e, e.return, w);
        }
        try {
          rr(5, e, e.return);
        } catch (w) {
          J(e, e.return, w);
        }
      }
      break;
    case 1:
      (Be(t, e), Xe(e), r & 512 && n !== null && gn(n, n.return));
      break;
    case 5:
      if (
        (Be(t, e),
        Xe(e),
        r & 512 && n !== null && gn(n, n.return),
        e.flags & 32)
      ) {
        var l = e.stateNode;
        try {
          ar(l, "");
        } catch (w) {
          J(e, e.return, w);
        }
      }
      if (r & 4 && ((l = e.stateNode), l != null)) {
        var i = e.memoizedProps,
          o = n !== null ? n.memoizedProps : i,
          a = e.type,
          s = e.updateQueue;
        if (((e.updateQueue = null), s !== null))
          try {
            (a === "input" && i.type === "radio" && i.name != null && Tu(l, i),
              Ki(a, o));
            var c = Ki(a, i);
            for (o = 0; o < s.length; o += 2) {
              var d = s[o],
                m = s[o + 1];
              d === "style"
                ? zu(l, m)
                : d === "dangerouslySetInnerHTML"
                  ? Ru(l, m)
                  : d === "children"
                    ? ar(l, m)
                    : Uo(l, d, m, c);
            }
            switch (a) {
              case "input":
                Bi(l, i);
                break;
              case "textarea":
                Lu(l, i);
                break;
              case "select":
                var g = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var x = i.value;
                x != null
                  ? yn(l, !!i.multiple, x, !1)
                  : g !== !!i.multiple &&
                    (i.defaultValue != null
                      ? yn(l, !!i.multiple, i.defaultValue, !0)
                      : yn(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[gr] = i;
          } catch (w) {
            J(e, e.return, w);
          }
      }
      break;
    case 6:
      if ((Be(t, e), Xe(e), r & 4)) {
        if (e.stateNode === null) throw Error(k(162));
        ((l = e.stateNode), (i = e.memoizedProps));
        try {
          l.nodeValue = i;
        } catch (w) {
          J(e, e.return, w);
        }
      }
      break;
    case 3:
      if (
        (Be(t, e), Xe(e), r & 4 && n !== null && n.memoizedState.isDehydrated)
      )
        try {
          fr(t.containerInfo);
        } catch (w) {
          J(e, e.return, w);
        }
      break;
    case 4:
      (Be(t, e), Xe(e));
      break;
    case 13:
      (Be(t, e),
        Xe(e),
        (l = e.child),
        l.flags & 8192 &&
          ((i = l.memoizedState !== null),
          (l.stateNode.isHidden = i),
          !i ||
            (l.alternate !== null && l.alternate.memoizedState !== null) ||
            (xa = b())),
        r & 4 && Fs(e));
      break;
    case 22:
      if (
        ((d = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((de = (c = de) || d), Be(t, e), (de = c)) : Be(t, e),
        Xe(e),
        r & 8192)
      ) {
        if (
          ((c = e.memoizedState !== null),
          (e.stateNode.isHidden = c) && !d && e.mode & 1)
        )
          for (T = e, d = e.child; d !== null;) {
            for (m = T = d; T !== null;) {
              switch (((g = T), (x = g.child), g.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  rr(4, g, g.return);
                  break;
                case 1:
                  gn(g, g.return);
                  var y = g.stateNode;
                  if (typeof y.componentWillUnmount == "function") {
                    ((r = g), (n = g.return));
                    try {
                      ((t = r),
                        (y.props = t.memoizedProps),
                        (y.state = t.memoizedState),
                        y.componentWillUnmount());
                    } catch (w) {
                      J(r, n, w);
                    }
                  }
                  break;
                case 5:
                  gn(g, g.return);
                  break;
                case 22:
                  if (g.memoizedState !== null) {
                    As(m);
                    continue;
                  }
              }
              x !== null ? ((x.return = g), (T = x)) : As(m);
            }
            d = d.sibling;
          }
        e: for (d = null, m = e; ;) {
          if (m.tag === 5) {
            if (d === null) {
              d = m;
              try {
                ((l = m.stateNode),
                  c
                    ? ((i = l.style),
                      typeof i.setProperty == "function"
                        ? i.setProperty("display", "none", "important")
                        : (i.display = "none"))
                    : ((a = m.stateNode),
                      (s = m.memoizedProps.style),
                      (o =
                        s != null && s.hasOwnProperty("display")
                          ? s.display
                          : null),
                      (a.style.display = Ou("display", o))));
              } catch (w) {
                J(e, e.return, w);
              }
            }
          } else if (m.tag === 6) {
            if (d === null)
              try {
                m.stateNode.nodeValue = c ? "" : m.memoizedProps;
              } catch (w) {
                J(e, e.return, w);
              }
          } else if (
            ((m.tag !== 22 && m.tag !== 23) ||
              m.memoizedState === null ||
              m === e) &&
            m.child !== null
          ) {
            ((m.child.return = m), (m = m.child));
            continue;
          }
          if (m === e) break e;
          for (; m.sibling === null;) {
            if (m.return === null || m.return === e) break e;
            (d === m && (d = null), (m = m.return));
          }
          (d === m && (d = null),
            (m.sibling.return = m.return),
            (m = m.sibling));
        }
      }
      break;
    case 19:
      (Be(t, e), Xe(e), r & 4 && Fs(e));
      break;
    case 21:
      break;
    default:
      (Be(t, e), Xe(e));
  }
}
function Xe(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null;) {
          if (of(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(k(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (ar(l, ""), (r.flags &= -33));
          var i = Is(e);
          No(e, i, l);
          break;
        case 3:
        case 4:
          var o = r.stateNode.containerInfo,
            a = Is(e);
          ko(e, a, o);
          break;
        default:
          throw Error(k(161));
      }
    } catch (s) {
      J(e, e.return, s);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function mh(e, t, n) {
  ((T = e), uf(e));
}
function uf(e, t, n) {
  for (var r = (e.mode & 1) !== 0; T !== null;) {
    var l = T,
      i = l.child;
    if (l.tag === 22 && r) {
      var o = l.memoizedState !== null || Qr;
      if (!o) {
        var a = l.alternate,
          s = (a !== null && a.memoizedState !== null) || de;
        a = Qr;
        var c = de;
        if (((Qr = o), (de = s) && !c))
          for (T = l; T !== null;)
            ((o = T),
              (s = o.child),
              o.tag === 22 && o.memoizedState !== null
                ? Ds(l)
                : s !== null
                  ? ((s.return = o), (T = s))
                  : Ds(l));
        for (; i !== null;) ((T = i), uf(i), (i = i.sibling));
        ((T = l), (Qr = a), (de = c));
      }
      $s(e);
    } else
      l.subtreeFlags & 8772 && i !== null ? ((i.return = l), (T = i)) : $s(e);
  }
}
function $s(e) {
  for (; T !== null;) {
    var t = T;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              de || Kl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !de)
                if (n === null) r.componentDidMount();
                else {
                  var l =
                    t.elementType === t.type
                      ? n.memoizedProps
                      : Ve(t.type, n.memoizedProps);
                  r.componentDidUpdate(
                    l,
                    n.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate,
                  );
                }
              var i = t.updateQueue;
              i !== null && Ss(t, i, r);
              break;
            case 3:
              var o = t.updateQueue;
              if (o !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                Ss(t, o, n);
              }
              break;
            case 5:
              var a = t.stateNode;
              if (n === null && t.flags & 4) {
                n = a;
                var s = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    s.autoFocus && n.focus();
                    break;
                  case "img":
                    s.src && (n.src = s.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var c = t.alternate;
                if (c !== null) {
                  var d = c.memoizedState;
                  if (d !== null) {
                    var m = d.dehydrated;
                    m !== null && fr(m);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(k(163));
          }
        de || (t.flags & 512 && So(t));
      } catch (g) {
        J(t, t.return, g);
      }
    }
    if (t === e) {
      T = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      ((n.return = t.return), (T = n));
      break;
    }
    T = t.return;
  }
}
function As(e) {
  for (; T !== null;) {
    var t = T;
    if (t === e) {
      T = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      ((n.return = t.return), (T = n));
      break;
    }
    T = t.return;
  }
}
function Ds(e) {
  for (; T !== null;) {
    var t = T;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Kl(4, t);
          } catch (s) {
            J(t, n, s);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = t.return;
            try {
              r.componentDidMount();
            } catch (s) {
              J(t, l, s);
            }
          }
          var i = t.return;
          try {
            So(t);
          } catch (s) {
            J(t, i, s);
          }
          break;
        case 5:
          var o = t.return;
          try {
            So(t);
          } catch (s) {
            J(t, o, s);
          }
      }
    } catch (s) {
      J(t, t.return, s);
    }
    if (t === e) {
      T = null;
      break;
    }
    var a = t.sibling;
    if (a !== null) {
      ((a.return = t.return), (T = a));
      break;
    }
    T = t.return;
  }
}
var gh = Math.ceil,
  Ll = dt.ReactCurrentDispatcher,
  va = dt.ReactCurrentOwner,
  $e = dt.ReactCurrentBatchConfig,
  $ = 0,
  oe = null,
  ee = null,
  se = 0,
  _e = 0,
  vn = Ft(0),
  ne = 0,
  kr = null,
  Jt = 0,
  Gl = 0,
  ya = 0,
  lr = null,
  xe = null,
  xa = 0,
  Ln = 1 / 0,
  rt = null,
  Ml = !1,
  Eo = null,
  Tt = null,
  Kr = !1,
  kt = null,
  Rl = 0,
  ir = 0,
  Co = null,
  ll = -1,
  il = 0;
function ge() {
  return $ & 6 ? b() : ll !== -1 ? ll : (ll = b());
}
function Lt(e) {
  return e.mode & 1
    ? $ & 2 && se !== 0
      ? se & -se
      : bp.transition !== null
        ? (il === 0 && (il = Ku()), il)
        : ((e = D),
          e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : bu(e.type))),
          e)
    : 1;
}
function Ke(e, t, n, r) {
  if (50 < ir) throw ((ir = 0), (Co = null), Error(k(185)));
  (jr(e, n, r),
    (!($ & 2) || e !== oe) &&
      (e === oe && (!($ & 2) && (Gl |= n), ne === 4 && wt(e, se)),
      Ne(e, r),
      n === 1 && $ === 0 && !(t.mode & 1) && ((Ln = b() + 500), Wl && $t())));
}
function Ne(e, t) {
  var n = e.callbackNode;
  bd(e, t);
  var r = ml(e, e === oe ? se : 0);
  if (r === 0)
    (n !== null && Ya(n), (e.callbackNode = null), (e.callbackPriority = 0));
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && Ya(n), t === 1))
      (e.tag === 0 ? qp(Us.bind(null, e)) : yc(Us.bind(null, e)),
        Yp(function () {
          !($ & 6) && $t();
        }),
        (n = null));
    else {
      switch (Gu(r)) {
        case 1:
          n = Qo;
          break;
        case 4:
          n = Hu;
          break;
        case 16:
          n = hl;
          break;
        case 536870912:
          n = Qu;
          break;
        default:
          n = hl;
      }
      n = vf(n, cf.bind(null, e));
    }
    ((e.callbackPriority = t), (e.callbackNode = n));
  }
}
function cf(e, t) {
  if (((ll = -1), (il = 0), $ & 6)) throw Error(k(327));
  var n = e.callbackNode;
  if (Nn() && e.callbackNode !== n) return null;
  var r = ml(e, e === oe ? se : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Ol(e, r);
  else {
    t = r;
    var l = $;
    $ |= 2;
    var i = df();
    (oe !== e || se !== t) && ((rt = null), (Ln = b() + 500), Qt(e, t));
    do
      try {
        xh();
        break;
      } catch (a) {
        ff(e, a);
      }
    while (!0);
    (la(),
      (Ll.current = i),
      ($ = l),
      ee !== null ? (t = 0) : ((oe = null), (se = 0), (t = ne)));
  }
  if (t !== 0) {
    if (
      (t === 2 && ((l = Zi(e)), l !== 0 && ((r = l), (t = jo(e, l)))), t === 1)
    )
      throw ((n = kr), Qt(e, 0), wt(e, r), Ne(e, b()), n);
    if (t === 6) wt(e, r);
    else {
      if (
        ((l = e.current.alternate),
        !(r & 30) &&
          !vh(l) &&
          ((t = Ol(e, r)),
          t === 2 && ((i = Zi(e)), i !== 0 && ((r = i), (t = jo(e, i)))),
          t === 1))
      )
        throw ((n = kr), Qt(e, 0), wt(e, r), Ne(e, b()), n);
      switch (((e.finishedWork = l), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(k(345));
        case 2:
          Bt(e, xe, rt);
          break;
        case 3:
          if (
            (wt(e, r), (r & 130023424) === r && ((t = xa + 500 - b()), 10 < t))
          ) {
            if (ml(e, 0) !== 0) break;
            if (((l = e.suspendedLanes), (l & r) !== r)) {
              (ge(), (e.pingedLanes |= e.suspendedLanes & l));
              break;
            }
            e.timeoutHandle = io(Bt.bind(null, e, xe, rt), t);
            break;
          }
          Bt(e, xe, rt);
          break;
        case 4:
          if ((wt(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, l = -1; 0 < r;) {
            var o = 31 - Qe(r);
            ((i = 1 << o), (o = t[o]), o > l && (l = o), (r &= ~i));
          }
          if (
            ((r = l),
            (r = b() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                  ? 480
                  : 1080 > r
                    ? 1080
                    : 1920 > r
                      ? 1920
                      : 3e3 > r
                        ? 3e3
                        : 4320 > r
                          ? 4320
                          : 1960 * gh(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = io(Bt.bind(null, e, xe, rt), r);
            break;
          }
          Bt(e, xe, rt);
          break;
        case 5:
          Bt(e, xe, rt);
          break;
        default:
          throw Error(k(329));
      }
    }
  }
  return (Ne(e, b()), e.callbackNode === n ? cf.bind(null, e) : null);
}
function jo(e, t) {
  var n = lr;
  return (
    e.current.memoizedState.isDehydrated && (Qt(e, t).flags |= 256),
    (e = Ol(e, t)),
    e !== 2 && ((t = xe), (xe = n), t !== null && _o(t)),
    e
  );
}
function _o(e) {
  xe === null ? (xe = e) : xe.push.apply(xe, e);
}
function vh(e) {
  for (var t = e; ;) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var l = n[r],
            i = l.getSnapshot;
          l = l.value;
          try {
            if (!Ge(i(), l)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null))
      ((n.return = t), (t = n));
    else {
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }
  return !0;
}
function wt(e, t) {
  for (
    t &= ~ya,
      t &= ~Gl,
      e.suspendedLanes |= t,
      e.pingedLanes &= ~t,
      e = e.expirationTimes;
    0 < t;
  ) {
    var n = 31 - Qe(t),
      r = 1 << n;
    ((e[n] = -1), (t &= ~r));
  }
}
function Us(e) {
  if ($ & 6) throw Error(k(327));
  Nn();
  var t = ml(e, 0);
  if (!(t & 1)) return (Ne(e, b()), null);
  var n = Ol(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = Zi(e);
    r !== 0 && ((t = r), (n = jo(e, r)));
  }
  if (n === 1) throw ((n = kr), Qt(e, 0), wt(e, t), Ne(e, b()), n);
  if (n === 6) throw Error(k(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    Bt(e, xe, rt),
    Ne(e, b()),
    null
  );
}
function wa(e, t) {
  var n = $;
  $ |= 1;
  try {
    return e(t);
  } finally {
    (($ = n), $ === 0 && ((Ln = b() + 500), Wl && $t()));
  }
}
function Zt(e) {
  kt !== null && kt.tag === 0 && !($ & 6) && Nn();
  var t = $;
  $ |= 1;
  var n = $e.transition,
    r = D;
  try {
    if ((($e.transition = null), (D = 1), e)) return e();
  } finally {
    ((D = r), ($e.transition = n), ($ = t), !($ & 6) && $t());
  }
}
function Sa() {
  ((_e = vn.current), V(vn));
}
function Qt(e, t) {
  ((e.finishedWork = null), (e.finishedLanes = 0));
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), Gp(n)), ee !== null))
    for (n = ee.return; n !== null;) {
      var r = n;
      switch ((ta(r), r.tag)) {
        case 1:
          ((r = r.type.childContextTypes), r != null && wl());
          break;
        case 3:
          (Pn(), V(Se), V(pe), ca());
          break;
        case 5:
          ua(r);
          break;
        case 4:
          Pn();
          break;
        case 13:
          V(K);
          break;
        case 19:
          V(K);
          break;
        case 10:
          ia(r.type._context);
          break;
        case 22:
        case 23:
          Sa();
      }
      n = n.return;
    }
  if (
    ((oe = e),
    (ee = e = Mt(e.current, null)),
    (se = _e = t),
    (ne = 0),
    (kr = null),
    (ya = Gl = Jt = 0),
    (xe = lr = null),
    Wt !== null)
  ) {
    for (t = 0; t < Wt.length; t++)
      if (((n = Wt[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var l = r.next,
          i = n.pending;
        if (i !== null) {
          var o = i.next;
          ((i.next = l), (r.next = o));
        }
        n.pending = r;
      }
    Wt = null;
  }
  return e;
}
function ff(e, t) {
  do {
    var n = ee;
    try {
      if ((la(), (tl.current = Tl), Pl)) {
        for (var r = G.memoizedState; r !== null;) {
          var l = r.queue;
          (l !== null && (l.pending = null), (r = r.next));
        }
        Pl = !1;
      }
      if (
        ((Xt = 0),
        (ie = te = G = null),
        (nr = !1),
        (xr = 0),
        (va.current = null),
        n === null || n.return === null)
      ) {
        ((ne = 1), (kr = t), (ee = null));
        break;
      }
      e: {
        var i = e,
          o = n.return,
          a = n,
          s = t;
        if (
          ((t = se),
          (a.flags |= 32768),
          s !== null && typeof s == "object" && typeof s.then == "function")
        ) {
          var c = s,
            d = a,
            m = d.tag;
          if (!(d.mode & 1) && (m === 0 || m === 11 || m === 15)) {
            var g = d.alternate;
            g
              ? ((d.updateQueue = g.updateQueue),
                (d.memoizedState = g.memoizedState),
                (d.lanes = g.lanes))
              : ((d.updateQueue = null), (d.memoizedState = null));
          }
          var x = _s(o);
          if (x !== null) {
            ((x.flags &= -257),
              Ps(x, o, a, i, t),
              x.mode & 1 && js(i, c, t),
              (t = x),
              (s = c));
            var y = t.updateQueue;
            if (y === null) {
              var w = new Set();
              (w.add(s), (t.updateQueue = w));
            } else y.add(s);
            break e;
          } else {
            if (!(t & 1)) {
              (js(i, c, t), ka());
              break e;
            }
            s = Error(k(426));
          }
        } else if (H && a.mode & 1) {
          var E = _s(o);
          if (E !== null) {
            (!(E.flags & 65536) && (E.flags |= 256),
              Ps(E, o, a, i, t),
              na(Tn(s, a)));
            break e;
          }
        }
        ((i = s = Tn(s, a)),
          ne !== 4 && (ne = 2),
          lr === null ? (lr = [i]) : lr.push(i),
          (i = o));
        do {
          switch (i.tag) {
            case 3:
              ((i.flags |= 65536), (t &= -t), (i.lanes |= t));
              var p = Gc(i, s, t);
              ws(i, p);
              break e;
            case 1:
              a = s;
              var f = i.type,
                h = i.stateNode;
              if (
                !(i.flags & 128) &&
                (typeof f.getDerivedStateFromError == "function" ||
                  (h !== null &&
                    typeof h.componentDidCatch == "function" &&
                    (Tt === null || !Tt.has(h))))
              ) {
                ((i.flags |= 65536), (t &= -t), (i.lanes |= t));
                var v = Yc(i, a, t);
                ws(i, v);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      hf(n);
    } catch (N) {
      ((t = N), ee === n && n !== null && (ee = n = n.return));
      continue;
    }
    break;
  } while (!0);
}
function df() {
  var e = Ll.current;
  return ((Ll.current = Tl), e === null ? Tl : e);
}
function ka() {
  ((ne === 0 || ne === 3 || ne === 2) && (ne = 4),
    oe === null || (!(Jt & 268435455) && !(Gl & 268435455)) || wt(oe, se));
}
function Ol(e, t) {
  var n = $;
  $ |= 2;
  var r = df();
  (oe !== e || se !== t) && ((rt = null), Qt(e, t));
  do
    try {
      yh();
      break;
    } catch (l) {
      ff(e, l);
    }
  while (!0);
  if ((la(), ($ = n), (Ll.current = r), ee !== null)) throw Error(k(261));
  return ((oe = null), (se = 0), ne);
}
function yh() {
  for (; ee !== null;) pf(ee);
}
function xh() {
  for (; ee !== null && !Hd();) pf(ee);
}
function pf(e) {
  var t = gf(e.alternate, e, _e);
  ((e.memoizedProps = e.pendingProps),
    t === null ? hf(e) : (ee = t),
    (va.current = null));
}
function hf(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = dh(n, t)), n !== null)) {
        ((n.flags &= 32767), (ee = n));
        return;
      }
      if (e !== null)
        ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
      else {
        ((ne = 6), (ee = null));
        return;
      }
    } else if (((n = fh(n, t, _e)), n !== null)) {
      ee = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      ee = t;
      return;
    }
    ee = t = e;
  } while (t !== null);
  ne === 0 && (ne = 5);
}
function Bt(e, t, n) {
  var r = D,
    l = $e.transition;
  try {
    (($e.transition = null), (D = 1), wh(e, t, n, r));
  } finally {
    (($e.transition = l), (D = r));
  }
  return null;
}
function wh(e, t, n, r) {
  do Nn();
  while (kt !== null);
  if ($ & 6) throw Error(k(327));
  n = e.finishedWork;
  var l = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current))
    throw Error(k(177));
  ((e.callbackNode = null), (e.callbackPriority = 0));
  var i = n.lanes | n.childLanes;
  if (
    (ep(e, i),
    e === oe && ((ee = oe = null), (se = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      Kr ||
      ((Kr = !0),
      vf(hl, function () {
        return (Nn(), null);
      })),
    (i = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || i)
  ) {
    ((i = $e.transition), ($e.transition = null));
    var o = D;
    D = 1;
    var a = $;
    (($ |= 4),
      (va.current = null),
      hh(e, n),
      sf(n, e),
      Up(ro),
      (gl = !!no),
      (ro = no = null),
      (e.current = n),
      mh(n),
      Qd(),
      ($ = a),
      (D = o),
      ($e.transition = i));
  } else e.current = n;
  if (
    (Kr && ((Kr = !1), (kt = e), (Rl = l)),
    (i = e.pendingLanes),
    i === 0 && (Tt = null),
    Yd(n.stateNode),
    Ne(e, b()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      ((l = t[n]), r(l.value, { componentStack: l.stack, digest: l.digest }));
  if (Ml) throw ((Ml = !1), (e = Eo), (Eo = null), e);
  return (
    Rl & 1 && e.tag !== 0 && Nn(),
    (i = e.pendingLanes),
    i & 1 ? (e === Co ? ir++ : ((ir = 0), (Co = e))) : (ir = 0),
    $t(),
    null
  );
}
function Nn() {
  if (kt !== null) {
    var e = Gu(Rl),
      t = $e.transition,
      n = D;
    try {
      if ((($e.transition = null), (D = 16 > e ? 16 : e), kt === null))
        var r = !1;
      else {
        if (((e = kt), (kt = null), (Rl = 0), $ & 6)) throw Error(k(331));
        var l = $;
        for ($ |= 4, T = e.current; T !== null;) {
          var i = T,
            o = i.child;
          if (T.flags & 16) {
            var a = i.deletions;
            if (a !== null) {
              for (var s = 0; s < a.length; s++) {
                var c = a[s];
                for (T = c; T !== null;) {
                  var d = T;
                  switch (d.tag) {
                    case 0:
                    case 11:
                    case 15:
                      rr(8, d, i);
                  }
                  var m = d.child;
                  if (m !== null) ((m.return = d), (T = m));
                  else
                    for (; T !== null;) {
                      d = T;
                      var g = d.sibling,
                        x = d.return;
                      if ((lf(d), d === c)) {
                        T = null;
                        break;
                      }
                      if (g !== null) {
                        ((g.return = x), (T = g));
                        break;
                      }
                      T = x;
                    }
                }
              }
              var y = i.alternate;
              if (y !== null) {
                var w = y.child;
                if (w !== null) {
                  y.child = null;
                  do {
                    var E = w.sibling;
                    ((w.sibling = null), (w = E));
                  } while (w !== null);
                }
              }
              T = i;
            }
          }
          if (i.subtreeFlags & 2064 && o !== null) ((o.return = i), (T = o));
          else
            e: for (; T !== null;) {
              if (((i = T), i.flags & 2048))
                switch (i.tag) {
                  case 0:
                  case 11:
                  case 15:
                    rr(9, i, i.return);
                }
              var p = i.sibling;
              if (p !== null) {
                ((p.return = i.return), (T = p));
                break e;
              }
              T = i.return;
            }
        }
        var f = e.current;
        for (T = f; T !== null;) {
          o = T;
          var h = o.child;
          if (o.subtreeFlags & 2064 && h !== null) ((h.return = o), (T = h));
          else
            e: for (o = f; T !== null;) {
              if (((a = T), a.flags & 2048))
                try {
                  switch (a.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Kl(9, a);
                  }
                } catch (N) {
                  J(a, a.return, N);
                }
              if (a === o) {
                T = null;
                break e;
              }
              var v = a.sibling;
              if (v !== null) {
                ((v.return = a.return), (T = v));
                break e;
              }
              T = a.return;
            }
        }
        if (
          (($ = l), $t(), qe && typeof qe.onPostCommitFiberRoot == "function")
        )
          try {
            qe.onPostCommitFiberRoot(Al, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      ((D = n), ($e.transition = t));
    }
  }
  return !1;
}
function Bs(e, t, n) {
  ((t = Tn(n, t)),
    (t = Gc(e, t, 1)),
    (e = Pt(e, t, 1)),
    (t = ge()),
    e !== null && (jr(e, 1, t), Ne(e, t)));
}
function J(e, t, n) {
  if (e.tag === 3) Bs(e, e, n);
  else
    for (; t !== null;) {
      if (t.tag === 3) {
        Bs(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (Tt === null || !Tt.has(r)))
        ) {
          ((e = Tn(n, e)),
            (e = Yc(t, e, 1)),
            (t = Pt(t, e, 1)),
            (e = ge()),
            t !== null && (jr(t, 1, e), Ne(t, e)));
          break;
        }
      }
      t = t.return;
    }
}
function Sh(e, t, n) {
  var r = e.pingCache;
  (r !== null && r.delete(t),
    (t = ge()),
    (e.pingedLanes |= e.suspendedLanes & n),
    oe === e &&
      (se & n) === n &&
      (ne === 4 || (ne === 3 && (se & 130023424) === se && 500 > b() - xa)
        ? Qt(e, 0)
        : (ya |= n)),
    Ne(e, t));
}
function mf(e, t) {
  t === 0 &&
    (e.mode & 1
      ? ((t = Fr), (Fr <<= 1), !(Fr & 130023424) && (Fr = 4194304))
      : (t = 1));
  var n = ge();
  ((e = ct(e, t)), e !== null && (jr(e, t, n), Ne(e, n)));
}
function kh(e) {
  var t = e.memoizedState,
    n = 0;
  (t !== null && (n = t.retryLane), mf(e, n));
}
function Nh(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        l = e.memoizedState;
      l !== null && (n = l.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(k(314));
  }
  (r !== null && r.delete(t), mf(e, n));
}
var gf;
gf = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || Se.current) we = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return ((we = !1), ch(e, t, n));
      we = !!(e.flags & 131072);
    }
  else ((we = !1), H && t.flags & 1048576 && xc(t, Nl, t.index));
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      (rl(e, t), (e = t.pendingProps));
      var l = Cn(t, pe.current);
      (kn(t, n), (l = da(null, t, r, e, l, n)));
      var i = pa();
      return (
        (t.flags |= 1),
        typeof l == "object" &&
        l !== null &&
        typeof l.render == "function" &&
        l.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            ke(r) ? ((i = !0), Sl(t)) : (i = !1),
            (t.memoizedState =
              l.state !== null && l.state !== void 0 ? l.state : null),
            aa(t),
            (l.updater = Ql),
            (t.stateNode = l),
            (l._reactInternals = t),
            po(t, r, e, n),
            (t = go(null, t, r, !0, i, n)))
          : ((t.tag = 0), H && i && ea(t), me(null, t, l, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (rl(e, t),
          (e = t.pendingProps),
          (l = r._init),
          (r = l(r._payload)),
          (t.type = r),
          (l = t.tag = Ch(r)),
          (e = Ve(r, e)),
          l)
        ) {
          case 0:
            t = mo(null, t, r, e, n);
            break e;
          case 1:
            t = Ms(null, t, r, e, n);
            break e;
          case 11:
            t = Ts(null, t, r, e, n);
            break e;
          case 14:
            t = Ls(null, t, r, Ve(r.type, e), n);
            break e;
        }
        throw Error(k(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : Ve(r, l)),
        mo(e, t, r, l, n)
      );
    case 1:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : Ve(r, l)),
        Ms(e, t, r, l, n)
      );
    case 3:
      e: {
        if ((qc(t), e === null)) throw Error(k(387));
        ((r = t.pendingProps),
          (i = t.memoizedState),
          (l = i.element),
          Cc(e, t),
          jl(t, r, null, n));
        var o = t.memoizedState;
        if (((r = o.element), i.isDehydrated))
          if (
            ((i = {
              element: r,
              isDehydrated: !1,
              cache: o.cache,
              pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
              transitions: o.transitions,
            }),
            (t.updateQueue.baseState = i),
            (t.memoizedState = i),
            t.flags & 256)
          ) {
            ((l = Tn(Error(k(423)), t)), (t = Rs(e, t, r, n, l)));
            break e;
          } else if (r !== l) {
            ((l = Tn(Error(k(424)), t)), (t = Rs(e, t, r, n, l)));
            break e;
          } else
            for (
              Pe = _t(t.stateNode.containerInfo.firstChild),
                Te = t,
                H = !0,
                He = null,
                n = Nc(t, null, r, n),
                t.child = n;
              n;
            )
              ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
        else {
          if ((jn(), r === l)) {
            t = ft(e, t, n);
            break e;
          }
          me(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        jc(t),
        e === null && uo(t),
        (r = t.type),
        (l = t.pendingProps),
        (i = e !== null ? e.memoizedProps : null),
        (o = l.children),
        lo(r, l) ? (o = null) : i !== null && lo(r, i) && (t.flags |= 32),
        Zc(e, t),
        me(e, t, o, n),
        t.child
      );
    case 6:
      return (e === null && uo(t), null);
    case 13:
      return bc(e, t, n);
    case 4:
      return (
        sa(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = _n(t, null, r, n)) : me(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : Ve(r, l)),
        Ts(e, t, r, l, n)
      );
    case 7:
      return (me(e, t, t.pendingProps, n), t.child);
    case 8:
      return (me(e, t, t.pendingProps.children, n), t.child);
    case 12:
      return (me(e, t, t.pendingProps.children, n), t.child);
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (l = t.pendingProps),
          (i = t.memoizedProps),
          (o = l.value),
          U(El, r._currentValue),
          (r._currentValue = o),
          i !== null)
        )
          if (Ge(i.value, o)) {
            if (i.children === l.children && !Se.current) {
              t = ft(e, t, n);
              break e;
            }
          } else
            for (i = t.child, i !== null && (i.return = t); i !== null;) {
              var a = i.dependencies;
              if (a !== null) {
                o = i.child;
                for (var s = a.firstContext; s !== null;) {
                  if (s.context === r) {
                    if (i.tag === 1) {
                      ((s = at(-1, n & -n)), (s.tag = 2));
                      var c = i.updateQueue;
                      if (c !== null) {
                        c = c.shared;
                        var d = c.pending;
                        (d === null
                          ? (s.next = s)
                          : ((s.next = d.next), (d.next = s)),
                          (c.pending = s));
                      }
                    }
                    ((i.lanes |= n),
                      (s = i.alternate),
                      s !== null && (s.lanes |= n),
                      co(i.return, n, t),
                      (a.lanes |= n));
                    break;
                  }
                  s = s.next;
                }
              } else if (i.tag === 10) o = i.type === t.type ? null : i.child;
              else if (i.tag === 18) {
                if (((o = i.return), o === null)) throw Error(k(341));
                ((o.lanes |= n),
                  (a = o.alternate),
                  a !== null && (a.lanes |= n),
                  co(o, n, t),
                  (o = i.sibling));
              } else o = i.child;
              if (o !== null) o.return = i;
              else
                for (o = i; o !== null;) {
                  if (o === t) {
                    o = null;
                    break;
                  }
                  if (((i = o.sibling), i !== null)) {
                    ((i.return = o.return), (o = i));
                    break;
                  }
                  o = o.return;
                }
              i = o;
            }
        (me(e, t, l.children, n), (t = t.child));
      }
      return t;
    case 9:
      return (
        (l = t.type),
        (r = t.pendingProps.children),
        kn(t, n),
        (l = Ae(l)),
        (r = r(l)),
        (t.flags |= 1),
        me(e, t, r, n),
        t.child
      );
    case 14:
      return (
        (r = t.type),
        (l = Ve(r, t.pendingProps)),
        (l = Ve(r.type, l)),
        Ls(e, t, r, l, n)
      );
    case 15:
      return Xc(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (l = t.pendingProps),
        (l = t.elementType === r ? l : Ve(r, l)),
        rl(e, t),
        (t.tag = 1),
        ke(r) ? ((e = !0), Sl(t)) : (e = !1),
        kn(t, n),
        Kc(t, r, l),
        po(t, r, l, n),
        go(null, t, r, !0, e, n)
      );
    case 19:
      return ef(e, t, n);
    case 22:
      return Jc(e, t, n);
  }
  throw Error(k(156, t.tag));
};
function vf(e, t) {
  return Wu(e, t);
}
function Eh(e, t, n, r) {
  ((this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function Fe(e, t, n, r) {
  return new Eh(e, t, n, r);
}
function Na(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function Ch(e) {
  if (typeof e == "function") return Na(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Vo)) return 11;
    if (e === Wo) return 14;
  }
  return 2;
}
function Mt(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = Fe(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies =
      t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function ol(e, t, n, r, l, i) {
  var o = 2;
  if (((r = e), typeof e == "function")) Na(e) && (o = 1);
  else if (typeof e == "string") o = 5;
  else
    e: switch (e) {
      case an:
        return Kt(n.children, l, i, t);
      case Bo:
        ((o = 8), (l |= 8));
        break;
      case Fi:
        return (
          (e = Fe(12, n, t, l | 2)),
          (e.elementType = Fi),
          (e.lanes = i),
          e
        );
      case $i:
        return ((e = Fe(13, n, t, l)), (e.elementType = $i), (e.lanes = i), e);
      case Ai:
        return ((e = Fe(19, n, t, l)), (e.elementType = Ai), (e.lanes = i), e);
      case ju:
        return Yl(n, l, i, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case Eu:
              o = 10;
              break e;
            case Cu:
              o = 9;
              break e;
            case Vo:
              o = 11;
              break e;
            case Wo:
              o = 14;
              break e;
            case vt:
              ((o = 16), (r = null));
              break e;
          }
        throw Error(k(130, e == null ? e : typeof e, ""));
    }
  return (
    (t = Fe(o, n, t, l)),
    (t.elementType = e),
    (t.type = r),
    (t.lanes = i),
    t
  );
}
function Kt(e, t, n, r) {
  return ((e = Fe(7, e, r, t)), (e.lanes = n), e);
}
function Yl(e, t, n, r) {
  return (
    (e = Fe(22, e, r, t)),
    (e.elementType = ju),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function _i(e, t, n) {
  return ((e = Fe(6, e, null, t)), (e.lanes = n), e);
}
function Pi(e, t, n) {
  return (
    (t = Fe(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function jh(e, t, n, r, l) {
  ((this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = si(0)),
    (this.expirationTimes = si(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = si(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = l),
    (this.mutableSourceEagerHydrationData = null));
}
function Ea(e, t, n, r, l, i, o, a, s) {
  return (
    (e = new jh(e, t, n, a, s)),
    t === 1 ? ((t = 1), i === !0 && (t |= 8)) : (t = 0),
    (i = Fe(3, null, null, t)),
    (e.current = i),
    (i.stateNode = e),
    (i.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    aa(i),
    e
  );
}
function _h(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: on,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function yf(e) {
  if (!e) return zt;
  e = e._reactInternals;
  e: {
    if (bt(e) !== e || e.tag !== 1) throw Error(k(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (ke(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(k(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (ke(n)) return vc(e, n, t);
  }
  return t;
}
function xf(e, t, n, r, l, i, o, a, s) {
  return (
    (e = Ea(n, r, !0, e, l, i, o, a, s)),
    (e.context = yf(null)),
    (n = e.current),
    (r = ge()),
    (l = Lt(n)),
    (i = at(r, l)),
    (i.callback = t ?? null),
    Pt(n, i, l),
    (e.current.lanes = l),
    jr(e, l, r),
    Ne(e, r),
    e
  );
}
function Xl(e, t, n, r) {
  var l = t.current,
    i = ge(),
    o = Lt(l);
  return (
    (n = yf(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = at(i, o)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = Pt(l, t, o)),
    e !== null && (Ke(e, l, o, i), el(e, l, o)),
    o
  );
}
function zl(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function Vs(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function Ca(e, t) {
  (Vs(e, t), (e = e.alternate) && Vs(e, t));
}
function Ph() {
  return null;
}
var wf =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function ja(e) {
  this._internalRoot = e;
}
Jl.prototype.render = ja.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(k(409));
  Xl(e, t, null, null);
};
Jl.prototype.unmount = ja.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    (Zt(function () {
      Xl(null, e, null, null);
    }),
      (t[ut] = null));
  }
};
function Jl(e) {
  this._internalRoot = e;
}
Jl.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = Ju();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < xt.length && t !== 0 && t < xt[n].priority; n++);
    (xt.splice(n, 0, e), n === 0 && qu(e));
  }
};
function _a(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function Zl(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function Ws() {}
function Th(e, t, n, r, l) {
  if (l) {
    if (typeof r == "function") {
      var i = r;
      r = function () {
        var c = zl(o);
        i.call(c);
      };
    }
    var o = xf(t, r, e, 0, null, !1, !1, "", Ws);
    return (
      (e._reactRootContainer = o),
      (e[ut] = o.current),
      hr(e.nodeType === 8 ? e.parentNode : e),
      Zt(),
      o
    );
  }
  for (; (l = e.lastChild);) e.removeChild(l);
  if (typeof r == "function") {
    var a = r;
    r = function () {
      var c = zl(s);
      a.call(c);
    };
  }
  var s = Ea(e, 0, !1, null, null, !1, !1, "", Ws);
  return (
    (e._reactRootContainer = s),
    (e[ut] = s.current),
    hr(e.nodeType === 8 ? e.parentNode : e),
    Zt(function () {
      Xl(t, s, n, r);
    }),
    s
  );
}
function ql(e, t, n, r, l) {
  var i = n._reactRootContainer;
  if (i) {
    var o = i;
    if (typeof l == "function") {
      var a = l;
      l = function () {
        var s = zl(o);
        a.call(s);
      };
    }
    Xl(t, o, e, l);
  } else o = Th(n, t, e, l, r);
  return zl(o);
}
Yu = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Xn(t.pendingLanes);
        n !== 0 &&
          (Ko(t, n | 1), Ne(t, b()), !($ & 6) && ((Ln = b() + 500), $t()));
      }
      break;
    case 13:
      (Zt(function () {
        var r = ct(e, 1);
        if (r !== null) {
          var l = ge();
          Ke(r, e, 1, l);
        }
      }),
        Ca(e, 1));
  }
};
Go = function (e) {
  if (e.tag === 13) {
    var t = ct(e, 134217728);
    if (t !== null) {
      var n = ge();
      Ke(t, e, 134217728, n);
    }
    Ca(e, 134217728);
  }
};
Xu = function (e) {
  if (e.tag === 13) {
    var t = Lt(e),
      n = ct(e, t);
    if (n !== null) {
      var r = ge();
      Ke(n, e, t, r);
    }
    Ca(e, t);
  }
};
Ju = function () {
  return D;
};
Zu = function (e, t) {
  var n = D;
  try {
    return ((D = e), t());
  } finally {
    D = n;
  }
};
Yi = function (e, t, n) {
  switch (t) {
    case "input":
      if ((Bi(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode;) n = n.parentNode;
        for (
          n = n.querySelectorAll(
            "input[name=" + JSON.stringify("" + t) + '][type="radio"]',
          ),
            t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var l = Vl(r);
            if (!l) throw Error(k(90));
            (Pu(r), Bi(r, l));
          }
        }
      }
      break;
    case "textarea":
      Lu(e, n);
      break;
    case "select":
      ((t = n.value), t != null && yn(e, !!n.multiple, t, !1));
  }
};
$u = wa;
Au = Zt;
var Lh = { usingClientEntryPoint: !1, Events: [Pr, fn, Vl, Iu, Fu, wa] },
  Qn = {
    findFiberByHostInstance: Vt,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  Mh = {
    bundleType: Qn.bundleType,
    version: Qn.version,
    rendererPackageName: Qn.rendererPackageName,
    rendererConfig: Qn.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: dt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return ((e = Bu(e)), e === null ? null : e.stateNode);
    },
    findFiberByHostInstance: Qn.findFiberByHostInstance || Ph,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Gr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Gr.isDisabled && Gr.supportsFiber)
    try {
      ((Al = Gr.inject(Mh)), (qe = Gr));
    } catch {}
}
Me.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Lh;
Me.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!_a(t)) throw Error(k(200));
  return _h(e, t, null, n);
};
Me.createRoot = function (e, t) {
  if (!_a(e)) throw Error(k(299));
  var n = !1,
    r = "",
    l = wf;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (l = t.onRecoverableError)),
    (t = Ea(e, 1, !1, null, null, n, !1, r, l)),
    (e[ut] = t.current),
    hr(e.nodeType === 8 ? e.parentNode : e),
    new ja(t)
  );
};
Me.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(k(188))
      : ((e = Object.keys(e).join(",")), Error(k(268, e)));
  return ((e = Bu(t)), (e = e === null ? null : e.stateNode), e);
};
Me.flushSync = function (e) {
  return Zt(e);
};
Me.hydrate = function (e, t, n) {
  if (!Zl(t)) throw Error(k(200));
  return ql(null, e, t, !0, n);
};
Me.hydrateRoot = function (e, t, n) {
  if (!_a(e)) throw Error(k(405));
  var r = (n != null && n.hydratedSources) || null,
    l = !1,
    i = "",
    o = wf;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (l = !0),
      n.identifierPrefix !== void 0 && (i = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
    (t = xf(t, null, e, 1, n ?? null, l, !1, i, o)),
    (e[ut] = t.current),
    hr(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      ((n = r[e]),
        (l = n._getVersion),
        (l = l(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, l])
          : t.mutableSourceEagerHydrationData.push(n, l));
  return new Jl(t);
};
Me.render = function (e, t, n) {
  if (!Zl(t)) throw Error(k(200));
  return ql(null, e, t, !1, n);
};
Me.unmountComponentAtNode = function (e) {
  if (!Zl(e)) throw Error(k(40));
  return e._reactRootContainer
    ? (Zt(function () {
        ql(null, null, e, !1, function () {
          ((e._reactRootContainer = null), (e[ut] = null));
        });
      }),
      !0)
    : !1;
};
Me.unstable_batchedUpdates = wa;
Me.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!Zl(n)) throw Error(k(200));
  if (e == null || e._reactInternals === void 0) throw Error(k(38));
  return ql(e, t, n, !1, r);
};
Me.version = "18.3.1-next-f1338f8080-20240426";
function Sf() {
  if (!(
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
  ))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Sf);
    } catch (e) {
      console.error(e);
    }
}
(Sf(), (wu.exports = Me));
var Rh = wu.exports,
  Hs = Rh;
((zi.createRoot = Hs.createRoot), (zi.hydrateRoot = Hs.hydrateRoot));
const Oh = "modulepreload",
  zh = function (e, t) {
    return new URL(e, t).href;
  },
  Qs = {},
  Ih = function (t, n, r) {
    let l = Promise.resolve();
    if (n && n.length > 0) {
      const o = document.getElementsByTagName("link"),
        a = document.querySelector("meta[property=csp-nonce]"),
        s =
          (a == null ? void 0 : a.nonce) ||
          (a == null ? void 0 : a.getAttribute("nonce"));
      l = Promise.allSettled(
        n.map((c) => {
          if (((c = zh(c, r)), c in Qs)) return;
          Qs[c] = !0;
          const d = c.endsWith(".css"),
            m = d ? '[rel="stylesheet"]' : "";
          if (!!r)
            for (let y = o.length - 1; y >= 0; y--) {
              const w = o[y];
              if (w.href === c && (!d || w.rel === "stylesheet")) return;
            }
          else if (document.querySelector(`link[href="${c}"]${m}`)) return;
          const x = document.createElement("link");
          if (
            ((x.rel = d ? "stylesheet" : Oh),
            d || (x.as = "script"),
            (x.crossOrigin = ""),
            (x.href = c),
            s && x.setAttribute("nonce", s),
            document.head.appendChild(x),
            d)
          )
            return new Promise((y, w) => {
              (x.addEventListener("load", y),
                x.addEventListener("error", () =>
                  w(new Error(`Unable to preload CSS for ${c}`)),
                ));
            });
        }),
      );
    }
    function i(o) {
      const a = new Event("vite:preloadError", { cancelable: !0 });
      if (((a.payload = o), window.dispatchEvent(a), !a.defaultPrevented))
        throw o;
    }
    return l.then((o) => {
      for (const a of o || []) a.status === "rejected" && i(a.reason);
      return t().catch(i);
    });
  };
/**
 * @remix-run/router v1.23.4
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Nr() {
  return (
    (Nr = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Nr.apply(null, arguments)
  );
}
var Nt;
(function (e) {
  ((e.Pop = "POP"), (e.Push = "PUSH"), (e.Replace = "REPLACE"));
})(Nt || (Nt = {}));
const Ks = "popstate";
function Fh(e) {
  e === void 0 && (e = {});
  function t(l, i) {
    let {
      pathname: o = "/",
      search: a = "",
      hash: s = "",
    } = en(l.location.hash.substr(1));
    return (
      !o.startsWith("/") && !o.startsWith(".") && (o = "/" + o),
      Po(
        "",
        { pathname: o, search: a, hash: s },
        (i.state && i.state.usr) || null,
        (i.state && i.state.key) || "default",
      )
    );
  }
  function n(l, i) {
    let o = l.document.querySelector("base"),
      a = "";
    if (o && o.getAttribute("href")) {
      let s = l.location.href,
        c = s.indexOf("#");
      a = c === -1 ? s : s.slice(0, c);
    }
    return a + "#" + (typeof i == "string" ? i : Il(i));
  }
  function r(l, i) {
    Pa(
      l.pathname.charAt(0) === "/",
      "relative pathnames are not supported in hash history.push(" +
        JSON.stringify(i) +
        ")",
    );
  }
  return Ah(t, n, r, e);
}
function Y(e, t) {
  if (e === !1 || e === null || typeof e > "u") throw new Error(t);
}
function Pa(e, t) {
  if (!e) {
    typeof console < "u" && console.warn(t);
    try {
      throw new Error(t);
    } catch {}
  }
}
function $h() {
  return Math.random().toString(36).substr(2, 8);
}
function Gs(e, t) {
  return { usr: e.state, key: e.key, idx: t };
}
function Po(e, t, n, r) {
  return (
    n === void 0 && (n = null),
    Nr(
      { pathname: typeof e == "string" ? e : e.pathname, search: "", hash: "" },
      typeof t == "string" ? en(t) : t,
      { state: n, key: (t && t.key) || r || $h() },
    )
  );
}
function Il(e) {
  let { pathname: t = "/", search: n = "", hash: r = "" } = e;
  return (
    n && n !== "?" && (t += n.charAt(0) === "?" ? n : "?" + n),
    r && r !== "#" && (t += r.charAt(0) === "#" ? r : "#" + r),
    t
  );
}
function en(e) {
  let t = {};
  if (e) {
    let n = e.indexOf("#");
    n >= 0 && ((t.hash = e.substr(n)), (e = e.substr(0, n)));
    let r = e.indexOf("?");
    (r >= 0 && ((t.search = e.substr(r)), (e = e.substr(0, r))),
      e && (t.pathname = e));
  }
  return t;
}
function Ah(e, t, n, r) {
  r === void 0 && (r = {});
  let { window: l = document.defaultView, v5Compat: i = !1 } = r,
    o = l.history,
    a = Nt.Pop,
    s = null,
    c = d();
  c == null && ((c = 0), o.replaceState(Nr({}, o.state, { idx: c }), ""));
  function d() {
    return (o.state || { idx: null }).idx;
  }
  function m() {
    a = Nt.Pop;
    let E = d(),
      p = E == null ? null : E - c;
    ((c = E), s && s({ action: a, location: w.location, delta: p }));
  }
  function g(E, p) {
    a = Nt.Push;
    let f = Po(w.location, E, p);
    (n && n(f, E), (c = d() + 1));
    let h = Gs(f, c),
      v = w.createHref(f);
    try {
      o.pushState(h, "", v);
    } catch (N) {
      if (N instanceof DOMException && N.name === "DataCloneError") throw N;
      l.location.assign(v);
    }
    i && s && s({ action: a, location: w.location, delta: 1 });
  }
  function x(E, p) {
    a = Nt.Replace;
    let f = Po(w.location, E, p);
    (n && n(f, E), (c = d()));
    let h = Gs(f, c),
      v = w.createHref(f);
    (o.replaceState(h, "", v),
      i && s && s({ action: a, location: w.location, delta: 0 }));
  }
  function y(E) {
    let p = l.location.origin !== "null" ? l.location.origin : l.location.href,
      f = typeof E == "string" ? E : Il(E);
    return (
      (f = f.replace(/ $/, "%20")),
      Y(
        p,
        "No window.location.(origin|href) available to create URL for href: " +
          f,
      ),
      new URL(f, p)
    );
  }
  let w = {
    get action() {
      return a;
    },
    get location() {
      return e(l, o);
    },
    listen(E) {
      if (s) throw new Error("A history only accepts one active listener");
      return (
        l.addEventListener(Ks, m),
        (s = E),
        () => {
          (l.removeEventListener(Ks, m), (s = null));
        }
      );
    },
    createHref(E) {
      return t(l, E);
    },
    createURL: y,
    encodeLocation(E) {
      let p = y(E);
      return { pathname: p.pathname, search: p.search, hash: p.hash };
    },
    push: g,
    replace: x,
    go(E) {
      return o.go(E);
    },
  };
  return w;
}
var Ys;
(function (e) {
  ((e.data = "data"),
    (e.deferred = "deferred"),
    (e.redirect = "redirect"),
    (e.error = "error"));
})(Ys || (Ys = {}));
function Dh(e, t, n) {
  return (n === void 0 && (n = "/"), Uh(e, t, n));
}
function Uh(e, t, n, r) {
  let l = typeof t == "string" ? en(t) : t,
    i = Mn(l.pathname || "/", n);
  if (i == null) return null;
  let o = kf(e);
  Bh(o);
  let a = null,
    s = qh(i);
  for (let c = 0; a == null && c < o.length; ++c) a = Jh(o[c], s);
  return a;
}
function kf(e, t, n, r) {
  (t === void 0 && (t = []),
    n === void 0 && (n = []),
    r === void 0 && (r = ""));
  let l = (i, o, a) => {
    let s = {
      relativePath: a === void 0 ? i.path || "" : a,
      caseSensitive: i.caseSensitive === !0,
      childrenIndex: o,
      route: i,
    };
    s.relativePath.startsWith("/") &&
      (Y(
        s.relativePath.startsWith(r),
        'Absolute route path "' +
          s.relativePath +
          '" nested under path ' +
          ('"' + r + '" is not valid. An absolute child route path ') +
          "must start with the combined path of all its parent routes.",
      ),
      (s.relativePath = s.relativePath.slice(r.length)));
    let c = Rt([r, s.relativePath]),
      d = n.concat(s);
    (i.children &&
      i.children.length > 0 &&
      (Y(
        i.index !== !0,
        "Index routes must not have child routes. Please remove " +
          ('all child routes from route path "' + c + '".'),
      ),
      kf(i.children, t, d, c)),
      !(i.path == null && !i.index) &&
        t.push({ path: c, score: Yh(c, i.index), routesMeta: d }));
  };
  return (
    e.forEach((i, o) => {
      var a;
      if (i.path === "" || !((a = i.path) != null && a.includes("?"))) l(i, o);
      else for (let s of Nf(i.path)) l(i, o, s);
    }),
    t
  );
}
function Nf(e) {
  let t = e.split("/");
  if (t.length === 0) return [];
  let [n, ...r] = t,
    l = n.endsWith("?"),
    i = n.replace(/\?$/, "");
  if (r.length === 0) return l ? [i, ""] : [i];
  let o = Nf(r.join("/")),
    a = [];
  return (
    a.push(...o.map((s) => (s === "" ? i : [i, s].join("/")))),
    l && a.push(...o),
    a.map((s) => (e.startsWith("/") && s === "" ? "/" : s))
  );
}
function Bh(e) {
  e.sort((t, n) =>
    t.score !== n.score
      ? n.score - t.score
      : Xh(
          t.routesMeta.map((r) => r.childrenIndex),
          n.routesMeta.map((r) => r.childrenIndex),
        ),
  );
}
const Vh = /^:[\w-]+$/,
  Wh = 3,
  Hh = 2,
  Qh = 1,
  Kh = 10,
  Gh = -2,
  Xs = (e) => e === "*";
function Yh(e, t) {
  let n = e.split("/"),
    r = n.length;
  return (
    n.some(Xs) && (r += Gh),
    t && (r += Hh),
    n
      .filter((l) => !Xs(l))
      .reduce((l, i) => l + (Vh.test(i) ? Wh : i === "" ? Qh : Kh), r)
  );
}
function Xh(e, t) {
  return e.length === t.length && e.slice(0, -1).every((r, l) => r === t[l])
    ? e[e.length - 1] - t[t.length - 1]
    : 0;
}
function Jh(e, t, n) {
  let { routesMeta: r } = e,
    l = {},
    i = "/",
    o = [];
  for (let a = 0; a < r.length; ++a) {
    let s = r[a],
      c = a === r.length - 1,
      d = i === "/" ? t : t.slice(i.length) || "/",
      m = To(
        { path: s.relativePath, caseSensitive: s.caseSensitive, end: c },
        d,
      ),
      g = s.route;
    if (!m) return null;
    (Object.assign(l, m.params),
      o.push({
        params: l,
        pathname: Rt([i, m.pathname]),
        pathnameBase: tm(Rt([i, m.pathnameBase])),
        route: g,
      }),
      m.pathnameBase !== "/" && (i = Rt([i, m.pathnameBase])));
  }
  return o;
}
function To(e, t) {
  typeof e == "string" && (e = { path: e, caseSensitive: !1, end: !0 });
  let [n, r] = Zh(e.path, e.caseSensitive, e.end),
    l = t.match(n);
  if (!l) return null;
  let i = l[0],
    o = i.replace(/(.)\/+$/, "$1"),
    a = l.slice(1);
  return {
    params: r.reduce((c, d, m) => {
      let { paramName: g, isOptional: x } = d;
      if (g === "*") {
        let w = a[m] || "";
        o = i.slice(0, i.length - w.length).replace(/(.)\/+$/, "$1");
      }
      const y = a[m];
      return (
        x && !y ? (c[g] = void 0) : (c[g] = (y || "").replace(/%2F/g, "/")),
        c
      );
    }, {}),
    pathname: i,
    pathnameBase: o,
    pattern: e,
  };
}
function Zh(e, t, n) {
  (t === void 0 && (t = !1),
    n === void 0 && (n = !0),
    Pa(
      e === "*" || !e.endsWith("*") || e.endsWith("/*"),
      'Route path "' +
        e +
        '" will be treated as if it were ' +
        ('"' + e.replace(/\*$/, "/*") + '" because the `*` character must ') +
        "always follow a `/` in the pattern. To get rid of this warning, " +
        ('please change the route path to "' + e.replace(/\*$/, "/*") + '".'),
    ));
  let r = [],
    l =
      "^" +
      e
        .replace(/\/*\*?$/, "")
        .replace(/^\/*/, "/")
        .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
        .replace(
          /\/:([\w-]+)(\?)?/g,
          (o, a, s) => (
            r.push({ paramName: a, isOptional: s != null }),
            s ? "/?([^\\/]+)?" : "/([^\\/]+)"
          ),
        );
  return (
    e.endsWith("*")
      ? (r.push({ paramName: "*" }),
        (l += e === "*" || e === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
      : n
        ? (l += "\\/*$")
        : e !== "" && e !== "/" && (l += "(?:(?=\\/|$))"),
    [new RegExp(l, t ? void 0 : "i"), r]
  );
}
function qh(e) {
  try {
    return e
      .split("/")
      .map((t) => decodeURIComponent(t).replace(/\//g, "%2F"))
      .join("/");
  } catch (t) {
    return (
      Pa(
        !1,
        'The URL path "' +
          e +
          '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
          ("encoding (" + t + ")."),
      ),
      e
    );
  }
}
function Mn(e, t) {
  if (t === "/") return e;
  if (!e.toLowerCase().startsWith(t.toLowerCase())) return null;
  let n = t.endsWith("/") ? t.length - 1 : t.length,
    r = e.charAt(n);
  return r && r !== "/" ? null : e.slice(n) || "/";
}
function bh(e, t) {
  t === void 0 && (t = "/");
  let {
      pathname: n,
      search: r = "",
      hash: l = "",
    } = typeof e == "string" ? en(e) : e,
    i;
  return (
    n
      ? ((n = Ef(n)),
        n.startsWith("/") ? (i = Js(n.substring(1), "/")) : (i = Js(n, t)))
      : (i = t),
    { pathname: i, search: nm(r), hash: rm(l) }
  );
}
function Js(e, t) {
  let n = t.replace(/\/+$/, "").split("/");
  return (
    e.split("/").forEach((l) => {
      l === ".." ? n.length > 1 && n.pop() : l !== "." && n.push(l);
    }),
    n.length > 1 ? n.join("/") : "/"
  );
}
function Ti(e, t, n, r) {
  return (
    "Cannot include a '" +
    e +
    "' character in a manually specified " +
    ("`to." +
      t +
      "` field [" +
      JSON.stringify(r) +
      "].  Please separate it out to the ") +
    ("`to." + n + "` field. Alternatively you may provide the full path as ") +
    'a string in <Link to="..."> and the router will parse it for you.'
  );
}
function em(e) {
  return e.filter(
    (t, n) => n === 0 || (t.route.path && t.route.path.length > 0),
  );
}
function Ta(e, t) {
  let n = em(e);
  return t
    ? n.map((r, l) => (l === n.length - 1 ? r.pathname : r.pathnameBase))
    : n.map((r) => r.pathnameBase);
}
function La(e, t, n, r) {
  r === void 0 && (r = !1);
  let l;
  typeof e == "string"
    ? (l = en(e))
    : ((l = Nr({}, e)),
      Y(
        !l.pathname || !l.pathname.includes("?"),
        Ti("?", "pathname", "search", l),
      ),
      Y(
        !l.pathname || !l.pathname.includes("#"),
        Ti("#", "pathname", "hash", l),
      ),
      Y(!l.search || !l.search.includes("#"), Ti("#", "search", "hash", l)));
  let i = e === "" || l.pathname === "",
    o = i ? "/" : l.pathname,
    a;
  if (o == null) a = n;
  else {
    let m = t.length - 1;
    if (!r && o.startsWith("..")) {
      let g = o.split("/");
      for (; g[0] === "..";) (g.shift(), (m -= 1));
      l.pathname = g.join("/");
    }
    a = m >= 0 ? t[m] : "/";
  }
  let s = bh(l, a),
    c = o && o !== "/" && o.endsWith("/"),
    d = (i || o === ".") && n.endsWith("/");
  return (!s.pathname.endsWith("/") && (c || d) && (s.pathname += "/"), s);
}
const Ef = (e) => e.replace(/\/\/+/g, "/"),
  Rt = (e) => Ef(e.join("/")),
  tm = (e) => e.replace(/\/+$/, "").replace(/^\/*/, "/"),
  nm = (e) => (!e || e === "?" ? "" : e.startsWith("?") ? e : "?" + e),
  rm = (e) => (!e || e === "#" ? "" : e.startsWith("#") ? e : "#" + e);
function lm(e) {
  return (
    e != null &&
    typeof e.status == "number" &&
    typeof e.statusText == "string" &&
    typeof e.internal == "boolean" &&
    "data" in e
  );
}
const Cf = ["post", "put", "patch", "delete"];
new Set(Cf);
const im = ["get", ...Cf];
new Set(im);
/**
 * React Router v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Er() {
  return (
    (Er = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Er.apply(null, arguments)
  );
}
const bl = S.createContext(null),
  jf = S.createContext(null),
  pt = S.createContext(null),
  ei = S.createContext(null),
  ht = S.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
  _f = S.createContext(null);
function om(e, t) {
  let { relative: n } = t === void 0 ? {} : t;
  In() || Y(!1);
  let { basename: r, navigator: l } = S.useContext(pt),
    { hash: i, pathname: o, search: a } = ti(e, { relative: n }),
    s = o;
  return (
    r !== "/" && (s = o === "/" ? r : Rt([r, o])),
    l.createHref({ pathname: s, search: a, hash: i })
  );
}
function In() {
  return S.useContext(ei) != null;
}
function At() {
  return (In() || Y(!1), S.useContext(ei).location);
}
function Pf(e) {
  S.useContext(pt).static || S.useLayoutEffect(e);
}
function Tf() {
  let { isDataRoute: e } = S.useContext(ht);
  return e ? Sm() : am();
}
function am() {
  In() || Y(!1);
  let e = S.useContext(bl),
    { basename: t, future: n, navigator: r } = S.useContext(pt),
    { matches: l } = S.useContext(ht),
    { pathname: i } = At(),
    o = JSON.stringify(Ta(l, n.v7_relativeSplatPath)),
    a = S.useRef(!1);
  return (
    Pf(() => {
      a.current = !0;
    }),
    S.useCallback(
      function (c, d) {
        if ((d === void 0 && (d = {}), !a.current)) return;
        if (typeof c == "number") {
          r.go(c);
          return;
        }
        let m = La(c, JSON.parse(o), i, d.relative === "path");
        (e == null &&
          t !== "/" &&
          (m.pathname = m.pathname === "/" ? t : Rt([t, m.pathname])),
          (d.replace ? r.replace : r.push)(m, d.state, d));
      },
      [t, r, o, i, e],
    )
  );
}
const sm = S.createContext(null);
function um(e) {
  let t = S.useContext(ht).outlet;
  return t && S.createElement(sm.Provider, { value: e }, t);
}
function ti(e, t) {
  let { relative: n } = t === void 0 ? {} : t,
    { future: r } = S.useContext(pt),
    { matches: l } = S.useContext(ht),
    { pathname: i } = At(),
    o = JSON.stringify(Ta(l, r.v7_relativeSplatPath));
  return S.useMemo(() => La(e, JSON.parse(o), i, n === "path"), [e, o, i, n]);
}
function cm(e, t) {
  return fm(e, t);
}
function fm(e, t, n, r) {
  In() || Y(!1);
  let { navigator: l } = S.useContext(pt),
    { matches: i } = S.useContext(ht),
    o = i[i.length - 1],
    a = o ? o.params : {};
  o && o.pathname;
  let s = o ? o.pathnameBase : "/";
  o && o.route;
  let c = At(),
    d;
  if (t) {
    var m;
    let E = typeof t == "string" ? en(t) : t;
    (s === "/" || ((m = E.pathname) != null && m.startsWith(s)) || Y(!1),
      (d = E));
  } else d = c;
  let g = d.pathname || "/",
    x = g;
  if (s !== "/") {
    let E = s.replace(/^\//, "").split("/");
    x = "/" + g.replace(/^\//, "").split("/").slice(E.length).join("/");
  }
  let y = Dh(e, { pathname: x }),
    w = gm(
      y &&
        y.map((E) =>
          Object.assign({}, E, {
            params: Object.assign({}, a, E.params),
            pathname: Rt([
              s,
              l.encodeLocation
                ? l.encodeLocation(E.pathname).pathname
                : E.pathname,
            ]),
            pathnameBase:
              E.pathnameBase === "/"
                ? s
                : Rt([
                    s,
                    l.encodeLocation
                      ? l.encodeLocation(E.pathnameBase).pathname
                      : E.pathnameBase,
                  ]),
          }),
        ),
      i,
      n,
      r,
    );
  return t && w
    ? S.createElement(
        ei.Provider,
        {
          value: {
            location: Er(
              {
                pathname: "/",
                search: "",
                hash: "",
                state: null,
                key: "default",
              },
              d,
            ),
            navigationType: Nt.Pop,
          },
        },
        w,
      )
    : w;
}
function dm() {
  let e = wm(),
    t = lm(e)
      ? e.status + " " + e.statusText
      : e instanceof Error
        ? e.message
        : JSON.stringify(e),
    n = e instanceof Error ? e.stack : null,
    l = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
  return S.createElement(
    S.Fragment,
    null,
    S.createElement("h2", null, "Unexpected Application Error!"),
    S.createElement("h3", { style: { fontStyle: "italic" } }, t),
    n ? S.createElement("pre", { style: l }, n) : null,
    null,
  );
}
const pm = S.createElement(dm, null);
class hm extends S.Component {
  constructor(t) {
    (super(t),
      (this.state = {
        location: t.location,
        revalidation: t.revalidation,
        error: t.error,
      }));
  }
  static getDerivedStateFromError(t) {
    return { error: t };
  }
  static getDerivedStateFromProps(t, n) {
    return n.location !== t.location ||
      (n.revalidation !== "idle" && t.revalidation === "idle")
      ? { error: t.error, location: t.location, revalidation: t.revalidation }
      : {
          error: t.error !== void 0 ? t.error : n.error,
          location: n.location,
          revalidation: t.revalidation || n.revalidation,
        };
  }
  componentDidCatch(t, n) {
    console.error(
      "React Router caught the following error during render",
      t,
      n,
    );
  }
  render() {
    return this.state.error !== void 0
      ? S.createElement(
          ht.Provider,
          { value: this.props.routeContext },
          S.createElement(_f.Provider, {
            value: this.state.error,
            children: this.props.component,
          }),
        )
      : this.props.children;
  }
}
function mm(e) {
  let { routeContext: t, match: n, children: r } = e,
    l = S.useContext(bl);
  return (
    l &&
      l.static &&
      l.staticContext &&
      (n.route.errorElement || n.route.ErrorBoundary) &&
      (l.staticContext._deepestRenderedBoundaryId = n.route.id),
    S.createElement(ht.Provider, { value: t }, r)
  );
}
function gm(e, t, n, r) {
  var l;
  if (
    (t === void 0 && (t = []),
    n === void 0 && (n = null),
    r === void 0 && (r = null),
    e == null)
  ) {
    var i;
    if (!n) return null;
    if (n.errors) e = n.matches;
    else if (
      (i = r) != null &&
      i.v7_partialHydration &&
      t.length === 0 &&
      !n.initialized &&
      n.matches.length > 0
    )
      e = n.matches;
    else return null;
  }
  let o = e,
    a = (l = n) == null ? void 0 : l.errors;
  if (a != null) {
    let d = o.findIndex(
      (m) => m.route.id && (a == null ? void 0 : a[m.route.id]) !== void 0,
    );
    (d >= 0 || Y(!1), (o = o.slice(0, Math.min(o.length, d + 1))));
  }
  let s = !1,
    c = -1;
  if (n && r && r.v7_partialHydration)
    for (let d = 0; d < o.length; d++) {
      let m = o[d];
      if (
        ((m.route.HydrateFallback || m.route.hydrateFallbackElement) && (c = d),
        m.route.id)
      ) {
        let { loaderData: g, errors: x } = n,
          y =
            m.route.loader &&
            g[m.route.id] === void 0 &&
            (!x || x[m.route.id] === void 0);
        if (m.route.lazy || y) {
          ((s = !0), c >= 0 ? (o = o.slice(0, c + 1)) : (o = [o[0]]));
          break;
        }
      }
    }
  return o.reduceRight((d, m, g) => {
    let x,
      y = !1,
      w = null,
      E = null;
    n &&
      ((x = a && m.route.id ? a[m.route.id] : void 0),
      (w = m.route.errorElement || pm),
      s &&
        (c < 0 && g === 0
          ? (km("route-fallback"), (y = !0), (E = null))
          : c === g &&
            ((y = !0), (E = m.route.hydrateFallbackElement || null))));
    let p = t.concat(o.slice(0, g + 1)),
      f = () => {
        let h;
        return (
          x
            ? (h = w)
            : y
              ? (h = E)
              : m.route.Component
                ? (h = S.createElement(m.route.Component, null))
                : m.route.element
                  ? (h = m.route.element)
                  : (h = d),
          S.createElement(mm, {
            match: m,
            routeContext: { outlet: d, matches: p, isDataRoute: n != null },
            children: h,
          })
        );
      };
    return n && (m.route.ErrorBoundary || m.route.errorElement || g === 0)
      ? S.createElement(hm, {
          location: n.location,
          revalidation: n.revalidation,
          component: w,
          error: x,
          children: f(),
          routeContext: { outlet: null, matches: p, isDataRoute: !0 },
        })
      : f();
  }, null);
}
var Lf = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      e
    );
  })(Lf || {}),
  Mf = (function (e) {
    return (
      (e.UseBlocker = "useBlocker"),
      (e.UseLoaderData = "useLoaderData"),
      (e.UseActionData = "useActionData"),
      (e.UseRouteError = "useRouteError"),
      (e.UseNavigation = "useNavigation"),
      (e.UseRouteLoaderData = "useRouteLoaderData"),
      (e.UseMatches = "useMatches"),
      (e.UseRevalidator = "useRevalidator"),
      (e.UseNavigateStable = "useNavigate"),
      (e.UseRouteId = "useRouteId"),
      e
    );
  })(Mf || {});
function vm(e) {
  let t = S.useContext(bl);
  return (t || Y(!1), t);
}
function ym(e) {
  let t = S.useContext(jf);
  return (t || Y(!1), t);
}
function xm(e) {
  let t = S.useContext(ht);
  return (t || Y(!1), t);
}
function Rf(e) {
  let t = xm(),
    n = t.matches[t.matches.length - 1];
  return (n.route.id || Y(!1), n.route.id);
}
function wm() {
  var e;
  let t = S.useContext(_f),
    n = ym(),
    r = Rf();
  return t !== void 0 ? t : (e = n.errors) == null ? void 0 : e[r];
}
function Sm() {
  let { router: e } = vm(Lf.UseNavigateStable),
    t = Rf(Mf.UseNavigateStable),
    n = S.useRef(!1);
  return (
    Pf(() => {
      n.current = !0;
    }),
    S.useCallback(
      function (l, i) {
        (i === void 0 && (i = {}),
          n.current &&
            (typeof l == "number"
              ? e.navigate(l)
              : e.navigate(l, Er({ fromRouteId: t }, i))));
      },
      [e, t],
    )
  );
}
const Zs = {};
function km(e, t, n) {
  Zs[e] || (Zs[e] = !0);
}
function Nm(e, t) {
  (e == null || e.v7_startTransition, e == null || e.v7_relativeSplatPath);
}
function Em(e) {
  let { to: t, replace: n, state: r, relative: l } = e;
  In() || Y(!1);
  let { future: i, static: o } = S.useContext(pt),
    { matches: a } = S.useContext(ht),
    { pathname: s } = At(),
    c = Tf(),
    d = La(t, Ta(a, i.v7_relativeSplatPath), s, l === "path"),
    m = JSON.stringify(d);
  return (
    S.useEffect(
      () => c(JSON.parse(m), { replace: n, state: r, relative: l }),
      [c, m, l, n, r],
    ),
    null
  );
}
function Cm(e) {
  return um(e.context);
}
function nt(e) {
  Y(!1);
}
function jm(e) {
  let {
    basename: t = "/",
    children: n = null,
    location: r,
    navigationType: l = Nt.Pop,
    navigator: i,
    static: o = !1,
    future: a,
  } = e;
  In() && Y(!1);
  let s = t.replace(/^\/*/, "/"),
    c = S.useMemo(
      () => ({
        basename: s,
        navigator: i,
        static: o,
        future: Er({ v7_relativeSplatPath: !1 }, a),
      }),
      [s, a, i, o],
    );
  typeof r == "string" && (r = en(r));
  let {
      pathname: d = "/",
      search: m = "",
      hash: g = "",
      state: x = null,
      key: y = "default",
    } = r,
    w = S.useMemo(() => {
      let E = Mn(d, s);
      return E == null
        ? null
        : {
            location: { pathname: E, search: m, hash: g, state: x, key: y },
            navigationType: l,
          };
    }, [s, d, m, g, x, y, l]);
  return w == null
    ? null
    : S.createElement(
        pt.Provider,
        { value: c },
        S.createElement(ei.Provider, { children: n, value: w }),
      );
}
function _m(e) {
  let { children: t, location: n } = e;
  return cm(Lo(t), n);
}
new Promise(() => {});
function Lo(e, t) {
  t === void 0 && (t = []);
  let n = [];
  return (
    S.Children.forEach(e, (r, l) => {
      if (!S.isValidElement(r)) return;
      let i = [...t, l];
      if (r.type === S.Fragment) {
        n.push.apply(n, Lo(r.props.children, i));
        return;
      }
      (r.type !== nt && Y(!1), !r.props.index || !r.props.children || Y(!1));
      let o = {
        id: r.props.id || i.join("-"),
        caseSensitive: r.props.caseSensitive,
        element: r.props.element,
        Component: r.props.Component,
        index: r.props.index,
        path: r.props.path,
        loader: r.props.loader,
        action: r.props.action,
        errorElement: r.props.errorElement,
        ErrorBoundary: r.props.ErrorBoundary,
        hasErrorBoundary:
          r.props.ErrorBoundary != null || r.props.errorElement != null,
        shouldRevalidate: r.props.shouldRevalidate,
        handle: r.props.handle,
        lazy: r.props.lazy,
      };
      (r.props.children && (o.children = Lo(r.props.children, i)), n.push(o));
    }),
    n
  );
}
/**
 * React Router DOM v6.30.6
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */ function Fl() {
  return (
    (Fl = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var n = arguments[t];
            for (var r in n) ({}).hasOwnProperty.call(n, r) && (e[r] = n[r]);
          }
          return e;
        }),
    Fl.apply(null, arguments)
  );
}
function Of(e, t) {
  if (e == null) return {};
  var n = {};
  for (var r in e)
    if ({}.hasOwnProperty.call(e, r)) {
      if (t.indexOf(r) !== -1) continue;
      n[r] = e[r];
    }
  return n;
}
function Pm(e) {
  return !!(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey);
}
function Tm(e, t) {
  return e.button === 0 && (!t || t === "_self") && !Pm(e);
}
const Lm = [
    "onClick",
    "relative",
    "reloadDocument",
    "replace",
    "state",
    "target",
    "to",
    "preventScrollReset",
    "viewTransition",
  ],
  Mm = [
    "aria-current",
    "caseSensitive",
    "className",
    "end",
    "style",
    "to",
    "viewTransition",
    "children",
  ],
  Rm = "6";
try {
  window.__reactRouterVersion = Rm;
} catch {}
const Om = S.createContext({ isTransitioning: !1 }),
  zm = "startTransition",
  qs = Sd[zm];
function Im(e) {
  let { basename: t, children: n, future: r, window: l } = e,
    i = S.useRef();
  i.current == null && (i.current = Fh({ window: l, v5Compat: !0 }));
  let o = i.current,
    [a, s] = S.useState({ action: o.action, location: o.location }),
    { v7_startTransition: c } = r || {},
    d = S.useCallback(
      (m) => {
        c && qs ? qs(() => s(m)) : s(m);
      },
      [s, c],
    );
  return (
    S.useLayoutEffect(() => o.listen(d), [o, d]),
    S.useEffect(() => Nm(r), [r]),
    S.createElement(jm, {
      basename: t,
      children: n,
      location: a.location,
      navigationType: a.action,
      navigator: o,
      future: r,
    })
  );
}
const Fm =
    typeof window < "u" &&
    typeof window.document < "u" &&
    typeof window.document.createElement < "u",
  $m = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
  Mo = S.forwardRef(function (t, n) {
    let {
        onClick: r,
        relative: l,
        reloadDocument: i,
        replace: o,
        state: a,
        target: s,
        to: c,
        preventScrollReset: d,
        viewTransition: m,
      } = t,
      g = Of(t, Lm),
      { basename: x } = S.useContext(pt),
      y,
      w = !1;
    if (typeof c == "string" && $m.test(c) && ((y = c), Fm))
      try {
        let h = new URL(window.location.href),
          v = c.startsWith("//") ? new URL(h.protocol + c) : new URL(c),
          N = Mn(v.pathname, x);
        v.origin === h.origin && N != null
          ? (c = N + v.search + v.hash)
          : (w = !0);
      } catch {}
    let E = om(c, { relative: l }),
      p = Dm(c, {
        replace: o,
        state: a,
        target: s,
        preventScrollReset: d,
        relative: l,
        viewTransition: m,
      });
    function f(h) {
      (r && r(h), h.defaultPrevented || p(h));
    }
    return S.createElement(
      "a",
      Fl({}, g, { href: y || E, onClick: w || i ? r : f, ref: n, target: s }),
    );
  }),
  bs = S.forwardRef(function (t, n) {
    let {
        "aria-current": r = "page",
        caseSensitive: l = !1,
        className: i = "",
        end: o = !1,
        style: a,
        to: s,
        viewTransition: c,
        children: d,
      } = t,
      m = Of(t, Mm),
      g = ti(s, { relative: m.relative }),
      x = At(),
      y = S.useContext(jf),
      { navigator: w, basename: E } = S.useContext(pt),
      p = y != null && Um(g) && c === !0,
      f = w.encodeLocation ? w.encodeLocation(g).pathname : g.pathname,
      h = x.pathname,
      v =
        y && y.navigation && y.navigation.location
          ? y.navigation.location.pathname
          : null;
    (l ||
      ((h = h.toLowerCase()),
      (v = v ? v.toLowerCase() : null),
      (f = f.toLowerCase())),
      v && E && (v = Mn(v, E) || v));
    const N = f !== "/" && f.endsWith("/") ? f.length - 1 : f.length;
    let j = h === f || (!o && h.startsWith(f) && h.charAt(N) === "/"),
      P =
        v != null &&
        (v === f || (!o && v.startsWith(f) && v.charAt(f.length) === "/")),
      L = { isActive: j, isPending: P, isTransitioning: p },
      I = j ? r : void 0,
      O;
    typeof i == "function"
      ? (O = i(L))
      : (O = [
          i,
          j ? "active" : null,
          P ? "pending" : null,
          p ? "transitioning" : null,
        ]
          .filter(Boolean)
          .join(" "));
    let re = typeof a == "function" ? a(L) : a;
    return S.createElement(
      Mo,
      Fl({}, m, {
        "aria-current": I,
        className: O,
        ref: n,
        style: re,
        to: s,
        viewTransition: c,
      }),
      typeof d == "function" ? d(L) : d,
    );
  });
var Ro;
(function (e) {
  ((e.UseScrollRestoration = "useScrollRestoration"),
    (e.UseSubmit = "useSubmit"),
    (e.UseSubmitFetcher = "useSubmitFetcher"),
    (e.UseFetcher = "useFetcher"),
    (e.useViewTransitionState = "useViewTransitionState"));
})(Ro || (Ro = {}));
var eu;
(function (e) {
  ((e.UseFetcher = "useFetcher"),
    (e.UseFetchers = "useFetchers"),
    (e.UseScrollRestoration = "useScrollRestoration"));
})(eu || (eu = {}));
function Am(e) {
  let t = S.useContext(bl);
  return (t || Y(!1), t);
}
function Dm(e, t) {
  let {
      target: n,
      replace: r,
      state: l,
      preventScrollReset: i,
      relative: o,
      viewTransition: a,
    } = t === void 0 ? {} : t,
    s = Tf(),
    c = At(),
    d = ti(e, { relative: o });
  return S.useCallback(
    (m) => {
      if (Tm(m, n)) {
        m.preventDefault();
        let g = r !== void 0 ? r : Il(c) === Il(d);
        s(e, {
          replace: g,
          state: l,
          preventScrollReset: i,
          relative: o,
          viewTransition: a,
        });
      }
    },
    [c, s, d, r, l, n, e, i, o, a],
  );
}
function Um(e, t) {
  t === void 0 && (t = {});
  let n = S.useContext(Om);
  n == null && Y(!1);
  let { basename: r } = Am(Ro.useViewTransitionState),
    l = ti(e, { relative: t.relative });
  if (!n.isTransitioning) return !1;
  let i = Mn(n.currentLocation.pathname, r) || n.currentLocation.pathname,
    o = Mn(n.nextLocation.pathname, r) || n.nextLocation.pathname;
  return To(l.pathname, o) != null || To(l.pathname, i) != null;
}
const al = ["observatory", "aero", "meadow", "regular"],
  Bm = {
    observatory: "Observatory",
    aero: "Frutiger Aero",
    meadow: "Meadow",
    regular: "Regular",
  },
  Vm = {
    "/data": "observatory",
    "/apod": "observatory",
    "/debate": "observatory",
  },
  Wm = ["/"],
  zf = "site-theme-v2",
  If = S.createContext(null);
function Hm() {
  try {
    const e = localStorage.getItem(zf);
    return al.includes(e) ? e : al[0];
  } catch {
    return al[0];
  }
}
function Qm({ children: e }) {
  const { pathname: t } = At(),
    [n, r] = S.useState(Hm),
    l = Vm[t] ?? n,
    i = Wm.includes(t);
  S.useLayoutEffect(() => {
    document.documentElement.dataset.theme = l;
  }, [l]);
  const o = (a) => {
    r(a);
    try {
      localStorage.setItem(zf, a);
    } catch {}
  };
  return u.jsx(If.Provider, {
    value: { theme: n, setTheme: o, activeTheme: l, canPickTheme: i },
    children: e,
  });
}
function Km() {
  return S.useContext(If);
}
const Oe = {
    name: "Christopher Malhas",
    affiliation: "University of Oklahoma",
    tagline:
      "I study how star-forming galaxies push gas out into the space around them.",
    bio: [
      "I work on galactic outflows, the winds that carry gas and metals out of a galaxy when stars form and die. My focus is extremely low-mass star-forming galaxies, where these winds are strong compared with the galaxy itself.",
      "I measure outflows from ultraviolet absorption lines and Lyman-alpha emission, including in gravitationally lensed galaxies such as the Sunburst Arc.",
    ],
    email: "christopher.m.malhas-1@ou.edu",
    github: "https://github.com/Astro-CMalhas",
    cvFile: "CV_Malhas_2026.pdf",
  },
  Gm = [
    {
      kicker: "Undergrad",
      main: "The University of Texas",
      line1: "B.S. in Astronomy",
      line2: "2019 to 2022",
      school: "ut",
    },
    {
      kicker: "Current grad student",
      main: "The University of Oklahoma",
      line1: "2025 to present",
      school: "ou",
    },
  ],
  Ym = [
    "Modeling the outflow structure of the Sunburst Arc.",
    "Testing what drives outflows in extremely low-mass star-forming galaxies.",
  ],
  Xm = [
    {
      title: "Dissecting the subgalactic outflow structure of the sunburst arc",
      authors:
        "M. Riley Owens, Christopher M. Malhas, Paul Smith, Jessica G. Burns, John Chisholm, Jane R. Rigby, Matthew B. Bayliss",
      status: "In prep",
      venue: "In preparation, 2026",
    },
    {
      title:
        "New Constraints on the Drivers of Outflows Using Extremely Low-mass Star-forming Galaxies",
      authors:
        "Christopher M. Malhas, John Chisholm, Christy Tremonti, Claus Leitherer",
      status: "In prep",
      venue: "In preparation, 2026",
    },
    {
      title:
        "Connecting Lyman-alpha and ionizing photon escape in the Sunburst Arc",
      link: "https://iopscience.iop.org/article/10.3847/1538-4357/ad9247",
      authors:
        "M. Riley Owens, Keunho J. Kim, Matthew B. Bayliss, et al., including Christopher M. Malhas",
      status: "Submitted",
      venue: "Submitted to ApJ, October 2024",
    },
    {
      title:
        "The strongly lensed Sunburst Arc galaxy reveals direct Lyman-α escape hundreds of parsecs away from ionizing photon escape",
      authors: "M. Riley Owens et al.",
      status: "Abstract",
      venue: "AAS meeting, 2025",
      link: "https://scixplorer.org/abs/2025AAS...24532902O/abstract",
    },
    {
      title:
        "Connecting Lyman-alpha and ionizing photon escape at cosmic noon with a strongly lensed galaxy arc",
      authors:
        "M. Riley Owens, Keunho J. Kim, Matthew B. Bayliss, et al., including Christopher M. Malhas",
      status: "Abstract",
      venue: "AAS meeting, January 2024",
      link: "https://scixplorer.org/abs/2024AAS...24313008O/abstract",
    },
    {
      title:
        "Revealing the Galactic Outflow Properties of Extremely Low-Mass Star-Forming Galaxies",
      link: "https://scixplorer.org/abs/2023AAS...24112208M/abstract?fromADS=true&ads_compat=1",
      authors:
        "Christopher M. Malhas, John Chisholm, Christy Tremonti, Claus Leitherer",
      status: "Abstract",
      venue: "AAS meeting, January 2023",
    },
    {
      title:
        "New Constraints on the outflow properties of extremely low-mass star-forming galaxies",
      authors:
        "Christopher M. Malhas, John Chisholm, Christy Tremonti, Claus Leitherer",
      status: "Abstract",
      venue: "TIDES Undergraduate Research Forum, 2022",
    },
    {
      title:
        "Studying Features of the Hβ line profile Produced by The Z-Machine",
      authors: "Christopher M. Malhas, Michael Montgomery",
      status: "Poster",
      venue: "Freshman Research Initiative, Fall 2020",
    },
    {
      title:
        "Using Aperture Photometry of LCOGT Data to Search for Variable Stars",
      authors: "Christopher M. Malhas, Michael Montgomery",
      status: "Poster",
      venue: "Freshman Research Initiative, Spring 2020",
    },
  ],
  Jm = [
    {
      role: "Graduate student, astronomy",
      place: "University of Oklahoma",
      dates: "Aug 2025 to present",
    },
    {
      role: "Research scientist",
      place: "University of Texas at Austin",
      dates: "May 2023 to present",
    },
    {
      role: "Undergraduate student representative",
      place: "UT Austin Astronomy Department",
      dates: "Fall 2022 to Spring 2023",
    },
    {
      role: "Summer undergraduate researcher",
      place: "University of Texas at Austin",
      dates: "Summer 2021",
    },
    {
      role: "High school teacher",
      place: "Melissa High School",
      dates: "Aug 2024 to Aug 2025",
    },
  ],
  Zm = [
    {
      role: "Graduate studies in astronomy",
      place: "University of Oklahoma",
      dates: "2025 to present",
    },
    {
      role: "B.S. in Astronomy, GPA 3.3",
      place: "University of Texas at Austin",
      dates: "2019 to 2022",
    },
  ],
  qm = [
    "UT Austin Summer Research Funding Fellowship, 2021",
    "National Speech and Debate Association Academic All-American, 2019",
    "Texas Interscholastic League Foundation speech and debate scholarship, 2019",
  ],
  bm = [
    {
      name: "Outflow measurement code",
      language: "Python",
      blurb:
        "Measures absorption-line velocities and equivalent widths from galaxy spectra, with uncertainties.",
      link: "https://github.com/Astro-CMalhas/Malhas-et-al.-in-prep/tree/main",
    },
  ],
  eg = { apiKey: "GbcHHfPfPRFCBm9n7RQGLwzW88GqKWCmbKrmnrqh" },
  tg = [
    { name: "4th of July 2025", items: [{ date: "2025-07-04" }] },
    { name: "Spring 2026 favorites", items: [{ date: "2026-03-10" }] },
  ],
  ng = [
    { to: "/", label: "Home" },
    { to: "/research", label: "Research" },
    { to: "/code", label: "Code" },
    { to: "/data", label: "Data explorer" },
    { to: "/apod", label: "Photo of the day" },
    { to: "/3d-print", label: "3D print" },
  { to: "/debate", label: "Judge sign-up" },
  ];
function rg() {
  return u.jsx("header", {
    className: "header",
    children: u.jsxs("div", {
      className: "header-inner",
      children: [
        u.jsx(bs, { to: "/", className: "brand", children: Oe.name }),
        u.jsx("nav", {
          className: "nav",
          "aria-label": "Main",
          children: ng.map((e) =>
            u.jsx(
              bs,
              {
                to: e.to,
                end: e.to === "/",
                className: "nav-link",
                children: e.label,
              },
              e.to,
            ),
          ),
        }),
      ],
    }),
  });
}
const lg = "" + new URL("headshot-BCS_ynUU.jpg", import.meta.url).href,
  ig = "" + new URL("ut-bubble-gMX38uoY.jpg", import.meta.url).href,
  og = "" + new URL("ou-bubble-WDAMchSg.jpg", import.meta.url).href,
  Li = { ut: { image: ig }, ou: { image: og } };
function ag() {
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx("section", {
        className: "hero",
        children: u.jsxs("div", {
          className: "hero-top",
          children: [
            u.jsx("img", {
              className: "headshot",
              src: lg,
              alt: `Portrait of ${Oe.name}`,
            }),
            u.jsxs("div", {
              className: "hero-text",
              children: [
                u.jsx("h1", { children: Oe.name }),
                u.jsx("p", { className: "lede", children: Oe.tagline }),
                u.jsxs("div", {
                  className: "hero-actions",
                  children: [
                    u.jsx(Mo, {
                      className: "btn btn-primary",
                      to: "/data",
                      children: "Open the data explorer",
                    }),
                    u.jsx(Mo, {
                      className: "btn",
                      to: "/research",
                      children: "Research and papers",
                    }),
                    u.jsx("a", {
                      className: "btn",
                      href: `./${Oe.cvFile}`,
                      children: "Download CV",
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
      u.jsxs("section", {
        className: "cv-row",
        children: [
          Gm.map((e) =>
            u.jsxs(
              "div",
              {
                className: Li[e.school] ? "cv-bubble has-image" : "cv-bubble",
                style: Li[e.school] && {
                  "--bubble-image": `url(${Li[e.school].image})`,
                },
                children: [
                  u.jsx("span", { className: "cv-kicker", children: e.kicker }),
                  u.jsx("strong", { children: e.main }),
                  u.jsx("span", { className: "cv-line", children: e.line1 }),
                  e.line2 &&
                    u.jsx("span", { className: "cv-line", children: e.line2 }),
                ],
              },
              e.main,
            ),
          ),
          u.jsxs("div", {
            className: "card contact-card",
            children: [
              u.jsx("h2", { className: "card-heading", children: "Contact" }),
              u.jsx("p", {
                children: u.jsx("a", {
                  href: `mailto:${Oe.email}`,
                  children: Oe.email,
                }),
              }),
              u.jsx("p", {
                className: "hint",
                children:
                  "Research: galactic outflows, Lyman-alpha escape, UV absorption lines, lensed galaxies.",
              }),
              u.jsxs("div", {
                className: "btn-row",
                children: [
                  u.jsx("a", {
                    className: "btn btn-primary",
                    href: `mailto:${Oe.email}`,
                    children: "Email me",
                  }),
                  u.jsx("a", {
                    className: "btn",
                    href: Oe.github,
                    target: "_blank",
                    rel: "noreferrer",
                    children: "GitHub",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      u.jsxs("section", {
        className: "two-col",
        children: [
          u.jsxs("div", {
            className: "card",
            children: [
              u.jsx("h2", { className: "card-heading", children: "About" }),
              Oe.bio.map((e) => u.jsx("p", { children: e }, e)),
              u.jsx("p", { className: "hint", children: Oe.affiliation }),
            ],
          }),
          u.jsxs("div", {
            className: "card",
            children: [
              u.jsx("h2", { className: "card-heading", children: "Right now" }),
              u.jsx("ul", {
                className: "plain-list",
                children: Ym.map((e) => u.jsx("li", { children: e }, e)),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function sg() {
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx("header", {
        className: "page-head",
        children: u.jsxs("div", {
          children: [
            u.jsx("h1", { children: "Research" }),
            u.jsx("p", {
              className: "lede",
              children: "Papers, conference abstracts and posters.",
            }),
          ],
        }),
      }),
      u.jsxs("section", {
        className: "card",
        children: [
          u.jsx("h2", {
            className: "card-heading",
            children: "Publications and posters",
          }),
          u.jsx("ul", {
            className: "pub-list",
            children: Xm.map((e) =>
              u.jsxs(
                "li",
                {
                  className: "pub",
                  children: [
                    u.jsx("div", {
                      className: "pub-title",
                      children: e.link
                        ? u.jsx("a", {
                            href: e.link,
                            target: "_blank",
                            rel: "noreferrer",
                            children: e.title,
                          })
                        : e.title,
                    }),
                    u.jsx("div", {
                      className: "pub-authors",
                      children: e.authors,
                    }),
                    u.jsxs("div", {
                      className: "pub-meta",
                      children: [
                        u.jsx("span", { className: "tag", children: e.status }),
                        e.venue,
                      ],
                    }),
                  ],
                },
                e.title,
              ),
            ),
          }),
        ],
      }),
      u.jsxs("section", {
        className: "two-col",
        children: [
          u.jsxs("div", {
            className: "card",
            children: [
              u.jsx("h2", {
                className: "card-heading",
                children: "Experience",
              }),
              u.jsx("ul", {
                className: "item-list",
                children: Jm.map((e) =>
                  u.jsxs(
                    "li",
                    {
                      children: [
                        u.jsx("div", {
                          className: "item-title",
                          children: e.role,
                        }),
                        u.jsxs("div", {
                          className: "item-meta",
                          children: [e.place, ", ", e.dates],
                        }),
                      ],
                    },
                    e.role + e.place,
                  ),
                ),
              }),
            ],
          }),
          u.jsxs("div", {
            className: "card",
            children: [
              u.jsx("h2", { className: "card-heading", children: "Education" }),
              u.jsx("ul", {
                className: "item-list",
                children: Zm.map((e) =>
                  u.jsxs(
                    "li",
                    {
                      children: [
                        u.jsx("div", {
                          className: "item-title",
                          children: e.role,
                        }),
                        u.jsxs("div", {
                          className: "item-meta",
                          children: [e.place, ", ", e.dates],
                        }),
                      ],
                    },
                    e.role + e.place,
                  ),
                ),
              }),
              u.jsx("h2", {
                className: "card-heading",
                style: { marginTop: "1.4rem" },
                children: "Honors",
              }),
              u.jsx("ul", {
                className: "plain-list",
                children: qm.map((e) => u.jsx("li", { children: e }, e)),
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function ug() {
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx("header", {
        className: "page-head",
        children: u.jsxs("div", {
          children: [
            u.jsx("h1", { children: "Code" }),
            u.jsx("p", {
              className: "lede",
              children:
                "Analysis tools I wrote for astronomy research. Each project links to its repository.",
            }),
          ],
        }),
      }),
      u.jsx("section", {
        className: "project-grid",
        children: bm.map((e) =>
          u.jsxs(
            "article",
            {
              className: "card project",
              children: [
                u.jsxs("div", {
                  className: "card-title",
                  children: [
                    u.jsx("span", { children: e.name }),
                    u.jsx("span", { className: "tag", children: e.language }),
                  ],
                }),
                u.jsx("p", { children: e.blurb }),
                u.jsx("a", {
                  className: "btn",
                  href: e.link,
                  target: "_blank",
                  rel: "noreferrer",
                  children: "View on GitHub",
                }),
              ],
            },
            e.name,
          ),
        ),
      }),
    ],
  });
}
const Mi = /_\{([^}]*)\}|\^\{([^}]*)\}/g;
function Ff(e) {
  const t = [];
  let n = 0,
    r;
  for (Mi.lastIndex = 0; (r = Mi.exec(e));)
    (r.index > n && t.push({ t: e.slice(n, r.index) }),
      r[1] !== void 0
        ? t.push({ t: r[1], sub: !0 })
        : t.push({ t: r[2], sup: !0 }),
      (n = Mi.lastIndex));
  return (n < e.length && t.push({ t: e.slice(n) }), t);
}
function sl({ text: e }) {
  return u.jsx(u.Fragment, {
    children: Ff(e).map((t, n) =>
      t.sub
        ? u.jsx("sub", { children: t.t }, n)
        : t.sup
          ? u.jsx("sup", { children: t.t }, n)
          : u.jsx("span", { children: t.t }, n),
    ),
  });
}
function tu({ text: e, ...t }) {
  return u.jsx("text", {
    ...t,
    children: Ff(e).map((n, r) =>
      u.jsx(
        "tspan",
        {
          style: n.sub
            ? { baselineShift: "sub", fontSize: "70%" }
            : n.sup
              ? { baselineShift: "super", fontSize: "70%" }
              : void 0,
          children: n.t,
        },
        r,
      ),
    ),
  });
}
const ul = [
    {
      key: "O_I_1302",
      label: "O I 1302 Å",
      lambda: 1302.17,
      origin: "ISM",
      ip: 13.618,
    },
    {
      key: "Si_II_1190",
      label: "Si II 1190 Å",
      lambda: 1190.42,
      origin: "ISM",
      ip: 16.346,
    },
    {
      key: "Si_III_1206",
      label: "Si III 1206 Å",
      lambda: 1206.5,
      origin: "ISM",
      ip: 33.493,
    },
    {
      key: "Si_IV_1402",
      label: "Si IV 1402 Å",
      lambda: 1402.77,
      origin: "Stellar wind + photosphere",
      ip: 45.142,
    },
    {
      key: "C_IV",
      label: "C II 1334 Å",
      lambda: 1334.53,
      origin: "ISM",
      ip: 24.383,
    },
  ],
  Ma = [
    { key: "V_90", label: "V_{90}", unit: "km/s", isVelocity: !0 },
    { key: "V_cen", label: "V_{cen}", unit: "km/s", isVelocity: !0 },
    { key: "W", label: "W", unit: "Å", isVelocity: !1 },
  ],
  $f = [
    { key: "logMstar", label: "log M*" },
    { key: "logSfr", label: "log SFR" },
  ],
  cg = "./data/JohnDataTransfer.csv",
  fg = 12398.42,
  Af = (e) => fg / e;
function dg(e) {
  const t = (e ?? "").trim();
  if (t === "") return null;
  const n = Number(t);
  return Number.isFinite(n) ? n : null;
}
function Df(e, t = "built-in") {
  const n = e.split(/\r?\n/).filter((i) => i.trim() !== "");
  if (n.length < 2) throw new Error("the file has no data rows");
  const r = n[0].split(",").map((i) => i.trim());
  if (!r.includes("M*") || !r.includes("SFR"))
    throw new Error('the file needs "M*" and "SFR" columns, like the template');
  return {
    rows: n.slice(1).map((i, o) => {
      const a = i.split(","),
        s = { id: o };
      return (
        r.forEach((c, d) => {
          s[c] = c === "Galaxy Name" ? (a[d] ?? "").trim() : dg(a[d]);
        }),
        (s.name = s["Galaxy Name"] || `Row ${o + 1}`),
        (s.logMstar = s["M*"]),
        (s.logSfr = s.SFR > 0 ? Math.log10(s.SFR) : null),
        s
      );
    }),
    header: r,
    source: t,
  };
}
async function pg() {
  const e = await fetch(cg);
  if (!e.ok) throw new Error(`the data file did not load (HTTP ${e.status})`);
  return Df(await e.text(), "built-in");
}
function Uf(e, t, n) {
  return e[`${t}_${n}`] ?? null;
}
function hg(e, t, n) {
  return e[`${t}_${n}_err`] ?? null;
}
function mg(e) {
  const t = e
    .filter((r) => r !== null && Number.isFinite(r))
    .sort((r, l) => r - l);
  if (t.length === 0) return null;
  const n = Math.floor(t.length / 2);
  return t.length % 2 ? t[n] : (t[n - 1] + t[n]) / 2;
}
function gg(e) {
  const t = (l, i) => [Math.floor(l * 10) / 10, Math.ceil(i * 10) / 10],
    n = e.map((l) => l.logMstar).filter((l) => l !== null),
    r = e.map((l) => l.logSfr).filter((l) => l !== null);
  return {
    mass: t(Math.min(...n), Math.max(...n)),
    sfr: t(Math.min(...r), Math.max(...r)),
  };
}
function tt(e, t = 0) {
  return e == null || Number.isNaN(e)
    ? "–"
    : e.toLocaleString("en-US", {
        minimumFractionDigits: t,
        maximumFractionDigits: t,
      });
}
const nu = {
  3: 3.182,
  4: 2.776,
  5: 2.571,
  6: 2.447,
  7: 2.365,
  8: 2.306,
  9: 2.262,
  10: 2.228,
};
function vg(e) {
  return nu[e] ? nu[e] : 1.96 + 2.4 / e;
}
function Bf(e, t) {
  const n = e.length;
  if (n < 3) return null;
  const r = e.reduce((d, m) => d + m, 0) / n,
    l = t.reduce((d, m) => d + m, 0) / n;
  let i = 0,
    o = 0;
  for (let d = 0; d < n; d++)
    ((i += (e[d] - r) ** 2), (o += (e[d] - r) * (t[d] - l)));
  if (i === 0) return null;
  const a = o / i,
    s = l - a * r;
  let c = 0;
  for (let d = 0; d < n; d++) c += (t[d] - (s + a * e[d])) ** 2;
  return {
    n,
    slope: a,
    intercept: s,
    xbar: r,
    Sxx: i,
    s: Math.sqrt(c / (n - 2)),
    t: vg(n - 2),
  };
}
function Oo(e) {
  if (!(e > 0)) return 1;
  const t = Math.floor(Math.log10(e)),
    n = e / 10 ** t;
  return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * 10 ** t;
}
function Ri(e, t, n = 5) {
  const r = Oo((t - e || 1) / n),
    l = [];
  for (let i = Math.ceil(e / r) * r; i <= t + r * 1e-9; i += r)
    l.push(Number(i.toFixed(6)));
  return l;
}
const Yr = [
  [68, 1, 84],
  [59, 82, 139],
  [33, 145, 140],
  [94, 201, 98],
  [253, 231, 37],
];
function ru(e) {
  const t = Math.min(Math.max(e, 0), 1) * (Yr.length - 1),
    n = Math.min(Math.floor(t), Yr.length - 2),
    r = t - n,
    [l, i, o] = Yr[n].map((a, s) => Math.round(a + (Yr[n + 1][s] - a) * r));
  return `rgb(${l},${i},${o})`;
}
const yg = 1160,
  xg = 620,
  Dt = 84,
  Kn = 1e3,
  Ce = 70,
  je = 560,
  lu = (e) =>
    Math.abs(e) >= 1e3 ? e.toLocaleString("en-US") : `${Number(e.toFixed(2))}`;
function wg({
  points: e,
  fit: t,
  xDomain: n,
  yDomain: r,
  yScale: l,
  xTicks: i,
  yTicks: o,
  xLabel: a,
  yLabel: s,
  colourKey: c,
  colourDomain: d,
  colourLabel: m,
  colourTicks: g,
  topBins: x,
  rightBins: y,
  hoverId: w,
  onHover: E,
}) {
  const [p, f] = n,
    [h, v] = r,
    N = (M) => Dt + ((M - p) / (f - p)) * (Kn - Dt),
    j = (M) => {
      if (l === "log") {
        const A = Math.max(M, h);
        return (
          je -
          ((Math.log10(A) - Math.log10(h)) / (Math.log10(v) - Math.log10(h))) *
            (je - Ce)
        );
      }
      return je - ((M - h) / (v - h)) * (je - Ce);
    },
    P = (M) => {
      const A = M[c];
      return A == null ? "#9aa8b8" : ru((A - d[0]) / (d[1] - d[0]));
    },
    I = 46 / Math.max(1, ...x.map((M) => M.count)),
    re = 70 / (y ? Math.max(1, ...y.map((M) => M.count)) : 1);
  let Ue = null,
    he = null;
  if (t) {
    const M = Array.from({ length: 61 }, (C, R) => p + ((f - p) * R) / 60),
      A = (C) => t.t * t.s * Math.sqrt(1 / t.n + (C - t.xbar) ** 2 / t.Sxx),
      Z = M.map((C) => `${N(C)},${j(t.intercept + t.slope * C + A(C))}`),
      q = M.map(
        (C) => `${N(C)},${j(t.intercept + t.slope * C - A(C))}`,
      ).reverse();
    ((Ue = [...Z, ...q].join(" ")),
      (he = {
        x1: N(p),
        y1: j(t.intercept + t.slope * p),
        x2: N(f),
        y2: j(t.intercept + t.slope * f),
      }));
  }
  return u.jsxs("svg", {
    className: "xp-plot",
    viewBox: `0 0 ${yg} ${xg}`,
    role: "img",
    "aria-label": `${s} against ${a}, ${e.length} galaxies`,
    children: [
      u.jsx("defs", {
        children: u.jsx("linearGradient", {
          id: "xp-cbar",
          x1: "0",
          y1: "1",
          x2: "0",
          y2: "0",
          children: Array.from({ length: 11 }, (M, A) =>
            u.jsx("stop", { offset: `${A * 10}%`, stopColor: ru(A / 10) }, A),
          ),
        }),
      }),
      o.map((M) =>
        u.jsxs(
          "g",
          {
            children: [
              u.jsx("line", {
                className: "xp-grid",
                x1: Dt,
                x2: Kn,
                y1: j(M),
                y2: j(M),
              }),
              u.jsx("text", {
                className: "xp-tick",
                x: Dt - 10,
                y: j(M),
                textAnchor: "end",
                dominantBaseline: "middle",
                children: lu(M),
              }),
            ],
          },
          `y${M}`,
        ),
      ),
      i.map((M) =>
        u.jsxs(
          "g",
          {
            children: [
              u.jsx("line", {
                className: "xp-grid",
                x1: N(M),
                x2: N(M),
                y1: Ce,
                y2: je,
              }),
              u.jsx("text", {
                className: "xp-tick",
                x: N(M),
                y: je + 22,
                textAnchor: "middle",
                children: lu(M),
              }),
            ],
          },
          `x${M}`,
        ),
      ),
      u.jsx("rect", {
        className: "xp-frame",
        x: Dt,
        y: Ce,
        width: Kn - Dt,
        height: je - Ce,
      }),
      x.map((M, A) => {
        const Z = M.count * I;
        return u.jsx(
          "rect",
          {
            className: "xp-marg",
            x: N(M.a) + 1,
            y: Ce - 6 - Z,
            width: Math.max(N(M.b) - N(M.a) - 2, 0),
            height: Z,
          },
          `t${A}`,
        );
      }),
      y &&
        y.map((M, A) =>
          u.jsx(
            "rect",
            {
              className: "xp-marg",
              x: Kn + 12,
              y: j(M.b) + 1,
              width: M.count * re,
              height: Math.max(j(M.a) - j(M.b) - 2, 0),
            },
            `r${A}`,
          ),
        ),
      Ue && u.jsx("polygon", { className: "xp-band", points: Ue }),
      he &&
        u.jsx("line", {
          className: "xp-fit",
          x1: he.x1,
          y1: he.y1,
          x2: he.x2,
          y2: he.y2,
        }),
      e.map((M) => {
        const A = N(M.x),
          Z = j(M.y),
          q = M.err !== null,
          C = q ? j(M.y + M.err) : Z,
          R = q ? j(Math.max(M.y - M.err, h)) : Z,
          z = w === M.id;
        return u.jsxs(
          "g",
          {
            tabIndex: 0,
            onMouseEnter: () => E(M.id),
            onMouseLeave: () => E(null),
            onFocus: () => E(M.id),
            onBlur: () => E(null),
            children: [
              u.jsx("title", { children: M.name }),
              q &&
                u.jsxs(u.Fragment, {
                  children: [
                    u.jsx("line", {
                      className: "xp-err",
                      x1: A,
                      x2: A,
                      y1: C,
                      y2: R,
                    }),
                    u.jsx("line", {
                      className: "xp-err",
                      x1: A - 4,
                      x2: A + 4,
                      y1: C,
                      y2: C,
                    }),
                    u.jsx("line", {
                      className: "xp-err",
                      x1: A - 4,
                      x2: A + 4,
                      y1: R,
                      y2: R,
                    }),
                  ],
                }),
              u.jsx("circle", {
                className: "xp-point",
                cx: A,
                cy: Z,
                r: z ? 8 : 5.5,
                fill: P(M),
              }),
            ],
          },
          M.id,
        );
      }),
      u.jsx("defs", {}),
      u.jsx("rect", {
        x: 1100,
        y: Ce,
        width: 16,
        height: je - Ce,
        fill: "url(#xp-cbar)",
      }),
      u.jsx("rect", {
        className: "xp-cbar-frame",
        x: 1100,
        y: Ce,
        width: 16,
        height: je - Ce,
      }),
      g.map((M) => {
        const A = (M.value - d[0]) / (d[1] - d[0]),
          Z = je - A * (je - Ce);
        return u.jsx(
          "text",
          { className: "xp-tick", x: 1124, y: Z + 4, children: M.text },
          M.value,
        );
      }),
      u.jsx("text", { className: "xp-tick", x: 1100, y: Ce - 14, children: m }),
      u.jsx(tu, {
        text: a,
        className: "xp-label",
        x: (Dt + Kn) / 2,
        y: je + 50,
        textAnchor: "middle",
      }),
      u.jsx("g", {
        transform: `translate(26 ${(Ce + je) / 2}) rotate(-90)`,
        children: u.jsx(tu, {
          text: s,
          className: "xp-label",
          x: 0,
          y: 0,
          textAnchor: "middle",
        }),
      }),
    ],
  });
}
function iu({
  label: e,
  min: t,
  max: n,
  step: r,
  value: l,
  onChange: i,
  format: o,
}) {
  const [a, s] = l,
    c = (g) => ((g - t) / (n - t)) * 100,
    d = (g, x) => {
      i(g ? [Math.min(x, s), s] : [a, Math.max(x, a)]);
    },
    m = a >= n - (n - t) * 0.05;
  return u.jsxs("div", {
    className: "range",
    children: [
      u.jsxs("div", {
        className: "range-head",
        children: [
          u.jsx("span", { children: e }),
          u.jsxs("span", { className: "mono", children: [o(a), " to ", o(s)] }),
        ],
      }),
      u.jsxs("div", {
        className: "range-track",
        children: [
          u.jsx("div", {
            className: "range-fill",
            style: { left: `${c(a)}%`, width: `${c(s) - c(a)}%` },
          }),
          u.jsx("input", {
            type: "range",
            min: t,
            max: n,
            step: r,
            value: a,
            style: { zIndex: m ? 2 : 1 },
            onChange: (g) => d(!0, Number(g.target.value)),
            "aria-label": `${e}, lower limit`,
          }),
          u.jsx("input", {
            type: "range",
            min: t,
            max: n,
            step: r,
            value: s,
            style: { zIndex: m ? 1 : 2 },
            onChange: (g) => d(!1, Number(g.target.value)),
            "aria-label": `${e}, upper limit`,
          }),
        ],
      }),
    ],
  });
}
function Sg({ percent: e }) {
  return u.jsxs("svg", {
    className: "donut",
    viewBox: "0 0 36 36",
    role: "img",
    "aria-label": `${e} percent measured`,
    children: [
      u.jsx("circle", {
        className: "donut-track",
        cx: "18",
        cy: "18",
        r: "15.9155",
      }),
      u.jsx("circle", {
        className: "donut-fill",
        cx: "18",
        cy: "18",
        r: "15.9155",
        pathLength: "100",
        strokeDasharray: `${e} ${100 - e}`,
        transform: "rotate(-90 18 18)",
      }),
      u.jsxs("text", {
        className: "donut-text",
        x: "18",
        y: "20.5",
        textAnchor: "middle",
        children: [e, "%"],
      }),
    ],
  });
}
function Oi({ label: e, options: t, value: n, onChange: r }) {
  return u.jsx("div", {
    className: "segmented",
    role: "group",
    "aria-label": e,
    children: t.map((l) =>
      u.jsx(
        "button",
        {
          type: "button",
          "aria-pressed": n === l.key,
          onClick: () => r(l.key),
          children: u.jsx(sl, { text: l.label }),
        },
        l.key,
      ),
    ),
  });
}
const ou = (e, [t, n]) => e != null && e >= t && e <= n,
  kg = (e) => e.toFixed(2),
  Ng = (e) => (10 ** e).toPrecision(3),
  Eg = Ma.map((e) => ({ key: e.key, label: e.label })),
  Cg = $f.map((e) => ({ key: e.key, label: e.label })),
  jg = [
    { key: "linear", label: "Linear" },
    { key: "log", label: "Logarithmic" },
  ],
  Vf = ul.map((e) => Af(e.lambda)),
  _g = Math.min(...Vf).toFixed(1),
  Pg = Math.max(...Vf).toFixed(1);
function au(e, t, n, r) {
  const l = Ma.find((s) => s.key === n),
    i = [],
    o = [];
  e.forEach((s) => {
    const c = Uf(s, t, n),
      d = r === "logMstar" ? s.logMstar : s.logSfr;
    c === null ||
      d === null ||
      (i.push(d), o.push(l.isVelocity ? Math.abs(c) : c));
  });
  const a = Bf(i, o);
  return {
    median: mg(o),
    max: o.length ? Math.max(...o) : null,
    slope: a ? a.slope : null,
  };
}
function Tg(e) {
  const t = e.filter((i) => i !== "Galaxy Name"),
    n = new Blob(
      [
        `${t.join(",")}\r
`,
      ],
      { type: "text/csv" },
    ),
    r = URL.createObjectURL(n),
    l = document.createElement("a");
  ((l.href = r),
    (l.download = "outflow_template.csv"),
    document.body.appendChild(l),
    l.click(),
    l.remove(),
    URL.revokeObjectURL(r));
}
function Lg({ eph: e, ip: t }) {
  const r = (l) => (l / 70) * 220;
  return u.jsxs("svg", {
    className: "tracer-bar",
    viewBox: "0 0 220 22",
    role: "img",
    "aria-label": `Photon energy ${e.toFixed(1)} eV, ionization potential ${t.toFixed(1)} eV`,
    children: [
      u.jsx("line", {
        x1: "0",
        x2: 220,
        y1: "11",
        y2: "11",
        style: { stroke: "var(--grid)", strokeWidth: 2 },
      }),
      u.jsx("circle", {
        cx: r(e),
        cy: "11",
        r: "4.5",
        style: { fill: "var(--accent)" },
      }),
      u.jsx("path", {
        d: `M ${r(t)} 3 L ${r(t) + 5} 11 L ${r(t)} 19 L ${r(t) - 5} 11 Z`,
        style: { fill: "#f2b028" },
      }),
    ],
  });
}
function Mg({ values: e, binWidth: t, xLabel: n }) {
  const c = Math.max(...e),
    d = Math.max(1, Math.ceil(c / t)),
    m = Array(d).fill(0);
  e.forEach((w) => {
    m[Math.min(d - 1, Math.floor(w / t))] += 1;
  });
  const g = Math.max(1, ...m),
    x = 496 / d,
    y = d > 12 ? 2 : 1;
  return u.jsxs("svg", {
    className: "xp-plot",
    viewBox: "0 0 560 260",
    role: "img",
    "aria-label": `Histogram of ${n}`,
    children: [
      m.map((w, E) => {
        const p = (w / g) * 198;
        return u.jsx(
          "rect",
          {
            className: "xp-bar",
            x: 44 + E * x + 2,
            y: 214 - p,
            width: Math.max(x - 4, 1),
            height: p,
          },
          E,
        );
      }),
      u.jsx("line", {
        className: "xp-frame",
        x1: 44,
        x2: 540,
        y1: 214,
        y2: 214,
      }),
      Array.from({ length: d + 1 }, (w, E) => E)
        .filter((w) => w % y === 0)
        .map((w) =>
          u.jsx(
            "text",
            {
              className: "xp-tick",
              x: 44 + w * x,
              y: 232,
              textAnchor: "middle",
              children: (w * t).toFixed(t < 1 ? 2 : 0),
            },
            w,
          ),
        ),
      u.jsx("text", {
        className: "xp-label",
        x: 584 / 2,
        y: 256,
        textAnchor: "middle",
        children: n,
      }),
    ],
  });
}
function Rg() {
  const [e, t] = S.useState(null),
    [n, r] = S.useState(null),
    [l, i] = S.useState(null),
    [o, a] = S.useState(null),
    [s, c] = S.useState("Si_II_1190"),
    [d, m] = S.useState("V_90"),
    [g, x] = S.useState("logMstar"),
    [y, w] = S.useState("linear"),
    [E, p] = S.useState(null),
    [f, h] = S.useState(null),
    [v, N] = S.useState(null),
    j = S.useRef(null);
  S.useEffect(() => {
    pg()
      .then((_) => {
        (r(_), t(_));
      })
      .catch((_) => i(_.message));
  }, []);
  const P = S.useMemo(() => (e ? gg(e.rows) : null), [e]),
    L = ul.find((_) => _.key === s),
    I = Ma.find((_) => _.key === d),
    O = $f.find((_) => _.key === g),
    re = I.isVelocity ? 0 : 2,
    Ue = S.useMemo(
      () =>
        e
          ? e.rows.map((_) => {
              const le = Uf(_, s, d);
              return {
                ..._,
                y: le === null ? null : I.isVelocity ? Math.abs(le) : le,
                err: hg(_, s, d),
                x: g === "logMstar" ? _.logMstar : _.logSfr,
              };
            })
          : [],
      [e, s, d, g, I],
    );
  if (l)
    return u.jsxs("p", {
      className: "notice",
      children: ["Could not load the data: ", l, "."],
    });
  if (!e || !P)
    return u.jsx("p", { className: "notice", children: "Loading data…" });
  const he = E ?? P.mass,
    M = f ?? P.sfr,
    A = (_) => ou(_.logMstar, he) && ou(_.logSfr, M),
    Z = Ue.filter((_) => _.y !== null && _.x !== null),
    q = Z.filter(A),
    C = e.rows.filter(A),
    R = au(C, s, "V_90", g),
    z = au(C, s, "W", g),
    Q =
      q.length >= 3
        ? Bf(
            q.map((_) => _.x),
            q.map((_) => _.y),
          )
        : null,
    W = g === "logMstar" ? P.mass : P.sfr,
    Ye = g === "logMstar" ? "logSfr" : "logMstar",
    Ee = Ye === "logSfr" ? P.sfr : P.mass,
    Fn = Ye === "logSfr" ? "SFR" : "log M*",
    et =
      Ye === "logSfr"
        ? [-1, 0, 1, 2]
            .filter((_) => _ >= Ee[0] && _ <= Ee[1])
            .map((_) => ({
              value: _,
              text: `${Number((10 ** _).toPrecision(2))}`,
            }))
        : Ri(Ee[0], Ee[1], 5).map((_) => ({ value: _, text: _.toFixed(1) })),
    tn = Ye === "logSfr" ? "log SFR" : "log M*",
    Lr = Math.max(1, ...Z.map((_) => _.y + (_.err ?? 0))),
    Oa = Z.map((_) => _.y).filter((_) => _ > 0),
    Jf = Oa.length ? Math.min(...Oa) : 1,
    $n =
      y === "linear"
        ? [0, Lr * 1.08]
        : [
            10 ** Math.floor(Math.log10(Jf)),
            10 ** Math.ceil(Math.log10(Lr * 1.1)),
          ],
    Zf =
      y === "linear"
        ? Ri(0, $n[1], 5)
        : Array.from(
            { length: Math.round(Math.log10($n[1]) - Math.log10($n[0])) + 1 },
            (_, le) => 10 ** (Math.log10($n[0]) + le),
          ),
    qf = Ri(W[0], W[1], 6),
    za = [];
  for (let _ = W[0]; _ < W[1] - 1e-9; _ += 0.25) {
    const le = _ + 0.25;
    za.push({
      a: _,
      b: le,
      count: q.filter((mt) => mt.x >= _ && mt.x < le).length,
    });
  }
  let ni = null;
  if (y === "linear") {
    const _ = Oo(Lr / 12);
    ni = [];
    for (let le = 0; le < Lr; le += _) {
      const mt = le + _;
      ni.push({
        a: le,
        b: mt,
        count: q.filter((rn) => rn.y >= le && rn.y < mt).length,
      });
    }
  }
  const bf = Oo(Math.max(1, ...q.map((_) => _.y)) / 10),
    nn = q.find((_) => _.id === v) ?? null,
    ed = Math.round((Z.length / e.rows.length) * 100),
    Ia = `${I.isVelocity ? `|${I.label}|` : I.label} (${I.unit})`,
    td = () => {
      (p(null), h(null));
    },
    nd = async (_) => {
      var mt;
      const le = (mt = _.target.files) == null ? void 0 : mt[0];
      if (((_.target.value = ""), !!le))
        try {
          const rn = await le.text();
          (t(Df(rn, le.name)), p(null), h(null), a(null));
        } catch (rn) {
          a(`Could not use that file: ${rn.message}.`);
        }
    },
    rd = () => {
      (t(n), p(null), h(null), a(null));
    };
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx("header", {
        className: "page-head",
        children: u.jsx("div", {
          children: u.jsx("h1", { children: "Outflow data explorer" }),
        }),
      }),
      u.jsxs("section", {
        className: "card ex-strip",
        children: [
          u.jsxs("label", {
            className: "field",
            children: [
              u.jsx("span", { children: "Absorption line" }),
              u.jsx("select", {
                value: s,
                onChange: (_) => c(_.target.value),
                children: ul.map((_) =>
                  u.jsx("option", { value: _.key, children: _.label }, _.key),
                ),
              }),
            ],
          }),
          u.jsxs("div", {
            className: "field",
            children: [
              u.jsx("span", { children: "Quantity" }),
              u.jsx(Oi, {
                label: "Quantity",
                options: Eg,
                value: d,
                onChange: m,
              }),
            ],
          }),
          u.jsxs("div", {
            className: "field",
            children: [
              u.jsx("span", { children: "X axis" }),
              u.jsx(Oi, {
                label: "X axis",
                options: Cg,
                value: g,
                onChange: x,
              }),
            ],
          }),
          u.jsx(iu, {
            label: "Stellar mass, log M*",
            min: P.mass[0],
            max: P.mass[1],
            step: 0.05,
            value: he,
            onChange: p,
            format: kg,
          }),
          u.jsx(iu, {
            label: "SFR (M☉/yr)",
            min: P.sfr[0],
            max: P.sfr[1],
            step: 0.05,
            value: M,
            onChange: h,
            format: Ng,
          }),
          u.jsx("button", {
            type: "button",
            className: "btn",
            onClick: td,
            children: "Reset",
          }),
        ],
      }),
      u.jsxs("div", {
        className: "ex-main",
        children: [
          u.jsxs("div", {
            className: "ex-left",
            children: [
              u.jsxs("section", {
                className: "card",
                children: [
                  u.jsx("h2", {
                    className: "card-heading",
                    children: u.jsx(sl, {
                      text: `${L.label}: ${Ia.replace(` (${I.unit})`, "")} vs ${O.label}`,
                    }),
                  }),
                  u.jsxs("p", {
                    className: "hint",
                    children: [
                      "Colour = ",
                      tn,
                      ". Line = linear fit with 95% band. Grey stems = error bars.",
                    ],
                  }),
                  Z.length === 0
                    ? u.jsxs("p", {
                        className: "notice",
                        children: [
                          "No galaxies have a ",
                          I.label,
                          " value for ",
                          L.label,
                          ".",
                        ],
                      })
                    : u.jsx(wg, {
                        points: q,
                        fit: Q,
                        xDomain: W,
                        yDomain: $n,
                        yScale: y,
                        xTicks: qf,
                        yTicks: Zf,
                        xLabel:
                          O.label === "log M*"
                            ? "log M* (log solar masses)"
                            : "log SFR (log M☉/yr)",
                        yLabel: Ia,
                        colourKey: Ye,
                        colourDomain: Ee,
                        colourLabel: Fn,
                        colourTicks: et,
                        topBins: za,
                        rightBins: ni,
                        hoverId: v,
                        onHover: N,
                      }),
                  u.jsx("p", {
                    className: "readout",
                    children: nn
                      ? `${nn.name}: ${O.label} ${tt(nn.x, 2)}, ${I.label} ${tt(nn.y, re)}` +
                        (nn.err !== null ? ` ± ${tt(nn.err, re)}` : "")
                      : "",
                  }),
                ],
              }),
              u.jsxs("div", {
                className: "card",
                children: [
                  u.jsx("h2", {
                    className: "card-heading",
                    children: "Data tools",
                  }),
                  u.jsx("span", {
                    className: "field-label",
                    children: "Y axis",
                  }),
                  u.jsx(Oi, {
                    label: "Y axis",
                    options: jg,
                    value: y,
                    onChange: w,
                  }),
                  u.jsx("span", {
                    className: "field-label",
                    style: { marginTop: "1rem" },
                    children: "Template CSV",
                  }),
                  u.jsx("select", {
                    className: "full",
                    "aria-label": "Template type",
                    defaultValue: "all",
                    children: u.jsx("option", {
                      value: "all",
                      children: "All columns, no galaxy names",
                    }),
                  }),
                  u.jsxs("div", {
                    className: "btn-row",
                    children: [
                      u.jsx("button", {
                        type: "button",
                        className: "btn btn-primary",
                        onClick: () => Tg(n.header),
                        children: "Download CSV",
                      }),
                      u.jsx("button", {
                        type: "button",
                        className: "btn",
                        onClick: () => {
                          var _;
                          return (_ = j.current) == null ? void 0 : _.click();
                        },
                        children: "Upload my CSV",
                      }),
                      u.jsx("input", {
                        ref: j,
                        type: "file",
                        accept: ".csv,text/csv",
                        hidden: !0,
                        onChange: nd,
                      }),
                    ],
                  }),
                  e.source !== "built-in" &&
                    u.jsxs("p", {
                      className: "hint",
                      children: [
                        "Using your file: ",
                        e.source,
                        ".",
                        " ",
                        u.jsx("button", {
                          type: "button",
                          className: "link-button",
                          onClick: rd,
                          children: "Use built-in data",
                        }),
                      ],
                    }),
                  o && u.jsx("p", { className: "notice error", children: o }),
                  u.jsx("p", {
                    className: "hint",
                    children:
                      "Upload a CSV with the same columns to plot your own measurements. Galaxy names are optional.",
                  }),
                ],
              }),
              u.jsxs("div", {
                className: "card",
                children: [
                  u.jsx("h2", {
                    className: "card-heading",
                    children: "Galaxies in range",
                  }),
                  u.jsxs("div", {
                    className: "donut-row",
                    children: [
                      u.jsxs("div", {
                        children: [
                          u.jsx("div", {
                            className: "stat-value",
                            children: q.length,
                          }),
                          u.jsxs("div", {
                            className: "stat-label",
                            children: [
                              "of ",
                              Z.length,
                              " measured for ",
                              L.label,
                            ],
                          }),
                        ],
                      }),
                      u.jsx(Sg, { percent: ed }),
                    ],
                  }),
                  u.jsx("p", {
                    className: "hint",
                    children:
                      "Galaxies with no value are left out of the plot, not drawn as zero.",
                  }),
                ],
              }),
            ],
          }),
          u.jsxs("aside", {
            className: "ex-side",
            children: [
              u.jsxs("div", {
                className: "card",
                children: [
                  u.jsx("h2", {
                    className: "card-heading",
                    children: "Outflow properties",
                  }),
                  u.jsx("p", {
                    className: "hint",
                    children: "In the current slider range",
                  }),
                  u.jsxs("table", {
                    className: "summary-table",
                    children: [
                      u.jsx("thead", {
                        children: u.jsxs("tr", {
                          children: [
                            u.jsx("th", {}),
                            u.jsxs("th", {
                              children: [
                                u.jsx(sl, { text: "V_{90}" }),
                                " ",
                                u.jsx("small", { children: "km/s" }),
                              ],
                            }),
                            u.jsxs("th", {
                              children: [
                                "W ",
                                u.jsx("small", { children: "Å" }),
                              ],
                            }),
                          ],
                        }),
                      }),
                      u.jsxs("tbody", {
                        children: [
                          u.jsxs("tr", {
                            children: [
                              u.jsx("td", { children: "Median" }),
                              u.jsx("td", { children: tt(R.median, 0) }),
                              u.jsx("td", { children: tt(z.median, 2) }),
                            ],
                          }),
                          u.jsxs("tr", {
                            children: [
                              u.jsx("td", { children: "Largest" }),
                              u.jsx("td", { children: tt(R.max, 0) }),
                              u.jsx("td", { children: tt(z.max, 2) }),
                            ],
                          }),
                          u.jsxs("tr", {
                            children: [
                              u.jsx("td", { children: "Slope*" }),
                              u.jsx("td", { children: tt(R.slope, 0) }),
                              u.jsx("td", { children: tt(z.slope, 2) }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                  u.jsxs("p", {
                    className: "hint",
                    children: [
                      "*Slope against ",
                      O.label,
                      ", per dex. Numbers update with the sliders.",
                    ],
                  }),
                ],
              }),
              u.jsxs("div", {
                className: "card",
                children: [
                  u.jsx("h2", {
                    className: "card-heading",
                    children: u.jsx(sl, {
                      text: `Distribution of ${I.label} (${I.unit}), ${L.label}`,
                    }),
                  }),
                  u.jsx("p", {
                    className: "hint",
                    children: "Galaxies per bin, current slider range.",
                  }),
                  q.length
                    ? u.jsx(Mg, {
                        values: q.map((_) => _.y),
                        binWidth: bf,
                        xLabel: `${I.isVelocity ? `|${I.label}|` : I.label} (${I.unit})`,
                      })
                    : u.jsx("p", {
                        className: "notice",
                        children: "No galaxies in the current range.",
                      }),
                ],
              }),
              u.jsxs("div", {
                className: "card",
                children: [
                  u.jsx("h2", {
                    className: "card-heading",
                    children: "Ion tracers",
                  }),
                  u.jsx("p", {
                    className: "hint",
                    children:
                      "Origin from Leitherer et al. (2011), Table 1. Ionization potential (IP) from NIST.",
                  }),
                  u.jsxs("table", {
                    className: "tracer-table",
                    children: [
                      u.jsx("thead", {
                        children: u.jsxs("tr", {
                          children: [
                            u.jsx("th", { children: "Line" }),
                            u.jsx("th", { children: "Origin" }),
                            u.jsx("th", {
                              className: "num",
                              children: "IP (eV)",
                            }),
                            u.jsx("th", { children: "Energy, 0 to 70 eV" }),
                          ],
                        }),
                      }),
                      u.jsx("tbody", {
                        children: ul.map((_) =>
                          u.jsxs(
                            "tr",
                            {
                              className: _.key === s ? "active" : "",
                              children: [
                                u.jsx("td", { children: _.label }),
                                u.jsx("td", { children: _.origin }),
                                u.jsx("td", {
                                  className: "num",
                                  children: _.ip.toFixed(1),
                                }),
                                u.jsx("td", {
                                  children: u.jsx(Lg, {
                                    eph: Af(_.lambda),
                                    ip: _.ip,
                                  }),
                                }),
                              ],
                            },
                            _.key,
                          ),
                        ),
                      }),
                    ],
                  }),
                  u.jsxs("p", {
                    className: "hint",
                    children: [
                      "Blue dot: photon energy absorbed in the transition (",
                      _g,
                      " to ",
                      Pg,
                      " eV).",
                    ],
                  }),
                  u.jsx("p", {
                    className: "hint",
                    children: "Gold diamond: ionization potential.",
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
const Og = {
    "2025-07-04": {
      title: "NGC 6946 and NGC 6939",
      explanation:
        "Face-on spiral galaxy NGC 6946 and open star cluster NGC 6939 share [this cosmic snapshot,](https://www.loscoloresinvisibles.com/galeria?pgid=jze435g7-3da3d0a5-12a2-492f-ac8e-9aad9c85c01d) composed with over 68 hours of image data captured with a small telescope on planet Earth. The field of view spans spans about 1 degree or 2 full moons on the sky toward the northern constellation [Cepheus](http://www.hawastsoc.org/deepsky/cep/). Seen through faint interstellar dust clouds near the plane of our Milky Way galaxy, the stars of [open cluster NGC 6939](https://ui.adsabs.harvard.edu/abs/2022AJ....163..191K/abstract) are 5,600 light-years in the distance, near bottom right in the frame. Face-on spiral [galaxy NGC 6946](https://apod.nasa.gov/apod/ap240726.html) is at top left, but lies some 22 million light-years away. In the last 100 years, 10 supernovae have been discovered [in NGC 6946](https://rochesterastronomy.org/sn2017/sn2017eaw.html), the latest one seen [in 2017](https://skyandtelescope.org/astronomy-news/observing-news/possible-bright-supernova-discovered-in-fireworks-galaxy-ngc-6946/). By comparison, the average rate of supernovae in our Milky Way is about 1 every 100 years or so. Of course, NGC 6946 is also known as [The Fireworks Galaxy](https://www.nasa.gov/mission_pages/chandra/multimedia/fireworks-galaxy-ngc6946.html).",
      credit: "Alberto Pisabarro",
      image: "apod/2025-07-04.jpg",
      page: "https://apod.nasa.gov/apod/ap250704.html",
    },
    "2026-03-10": {
      title: "Sky Glows over Paranal Observatory",
      explanation:
        "Are lasers from giant telescopes being used to defend the Earth? No. [Lasers](https://en.wikipedia.org/wiki/Laser) shot [from telescopes](https://apod.nasa.gov/apod/ap090816.html) are now commonly used to help increase the accuracy of astronomical observations. In some directions, Earth atmosphere-induced [fluctuations](https://apod.nasa.gov/apod/ap000725.html) in starlight can indicate how the [air mass](https://en.wikipedia.org/wiki/Air_mass_(astronomy)) over a [telescope](https://spaceplace.nasa.gov/telescopes/) is changing, but in other directions, no bright star exists. In these directions, astronomers can create an [artificial star](https://economictimes.indiatimes.com/news/international/us/astronomers-are-creating-fake-stars-on-purpose-and-the-reason-is-surprisingly-practical/articleshow/129141647.cms) with a [laser](https://science.howstuffworks.com/laser.htm). Subsequent observations of the artificial [laser guide star](https://en.wikipedia.org/wiki/Laser_guide_star) can reveal information so detailed about the changing blurring effects of the [Earth's atmosphere](https://science.nasa.gov/earth/earth-atmosphere/earths-atmosphere-a-multi-layered-cake/) that much of it [can be removed](https://www.reddit.com/media?url=https%3A%2F%2Fexternal-preview.redd.it%2F4r6uFaV1OY5PZpRyaQyEUG3NEdyytuDsuzFlzSQb2Mg.jpg%3Fwidth%3D640%26crop%3Dsmart%26auto%3Dwebp%26s%3Ded840ba0c7af96a0994daec2d97b4a507a08712f) by rapidly flexing a telescope's mirror. Such [adaptive optics](https://www.gemini.edu/sciops/instruments/adaptiveOptics/AOPrimer.html) techniques allow high-resolution ground-based observations of [real stars](https://apod.nasa.gov/apod/ap000522.html), [planets](https://apod.nasa.gov/apod/ap000218.html), and [nebulas](https://noirlab.edu/public/images/noirlab2025a/). [Pictured here](https://www.flickr.com/photos/julienlooten/55107654448/in/pool-apods/), telescopes at [Paranal](https://www.eso.org/public/teles-instr/paranal-observatory/) [Observatory](https://www.youtube.com/watch?v=k_LwlwJWZN0&t=115s) in [Chile](https://en.wikipedia.org/wiki/Chile) study a colorful sky filled with green [airglow](https://svs.gsfc.nasa.gov/12963) and the [Magellanic Clouds](https://apod.nasa.gov/apod/ap230211.html) on the left, red [airglow](https://en.wikipedia.org/wiki/Airglow) on the right, and the majestic central band of our [Milky Way](https://svs.gsfc.nasa.gov/14935/) Galaxy [arching](https://apod.nasa.gov/apod/ap210113.html) across the center.",
      credit: "Julien Looten",
      image: "apod/2026-03-10.jpg",
      page: "https://apod.nasa.gov/apod/ap260310.html",
    },
  },
  zg = "https://science.nasa.gov/wp-json/wp/v2/apod-basic",
  Ig = "https://api.nasa.gov/planetary/apod",
  Wf = () => new Date().toISOString().slice(0, 10);
function Fg(e, t) {
  const n = new Date(`${e}T00:00:00Z`);
  return (n.setUTCDate(n.getUTCDate() + t), n.toISOString().slice(0, 10));
}
function Ra(e) {
  const [t, n, r] = e.split("-");
  return `https://apod.nasa.gov/apod/ap${t.slice(2)}${n}${r}.html`;
}
function cl(e) {
  return String(e ?? "")
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]*>/g, " ")
    .replace(/&#(\d+);/g, (t, n) => String.fromCodePoint(Number(n)))
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim()
    .replace(/^Explanation:\s*/i, "");
}
const $g = (e) =>
    /^nasa science$/i.test(cl(e.title)) ||
    /nasa-logo/i.test(e.hdurl || e.url || ""),
  Ag = (e) => {
    const t = (e.title || "").trim(),
      n = e.url || "",
      r = (e.explanation || "").trim();
    return (
      /^nasa science$/i.test(t) ||
      /nasa-logo/i.test(n) ||
      r.startsWith("Discover the cosmos!")
    );
  };
function Hf(e) {
  try {
    const t = localStorage.getItem(e);
    return t ? JSON.parse(t) : null;
  } catch {
    return null;
  }
}
function Qf(e, t) {
  try {
    localStorage.setItem(e, JSON.stringify(t));
  } catch {}
}
function Kf(e, t) {
  const n = new Error(`${t} returned an error (HTTP ${e})`);
  return ((n.status = e), n);
}
function Dg(e) {
  return {
    date: e.date,
    title: cl(e.title),
    explanation: cl(e.explanation),
    credit: cl(e.copyright || e.credit),
    mediaType: e.media_type === "image" ? "image" : "other",
    image: (e.media_type === "image" && e.hdurl) || null,
    embed: null,
    page: e.permalink || Ra(e.date),
    placeholder: $g(e),
  };
}
function Ug(e, t) {
  const n = e.media_type === "video";
  return {
    date: e.date || t,
    title: e.title || "",
    explanation: e.explanation || "",
    credit: (e.copyright || "").replace(/\s+/g, " ").trim(),
    mediaType: n ? "video" : e.media_type === "image" ? "image" : "other",
    image: e.media_type === "image" ? e.url : null,
    embed: n ? e.url : null,
    page: Ra(e.date || t),
    placeholder: Ag(e),
  };
}
const apodLatestKey = "apod4-last-good";
let apodSnapshotPromise = null;
const apodSleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
function apodFetchJson(url, label) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 9000);
  return fetch(url, {
    signal: controller.signal,
    headers: { Accept: "application/json" },
  })
    .then((res) => {
      if (!res.ok) throw Kf(res.status, label);
      return res.json();
    })
    .catch((err) => {
      if (err.status !== undefined) throw err;
      const failure = new Error(
        err.name === "AbortError"
          ? `${label} didn't answer in time`
          : `${label} couldn't be reached`,
      );
      failure.status = 0;
      throw failure;
    })
    .finally(() => clearTimeout(timer));
}
async function apodWithRetry(run) {
  try {
    return await run();
  } catch (err) {
    const transient = err.status === 0 || err.status === 408 || err.status >= 500;
    if (!transient) throw err;
    await apodSleep(1200);
    return run();
  }
}
function apodSnapshot() {
  if (!apodSnapshotPromise) {
    apodSnapshotPromise = fetch(`./apod/latest.json?day=${Wf()}`, {
      cache: "no-cache",
    })
      .then((res) => (res.ok ? res.json() : null))
      .catch(() => null);
  }
  return apodSnapshotPromise;
}
function apodFromSnapshotData(s) {
  const kind =
    s.media_type === "image" ? "image" : s.media_type === "video" ? "video" : "other";
  return {
    date: s.date,
    title: s.title || "",
    explanation: s.explanation || "",
    credit: s.credit || "",
    mediaType: kind,
    image: kind === "image" ? s.url || null : null,
    embed: kind === "video" ? s.url || null : null,
    page: s.page || Ra(s.date),
    placeholder: false,
  };
}
async function apodFromSnapshot(date) {
  const s = await apodSnapshot();
  return s && s.date === date && s.title && !s.placeholder
    ? apodFromSnapshotData(s)
    : null;
}
async function apodFromLegacy(date) {
  const key = `apod4-api-${date}`;
  const cached = Hf(key);
  if (cached) return cached;
  const params = new URLSearchParams({ api_key: eg.apiKey });
  if (date !== Wf()) params.set("date", date);
  const item = Ug(
    await apodWithRetry(() => apodFetchJson(`${Ig}?${params}`, "NASA")),
    date,
  );
  if (!item.placeholder) Qf(key, item);
  return item;
}
async function apodFromArchive(date) {
  const key = `apod4-archive-${date}`;
  const cached = Hf(key);
  if (cached) return cached;
  const r = new Date(`${date}T12:00:00Z`).getTime();
  const params = new URLSearchParams({
    after: new Date(r - 864e5).toISOString(),
    before: new Date(r + 864e5).toISOString(),
    per_page: "20",
  });
  const list = await apodWithRetry(() =>
    apodFetchJson(`${zg}?${params}`, "NASA's archive"),
  );
  const hit = Array.isArray(list)
    ? list.find((c) => String(c.date || "").slice(0, 10) === date)
    : null;
  if (!hit) {
    throw Object.assign(new Error(`no entry for ${date} in NASA's archive`), {
      status: 404,
    });
  }
  const item = Dg(hit);
  if (!item.placeholder) Qf(key, item);
  return item;
}
function Gf(e) {
  const t = Og[e];
  return t
    ? {
        date: e,
        title: t.title,
        explanation: t.explanation,
        credit: t.credit,
        mediaType: "image",
        image: `./${t.image}`,
        embed: null,
        page: t.page || Ra(e),
        placeholder: !1,
      }
    : null;
}
const apodSources = [
  { name: "snapshot", run: apodFromSnapshot },
  { name: "api", run: apodFromLegacy },
  { name: "archive", run: apodFromArchive },
];
async function apodFindDay(date, dead) {
  for (const source of apodSources) {
    if (dead.has(source.name)) continue;
    try {
      const item = await source.run(date);
      if (item && !item.placeholder) return item;
    } catch (err) {
      // 429 = rate limited, 403 = key rejected: stop asking this source for the rest of the visit.
      if (err.status === 429 || err.status === 403) dead.add(source.name);
    }
  }
  return null;
}
async function apodLatestSaved() {
  const candidates = [];
  const s = await apodSnapshot();
  if (s && s.date && s.title && !s.placeholder) {
    candidates.push(apodFromSnapshotData(s));
  }
  const saved = Hf(apodLatestKey);
  if (saved && saved.date) candidates.push(saved);
  candidates.sort((a, b) => (a.date < b.date ? 1 : -1));
  return candidates[0] || null;
}
async function Yf(e) {
  return Gf(e) || (await apodFindDay(e, new Set()));
}
async function Wg() {
  const dead = new Set();
  for (let back = 0; back <= 3; back++) {
    const date = Fg(Wf(), -back);
    const item = await apodFindDay(date, dead);
    if (item) {
      Qf(apodLatestKey, item);
      return { entry: item, fallbackDate: back > 0 ? date : null, saved: false };
    }
  }
  // NASA could not be reached for any recent day: show the last picture that worked,
  // or the newest one bundled with the site.
  const saved = await apodLatestSaved();
  if (saved) return { entry: saved, fallbackDate: saved.date, saved: true };
  const bundled = Object.keys(Og).sort().pop();
  return { entry: Gf(bundled), fallbackDate: bundled, saved: true };
}
function Hg({ item: e }) {
  const [failed, setFailed] = S.useState(false);
  S.useEffect(() => {
    setFailed(false);
  }, [e.image]);
  if (e.mediaType === "image" && e.image && !failed)
    return u.jsx("div", {
      className: "apod-media",
      children: u.jsx("img", {
        src: e.image,
        alt: e.title,
        loading: "lazy",
        onError: () => setFailed(true),
      }),
    });
  if (e.mediaType === "video" && e.embed)
    return u.jsx("div", {
      className: "apod-media",
      children: u.jsx("iframe", {
        src: e.embed,
        title: e.title,
        loading: "lazy",
        allowFullScreen: !0,
      }),
    });
  return u.jsx("div", {
    className: "apod-media apod-media-link",
    children: u.jsx("a", {
      href: e.page,
      target: "_blank",
      rel: "noreferrer",
      children: "Open this entry on NASA's site",
    }),
  });
}
function Qg({ text: e }) {
  const t = /\[([^\]]+)\]\((https?:\/\/(?:[^\s()]|\([^\s()]*\))+)\)/g,
    n = [];
  let r = 0,
    l;
  for (; (l = t.exec(e));)
    (l.index > r && n.push(e.slice(r, l.index)),
      n.push(
        u.jsx(
          "a",
          {
            href: l[2],
            target: "_blank",
            rel: "noopener noreferrer",
            children: l[1],
          },
          l.index,
        ),
      ),
      (r = l.index + l[0].length));
  return (r < e.length && n.push(e.slice(r)), n);
}
function Kg({ item: e, className: t = "" }) {
  const [n, r] = S.useState(!1);
  return u.jsxs("div", {
    className: `apod-caption ${t}`.trim(),
    children: [
      u.jsx("h2", { children: e.title }),
      u.jsxs("p", {
        className: "apod-date",
        children: [e.date, e.credit ? `. Image credit: ${e.credit}` : ""],
      }),
      u.jsx("p", {
        className: n ? "apod-text open" : "apod-text",
        children: u.jsx(Qg, { text: e.explanation || "" }),
      }),
      u.jsx("button", {
        type: "button",
        className: "link-button",
        onClick: () => r(!n),
        children: n ? "Show less" : "Read more",
      }),
      u.jsx("a", {
        href: e.page,
        target: "_blank",
        rel: "noreferrer",
        children: "Open on NASA's site",
      }),
    ],
  });
}
function Xf({ item: e }) {
  return u.jsxs("div", {
    className: "apod-split",
    children: [
      u.jsx(Hg, { item: e }),
      u.jsx(Kg, { item: e, className: "card" }),
    ],
  });
}
function Gg({ date: e }) {
  const t = Gf(e),
    [n, r] = S.useState(
      t ? { status: "ready", item: t } : { status: "loading" },
    );
  return (
    S.useEffect(() => {
      if (t) return;
      let l = !0;
      return (
        Yf(e)
          .then(
            (i) =>
              l && r(i ? { status: "ready", item: i } : { status: "missing" }),
          )
          .catch(() => l && r({ status: "missing" })),
        () => {
          l = !1;
        }
      );
    }, [e]),
    n.status === "loading"
      ? u.jsxs("p", {
          className: "notice",
          children: ["Loading the picture for ", e, "…"],
        })
      : n.status === "missing"
        ? u.jsxs("p", {
            className: "notice",
            children: ["NASA has no picture for ", e, "."],
          })
        : u.jsx(Xf, { item: n.item })
  );
}
function Yg() {
  const [e, t] = S.useState({ status: "loading" }),
    [n, r] = S.useState(0);
  S.useEffect(() => {
    let i = !0;
    return (
      t({ status: "loading" }),
      Wg()
        .then(
          ({ entry: o, fallbackDate: a, saved: s }) =>
            i && t({ status: "ready", entry: o, fallbackDate: a, saved: s }),
        )
        .catch((o) => i && t({ status: "error", message: o.message })),
      () => {
        i = !1;
      }
    );
  }, [n]);
  const l = tg.filter((i) => i.items.length > 0);
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx("header", {
        className: "page-head",
        children: u.jsxs("div", {
          children: [
            u.jsx("h1", { children: "Astronomy picture of the day" }),
            u.jsx("p", {
              className: "lede",
              children: "NASA publishes one astronomy image or video each day.",
            }),
          ],
        }),
      }),
      e.status === "loading" &&
        u.jsx("p", {
          className: "notice",
          children: "Loading today's picture…",
        }),
      e.status === "error" &&
        u.jsxs("div", {
          className: "card",
          children: [
            u.jsxs("p", {
              children: ["Could not load a picture: ", e.message, "."],
            }),
            u.jsxs("p", {
              children: [
                u.jsx("button", {
                  type: "button",
                  className: "btn btn-small",
                  onClick: () => r((i) => i + 1),
                  children: "Try again",
                }),
                " ",
                u.jsx("a", {
                  href: "https://apod.nasa.gov/apod/",
                  target: "_blank",
                  rel: "noreferrer",
                  children: "View it on NASA's site",
                }),
              ],
            }),
          ],
        }),
      e.status === "ready" &&
        e.saved &&
        u.jsxs("div", {
          className: "apod-notice",
          role: "status",
          children: [
            u.jsxs("span", {
              children: [
                "NASA couldn't be reached just now. Showing a saved picture from ",
                e.fallbackDate,
                ".",
              ],
            }),
            u.jsx("button", {
              type: "button",
              className: "btn btn-small",
              onClick: () => r((i) => i + 1),
              children: "Try again",
            }),
          ],
        }),
      e.status === "ready" &&
        !e.saved &&
        e.fallbackDate &&
        u.jsxs("div", {
          className: "apod-notice",
          role: "status",
          children: [
            u.jsxs("span", {
              children: [
                "NASA has not returned a picture for today yet. Showing the most recent one that loaded, from",
                " ",
                e.fallbackDate,
                ".",
              ],
            }),
            u.jsx("button", {
              type: "button",
              className: "btn btn-small",
              onClick: () => r((i) => i + 1),
              children: "Try again",
            }),
          ],
        }),
      e.status === "ready" && u.jsx(Xf, { item: e.entry }),
      l.length > 0 &&
        u.jsxs("section", {
          className: "saved featured",
          children: [
            u.jsx("h2", { children: "Featured pictures" }),
            l.map((i) =>
              u.jsxs(
                "div",
                {
                  className: "featured-block",
                  children: [
                    u.jsx("h3", { className: "shelf-title", children: i.name }),
                    i.items.map((o) => u.jsx(Gg, { date: o.date }, o.date)),
                  ],
                },
                i.name,
              ),
            ),
          ],
        }),
    ],
  });
}
function StlPage() {
  return u.jsxs(u.Fragment, {
    children: [
      u.jsx("header", {
        className: "page-head",
        children: u.jsxs("div", {
          children: [
            u.jsx("h1", { children: "3D print relief maker" }),
            u.jsx("p", {
              className: "lede",
              children:
                "Upload a picture and download a watertight STL for your printer. The image is processed in your browser and is never uploaded.",
            }),
          ],
        }),
      }),
      u.jsx("section", {
        className: "card stl-card",
        children: u.jsx("iframe", {
          className: "stl-frame",
          src: "./tools/image-to-stl-relief-maker.html",
          title: "Image-to-STL Relief Maker",
          loading: "lazy",
        }),
      }),
    ],
  });
}
const Xg = S.lazy(() =>
    Ih(
      () => import("./judge-signup.js"),
      __vite__mapDeps([0, 1]),
      import.meta.url,
    ),
  ),
  Jg = ["/debate", "/3d-print"];
function Zg() {
  const { theme: e, setTheme: t, canPickTheme: n } = Km();
  return n
    ? u.jsxs("label", {
        className: "footer-theme",
        children: [
          u.jsx("span", { children: "Theme" }),
          u.jsx("select", {
            value: e,
            onChange: (r) => t(r.target.value),
            children: al.map((r) =>
              u.jsx("option", { value: r, children: Bm[r] }, r),
            ),
          }),
        ],
      })
    : null;
}
function qg() {
  const { pathname: e } = At();
  return u.jsxs("div", {
    className: "site",
    children: [
      u.jsx(rg, {}),
      u.jsx("main", {
        className: Jg.includes(e) ? "page page-wide" : "page",
        children: u.jsx(Cm, {}),
      }),
      u.jsx("div", { className: "aero-flowers", "aria-hidden": "true" }),
      u.jsx("div", { className: "meadow-plants", "aria-hidden": "true" }),
      u.jsxs("footer", {
        className: "footer",
        children: [
          u.jsxs("span", {
            children: ["© ", new Date().getFullYear(), " ", Oe.name],
          }),
          u.jsx(Zg, {}),
        ],
      }),
    ],
  });
}
function bg() {
  return u.jsx(Im, {
    children: u.jsx(Qm, {
      children: u.jsx(_m, {
        children: u.jsxs(nt, {
          element: u.jsx(qg, {}),
          children: [
            u.jsx(nt, { index: !0, element: u.jsx(ag, {}) }),
            u.jsx(nt, { path: "research", element: u.jsx(sg, {}) }),
            u.jsx(nt, { path: "code", element: u.jsx(ug, {}) }),
            u.jsx(nt, { path: "data", element: u.jsx(Rg, {}) }),
            u.jsx(nt, { path: "apod", element: u.jsx(Yg, {}) }),
            u.jsx(nt, { path: "3d-print", element: u.jsx(StlPage, {}) }),
            u.jsx(nt, {
              path: "debate",
              element: u.jsx(S.Suspense, {
                fallback: u.jsx("p", {
                  className: "notice",
                  children: "Loading…",
                }),
                children: u.jsx(Xg, {}),
              }),
            }),
            u.jsx(nt, {
              path: "*",
              element: u.jsx(Em, { to: "/", replace: !0 }),
            }),
          ],
        }),
      }),
    }),
  });
}
zi.createRoot(document.getElementById("root")).render(
  u.jsx(yu.StrictMode, { children: u.jsx(bg, {}) }),
);
export { Oi as S, u as j, S as r };
