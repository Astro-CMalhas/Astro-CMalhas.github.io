import { r as A, j as p, S as _t } from "./index-800b80e9.js";
function q2(t, n) {
  return t == null || n == null
    ? NaN
    : t < n
      ? -1
      : t > n
        ? 1
        : t >= n
          ? 0
          : NaN;
}
function _4(t, n) {
  return t == null || n == null
    ? NaN
    : n < t
      ? -1
      : n > t
        ? 1
        : n >= t
          ? 0
          : NaN;
}
function Be(t) {
  let n, e, i;
  t.length !== 2
    ? ((n = q2), (e = (a, c) => q2(t(a), c)), (i = (a, c) => t(a) - c))
    : ((n = t === q2 || t === _4 ? t : b4), (e = t), (i = t));
  function r(a, c, u = 0, l = a.length) {
    if (u < l) {
      if (n(c, c) !== 0) return l;
      do {
        const h = (u + l) >>> 1;
        e(a[h], c) < 0 ? (u = h + 1) : (l = h);
      } while (u < l);
    }
    return u;
  }
  function s(a, c, u = 0, l = a.length) {
    if (u < l) {
      if (n(c, c) !== 0) return l;
      do {
        const h = (u + l) >>> 1;
        e(a[h], c) <= 0 ? (u = h + 1) : (l = h);
      } while (u < l);
    }
    return u;
  }
  function o(a, c, u = 0, l = a.length) {
    const h = r(a, c, u, l - 1);
    return h > u && i(a[h - 1], c) > -i(a[h], c) ? h - 1 : h;
  }
  return { left: r, center: o, right: s };
}
function b4() {
  return 0;
}
function j4(t) {
  return t === null ? NaN : +t;
}
Be(q2);
Be(j4).center;
class q1 {
  constructor() {
    ((this._partials = new Float64Array(32)), (this._n = 0));
  }
  add(n) {
    const e = this._partials;
    let i = 0;
    for (let r = 0; r < this._n && r < 32; r++) {
      const s = e[r],
        o = n + s,
        a = Math.abs(n) < Math.abs(s) ? n - (o - s) : s - (o - n);
      (a && (e[i++] = a), (n = o));
    }
    return ((e[i] = n), (this._n = i + 1), this);
  }
  valueOf() {
    const n = this._partials;
    let e = this._n,
      i,
      r,
      s,
      o = 0;
    if (e > 0) {
      for (
        o = n[--e];
        e > 0 && ((i = o), (r = n[--e]), (o = i + r), (s = r - (o - i)), !s);
      );
      e > 0 &&
        ((s < 0 && n[e - 1] < 0) || (s > 0 && n[e - 1] > 0)) &&
        ((r = s * 2), (i = o + r), r == i - o && (o = i));
    }
    return o;
  }
}
function* N4(t) {
  for (const n of t) yield* n;
}
function Ye(t) {
  return Array.from(N4(t));
}
var V = 1e-6,
  Y = Math.PI,
  h1 = Y / 2,
  Vn = Y / 4,
  d1 = Y * 2,
  s1 = 180 / Y,
  Q = Y / 180,
  G = Math.abs,
  S4 = Math.atan,
  e2 = Math.atan2,
  K = Math.cos,
  Z = Math.sin,
  H2 =
    Math.sign ||
    function (t) {
      return t > 0 ? 1 : t < 0 ? -1 : 0;
    },
  z1 = Math.sqrt;
function M4(t) {
  return t > 1 ? 0 : t < -1 ? Y : Math.acos(t);
}
function H1(t) {
  return t > 1 ? h1 : t < -1 ? -h1 : Math.asin(t);
}
function p1() {}
function K2(t, n) {
  t && Hn.hasOwnProperty(t.type) && Hn[t.type](t, n);
}
var qn = {
    Feature: function (t, n) {
      K2(t.geometry, n);
    },
    FeatureCollection: function (t, n) {
      for (var e = t.features, i = -1, r = e.length; ++i < r;)
        K2(e[i].geometry, n);
    },
  },
  Hn = {
    Sphere: function (t, n) {
      n.sphere();
    },
    Point: function (t, n) {
      ((t = t.coordinates), n.point(t[0], t[1], t[2]));
    },
    MultiPoint: function (t, n) {
      for (var e = t.coordinates, i = -1, r = e.length; ++i < r;)
        ((t = e[i]), n.point(t[0], t[1], t[2]));
    },
    LineString: function (t, n) {
      Ft(t.coordinates, n, 0);
    },
    MultiLineString: function (t, n) {
      for (var e = t.coordinates, i = -1, r = e.length; ++i < r;)
        Ft(e[i], n, 0);
    },
    Polygon: function (t, n) {
      Xn(t.coordinates, n);
    },
    MultiPolygon: function (t, n) {
      for (var e = t.coordinates, i = -1, r = e.length; ++i < r;) Xn(e[i], n);
    },
    GeometryCollection: function (t, n) {
      for (var e = t.geometries, i = -1, r = e.length; ++i < r;) K2(e[i], n);
    },
  };
function Ft(t, n, e) {
  var i = -1,
    r = t.length - e,
    s;
  for (n.lineStart(); ++i < r;) ((s = t[i]), n.point(s[0], s[1], s[2]));
  n.lineEnd();
}
function Xn(t, n) {
  var e = -1,
    i = t.length;
  for (n.polygonStart(); ++e < i;) Ft(t[e], n, 1);
  n.polygonEnd();
}
function K1(t, n) {
  t && qn.hasOwnProperty(t.type) ? qn[t.type](t, n) : K2(t, n);
}
function Ot(t) {
  return [e2(t[1], t[0]), H1(t[2])];
}
function i2(t) {
  var n = t[0],
    e = t[1],
    i = K(e);
  return [i * K(n), i * Z(n), Z(e)];
}
function I2(t, n) {
  return t[0] * n[0] + t[1] * n[1] + t[2] * n[2];
}
function J2(t, n) {
  return [
    t[1] * n[2] - t[2] * n[1],
    t[2] * n[0] - t[0] * n[2],
    t[0] * n[1] - t[1] * n[0],
  ];
}
function bt(t, n) {
  ((t[0] += n[0]), (t[1] += n[1]), (t[2] += n[2]));
}
function D2(t, n) {
  return [t[0] * n, t[1] * n, t[2] * n];
}
function Bt(t) {
  var n = z1(t[0] * t[0] + t[1] * t[1] + t[2] * t[2]);
  ((t[0] /= n), (t[1] /= n), (t[2] /= n));
}
function G1(t) {
  return function () {
    return t;
  };
}
function Yt(t, n) {
  function e(i, r) {
    return ((i = t(i, r)), n(i[0], i[1]));
  }
  return (
    t.invert &&
      n.invert &&
      (e.invert = function (i, r) {
        return ((i = n.invert(i, r)), i && t.invert(i[0], i[1]));
      }),
    e
  );
}
function Vt(t, n) {
  return (G(t) > Y && (t -= Math.round(t / d1) * d1), [t, n]);
}
Vt.invert = Vt;
function Ve(t, n, e) {
  return (t %= d1)
    ? n || e
      ? Yt(Zn(t), Gn(n, e))
      : Zn(t)
    : n || e
      ? Gn(n, e)
      : Vt;
}
function Un(t) {
  return function (n, e) {
    return ((n += t), G(n) > Y && (n -= Math.round(n / d1) * d1), [n, e]);
  };
}
function Zn(t) {
  var n = Un(t);
  return ((n.invert = Un(-t)), n);
}
function Gn(t, n) {
  var e = K(t),
    i = Z(t),
    r = K(n),
    s = Z(n);
  function o(a, c) {
    var u = K(c),
      l = K(a) * u,
      h = Z(a) * u,
      f = Z(c),
      d = f * e + l * i;
    return [e2(h * r - d * s, l * e - f * i), H1(d * r + h * s)];
  }
  return (
    (o.invert = function (a, c) {
      var u = K(c),
        l = K(a) * u,
        h = Z(a) * u,
        f = Z(c),
        d = f * r - h * s;
      return [e2(h * r + f * s, l * e + d * i), H1(d * e - l * i)];
    }),
    o
  );
}
function qe(t, n, e, i, r, s) {
  if (e) {
    var o = K(n),
      a = Z(n),
      c = i * e;
    r == null
      ? ((r = n + i * d1), (s = n - c / 2))
      : ((r = Wn(o, r)),
        (s = Wn(o, s)),
        (i > 0 ? r < s : r > s) && (r += i * d1));
    for (var u, l = r; i > 0 ? l > s : l < s; l -= c)
      ((u = Ot([o, -a * K(l), -a * Z(l)])), t.point(u[0], u[1]));
  }
}
function Wn(t, n) {
  ((n = i2(n)), (n[0] -= t), Bt(n));
  var e = M4(-n[1]);
  return ((-n[2] < 0 ? -e : e) + d1 - V) % d1;
}
function E4() {
  var t = G1([0, 0]),
    n = G1(90),
    e = G1(2),
    i,
    r,
    s = { point: o };
  function o(c, u) {
    (i.push((c = r(c, u))), (c[0] *= s1), (c[1] *= s1));
  }
  function a() {
    var c = t.apply(this, arguments),
      u = n.apply(this, arguments) * Q,
      l = e.apply(this, arguments) * Q;
    return (
      (i = []),
      (r = Ve(-c[0] * Q, -c[1] * Q, 0).invert),
      qe(s, u, l, 1),
      (c = { type: "Polygon", coordinates: [i] }),
      (i = r = null),
      c
    );
  }
  return (
    (a.center = function (c) {
      return arguments.length
        ? ((t = typeof c == "function" ? c : G1([+c[0], +c[1]])), a)
        : t;
    }),
    (a.radius = function (c) {
      return arguments.length
        ? ((n = typeof c == "function" ? c : G1(+c)), a)
        : n;
    }),
    (a.precision = function (c) {
      return arguments.length
        ? ((e = typeof c == "function" ? c : G1(+c)), a)
        : e;
    }),
    a
  );
}
function He() {
  var t = [],
    n;
  return {
    point: function (e, i, r) {
      n.push([e, i, r]);
    },
    lineStart: function () {
      t.push((n = []));
    },
    lineEnd: p1,
    rejoin: function () {
      t.length > 1 && t.push(t.pop().concat(t.shift()));
    },
    result: function () {
      var e = t;
      return ((t = []), (n = null), e);
    },
  };
}
function X2(t, n) {
  return G(t[0] - n[0]) < V && G(t[1] - n[1]) < V;
}
function L2(t, n, e, i) {
  ((this.x = t),
    (this.z = n),
    (this.o = e),
    (this.e = i),
    (this.v = !1),
    (this.n = this.p = null));
}
function Xe(t, n, e, i, r) {
  var s = [],
    o = [],
    a,
    c;
  if (
    (t.forEach(function (y) {
      if (!((w = y.length - 1) <= 0)) {
        var w,
          _ = y[0],
          j = y[w],
          $;
        if (X2(_, j)) {
          if (!_[2] && !j[2]) {
            for (r.lineStart(), a = 0; a < w; ++a) r.point((_ = y[a])[0], _[1]);
            r.lineEnd();
            return;
          }
          j[0] += 2 * V;
        }
        (s.push(($ = new L2(_, y, null, !0))),
          o.push(($.o = new L2(_, null, $, !1))),
          s.push(($ = new L2(j, y, null, !1))),
          o.push(($.o = new L2(j, null, $, !0))));
      }
    }),
    !!s.length)
  ) {
    for (o.sort(n), Kn(s), Kn(o), a = 0, c = o.length; a < c; ++a)
      o[a].e = e = !e;
    for (var u = s[0], l, h; ;) {
      for (var f = u, d = !0; f.v;) if ((f = f.n) === u) return;
      ((l = f.z), r.lineStart());
      do {
        if (((f.v = f.o.v = !0), f.e)) {
          if (d)
            for (a = 0, c = l.length; a < c; ++a) r.point((h = l[a])[0], h[1]);
          else i(f.x, f.n.x, 1, r);
          f = f.n;
        } else {
          if (d)
            for (l = f.p.z, a = l.length - 1; a >= 0; --a)
              r.point((h = l[a])[0], h[1]);
          else i(f.x, f.p.x, -1, r);
          f = f.p;
        }
        ((f = f.o), (l = f.z), (d = !d));
      } while (!f.v);
      r.lineEnd();
    }
  }
}
function Kn(t) {
  if ((n = t.length)) {
    for (var n, e = 0, i = t[0], r; ++e < n;)
      ((i.n = r = t[e]), (r.p = i), (i = r));
    ((i.n = r = t[0]), (r.p = i));
  }
}
function jt(t) {
  return G(t[0]) <= Y ? t[0] : H2(t[0]) * (((G(t[0]) + Y) % d1) - Y);
}
function $4(t, n) {
  var e = jt(n),
    i = n[1],
    r = Z(i),
    s = [Z(e), -K(e), 0],
    o = 0,
    a = 0,
    c = new q1();
  r === 1 ? (i = h1 + V) : r === -1 && (i = -h1 - V);
  for (var u = 0, l = t.length; u < l; ++u)
    if ((f = (h = t[u]).length))
      for (
        var h,
          f,
          d = h[f - 1],
          y = jt(d),
          w = d[1] / 2 + Vn,
          _ = Z(w),
          j = K(w),
          $ = 0;
        $ < f;
        ++$, y = S, _ = P, j = L, d = C
      ) {
        var C = h[$],
          S = jt(C),
          T = C[1] / 2 + Vn,
          P = Z(T),
          L = K(T),
          R = S - y,
          F = R >= 0 ? 1 : -1,
          B = F * R,
          I = B > Y,
          X = _ * P;
        if (
          (c.add(e2(X * F * Z(B), j * L + X * K(B))),
          (o += I ? R + F * d1 : R),
          I ^ (y >= e) ^ (S >= e))
        ) {
          var H = J2(i2(d), i2(C));
          Bt(H);
          var m = J2(s, H);
          Bt(m);
          var v = (I ^ (R >= 0) ? -1 : 1) * H1(m[2]);
          (i > v || (i === v && (H[0] || H[1]))) &&
            (a += I ^ (R >= 0) ? 1 : -1);
        }
      }
  return (o < -V || (o < V && c < -1e-12)) ^ (a & 1);
}
function Ue(t, n, e, i) {
  return function (r) {
    var s = n(r),
      o = He(),
      a = n(o),
      c = !1,
      u,
      l,
      h,
      f = {
        point: d,
        lineStart: w,
        lineEnd: _,
        polygonStart: function () {
          ((f.point = j),
            (f.lineStart = $),
            (f.lineEnd = C),
            (l = []),
            (u = []));
        },
        polygonEnd: function () {
          ((f.point = d), (f.lineStart = w), (f.lineEnd = _), (l = Ye(l)));
          var S = $4(u, i);
          (l.length
            ? (c || (r.polygonStart(), (c = !0)), Xe(l, C4, S, e, r))
            : S &&
              (c || (r.polygonStart(), (c = !0)),
              r.lineStart(),
              e(null, null, 1, r),
              r.lineEnd()),
            c && (r.polygonEnd(), (c = !1)),
            (l = u = null));
        },
        sphere: function () {
          (r.polygonStart(),
            r.lineStart(),
            e(null, null, 1, r),
            r.lineEnd(),
            r.polygonEnd());
        },
      };
    function d(S, T) {
      t(S, T) && r.point(S, T);
    }
    function y(S, T) {
      s.point(S, T);
    }
    function w() {
      ((f.point = y), s.lineStart());
    }
    function _() {
      ((f.point = d), s.lineEnd());
    }
    function j(S, T) {
      (h.push([S, T]), a.point(S, T));
    }
    function $() {
      (a.lineStart(), (h = []));
    }
    function C() {
      (j(h[0][0], h[0][1]), a.lineEnd());
      var S = a.clean(),
        T = o.result(),
        P,
        L = T.length,
        R,
        F,
        B;
      if ((h.pop(), u.push(h), (h = null), !!L)) {
        if (S & 1) {
          if (((F = T[0]), (R = F.length - 1) > 0)) {
            for (
              c || (r.polygonStart(), (c = !0)), r.lineStart(), P = 0;
              P < R;
              ++P
            )
              r.point((B = F[P])[0], B[1]);
            r.lineEnd();
          }
          return;
        }
        (L > 1 && S & 2 && T.push(T.pop().concat(T.shift())),
          l.push(T.filter(k4)));
      }
    }
    return f;
  };
}
function k4(t) {
  return t.length > 1;
}
function C4(t, n) {
  return (
    ((t = t.x)[0] < 0 ? t[1] - h1 - V : h1 - t[1]) -
    ((n = n.x)[0] < 0 ? n[1] - h1 - V : h1 - n[1])
  );
}
var Jn = Ue(
  function () {
    return !0;
  },
  P4,
  T4,
  [-Y, -h1],
);
function P4(t) {
  var n = NaN,
    e = NaN,
    i = NaN,
    r;
  return {
    lineStart: function () {
      (t.lineStart(), (r = 1));
    },
    point: function (s, o) {
      var a = s > 0 ? Y : -Y,
        c = G(s - n);
      (G(c - Y) < V
        ? (t.point(n, (e = (e + o) / 2 > 0 ? h1 : -h1)),
          t.point(i, e),
          t.lineEnd(),
          t.lineStart(),
          t.point(a, e),
          t.point(s, e),
          (r = 0))
        : i !== a &&
          c >= Y &&
          (G(n - i) < V && (n -= i * V),
          G(s - a) < V && (s -= a * V),
          (e = z4(n, e, s, o)),
          t.point(i, e),
          t.lineEnd(),
          t.lineStart(),
          t.point(a, e),
          (r = 0)),
        t.point((n = s), (e = o)),
        (i = a));
    },
    lineEnd: function () {
      (t.lineEnd(), (n = e = NaN));
    },
    clean: function () {
      return 2 - r;
    },
  };
}
function z4(t, n, e, i) {
  var r,
    s,
    o = Z(t - e);
  return G(o) > V
    ? S4((Z(n) * (s = K(i)) * Z(e) - Z(i) * (r = K(n)) * Z(t)) / (r * s * o))
    : (n + i) / 2;
}
function T4(t, n, e, i) {
  var r;
  if (t == null)
    ((r = e * h1),
      i.point(-Y, r),
      i.point(0, r),
      i.point(Y, r),
      i.point(Y, 0),
      i.point(Y, -r),
      i.point(0, -r),
      i.point(-Y, -r),
      i.point(-Y, 0),
      i.point(-Y, r));
  else if (G(t[0] - n[0]) > V) {
    var s = t[0] < n[0] ? Y : -Y;
    ((r = (e * s) / 2), i.point(-s, r), i.point(0, r), i.point(s, r));
  } else i.point(n[0], n[1]);
}
function A4(t) {
  var n = K(t),
    e = 2 * Q,
    i = n > 0,
    r = G(n) > V;
  function s(l, h, f, d) {
    qe(d, t, e, f, l, h);
  }
  function o(l, h) {
    return K(l) * K(h) > n;
  }
  function a(l) {
    var h, f, d, y, w;
    return {
      lineStart: function () {
        ((y = d = !1), (w = 1));
      },
      point: function (_, j) {
        var $ = [_, j],
          C,
          S = o(_, j),
          T = i ? (S ? 0 : u(_, j)) : S ? u(_ + (_ < 0 ? Y : -Y), j) : 0;
        if (
          (!h && (y = d = S) && l.lineStart(),
          S !== d &&
            ((C = c(h, $)), (!C || X2(h, C) || X2($, C)) && ($[2] = 1)),
          S !== d)
        )
          ((w = 0),
            S
              ? (l.lineStart(), (C = c($, h)), l.point(C[0], C[1]))
              : ((C = c(h, $)), l.point(C[0], C[1], 2), l.lineEnd()),
            (h = C));
        else if (r && h && i ^ S) {
          var P;
          !(T & f) &&
            (P = c($, h, !0)) &&
            ((w = 0),
            i
              ? (l.lineStart(),
                l.point(P[0][0], P[0][1]),
                l.point(P[1][0], P[1][1]),
                l.lineEnd())
              : (l.point(P[1][0], P[1][1]),
                l.lineEnd(),
                l.lineStart(),
                l.point(P[0][0], P[0][1], 3)));
        }
        (S && (!h || !X2(h, $)) && l.point($[0], $[1]),
          (h = $),
          (d = S),
          (f = T));
      },
      lineEnd: function () {
        (d && l.lineEnd(), (h = null));
      },
      clean: function () {
        return w | ((y && d) << 1);
      },
    };
  }
  function c(l, h, f) {
    var d = i2(l),
      y = i2(h),
      w = [1, 0, 0],
      _ = J2(d, y),
      j = I2(_, _),
      $ = _[0],
      C = j - $ * $;
    if (!C) return !f && l;
    var S = (n * j) / C,
      T = (-n * $) / C,
      P = J2(w, _),
      L = D2(w, S),
      R = D2(_, T);
    bt(L, R);
    var F = P,
      B = I2(L, F),
      I = I2(F, F),
      X = B * B - I * (I2(L, L) - 1);
    if (!(X < 0)) {
      var H = z1(X),
        m = D2(F, (-B - H) / I);
      if ((bt(m, L), (m = Ot(m)), !f)) return m;
      var v = l[0],
        g = h[0],
        b = l[1],
        E = h[1],
        k;
      g < v && ((k = v), (v = g), (g = k));
      var z = g - v,
        D = G(z - Y) < V,
        O = D || z < V;
      if (
        (!D && E < b && ((k = b), (b = E), (E = k)),
        O
          ? D
            ? (b + E > 0) ^ (m[1] < (G(m[0] - v) < V ? b : E))
            : b <= m[1] && m[1] <= E
          : (z > Y) ^ (v <= m[0] && m[0] <= g))
      ) {
        var U = D2(F, (-B + H) / I);
        return (bt(U, L), [m, Ot(U)]);
      }
    }
  }
  function u(l, h) {
    var f = i ? t : Y - t,
      d = 0;
    return (
      l < -f ? (d |= 1) : l > f && (d |= 2),
      h < -f ? (d |= 4) : h > f && (d |= 8),
      d
    );
  }
  return Ue(o, a, s, i ? [0, -t] : [-Y, t - Y]);
}
function R4(t, n, e, i, r, s) {
  var o = t[0],
    a = t[1],
    c = n[0],
    u = n[1],
    l = 0,
    h = 1,
    f = c - o,
    d = u - a,
    y;
  if (((y = e - o), !(!f && y > 0))) {
    if (((y /= f), f < 0)) {
      if (y < l) return;
      y < h && (h = y);
    } else if (f > 0) {
      if (y > h) return;
      y > l && (l = y);
    }
    if (((y = r - o), !(!f && y < 0))) {
      if (((y /= f), f < 0)) {
        if (y > h) return;
        y > l && (l = y);
      } else if (f > 0) {
        if (y < l) return;
        y < h && (h = y);
      }
      if (((y = i - a), !(!d && y > 0))) {
        if (((y /= d), d < 0)) {
          if (y < l) return;
          y < h && (h = y);
        } else if (d > 0) {
          if (y > h) return;
          y > l && (l = y);
        }
        if (((y = s - a), !(!d && y < 0))) {
          if (((y /= d), d < 0)) {
            if (y > h) return;
            y > l && (l = y);
          } else if (d > 0) {
            if (y < l) return;
            y < h && (h = y);
          }
          return (
            l > 0 && ((t[0] = o + l * f), (t[1] = a + l * d)),
            h < 1 && ((n[0] = o + h * f), (n[1] = a + h * d)),
            !0
          );
        }
      }
    }
  }
}
var y2 = 1e9,
  F2 = -y2;
function I4(t, n, e, i) {
  function r(u, l) {
    return t <= u && u <= e && n <= l && l <= i;
  }
  function s(u, l, h, f) {
    var d = 0,
      y = 0;
    if (u == null || (d = o(u, h)) !== (y = o(l, h)) || (c(u, l) < 0) ^ (h > 0))
      do f.point(d === 0 || d === 3 ? t : e, d > 1 ? i : n);
      while ((d = (d + h + 4) % 4) !== y);
    else f.point(l[0], l[1]);
  }
  function o(u, l) {
    return G(u[0] - t) < V
      ? l > 0
        ? 0
        : 3
      : G(u[0] - e) < V
        ? l > 0
          ? 2
          : 1
        : G(u[1] - n) < V
          ? l > 0
            ? 1
            : 0
          : l > 0
            ? 3
            : 2;
  }
  function a(u, l) {
    return c(u.x, l.x);
  }
  function c(u, l) {
    var h = o(u, 1),
      f = o(l, 1);
    return h !== f
      ? h - f
      : h === 0
        ? l[1] - u[1]
        : h === 1
          ? u[0] - l[0]
          : h === 2
            ? u[1] - l[1]
            : l[0] - u[0];
  }
  return function (u) {
    var l = u,
      h = He(),
      f,
      d,
      y,
      w,
      _,
      j,
      $,
      C,
      S,
      T,
      P,
      L = {
        point: R,
        lineStart: X,
        lineEnd: H,
        polygonStart: B,
        polygonEnd: I,
      };
    function R(v, g) {
      r(v, g) && l.point(v, g);
    }
    function F() {
      for (var v = 0, g = 0, b = d.length; g < b; ++g)
        for (
          var E = d[g], k = 1, z = E.length, D = E[0], O, U, q = D[0], J = D[1];
          k < z;
          ++k
        )
          ((O = q),
            (U = J),
            (D = E[k]),
            (q = D[0]),
            (J = D[1]),
            U <= i
              ? J > i && (q - O) * (i - U) > (J - U) * (t - O) && ++v
              : J <= i && (q - O) * (i - U) < (J - U) * (t - O) && --v);
      return v;
    }
    function B() {
      ((l = h), (f = []), (d = []), (P = !0));
    }
    function I() {
      var v = F(),
        g = P && v,
        b = (f = Ye(f)).length;
      ((g || b) &&
        (u.polygonStart(),
        g && (u.lineStart(), s(null, null, 1, u), u.lineEnd()),
        b && Xe(f, a, v, s, u),
        u.polygonEnd()),
        (l = u),
        (f = d = y = null));
    }
    function X() {
      ((L.point = m), d && d.push((y = [])), (T = !0), (S = !1), ($ = C = NaN));
    }
    function H() {
      (f && (m(w, _), j && S && h.rejoin(), f.push(h.result())),
        (L.point = R),
        S && l.lineEnd());
    }
    function m(v, g) {
      var b = r(v, g);
      if ((d && y.push([v, g]), T))
        ((w = v),
          (_ = g),
          (j = b),
          (T = !1),
          b && (l.lineStart(), l.point(v, g)));
      else if (b && S) l.point(v, g);
      else {
        var E = [
            ($ = Math.max(F2, Math.min(y2, $))),
            (C = Math.max(F2, Math.min(y2, C))),
          ],
          k = [
            (v = Math.max(F2, Math.min(y2, v))),
            (g = Math.max(F2, Math.min(y2, g))),
          ];
        R4(E, k, t, n, e, i)
          ? (S || (l.lineStart(), l.point(E[0], E[1])),
            l.point(k[0], k[1]),
            b || l.lineEnd(),
            (P = !1))
          : b && (l.lineStart(), l.point(v, g), (P = !1));
      }
      (($ = v), (C = g), (S = b));
    }
    return L;
  };
}
var qt = (t) => t,
  Nt = new q1(),
  Ht = new q1(),
  Ze,
  Ge,
  Xt,
  Ut,
  k1 = {
    point: p1,
    lineStart: p1,
    lineEnd: p1,
    polygonStart: function () {
      ((k1.lineStart = D4), (k1.lineEnd = F4));
    },
    polygonEnd: function () {
      ((k1.lineStart = k1.lineEnd = k1.point = p1),
        Nt.add(G(Ht)),
        (Ht = new q1()));
    },
    result: function () {
      var t = Nt / 2;
      return ((Nt = new q1()), t);
    },
  };
function D4() {
  k1.point = L4;
}
function L4(t, n) {
  ((k1.point = We), (Ze = Xt = t), (Ge = Ut = n));
}
function We(t, n) {
  (Ht.add(Ut * t - Xt * n), (Xt = t), (Ut = n));
}
function F4() {
  We(Ze, Ge);
}
var r2 = 1 / 0,
  Q2 = r2,
  M2 = -r2,
  tt = M2,
  nt = {
    point: O4,
    lineStart: p1,
    lineEnd: p1,
    polygonStart: p1,
    polygonEnd: p1,
    result: function () {
      var t = [
        [r2, Q2],
        [M2, tt],
      ];
      return ((M2 = tt = -(Q2 = r2 = 1 / 0)), t);
    },
  };
function O4(t, n) {
  (t < r2 && (r2 = t),
    t > M2 && (M2 = t),
    n < Q2 && (Q2 = n),
    n > tt && (tt = n));
}
var Zt = 0,
  Gt = 0,
  v2 = 0,
  et = 0,
  it = 0,
  J1 = 0,
  Wt = 0,
  Kt = 0,
  x2 = 0,
  Ke,
  Je,
  _1,
  b1,
  f1 = {
    point: X1,
    lineStart: Qn,
    lineEnd: te,
    polygonStart: function () {
      ((f1.lineStart = V4), (f1.lineEnd = q4));
    },
    polygonEnd: function () {
      ((f1.point = X1), (f1.lineStart = Qn), (f1.lineEnd = te));
    },
    result: function () {
      var t = x2
        ? [Wt / x2, Kt / x2]
        : J1
          ? [et / J1, it / J1]
          : v2
            ? [Zt / v2, Gt / v2]
            : [NaN, NaN];
      return ((Zt = Gt = v2 = et = it = J1 = Wt = Kt = x2 = 0), t);
    },
  };
function X1(t, n) {
  ((Zt += t), (Gt += n), ++v2);
}
function Qn() {
  f1.point = B4;
}
function B4(t, n) {
  ((f1.point = Y4), X1((_1 = t), (b1 = n)));
}
function Y4(t, n) {
  var e = t - _1,
    i = n - b1,
    r = z1(e * e + i * i);
  ((et += (r * (_1 + t)) / 2),
    (it += (r * (b1 + n)) / 2),
    (J1 += r),
    X1((_1 = t), (b1 = n)));
}
function te() {
  f1.point = X1;
}
function V4() {
  f1.point = H4;
}
function q4() {
  Qe(Ke, Je);
}
function H4(t, n) {
  ((f1.point = Qe), X1((Ke = _1 = t), (Je = b1 = n)));
}
function Qe(t, n) {
  var e = t - _1,
    i = n - b1,
    r = z1(e * e + i * i);
  ((et += (r * (_1 + t)) / 2),
    (it += (r * (b1 + n)) / 2),
    (J1 += r),
    (r = b1 * t - _1 * n),
    (Wt += r * (_1 + t)),
    (Kt += r * (b1 + n)),
    (x2 += r * 3),
    X1((_1 = t), (b1 = n)));
}
function t3(t) {
  this._context = t;
}
t3.prototype = {
  _radius: 4.5,
  pointRadius: function (t) {
    return ((this._radius = t), this);
  },
  polygonStart: function () {
    this._line = 0;
  },
  polygonEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    this._point = 0;
  },
  lineEnd: function () {
    (this._line === 0 && this._context.closePath(), (this._point = NaN));
  },
  point: function (t, n) {
    switch (this._point) {
      case 0: {
        (this._context.moveTo(t, n), (this._point = 1));
        break;
      }
      case 1: {
        this._context.lineTo(t, n);
        break;
      }
      default: {
        (this._context.moveTo(t + this._radius, n),
          this._context.arc(t, n, this._radius, 0, d1));
        break;
      }
    }
  },
  result: p1,
};
var Jt = new q1(),
  St,
  n3,
  e3,
  w2,
  _2,
  E2 = {
    point: p1,
    lineStart: function () {
      E2.point = X4;
    },
    lineEnd: function () {
      (St && i3(n3, e3), (E2.point = p1));
    },
    polygonStart: function () {
      St = !0;
    },
    polygonEnd: function () {
      St = null;
    },
    result: function () {
      var t = +Jt;
      return ((Jt = new q1()), t);
    },
  };
function X4(t, n) {
  ((E2.point = i3), (n3 = w2 = t), (e3 = _2 = n));
}
function i3(t, n) {
  ((w2 -= t), (_2 -= n), Jt.add(z1(w2 * w2 + _2 * _2)), (w2 = t), (_2 = n));
}
let ne, rt, ee, ie;
class re {
  constructor(n) {
    ((this._append = n == null ? r3 : U4(n)),
      (this._radius = 4.5),
      (this._ = ""));
  }
  pointRadius(n) {
    return ((this._radius = +n), this);
  }
  polygonStart() {
    this._line = 0;
  }
  polygonEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    (this._line === 0 && (this._ += "Z"), (this._point = NaN));
  }
  point(n, e) {
    switch (this._point) {
      case 0: {
        (this._append`M${n},${e}`, (this._point = 1));
        break;
      }
      case 1: {
        this._append`L${n},${e}`;
        break;
      }
      default: {
        if (
          (this._append`M${n},${e}`, this._radius !== ee || this._append !== rt)
        ) {
          const i = this._radius,
            r = this._;
          ((this._ = ""),
            this
              ._append`m0,${i}a${i},${i} 0 1,1 0,${-2 * i}a${i},${i} 0 1,1 0,${2 * i}z`,
            (ee = i),
            (rt = this._append),
            (ie = this._),
            (this._ = r));
        }
        this._ += ie;
        break;
      }
    }
  }
  result() {
    const n = this._;
    return ((this._ = ""), n.length ? n : null);
  }
}
function r3(t) {
  let n = 1;
  this._ += t[0];
  for (const e = t.length; n < e; ++n) this._ += arguments[n] + t[n];
}
function U4(t) {
  const n = Math.floor(t);
  if (!(n >= 0)) throw new RangeError(`invalid digits: ${t}`);
  if (n > 15) return r3;
  if (n !== ne) {
    const e = 10 ** n;
    ((ne = n),
      (rt = function (r) {
        let s = 1;
        this._ += r[0];
        for (const o = r.length; s < o; ++s)
          this._ += Math.round(arguments[s] * e) / e + r[s];
      }));
  }
  return rt;
}
function Z4(t, n) {
  let e = 3,
    i = 4.5,
    r,
    s;
  function o(a) {
    return (
      a &&
        (typeof i == "function" && s.pointRadius(+i.apply(this, arguments)),
        K1(a, r(s))),
      s.result()
    );
  }
  return (
    (o.area = function (a) {
      return (K1(a, r(k1)), k1.result());
    }),
    (o.measure = function (a) {
      return (K1(a, r(E2)), E2.result());
    }),
    (o.bounds = function (a) {
      return (K1(a, r(nt)), nt.result());
    }),
    (o.centroid = function (a) {
      return (K1(a, r(f1)), f1.result());
    }),
    (o.projection = function (a) {
      return arguments.length
        ? ((r = a == null ? ((t = null), qt) : (t = a).stream), o)
        : t;
    }),
    (o.context = function (a) {
      return arguments.length
        ? ((s = a == null ? ((n = null), new re(e)) : new t3((n = a))),
          typeof i != "function" && s.pointRadius(i),
          o)
        : n;
    }),
    (o.pointRadius = function (a) {
      return arguments.length
        ? ((i = typeof a == "function" ? a : (s.pointRadius(+a), +a)), o)
        : i;
    }),
    (o.digits = function (a) {
      if (!arguments.length) return e;
      if (a == null) e = null;
      else {
        const c = Math.floor(a);
        if (!(c >= 0)) throw new RangeError(`invalid digits: ${a}`);
        e = c;
      }
      return (n === null && (s = new re(e)), o);
    }),
    o.projection(t).digits(e).context(n)
  );
}
function pn(t) {
  return function (n) {
    var e = new Qt();
    for (var i in t) e[i] = t[i];
    return ((e.stream = n), e);
  };
}
function Qt() {}
Qt.prototype = {
  constructor: Qt,
  point: function (t, n) {
    this.stream.point(t, n);
  },
  sphere: function () {
    this.stream.sphere();
  },
  lineStart: function () {
    this.stream.lineStart();
  },
  lineEnd: function () {
    this.stream.lineEnd();
  },
  polygonStart: function () {
    this.stream.polygonStart();
  },
  polygonEnd: function () {
    this.stream.polygonEnd();
  },
};
function dn(t, n, e) {
  var i = t.clipExtent && t.clipExtent();
  return (
    t.scale(150).translate([0, 0]),
    i != null && t.clipExtent(null),
    K1(e, t.stream(nt)),
    n(nt.result()),
    i != null && t.clipExtent(i),
    t
  );
}
function gn(t, n, e) {
  return dn(
    t,
    function (i) {
      var r = n[1][0] - n[0][0],
        s = n[1][1] - n[0][1],
        o = Math.min(r / (i[1][0] - i[0][0]), s / (i[1][1] - i[0][1])),
        a = +n[0][0] + (r - o * (i[1][0] + i[0][0])) / 2,
        c = +n[0][1] + (s - o * (i[1][1] + i[0][1])) / 2;
      t.scale(150 * o).translate([a, c]);
    },
    e,
  );
}
function s3(t, n, e) {
  return gn(t, [[0, 0], n], e);
}
function o3(t, n, e) {
  return dn(
    t,
    function (i) {
      var r = +n,
        s = r / (i[1][0] - i[0][0]),
        o = (r - s * (i[1][0] + i[0][0])) / 2,
        a = -s * i[0][1];
      t.scale(150 * s).translate([o, a]);
    },
    e,
  );
}
function a3(t, n, e) {
  return dn(
    t,
    function (i) {
      var r = +n,
        s = r / (i[1][1] - i[0][1]),
        o = -s * i[0][0],
        a = (r - s * (i[1][1] + i[0][1])) / 2;
      t.scale(150 * s).translate([o, a]);
    },
    e,
  );
}
var se = 16,
  G4 = K(30 * Q);
function oe(t, n) {
  return +n ? K4(t, n) : W4(t);
}
function W4(t) {
  return pn({
    point: function (n, e) {
      ((n = t(n, e)), this.stream.point(n[0], n[1]));
    },
  });
}
function K4(t, n) {
  function e(i, r, s, o, a, c, u, l, h, f, d, y, w, _) {
    var j = u - i,
      $ = l - r,
      C = j * j + $ * $;
    if (C > 4 * n && w--) {
      var S = o + f,
        T = a + d,
        P = c + y,
        L = z1(S * S + T * T + P * P),
        R = H1((P /= L)),
        F = G(G(P) - 1) < V || G(s - h) < V ? (s + h) / 2 : e2(T, S),
        B = t(F, R),
        I = B[0],
        X = B[1],
        H = I - i,
        m = X - r,
        v = $ * H - j * m;
      ((v * v) / C > n ||
        G((j * H + $ * m) / C - 0.5) > 0.3 ||
        o * f + a * d + c * y < G4) &&
        (e(i, r, s, o, a, c, I, X, F, (S /= L), (T /= L), P, w, _),
        _.point(I, X),
        e(I, X, F, S, T, P, u, l, h, f, d, y, w, _));
    }
  }
  return function (i) {
    var r,
      s,
      o,
      a,
      c,
      u,
      l,
      h,
      f,
      d,
      y,
      w,
      _ = {
        point: j,
        lineStart: $,
        lineEnd: S,
        polygonStart: function () {
          (i.polygonStart(), (_.lineStart = T));
        },
        polygonEnd: function () {
          (i.polygonEnd(), (_.lineStart = $));
        },
      };
    function j(R, F) {
      ((R = t(R, F)), i.point(R[0], R[1]));
    }
    function $() {
      ((h = NaN), (_.point = C), i.lineStart());
    }
    function C(R, F) {
      var B = i2([R, F]),
        I = t(R, F);
      (e(
        h,
        f,
        l,
        d,
        y,
        w,
        (h = I[0]),
        (f = I[1]),
        (l = R),
        (d = B[0]),
        (y = B[1]),
        (w = B[2]),
        se,
        i,
      ),
        i.point(h, f));
    }
    function S() {
      ((_.point = j), i.lineEnd());
    }
    function T() {
      ($(), (_.point = P), (_.lineEnd = L));
    }
    function P(R, F) {
      (C((r = R), F),
        (s = h),
        (o = f),
        (a = d),
        (c = y),
        (u = w),
        (_.point = C));
    }
    function L() {
      (e(h, f, l, d, y, w, s, o, r, a, c, u, se, i), (_.lineEnd = S), S());
    }
    return _;
  };
}
var J4 = pn({
  point: function (t, n) {
    this.stream.point(t * Q, n * Q);
  },
});
function Q4(t) {
  return pn({
    point: function (n, e) {
      var i = t(n, e);
      return this.stream.point(i[0], i[1]);
    },
  });
}
function ti(t, n, e, i, r) {
  function s(o, a) {
    return ((o *= i), (a *= r), [n + t * o, e - t * a]);
  }
  return (
    (s.invert = function (o, a) {
      return [((o - n) / t) * i, ((e - a) / t) * r];
    }),
    s
  );
}
function ae(t, n, e, i, r, s) {
  if (!s) return ti(t, n, e, i, r);
  var o = K(s),
    a = Z(s),
    c = o * t,
    u = a * t,
    l = o / t,
    h = a / t,
    f = (a * e - o * n) / t,
    d = (a * n + o * e) / t;
  function y(w, _) {
    return ((w *= i), (_ *= r), [c * w - u * _ + n, e - u * w - c * _]);
  }
  return (
    (y.invert = function (w, _) {
      return [i * (l * w - h * _ + f), r * (d - h * w - l * _)];
    }),
    y
  );
}
function ni(t) {
  var n,
    e = 150,
    i = 480,
    r = 250,
    s = 0,
    o = 0,
    a = 0,
    c = 0,
    u = 0,
    l,
    h = 0,
    f = 1,
    d = 1,
    y = null,
    w = Jn,
    _ = null,
    j,
    $,
    C,
    S = qt,
    T = 0.5,
    P,
    L,
    R,
    F,
    B;
  function I(v) {
    return R(v[0] * Q, v[1] * Q);
  }
  function X(v) {
    return ((v = R.invert(v[0], v[1])), v && [v[0] * s1, v[1] * s1]);
  }
  ((I.stream = function (v) {
    return F && B === v ? F : (F = J4(Q4(l)(w(P(S((B = v)))))));
  }),
    (I.preclip = function (v) {
      return arguments.length ? ((w = v), (y = void 0), m()) : w;
    }),
    (I.postclip = function (v) {
      return arguments.length ? ((S = v), (_ = j = $ = C = null), m()) : S;
    }),
    (I.clipAngle = function (v) {
      return arguments.length
        ? ((w = +v ? A4((y = v * Q)) : ((y = null), Jn)), m())
        : y * s1;
    }),
    (I.clipExtent = function (v) {
      return arguments.length
        ? ((S =
            v == null
              ? ((_ = j = $ = C = null), qt)
              : I4(
                  (_ = +v[0][0]),
                  (j = +v[0][1]),
                  ($ = +v[1][0]),
                  (C = +v[1][1]),
                )),
          m())
        : _ == null
          ? null
          : [
              [_, j],
              [$, C],
            ];
    }),
    (I.scale = function (v) {
      return arguments.length ? ((e = +v), H()) : e;
    }),
    (I.translate = function (v) {
      return arguments.length ? ((i = +v[0]), (r = +v[1]), H()) : [i, r];
    }),
    (I.center = function (v) {
      return arguments.length
        ? ((s = (v[0] % 360) * Q), (o = (v[1] % 360) * Q), H())
        : [s * s1, o * s1];
    }),
    (I.rotate = function (v) {
      return arguments.length
        ? ((a = (v[0] % 360) * Q),
          (c = (v[1] % 360) * Q),
          (u = v.length > 2 ? (v[2] % 360) * Q : 0),
          H())
        : [a * s1, c * s1, u * s1];
    }),
    (I.angle = function (v) {
      return arguments.length ? ((h = (v % 360) * Q), H()) : h * s1;
    }),
    (I.reflectX = function (v) {
      return arguments.length ? ((f = v ? -1 : 1), H()) : f < 0;
    }),
    (I.reflectY = function (v) {
      return arguments.length ? ((d = v ? -1 : 1), H()) : d < 0;
    }),
    (I.precision = function (v) {
      return arguments.length ? ((P = oe(L, (T = v * v))), m()) : z1(T);
    }),
    (I.fitExtent = function (v, g) {
      return gn(I, v, g);
    }),
    (I.fitSize = function (v, g) {
      return s3(I, v, g);
    }),
    (I.fitWidth = function (v, g) {
      return o3(I, v, g);
    }),
    (I.fitHeight = function (v, g) {
      return a3(I, v, g);
    }));
  function H() {
    var v = ae(e, 0, 0, f, d, h).apply(null, n(s, o)),
      g = ae(e, i - v[0], r - v[1], f, d, h);
    return (
      (l = Ve(a, c, u)),
      (L = Yt(n, g)),
      (R = Yt(l, L)),
      (P = oe(L, T)),
      m()
    );
  }
  function m() {
    return ((F = B = null), I);
  }
  return function () {
    return ((n = t.apply(this, arguments)), (I.invert = n.invert && X), H());
  };
}
function ei(t) {
  var n = 0,
    e = Y / 3,
    i = ni(t),
    r = i(n, e);
  return (
    (r.parallels = function (s) {
      return arguments.length
        ? i((n = s[0] * Q), (e = s[1] * Q))
        : [n * s1, e * s1];
    }),
    r
  );
}
function ii(t) {
  var n = K(t);
  function e(i, r) {
    return [i * n, Z(r) / n];
  }
  return (
    (e.invert = function (i, r) {
      return [i / n, H1(r * n)];
    }),
    e
  );
}
function ri(t, n) {
  var e = Z(t),
    i = (e + Z(n)) / 2;
  if (G(i) < V) return ii(t);
  var r = 1 + e * (2 * i - e),
    s = z1(r) / i;
  function o(a, c) {
    var u = z1(r - 2 * i * Z(c)) / i;
    return [u * Z((a *= i)), s - u * K(a)];
  }
  return (
    (o.invert = function (a, c) {
      var u = s - c,
        l = e2(a, G(u)) * H2(u);
      return (
        u * i < 0 && (l -= Y * H2(a) * H2(u)),
        [l / i, H1((r - (a * a + u * u) * i * i) / (2 * i))]
      );
    }),
    o
  );
}
function tn() {
  return ei(ri).scale(155.424).center([0, 33.6442]);
}
function si() {
  return tn()
    .parallels([29.5, 45.5])
    .scale(1070)
    .translate([480, 250])
    .rotate([96, 0])
    .center([-0.6, 38.7]);
}
function oi(t) {
  var n = t.length;
  return {
    point: function (e, i) {
      for (var r = -1; ++r < n;) t[r].point(e, i);
    },
    sphere: function () {
      for (var e = -1; ++e < n;) t[e].sphere();
    },
    lineStart: function () {
      for (var e = -1; ++e < n;) t[e].lineStart();
    },
    lineEnd: function () {
      for (var e = -1; ++e < n;) t[e].lineEnd();
    },
    polygonStart: function () {
      for (var e = -1; ++e < n;) t[e].polygonStart();
    },
    polygonEnd: function () {
      for (var e = -1; ++e < n;) t[e].polygonEnd();
    },
  };
}
function ai() {
  var t,
    n,
    e = si(),
    i,
    r = tn().rotate([154, 0]).center([-2, 58.5]).parallels([55, 65]),
    s,
    o = tn().rotate([157, 0]).center([-3, 19.9]).parallels([8, 18]),
    a,
    c,
    u = {
      point: function (f, d) {
        c = [f, d];
      },
    };
  function l(f) {
    var d = f[0],
      y = f[1];
    return (
      (c = null),
      i.point(d, y),
      c || (s.point(d, y), c) || (a.point(d, y), c)
    );
  }
  ((l.invert = function (f) {
    var d = e.scale(),
      y = e.translate(),
      w = (f[0] - y[0]) / d,
      _ = (f[1] - y[1]) / d;
    return (
      _ >= 0.12 && _ < 0.234 && w >= -0.425 && w < -0.214
        ? r
        : _ >= 0.166 && _ < 0.234 && w >= -0.214 && w < -0.115
          ? o
          : e
    ).invert(f);
  }),
    (l.stream = function (f) {
      return t && n === f
        ? t
        : (t = oi([e.stream((n = f)), r.stream(f), o.stream(f)]));
    }),
    (l.precision = function (f) {
      return arguments.length
        ? (e.precision(f), r.precision(f), o.precision(f), h())
        : e.precision();
    }),
    (l.scale = function (f) {
      return arguments.length
        ? (e.scale(f),
          r.scale(f * 0.35),
          o.scale(f),
          l.translate(e.translate()))
        : e.scale();
    }),
    (l.translate = function (f) {
      if (!arguments.length) return e.translate();
      var d = e.scale(),
        y = +f[0],
        w = +f[1];
      return (
        (i = e
          .translate(f)
          .clipExtent([
            [y - 0.455 * d, w - 0.238 * d],
            [y + 0.455 * d, w + 0.238 * d],
          ])
          .stream(u)),
        (s = r
          .translate([y - 0.307 * d, w + 0.201 * d])
          .clipExtent([
            [y - 0.425 * d + V, w + 0.12 * d + V],
            [y - 0.214 * d - V, w + 0.234 * d - V],
          ])
          .stream(u)),
        (a = o
          .translate([y - 0.205 * d, w + 0.212 * d])
          .clipExtent([
            [y - 0.214 * d + V, w + 0.166 * d + V],
            [y - 0.115 * d - V, w + 0.234 * d - V],
          ])
          .stream(u)),
        h()
      );
    }),
    (l.fitExtent = function (f, d) {
      return gn(l, f, d);
    }),
    (l.fitSize = function (f, d) {
      return s3(l, f, d);
    }),
    (l.fitWidth = function (f, d) {
      return o3(l, f, d);
    }),
    (l.fitHeight = function (f, d) {
      return a3(l, f, d);
    }));
  function h() {
    return ((t = n = null), l);
  }
  return l.scale(1070);
}
function le(t, n) {
  return [t, n];
}
le.invert = le;
function li(t) {
  return t;
}
function ci(t) {
  if (t == null) return li;
  var n,
    e,
    i = t.scale[0],
    r = t.scale[1],
    s = t.translate[0],
    o = t.translate[1];
  return function (a, c) {
    c || (n = e = 0);
    var u = 2,
      l = a.length,
      h = new Array(l);
    for (h[0] = (n += a[0]) * i + s, h[1] = (e += a[1]) * r + o; u < l;)
      ((h[u] = a[u]), ++u);
    return h;
  };
}
function ui(t, n) {
  for (var e, i = t.length, r = i - n; r < --i;)
    ((e = t[r]), (t[r++] = t[i]), (t[i] = e));
}
function fi(t, n) {
  return (
    typeof n == "string" && (n = t.objects[n]),
    n.type === "GeometryCollection"
      ? {
          type: "FeatureCollection",
          features: n.geometries.map(function (e) {
            return ce(t, e);
          }),
        }
      : ce(t, n)
  );
}
function ce(t, n) {
  var e = n.id,
    i = n.bbox,
    r = n.properties == null ? {} : n.properties,
    s = l3(t, n);
  return e == null && i == null
    ? { type: "Feature", properties: r, geometry: s }
    : i == null
      ? { type: "Feature", id: e, properties: r, geometry: s }
      : { type: "Feature", id: e, bbox: i, properties: r, geometry: s };
}
function l3(t, n) {
  var e = ci(t.transform),
    i = t.arcs;
  function r(l, h) {
    h.length && h.pop();
    for (var f = i[l < 0 ? ~l : l], d = 0, y = f.length; d < y; ++d)
      h.push(e(f[d], d));
    l < 0 && ui(h, y);
  }
  function s(l) {
    return e(l);
  }
  function o(l) {
    for (var h = [], f = 0, d = l.length; f < d; ++f) r(l[f], h);
    return (h.length < 2 && h.push(h[0]), h);
  }
  function a(l) {
    for (var h = o(l); h.length < 4;) h.push(h[0]);
    return h;
  }
  function c(l) {
    return l.map(a);
  }
  function u(l) {
    var h = l.type,
      f;
    switch (h) {
      case "GeometryCollection":
        return { type: h, geometries: l.geometries.map(u) };
      case "Point":
        f = s(l.coordinates);
        break;
      case "MultiPoint":
        f = l.coordinates.map(s);
        break;
      case "LineString":
        f = o(l.arcs);
        break;
      case "MultiLineString":
        f = l.arcs.map(o);
        break;
      case "Polygon":
        f = c(l.arcs);
        break;
      case "MultiPolygon":
        f = l.arcs.map(c);
        break;
      default:
        return null;
    }
    return { type: h, coordinates: f };
  }
  return u(n);
}
function hi(t, n) {
  var e = {},
    i = {},
    r = {},
    s = [],
    o = -1;
  (n.forEach(function (u, l) {
    var h = t.arcs[u < 0 ? ~u : u],
      f;
    h.length < 3 &&
      !h[1][0] &&
      !h[1][1] &&
      ((f = n[++o]), (n[o] = u), (n[l] = f));
  }),
    n.forEach(function (u) {
      var l = a(u),
        h = l[0],
        f = l[1],
        d,
        y;
      if ((d = r[h]))
        if ((delete r[d.end], d.push(u), (d.end = f), (y = i[f]))) {
          delete i[y.start];
          var w = y === d ? d : d.concat(y);
          i[(w.start = d.start)] = r[(w.end = y.end)] = w;
        } else i[d.start] = r[d.end] = d;
      else if ((d = i[f]))
        if ((delete i[d.start], d.unshift(u), (d.start = h), (y = r[h]))) {
          delete r[y.end];
          var _ = y === d ? d : y.concat(d);
          i[(_.start = y.start)] = r[(_.end = d.end)] = _;
        } else i[d.start] = r[d.end] = d;
      else ((d = [u]), (i[(d.start = h)] = r[(d.end = f)] = d));
    }));
  function a(u) {
    var l = t.arcs[u < 0 ? ~u : u],
      h = l[0],
      f;
    return (
      t.transform
        ? ((f = [0, 0]),
          l.forEach(function (d) {
            ((f[0] += d[0]), (f[1] += d[1]));
          }))
        : (f = l[l.length - 1]),
      u < 0 ? [f, h] : [h, f]
    );
  }
  function c(u, l) {
    for (var h in u) {
      var f = u[h];
      (delete l[f.start],
        delete f.start,
        delete f.end,
        f.forEach(function (d) {
          e[d < 0 ? ~d : d] = 1;
        }),
        s.push(f));
    }
  }
  return (
    c(r, i),
    c(i, r),
    n.forEach(function (u) {
      e[u < 0 ? ~u : u] || s.push([u]);
    }),
    s
  );
}
function pi(t) {
  return l3(t, di.apply(this, arguments));
}
function di(t, n, e) {
  var i, r, s;
  if (arguments.length > 1) i = gi(t, n, e);
  else for (r = 0, i = new Array((s = t.arcs.length)); r < s; ++r) i[r] = r;
  return { type: "MultiLineString", arcs: hi(t, i) };
}
function gi(t, n, e) {
  var i = [],
    r = [],
    s;
  function o(h) {
    var f = h < 0 ? ~h : h;
    (r[f] || (r[f] = [])).push({ i: h, g: s });
  }
  function a(h) {
    h.forEach(o);
  }
  function c(h) {
    h.forEach(a);
  }
  function u(h) {
    h.forEach(c);
  }
  function l(h) {
    switch (((s = h), h.type)) {
      case "GeometryCollection":
        h.geometries.forEach(l);
        break;
      case "LineString":
        a(h.arcs);
        break;
      case "MultiLineString":
      case "Polygon":
        c(h.arcs);
        break;
      case "MultiPolygon":
        u(h.arcs);
        break;
    }
  }
  return (
    l(n),
    r.forEach(
      e == null
        ? function (h) {
            i.push(h[0].i);
          }
        : function (h) {
            e(h[0].g, h[h.length - 1].g) && i.push(h[0].i);
          },
    ),
    i
  );
}
var nn = "http://www.w3.org/1999/xhtml",
  ue = {
    svg: "http://www.w3.org/2000/svg",
    xhtml: nn,
    xlink: "http://www.w3.org/1999/xlink",
    xml: "http://www.w3.org/XML/1998/namespace",
    xmlns: "http://www.w3.org/2000/xmlns/",
  };
function dt(t) {
  var n = (t += ""),
    e = n.indexOf(":");
  return (
    e >= 0 && (n = t.slice(0, e)) !== "xmlns" && (t = t.slice(e + 1)),
    ue.hasOwnProperty(n) ? { space: ue[n], local: t } : t
  );
}
function mi(t) {
  return function () {
    var n = this.ownerDocument,
      e = this.namespaceURI;
    return e === nn && n.documentElement.namespaceURI === nn
      ? n.createElement(t)
      : n.createElementNS(e, t);
  };
}
function yi(t) {
  return function () {
    return this.ownerDocument.createElementNS(t.space, t.local);
  };
}
function c3(t) {
  var n = dt(t);
  return (n.local ? yi : mi)(n);
}
function vi() {}
function mn(t) {
  return t == null
    ? vi
    : function () {
        return this.querySelector(t);
      };
}
function xi(t) {
  typeof t != "function" && (t = mn(t));
  for (var n = this._groups, e = n.length, i = new Array(e), r = 0; r < e; ++r)
    for (
      var s = n[r], o = s.length, a = (i[r] = new Array(o)), c, u, l = 0;
      l < o;
      ++l
    )
      (c = s[l]) &&
        (u = t.call(c, c.__data__, l, s)) &&
        ("__data__" in c && (u.__data__ = c.__data__), (a[l] = u));
  return new o1(i, this._parents);
}
function wi(t) {
  return t == null ? [] : Array.isArray(t) ? t : Array.from(t);
}
function _i() {
  return [];
}
function u3(t) {
  return t == null
    ? _i
    : function () {
        return this.querySelectorAll(t);
      };
}
function bi(t) {
  return function () {
    return wi(t.apply(this, arguments));
  };
}
function ji(t) {
  typeof t == "function" ? (t = bi(t)) : (t = u3(t));
  for (var n = this._groups, e = n.length, i = [], r = [], s = 0; s < e; ++s)
    for (var o = n[s], a = o.length, c, u = 0; u < a; ++u)
      (c = o[u]) && (i.push(t.call(c, c.__data__, u, o)), r.push(c));
  return new o1(i, r);
}
function f3(t) {
  return function () {
    return this.matches(t);
  };
}
function h3(t) {
  return function (n) {
    return n.matches(t);
  };
}
var Ni = Array.prototype.find;
function Si(t) {
  return function () {
    return Ni.call(this.children, t);
  };
}
function Mi() {
  return this.firstElementChild;
}
function Ei(t) {
  return this.select(t == null ? Mi : Si(typeof t == "function" ? t : h3(t)));
}
var $i = Array.prototype.filter;
function ki() {
  return Array.from(this.children);
}
function Ci(t) {
  return function () {
    return $i.call(this.children, t);
  };
}
function Pi(t) {
  return this.selectAll(
    t == null ? ki : Ci(typeof t == "function" ? t : h3(t)),
  );
}
function zi(t) {
  typeof t != "function" && (t = f3(t));
  for (var n = this._groups, e = n.length, i = new Array(e), r = 0; r < e; ++r)
    for (var s = n[r], o = s.length, a = (i[r] = []), c, u = 0; u < o; ++u)
      (c = s[u]) && t.call(c, c.__data__, u, s) && a.push(c);
  return new o1(i, this._parents);
}
function p3(t) {
  return new Array(t.length);
}
function Ti() {
  return new o1(this._enter || this._groups.map(p3), this._parents);
}
function st(t, n) {
  ((this.ownerDocument = t.ownerDocument),
    (this.namespaceURI = t.namespaceURI),
    (this._next = null),
    (this._parent = t),
    (this.__data__ = n));
}
st.prototype = {
  constructor: st,
  appendChild: function (t) {
    return this._parent.insertBefore(t, this._next);
  },
  insertBefore: function (t, n) {
    return this._parent.insertBefore(t, n);
  },
  querySelector: function (t) {
    return this._parent.querySelector(t);
  },
  querySelectorAll: function (t) {
    return this._parent.querySelectorAll(t);
  },
};
function Ai(t) {
  return function () {
    return t;
  };
}
function Ri(t, n, e, i, r, s) {
  for (var o = 0, a, c = n.length, u = s.length; o < u; ++o)
    (a = n[o]) ? ((a.__data__ = s[o]), (i[o] = a)) : (e[o] = new st(t, s[o]));
  for (; o < c; ++o) (a = n[o]) && (r[o] = a);
}
function Ii(t, n, e, i, r, s, o) {
  var a,
    c,
    u = new Map(),
    l = n.length,
    h = s.length,
    f = new Array(l),
    d;
  for (a = 0; a < l; ++a)
    (c = n[a]) &&
      ((f[a] = d = o.call(c, c.__data__, a, n) + ""),
      u.has(d) ? (r[a] = c) : u.set(d, c));
  for (a = 0; a < h; ++a)
    ((d = o.call(t, s[a], a, s) + ""),
      (c = u.get(d))
        ? ((i[a] = c), (c.__data__ = s[a]), u.delete(d))
        : (e[a] = new st(t, s[a])));
  for (a = 0; a < l; ++a) (c = n[a]) && u.get(f[a]) === c && (r[a] = c);
}
function Di(t) {
  return t.__data__;
}
function Li(t, n) {
  if (!arguments.length) return Array.from(this, Di);
  var e = n ? Ii : Ri,
    i = this._parents,
    r = this._groups;
  typeof t != "function" && (t = Ai(t));
  for (
    var s = r.length,
      o = new Array(s),
      a = new Array(s),
      c = new Array(s),
      u = 0;
    u < s;
    ++u
  ) {
    var l = i[u],
      h = r[u],
      f = h.length,
      d = Fi(t.call(l, l && l.__data__, u, i)),
      y = d.length,
      w = (a[u] = new Array(y)),
      _ = (o[u] = new Array(y)),
      j = (c[u] = new Array(f));
    e(l, h, w, _, j, d, n);
    for (var $ = 0, C = 0, S, T; $ < y; ++$)
      if ((S = w[$])) {
        for ($ >= C && (C = $ + 1); !(T = _[C]) && ++C < y;);
        S._next = T || null;
      }
  }
  return ((o = new o1(o, i)), (o._enter = a), (o._exit = c), o);
}
function Fi(t) {
  return typeof t == "object" && "length" in t ? t : Array.from(t);
}
function Oi() {
  return new o1(this._exit || this._groups.map(p3), this._parents);
}
function Bi(t, n, e) {
  var i = this.enter(),
    r = this,
    s = this.exit();
  return (
    typeof t == "function"
      ? ((i = t(i)), i && (i = i.selection()))
      : (i = i.append(t + "")),
    n != null && ((r = n(r)), r && (r = r.selection())),
    e == null ? s.remove() : e(s),
    i && r ? i.merge(r).order() : r
  );
}
function Yi(t) {
  for (
    var n = t.selection ? t.selection() : t,
      e = this._groups,
      i = n._groups,
      r = e.length,
      s = i.length,
      o = Math.min(r, s),
      a = new Array(r),
      c = 0;
    c < o;
    ++c
  )
    for (
      var u = e[c], l = i[c], h = u.length, f = (a[c] = new Array(h)), d, y = 0;
      y < h;
      ++y
    )
      (d = u[y] || l[y]) && (f[y] = d);
  for (; c < r; ++c) a[c] = e[c];
  return new o1(a, this._parents);
}
function Vi() {
  for (var t = this._groups, n = -1, e = t.length; ++n < e;)
    for (var i = t[n], r = i.length - 1, s = i[r], o; --r >= 0;)
      (o = i[r]) &&
        (s &&
          o.compareDocumentPosition(s) ^ 4 &&
          s.parentNode.insertBefore(o, s),
        (s = o));
  return this;
}
function qi(t) {
  t || (t = Hi);
  function n(h, f) {
    return h && f ? t(h.__data__, f.__data__) : !h - !f;
  }
  for (
    var e = this._groups, i = e.length, r = new Array(i), s = 0;
    s < i;
    ++s
  ) {
    for (
      var o = e[s], a = o.length, c = (r[s] = new Array(a)), u, l = 0;
      l < a;
      ++l
    )
      (u = o[l]) && (c[l] = u);
    c.sort(n);
  }
  return new o1(r, this._parents).order();
}
function Hi(t, n) {
  return t < n ? -1 : t > n ? 1 : t >= n ? 0 : NaN;
}
function Xi() {
  var t = arguments[0];
  return ((arguments[0] = this), t.apply(null, arguments), this);
}
function Ui() {
  return Array.from(this);
}
function Zi() {
  for (var t = this._groups, n = 0, e = t.length; n < e; ++n)
    for (var i = t[n], r = 0, s = i.length; r < s; ++r) {
      var o = i[r];
      if (o) return o;
    }
  return null;
}
function Gi() {
  let t = 0;
  for (const n of this) ++t;
  return t;
}
function Wi() {
  return !this.node();
}
function Ki(t) {
  for (var n = this._groups, e = 0, i = n.length; e < i; ++e)
    for (var r = n[e], s = 0, o = r.length, a; s < o; ++s)
      (a = r[s]) && t.call(a, a.__data__, s, r);
  return this;
}
function Ji(t) {
  return function () {
    this.removeAttribute(t);
  };
}
function Qi(t) {
  return function () {
    this.removeAttributeNS(t.space, t.local);
  };
}
function tr(t, n) {
  return function () {
    this.setAttribute(t, n);
  };
}
function nr(t, n) {
  return function () {
    this.setAttributeNS(t.space, t.local, n);
  };
}
function er(t, n) {
  return function () {
    var e = n.apply(this, arguments);
    e == null ? this.removeAttribute(t) : this.setAttribute(t, e);
  };
}
function ir(t, n) {
  return function () {
    var e = n.apply(this, arguments);
    e == null
      ? this.removeAttributeNS(t.space, t.local)
      : this.setAttributeNS(t.space, t.local, e);
  };
}
function rr(t, n) {
  var e = dt(t);
  if (arguments.length < 2) {
    var i = this.node();
    return e.local ? i.getAttributeNS(e.space, e.local) : i.getAttribute(e);
  }
  return this.each(
    (n == null
      ? e.local
        ? Qi
        : Ji
      : typeof n == "function"
        ? e.local
          ? ir
          : er
        : e.local
          ? nr
          : tr)(e, n),
  );
}
function d3(t) {
  return (
    (t.ownerDocument && t.ownerDocument.defaultView) ||
    (t.document && t) ||
    t.defaultView
  );
}
function sr(t) {
  return function () {
    this.style.removeProperty(t);
  };
}
function or(t, n, e) {
  return function () {
    this.style.setProperty(t, n, e);
  };
}
function ar(t, n, e) {
  return function () {
    var i = n.apply(this, arguments);
    i == null ? this.style.removeProperty(t) : this.style.setProperty(t, i, e);
  };
}
function lr(t, n, e) {
  return arguments.length > 1
    ? this.each(
        (n == null ? sr : typeof n == "function" ? ar : or)(t, n, e ?? ""),
      )
    : s2(this.node(), t);
}
function s2(t, n) {
  return (
    t.style.getPropertyValue(n) ||
    d3(t).getComputedStyle(t, null).getPropertyValue(n)
  );
}
function cr(t) {
  return function () {
    delete this[t];
  };
}
function ur(t, n) {
  return function () {
    this[t] = n;
  };
}
function fr(t, n) {
  return function () {
    var e = n.apply(this, arguments);
    e == null ? delete this[t] : (this[t] = e);
  };
}
function hr(t, n) {
  return arguments.length > 1
    ? this.each((n == null ? cr : typeof n == "function" ? fr : ur)(t, n))
    : this.node()[t];
}
function g3(t) {
  return t.trim().split(/^|\s+/);
}
function yn(t) {
  return t.classList || new m3(t);
}
function m3(t) {
  ((this._node = t), (this._names = g3(t.getAttribute("class") || "")));
}
m3.prototype = {
  add: function (t) {
    var n = this._names.indexOf(t);
    n < 0 &&
      (this._names.push(t),
      this._node.setAttribute("class", this._names.join(" ")));
  },
  remove: function (t) {
    var n = this._names.indexOf(t);
    n >= 0 &&
      (this._names.splice(n, 1),
      this._node.setAttribute("class", this._names.join(" ")));
  },
  contains: function (t) {
    return this._names.indexOf(t) >= 0;
  },
};
function y3(t, n) {
  for (var e = yn(t), i = -1, r = n.length; ++i < r;) e.add(n[i]);
}
function v3(t, n) {
  for (var e = yn(t), i = -1, r = n.length; ++i < r;) e.remove(n[i]);
}
function pr(t) {
  return function () {
    y3(this, t);
  };
}
function dr(t) {
  return function () {
    v3(this, t);
  };
}
function gr(t, n) {
  return function () {
    (n.apply(this, arguments) ? y3 : v3)(this, t);
  };
}
function mr(t, n) {
  var e = g3(t + "");
  if (arguments.length < 2) {
    for (var i = yn(this.node()), r = -1, s = e.length; ++r < s;)
      if (!i.contains(e[r])) return !1;
    return !0;
  }
  return this.each((typeof n == "function" ? gr : n ? pr : dr)(e, n));
}
function yr() {
  this.textContent = "";
}
function vr(t) {
  return function () {
    this.textContent = t;
  };
}
function xr(t) {
  return function () {
    var n = t.apply(this, arguments);
    this.textContent = n ?? "";
  };
}
function wr(t) {
  return arguments.length
    ? this.each(t == null ? yr : (typeof t == "function" ? xr : vr)(t))
    : this.node().textContent;
}
function _r() {
  this.innerHTML = "";
}
function br(t) {
  return function () {
    this.innerHTML = t;
  };
}
function jr(t) {
  return function () {
    var n = t.apply(this, arguments);
    this.innerHTML = n ?? "";
  };
}
function Nr(t) {
  return arguments.length
    ? this.each(t == null ? _r : (typeof t == "function" ? jr : br)(t))
    : this.node().innerHTML;
}
function Sr() {
  this.nextSibling && this.parentNode.appendChild(this);
}
function Mr() {
  return this.each(Sr);
}
function Er() {
  this.previousSibling &&
    this.parentNode.insertBefore(this, this.parentNode.firstChild);
}
function $r() {
  return this.each(Er);
}
function kr(t) {
  var n = typeof t == "function" ? t : c3(t);
  return this.select(function () {
    return this.appendChild(n.apply(this, arguments));
  });
}
function Cr() {
  return null;
}
function Pr(t, n) {
  var e = typeof t == "function" ? t : c3(t),
    i = n == null ? Cr : typeof n == "function" ? n : mn(n);
  return this.select(function () {
    return this.insertBefore(
      e.apply(this, arguments),
      i.apply(this, arguments) || null,
    );
  });
}
function zr() {
  var t = this.parentNode;
  t && t.removeChild(this);
}
function Tr() {
  return this.each(zr);
}
function Ar() {
  var t = this.cloneNode(!1),
    n = this.parentNode;
  return n ? n.insertBefore(t, this.nextSibling) : t;
}
function Rr() {
  var t = this.cloneNode(!0),
    n = this.parentNode;
  return n ? n.insertBefore(t, this.nextSibling) : t;
}
function Ir(t) {
  return this.select(t ? Rr : Ar);
}
function Dr(t) {
  return arguments.length ? this.property("__data__", t) : this.node().__data__;
}
function Lr(t) {
  return function (n) {
    t.call(this, n, this.__data__);
  };
}
function Fr(t) {
  return t
    .trim()
    .split(/^|\s+/)
    .map(function (n) {
      var e = "",
        i = n.indexOf(".");
      return (
        i >= 0 && ((e = n.slice(i + 1)), (n = n.slice(0, i))),
        { type: n, name: e }
      );
    });
}
function Or(t) {
  return function () {
    var n = this.__on;
    if (n) {
      for (var e = 0, i = -1, r = n.length, s; e < r; ++e)
        ((s = n[e]),
          (!t.type || s.type === t.type) && s.name === t.name
            ? this.removeEventListener(s.type, s.listener, s.options)
            : (n[++i] = s));
      ++i ? (n.length = i) : delete this.__on;
    }
  };
}
function Br(t, n, e) {
  return function () {
    var i = this.__on,
      r,
      s = Lr(n);
    if (i) {
      for (var o = 0, a = i.length; o < a; ++o)
        if ((r = i[o]).type === t.type && r.name === t.name) {
          (this.removeEventListener(r.type, r.listener, r.options),
            this.addEventListener(r.type, (r.listener = s), (r.options = e)),
            (r.value = n));
          return;
        }
    }
    (this.addEventListener(t.type, s, e),
      (r = { type: t.type, name: t.name, value: n, listener: s, options: e }),
      i ? i.push(r) : (this.__on = [r]));
  };
}
function Yr(t, n, e) {
  var i = Fr(t + ""),
    r,
    s = i.length,
    o;
  if (arguments.length < 2) {
    var a = this.node().__on;
    if (a) {
      for (var c = 0, u = a.length, l; c < u; ++c)
        for (r = 0, l = a[c]; r < s; ++r)
          if ((o = i[r]).type === l.type && o.name === l.name) return l.value;
    }
    return;
  }
  for (a = n ? Br : Or, r = 0; r < s; ++r) this.each(a(i[r], n, e));
  return this;
}
function x3(t, n, e) {
  var i = d3(t),
    r = i.CustomEvent;
  (typeof r == "function"
    ? (r = new r(n, e))
    : ((r = i.document.createEvent("Event")),
      e
        ? (r.initEvent(n, e.bubbles, e.cancelable), (r.detail = e.detail))
        : r.initEvent(n, !1, !1)),
    t.dispatchEvent(r));
}
function Vr(t, n) {
  return function () {
    return x3(this, t, n);
  };
}
function qr(t, n) {
  return function () {
    return x3(this, t, n.apply(this, arguments));
  };
}
function Hr(t, n) {
  return this.each((typeof n == "function" ? qr : Vr)(t, n));
}
function* Xr() {
  for (var t = this._groups, n = 0, e = t.length; n < e; ++n)
    for (var i = t[n], r = 0, s = i.length, o; r < s; ++r)
      (o = i[r]) && (yield o);
}
var w3 = [null];
function o1(t, n) {
  ((this._groups = t), (this._parents = n));
}
function z2() {
  return new o1([[document.documentElement]], w3);
}
function Ur() {
  return this;
}
o1.prototype = z2.prototype = {
  constructor: o1,
  select: xi,
  selectAll: ji,
  selectChild: Ei,
  selectChildren: Pi,
  filter: zi,
  data: Li,
  enter: Ti,
  exit: Oi,
  join: Bi,
  merge: Yi,
  selection: Ur,
  order: Vi,
  sort: qi,
  call: Xi,
  nodes: Ui,
  node: Zi,
  size: Gi,
  empty: Wi,
  each: Ki,
  attr: rr,
  style: lr,
  property: hr,
  classed: mr,
  text: wr,
  html: Nr,
  raise: Mr,
  lower: $r,
  append: kr,
  insert: Pr,
  remove: Tr,
  clone: Ir,
  datum: Dr,
  on: Yr,
  dispatch: Hr,
  [Symbol.iterator]: Xr,
};
function g1(t) {
  return typeof t == "string"
    ? new o1([[document.querySelector(t)]], [document.documentElement])
    : new o1([[t]], w3);
}
var Zr = 0;
function fe() {
  this._ = "@" + (++Zr).toString(36);
}
fe.prototype = {
  constructor: fe,
  get: function (t) {
    for (var n = this._; !(n in t);) if (!(t = t.parentNode)) return;
    return t[n];
  },
  set: function (t, n) {
    return (t[this._] = n);
  },
  remove: function (t) {
    return this._ in t && delete t[this._];
  },
  toString: function () {
    return this._;
  },
};
function Gr(t) {
  let n;
  for (; (n = t.sourceEvent);) t = n;
  return t;
}
function F1(t, n) {
  if (((t = Gr(t)), n === void 0 && (n = t.currentTarget), n)) {
    var e = n.ownerSVGElement || n;
    if (e.createSVGPoint) {
      var i = e.createSVGPoint();
      return (
        (i.x = t.clientX),
        (i.y = t.clientY),
        (i = i.matrixTransform(n.getScreenCTM().inverse())),
        [i.x, i.y]
      );
    }
    if (n.getBoundingClientRect) {
      var r = n.getBoundingClientRect();
      return [
        t.clientX - r.left - n.clientLeft,
        t.clientY - r.top - n.clientTop,
      ];
    }
  }
  return [t.pageX, t.pageY];
}
var Wr = { value: () => {} };
function vn() {
  for (var t = 0, n = arguments.length, e = {}, i; t < n; ++t) {
    if (!(i = arguments[t] + "") || i in e || /[\s.]/.test(i))
      throw new Error("illegal type: " + i);
    e[i] = [];
  }
  return new U2(e);
}
function U2(t) {
  this._ = t;
}
function Kr(t, n) {
  return t
    .trim()
    .split(/^|\s+/)
    .map(function (e) {
      var i = "",
        r = e.indexOf(".");
      if (
        (r >= 0 && ((i = e.slice(r + 1)), (e = e.slice(0, r))),
        e && !n.hasOwnProperty(e))
      )
        throw new Error("unknown type: " + e);
      return { type: e, name: i };
    });
}
U2.prototype = vn.prototype = {
  constructor: U2,
  on: function (t, n) {
    var e = this._,
      i = Kr(t + "", e),
      r,
      s = -1,
      o = i.length;
    if (arguments.length < 2) {
      for (; ++s < o;)
        if ((r = (t = i[s]).type) && (r = Jr(e[r], t.name))) return r;
      return;
    }
    if (n != null && typeof n != "function")
      throw new Error("invalid callback: " + n);
    for (; ++s < o;)
      if ((r = (t = i[s]).type)) e[r] = he(e[r], t.name, n);
      else if (n == null) for (r in e) e[r] = he(e[r], t.name, null);
    return this;
  },
  copy: function () {
    var t = {},
      n = this._;
    for (var e in n) t[e] = n[e].slice();
    return new U2(t);
  },
  call: function (t, n) {
    if ((r = arguments.length - 2) > 0)
      for (var e = new Array(r), i = 0, r, s; i < r; ++i)
        e[i] = arguments[i + 2];
    if (!this._.hasOwnProperty(t)) throw new Error("unknown type: " + t);
    for (s = this._[t], i = 0, r = s.length; i < r; ++i) s[i].value.apply(n, e);
  },
  apply: function (t, n, e) {
    if (!this._.hasOwnProperty(t)) throw new Error("unknown type: " + t);
    for (var i = this._[t], r = 0, s = i.length; r < s; ++r)
      i[r].value.apply(n, e);
  },
};
function Jr(t, n) {
  for (var e = 0, i = t.length, r; e < i; ++e)
    if ((r = t[e]).name === n) return r.value;
}
function he(t, n, e) {
  for (var i = 0, r = t.length; i < r; ++i)
    if (t[i].name === n) {
      ((t[i] = Wr), (t = t.slice(0, i).concat(t.slice(i + 1))));
      break;
    }
  return (e != null && t.push({ name: n, value: e }), t);
}
const en = { capture: !0, passive: !1 };
function rn(t) {
  (t.preventDefault(), t.stopImmediatePropagation());
}
function Qr(t) {
  var n = t.document.documentElement,
    e = g1(t).on("dragstart.drag", rn, en);
  "onselectstart" in n
    ? e.on("selectstart.drag", rn, en)
    : ((n.__noselect = n.style.MozUserSelect),
      (n.style.MozUserSelect = "none"));
}
function t0(t, n) {
  var e = t.document.documentElement,
    i = g1(t).on("dragstart.drag", null);
  (n &&
    (i.on("click.drag", rn, en),
    setTimeout(function () {
      i.on("click.drag", null);
    }, 0)),
    "onselectstart" in e
      ? i.on("selectstart.drag", null)
      : ((e.style.MozUserSelect = e.__noselect), delete e.__noselect));
}
function c2(t, n, e) {
  ((t.prototype = n.prototype = e), (e.constructor = t));
}
function T2(t, n) {
  var e = Object.create(t.prototype);
  for (var i in n) e[i] = n[i];
  return e;
}
function L1() {}
var U1 = 0.7,
  o2 = 1 / U1,
  Q1 = "\\s*([+-]?\\d+)\\s*",
  $2 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
  j1 = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
  n0 = /^#([0-9a-f]{3,8})$/,
  e0 = new RegExp(`^rgb\\(${Q1},${Q1},${Q1}\\)$`),
  i0 = new RegExp(`^rgb\\(${j1},${j1},${j1}\\)$`),
  r0 = new RegExp(`^rgba\\(${Q1},${Q1},${Q1},${$2}\\)$`),
  s0 = new RegExp(`^rgba\\(${j1},${j1},${j1},${$2}\\)$`),
  o0 = new RegExp(`^hsl\\(${$2},${j1},${j1}\\)$`),
  a0 = new RegExp(`^hsla\\(${$2},${j1},${j1},${$2}\\)$`),
  pe = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  };
c2(L1, k2, {
  copy(t) {
    return Object.assign(new this.constructor(), this, t);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: de,
  formatHex: de,
  formatHex8: l0,
  formatHsl: c0,
  formatRgb: ge,
  toString: ge,
});
function de() {
  return this.rgb().formatHex();
}
function l0() {
  return this.rgb().formatHex8();
}
function c0() {
  return _3(this).formatHsl();
}
function ge() {
  return this.rgb().formatRgb();
}
function k2(t) {
  var n, e;
  return (
    (t = (t + "").trim().toLowerCase()),
    (n = n0.exec(t))
      ? ((e = n[1].length),
        (n = parseInt(n[1], 16)),
        e === 6
          ? me(n)
          : e === 3
            ? new n1(
                ((n >> 8) & 15) | ((n >> 4) & 240),
                ((n >> 4) & 15) | (n & 240),
                ((n & 15) << 4) | (n & 15),
                1,
              )
            : e === 8
              ? O2(
                  (n >> 24) & 255,
                  (n >> 16) & 255,
                  (n >> 8) & 255,
                  (n & 255) / 255,
                )
              : e === 4
                ? O2(
                    ((n >> 12) & 15) | ((n >> 8) & 240),
                    ((n >> 8) & 15) | ((n >> 4) & 240),
                    ((n >> 4) & 15) | (n & 240),
                    (((n & 15) << 4) | (n & 15)) / 255,
                  )
                : null)
      : (n = e0.exec(t))
        ? new n1(n[1], n[2], n[3], 1)
        : (n = i0.exec(t))
          ? new n1(
              (n[1] * 255) / 100,
              (n[2] * 255) / 100,
              (n[3] * 255) / 100,
              1,
            )
          : (n = r0.exec(t))
            ? O2(n[1], n[2], n[3], n[4])
            : (n = s0.exec(t))
              ? O2(
                  (n[1] * 255) / 100,
                  (n[2] * 255) / 100,
                  (n[3] * 255) / 100,
                  n[4],
                )
              : (n = o0.exec(t))
                ? xe(n[1], n[2] / 100, n[3] / 100, 1)
                : (n = a0.exec(t))
                  ? xe(n[1], n[2] / 100, n[3] / 100, n[4])
                  : pe.hasOwnProperty(t)
                    ? me(pe[t])
                    : t === "transparent"
                      ? new n1(NaN, NaN, NaN, 0)
                      : null
  );
}
function me(t) {
  return new n1((t >> 16) & 255, (t >> 8) & 255, t & 255, 1);
}
function O2(t, n, e, i) {
  return (i <= 0 && (t = n = e = NaN), new n1(t, n, e, i));
}
function xn(t) {
  return (
    t instanceof L1 || (t = k2(t)),
    t ? ((t = t.rgb()), new n1(t.r, t.g, t.b, t.opacity)) : new n1()
  );
}
function sn(t, n, e, i) {
  return arguments.length === 1 ? xn(t) : new n1(t, n, e, i ?? 1);
}
function n1(t, n, e, i) {
  ((this.r = +t), (this.g = +n), (this.b = +e), (this.opacity = +i));
}
c2(
  n1,
  sn,
  T2(L1, {
    brighter(t) {
      return (
        (t = t == null ? o2 : Math.pow(o2, t)),
        new n1(this.r * t, this.g * t, this.b * t, this.opacity)
      );
    },
    darker(t) {
      return (
        (t = t == null ? U1 : Math.pow(U1, t)),
        new n1(this.r * t, this.g * t, this.b * t, this.opacity)
      );
    },
    rgb() {
      return this;
    },
    clamp() {
      return new n1(Y1(this.r), Y1(this.g), Y1(this.b), ot(this.opacity));
    },
    displayable() {
      return (
        -0.5 <= this.r &&
        this.r < 255.5 &&
        -0.5 <= this.g &&
        this.g < 255.5 &&
        -0.5 <= this.b &&
        this.b < 255.5 &&
        0 <= this.opacity &&
        this.opacity <= 1
      );
    },
    hex: ye,
    formatHex: ye,
    formatHex8: u0,
    formatRgb: ve,
    toString: ve,
  }),
);
function ye() {
  return `#${B1(this.r)}${B1(this.g)}${B1(this.b)}`;
}
function u0() {
  return `#${B1(this.r)}${B1(this.g)}${B1(this.b)}${B1((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function ve() {
  const t = ot(this.opacity);
  return `${t === 1 ? "rgb(" : "rgba("}${Y1(this.r)}, ${Y1(this.g)}, ${Y1(this.b)}${t === 1 ? ")" : `, ${t})`}`;
}
function ot(t) {
  return isNaN(t) ? 1 : Math.max(0, Math.min(1, t));
}
function Y1(t) {
  return Math.max(0, Math.min(255, Math.round(t) || 0));
}
function B1(t) {
  return ((t = Y1(t)), (t < 16 ? "0" : "") + t.toString(16));
}
function xe(t, n, e, i) {
  return (
    i <= 0
      ? (t = n = e = NaN)
      : e <= 0 || e >= 1
        ? (t = n = NaN)
        : n <= 0 && (t = NaN),
    new m1(t, n, e, i)
  );
}
function _3(t) {
  if (t instanceof m1) return new m1(t.h, t.s, t.l, t.opacity);
  if ((t instanceof L1 || (t = k2(t)), !t)) return new m1();
  if (t instanceof m1) return t;
  t = t.rgb();
  var n = t.r / 255,
    e = t.g / 255,
    i = t.b / 255,
    r = Math.min(n, e, i),
    s = Math.max(n, e, i),
    o = NaN,
    a = s - r,
    c = (s + r) / 2;
  return (
    a
      ? (n === s
          ? (o = (e - i) / a + (e < i) * 6)
          : e === s
            ? (o = (i - n) / a + 2)
            : (o = (n - e) / a + 4),
        (a /= c < 0.5 ? s + r : 2 - s - r),
        (o *= 60))
      : (a = c > 0 && c < 1 ? 0 : o),
    new m1(o, a, c, t.opacity)
  );
}
function f0(t, n, e, i) {
  return arguments.length === 1 ? _3(t) : new m1(t, n, e, i ?? 1);
}
function m1(t, n, e, i) {
  ((this.h = +t), (this.s = +n), (this.l = +e), (this.opacity = +i));
}
c2(
  m1,
  f0,
  T2(L1, {
    brighter(t) {
      return (
        (t = t == null ? o2 : Math.pow(o2, t)),
        new m1(this.h, this.s, this.l * t, this.opacity)
      );
    },
    darker(t) {
      return (
        (t = t == null ? U1 : Math.pow(U1, t)),
        new m1(this.h, this.s, this.l * t, this.opacity)
      );
    },
    rgb() {
      var t = (this.h % 360) + (this.h < 0) * 360,
        n = isNaN(t) || isNaN(this.s) ? 0 : this.s,
        e = this.l,
        i = e + (e < 0.5 ? e : 1 - e) * n,
        r = 2 * e - i;
      return new n1(
        Mt(t >= 240 ? t - 240 : t + 120, r, i),
        Mt(t, r, i),
        Mt(t < 120 ? t + 240 : t - 120, r, i),
        this.opacity,
      );
    },
    clamp() {
      return new m1(we(this.h), B2(this.s), B2(this.l), ot(this.opacity));
    },
    displayable() {
      return (
        ((0 <= this.s && this.s <= 1) || isNaN(this.s)) &&
        0 <= this.l &&
        this.l <= 1 &&
        0 <= this.opacity &&
        this.opacity <= 1
      );
    },
    formatHsl() {
      const t = ot(this.opacity);
      return `${t === 1 ? "hsl(" : "hsla("}${we(this.h)}, ${B2(this.s) * 100}%, ${B2(this.l) * 100}%${t === 1 ? ")" : `, ${t})`}`;
    },
  }),
);
function we(t) {
  return ((t = (t || 0) % 360), t < 0 ? t + 360 : t);
}
function B2(t) {
  return Math.max(0, Math.min(1, t || 0));
}
function Mt(t, n, e) {
  return (
    (t < 60
      ? n + ((e - n) * t) / 60
      : t < 180
        ? e
        : t < 240
          ? n + ((e - n) * (240 - t)) / 60
          : n) * 255
  );
}
const b3 = Math.PI / 180,
  j3 = 180 / Math.PI,
  at = 18,
  N3 = 0.96422,
  S3 = 1,
  M3 = 0.82521,
  E3 = 4 / 29,
  t2 = 6 / 29,
  $3 = 3 * t2 * t2,
  h0 = t2 * t2 * t2;
function k3(t) {
  if (t instanceof N1) return new N1(t.l, t.a, t.b, t.opacity);
  if (t instanceof C1) return C3(t);
  t instanceof n1 || (t = xn(t));
  var n = Ct(t.r),
    e = Ct(t.g),
    i = Ct(t.b),
    r = Et((0.2225045 * n + 0.7168786 * e + 0.0606169 * i) / S3),
    s,
    o;
  return (
    n === e && e === i
      ? (s = o = r)
      : ((s = Et((0.4360747 * n + 0.3850649 * e + 0.1430804 * i) / N3)),
        (o = Et((0.0139322 * n + 0.0971045 * e + 0.7141733 * i) / M3))),
    new N1(116 * r - 16, 500 * (s - r), 200 * (r - o), t.opacity)
  );
}
function p0(t, n, e, i) {
  return arguments.length === 1 ? k3(t) : new N1(t, n, e, i ?? 1);
}
function N1(t, n, e, i) {
  ((this.l = +t), (this.a = +n), (this.b = +e), (this.opacity = +i));
}
c2(
  N1,
  p0,
  T2(L1, {
    brighter(t) {
      return new N1(this.l + at * (t ?? 1), this.a, this.b, this.opacity);
    },
    darker(t) {
      return new N1(this.l - at * (t ?? 1), this.a, this.b, this.opacity);
    },
    rgb() {
      var t = (this.l + 16) / 116,
        n = isNaN(this.a) ? t : t + this.a / 500,
        e = isNaN(this.b) ? t : t - this.b / 200;
      return (
        (n = N3 * $t(n)),
        (t = S3 * $t(t)),
        (e = M3 * $t(e)),
        new n1(
          kt(3.1338561 * n - 1.6168667 * t - 0.4906146 * e),
          kt(-0.9787684 * n + 1.9161415 * t + 0.033454 * e),
          kt(0.0719453 * n - 0.2289914 * t + 1.4052427 * e),
          this.opacity,
        )
      );
    },
  }),
);
function Et(t) {
  return t > h0 ? Math.pow(t, 1 / 3) : t / $3 + E3;
}
function $t(t) {
  return t > t2 ? t * t * t : $3 * (t - E3);
}
function kt(t) {
  return (
    255 * (t <= 0.0031308 ? 12.92 * t : 1.055 * Math.pow(t, 1 / 2.4) - 0.055)
  );
}
function Ct(t) {
  return (t /= 255) <= 0.04045 ? t / 12.92 : Math.pow((t + 0.055) / 1.055, 2.4);
}
function d0(t) {
  if (t instanceof C1) return new C1(t.h, t.c, t.l, t.opacity);
  if ((t instanceof N1 || (t = k3(t)), t.a === 0 && t.b === 0))
    return new C1(NaN, 0 < t.l && t.l < 100 ? 0 : NaN, t.l, t.opacity);
  var n = Math.atan2(t.b, t.a) * j3;
  return new C1(
    n < 0 ? n + 360 : n,
    Math.sqrt(t.a * t.a + t.b * t.b),
    t.l,
    t.opacity,
  );
}
function g0(t, n, e, i) {
  return arguments.length === 1 ? d0(t) : new C1(t, n, e, i ?? 1);
}
function C1(t, n, e, i) {
  ((this.h = +t), (this.c = +n), (this.l = +e), (this.opacity = +i));
}
function C3(t) {
  if (isNaN(t.h)) return new N1(t.l, 0, 0, t.opacity);
  var n = t.h * b3;
  return new N1(t.l, Math.cos(n) * t.c, Math.sin(n) * t.c, t.opacity);
}
c2(
  C1,
  g0,
  T2(L1, {
    brighter(t) {
      return new C1(this.h, this.c, this.l + at * (t ?? 1), this.opacity);
    },
    darker(t) {
      return new C1(this.h, this.c, this.l - at * (t ?? 1), this.opacity);
    },
    rgb() {
      return C3(this).rgb();
    },
  }),
);
var P3 = -0.14861,
  wn = 1.78277,
  _n = -0.29227,
  gt = -0.90649,
  C2 = 1.97294,
  _e = C2 * gt,
  be = C2 * wn,
  je = wn * _n - gt * P3;
function m0(t) {
  if (t instanceof V1) return new V1(t.h, t.s, t.l, t.opacity);
  t instanceof n1 || (t = xn(t));
  var n = t.r / 255,
    e = t.g / 255,
    i = t.b / 255,
    r = (je * i + _e * n - be * e) / (je + _e - be),
    s = i - r,
    o = (C2 * (e - r) - _n * s) / gt,
    a = Math.sqrt(o * o + s * s) / (C2 * r * (1 - r)),
    c = a ? Math.atan2(o, s) * j3 - 120 : NaN;
  return new V1(c < 0 ? c + 360 : c, a, r, t.opacity);
}
function on(t, n, e, i) {
  return arguments.length === 1 ? m0(t) : new V1(t, n, e, i ?? 1);
}
function V1(t, n, e, i) {
  ((this.h = +t), (this.s = +n), (this.l = +e), (this.opacity = +i));
}
c2(
  V1,
  on,
  T2(L1, {
    brighter(t) {
      return (
        (t = t == null ? o2 : Math.pow(o2, t)),
        new V1(this.h, this.s, this.l * t, this.opacity)
      );
    },
    darker(t) {
      return (
        (t = t == null ? U1 : Math.pow(U1, t)),
        new V1(this.h, this.s, this.l * t, this.opacity)
      );
    },
    rgb() {
      var t = isNaN(this.h) ? 0 : (this.h + 120) * b3,
        n = +this.l,
        e = isNaN(this.s) ? 0 : this.s * n * (1 - n),
        i = Math.cos(t),
        r = Math.sin(t);
      return new n1(
        255 * (n + e * (P3 * i + wn * r)),
        255 * (n + e * (_n * i + gt * r)),
        255 * (n + e * (C2 * i)),
        this.opacity,
      );
    },
  }),
);
var bn = (t) => () => t;
function z3(t, n) {
  return function (e) {
    return t + e * n;
  };
}
function y0(t, n, e) {
  return (
    (t = Math.pow(t, e)),
    (n = Math.pow(n, e) - t),
    (e = 1 / e),
    function (i) {
      return Math.pow(t + i * n, e);
    }
  );
}
function v0(t, n) {
  var e = n - t;
  return e
    ? z3(t, e > 180 || e < -180 ? e - 360 * Math.round(e / 360) : e)
    : bn(isNaN(t) ? n : t);
}
function x0(t) {
  return (t = +t) == 1
    ? n2
    : function (n, e) {
        return e - n ? y0(n, e, t) : bn(isNaN(n) ? e : n);
      };
}
function n2(t, n) {
  var e = n - t;
  return e ? z3(t, e) : bn(isNaN(t) ? n : t);
}
var Ne = (function t(n) {
  var e = x0(n);
  function i(r, s) {
    var o = e((r = sn(r)).r, (s = sn(s)).r),
      a = e(r.g, s.g),
      c = e(r.b, s.b),
      u = n2(r.opacity, s.opacity);
    return function (l) {
      return (
        (r.r = o(l)),
        (r.g = a(l)),
        (r.b = c(l)),
        (r.opacity = u(l)),
        r + ""
      );
    };
  }
  return ((i.gamma = t), i);
})(1);
function I1(t, n) {
  return (
    (t = +t),
    (n = +n),
    function (e) {
      return t * (1 - e) + n * e;
    }
  );
}
var an = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
  Pt = new RegExp(an.source, "g");
function w0(t) {
  return function () {
    return t;
  };
}
function _0(t) {
  return function (n) {
    return t(n) + "";
  };
}
function b0(t, n) {
  var e = (an.lastIndex = Pt.lastIndex = 0),
    i,
    r,
    s,
    o = -1,
    a = [],
    c = [];
  for (t = t + "", n = n + ""; (i = an.exec(t)) && (r = Pt.exec(n));)
    ((s = r.index) > e &&
      ((s = n.slice(e, s)), a[o] ? (a[o] += s) : (a[++o] = s)),
      (i = i[0]) === (r = r[0])
        ? a[o]
          ? (a[o] += r)
          : (a[++o] = r)
        : ((a[++o] = null), c.push({ i: o, x: I1(i, r) })),
      (e = Pt.lastIndex));
  return (
    e < n.length && ((s = n.slice(e)), a[o] ? (a[o] += s) : (a[++o] = s)),
    a.length < 2
      ? c[0]
        ? _0(c[0].x)
        : w0(n)
      : ((n = c.length),
        function (u) {
          for (var l = 0, h; l < n; ++l) a[(h = c[l]).i] = h.x(u);
          return a.join("");
        })
  );
}
var Se = 180 / Math.PI,
  ln = {
    translateX: 0,
    translateY: 0,
    rotate: 0,
    skewX: 0,
    scaleX: 1,
    scaleY: 1,
  };
function T3(t, n, e, i, r, s) {
  var o, a, c;
  return (
    (o = Math.sqrt(t * t + n * n)) && ((t /= o), (n /= o)),
    (c = t * e + n * i) && ((e -= t * c), (i -= n * c)),
    (a = Math.sqrt(e * e + i * i)) && ((e /= a), (i /= a), (c /= a)),
    t * i < n * e && ((t = -t), (n = -n), (c = -c), (o = -o)),
    {
      translateX: r,
      translateY: s,
      rotate: Math.atan2(n, t) * Se,
      skewX: Math.atan(c) * Se,
      scaleX: o,
      scaleY: a,
    }
  );
}
var Y2;
function j0(t) {
  const n = new (typeof DOMMatrix == "function" ? DOMMatrix : WebKitCSSMatrix)(
    t + "",
  );
  return n.isIdentity ? ln : T3(n.a, n.b, n.c, n.d, n.e, n.f);
}
function N0(t) {
  return t == null ||
    (Y2 || (Y2 = document.createElementNS("http://www.w3.org/2000/svg", "g")),
    Y2.setAttribute("transform", t),
    !(t = Y2.transform.baseVal.consolidate()))
    ? ln
    : ((t = t.matrix), T3(t.a, t.b, t.c, t.d, t.e, t.f));
}
function A3(t, n, e, i) {
  function r(u) {
    return u.length ? u.pop() + " " : "";
  }
  function s(u, l, h, f, d, y) {
    if (u !== h || l !== f) {
      var w = d.push("translate(", null, n, null, e);
      y.push({ i: w - 4, x: I1(u, h) }, { i: w - 2, x: I1(l, f) });
    } else (h || f) && d.push("translate(" + h + n + f + e);
  }
  function o(u, l, h, f) {
    u !== l
      ? (u - l > 180 ? (l += 360) : l - u > 180 && (u += 360),
        f.push({ i: h.push(r(h) + "rotate(", null, i) - 2, x: I1(u, l) }))
      : l && h.push(r(h) + "rotate(" + l + i);
  }
  function a(u, l, h, f) {
    u !== l
      ? f.push({ i: h.push(r(h) + "skewX(", null, i) - 2, x: I1(u, l) })
      : l && h.push(r(h) + "skewX(" + l + i);
  }
  function c(u, l, h, f, d, y) {
    if (u !== h || l !== f) {
      var w = d.push(r(d) + "scale(", null, ",", null, ")");
      y.push({ i: w - 4, x: I1(u, h) }, { i: w - 2, x: I1(l, f) });
    } else (h !== 1 || f !== 1) && d.push(r(d) + "scale(" + h + "," + f + ")");
  }
  return function (u, l) {
    var h = [],
      f = [];
    return (
      (u = t(u)),
      (l = t(l)),
      s(u.translateX, u.translateY, l.translateX, l.translateY, h, f),
      o(u.rotate, l.rotate, h, f),
      a(u.skewX, l.skewX, h, f),
      c(u.scaleX, u.scaleY, l.scaleX, l.scaleY, h, f),
      (u = l = null),
      function (d) {
        for (var y = -1, w = f.length, _; ++y < w;) h[(_ = f[y]).i] = _.x(d);
        return h.join("");
      }
    );
  };
}
var S0 = A3(j0, "px, ", "px)", "deg)"),
  M0 = A3(N0, ", ", ")", ")"),
  E0 = 1e-12;
function Me(t) {
  return ((t = Math.exp(t)) + 1 / t) / 2;
}
function $0(t) {
  return ((t = Math.exp(t)) - 1 / t) / 2;
}
function k0(t) {
  return ((t = Math.exp(2 * t)) - 1) / (t + 1);
}
var C0 = (function t(n, e, i) {
  function r(s, o) {
    var a = s[0],
      c = s[1],
      u = s[2],
      l = o[0],
      h = o[1],
      f = o[2],
      d = l - a,
      y = h - c,
      w = d * d + y * y,
      _,
      j;
    if (w < E0)
      ((j = Math.log(f / u) / n),
        (_ = function (L) {
          return [a + L * d, c + L * y, u * Math.exp(n * L * j)];
        }));
    else {
      var $ = Math.sqrt(w),
        C = (f * f - u * u + i * w) / (2 * u * e * $),
        S = (f * f - u * u - i * w) / (2 * f * e * $),
        T = Math.log(Math.sqrt(C * C + 1) - C),
        P = Math.log(Math.sqrt(S * S + 1) - S);
      ((j = (P - T) / n),
        (_ = function (L) {
          var R = L * j,
            F = Me(T),
            B = (u / (e * $)) * (F * k0(n * R + T) - $0(T));
          return [a + B * d, c + B * y, (u * F) / Me(n * R + T)];
        }));
    }
    return ((_.duration = (Math.abs(j) * 1e3 * n) / Math.SQRT2), _);
  }
  return (
    (r.rho = function (s) {
      var o = Math.max(0.001, +s),
        a = o * o,
        c = a * a;
      return t(o, a, c);
    }),
    r
  );
})(Math.SQRT2, 2, 4);
function R3(t) {
  return (function n(e) {
    e = +e;
    function i(r, s) {
      var o = t((r = on(r)).h, (s = on(s)).h),
        a = n2(r.s, s.s),
        c = n2(r.l, s.l),
        u = n2(r.opacity, s.opacity);
      return function (l) {
        return (
          (r.h = o(l)),
          (r.s = a(l)),
          (r.l = c(Math.pow(l, e))),
          (r.opacity = u(l)),
          r + ""
        );
      };
    }
    return ((i.gamma = n), i);
  })(1);
}
R3(v0);
R3(n2);
var a2 = 0,
  b2 = 0,
  g2 = 0,
  I3 = 1e3,
  lt,
  j2,
  ct = 0,
  Z1 = 0,
  mt = 0,
  P2 = typeof performance == "object" && performance.now ? performance : Date,
  D3 =
    typeof window == "object" && window.requestAnimationFrame
      ? window.requestAnimationFrame.bind(window)
      : function (t) {
          setTimeout(t, 17);
        };
function jn() {
  return Z1 || (D3(P0), (Z1 = P2.now() + mt));
}
function P0() {
  Z1 = 0;
}
function ut() {
  this._call = this._time = this._next = null;
}
ut.prototype = L3.prototype = {
  constructor: ut,
  restart: function (t, n, e) {
    if (typeof t != "function")
      throw new TypeError("callback is not a function");
    ((e = (e == null ? jn() : +e) + (n == null ? 0 : +n)),
      !this._next &&
        j2 !== this &&
        (j2 ? (j2._next = this) : (lt = this), (j2 = this)),
      (this._call = t),
      (this._time = e),
      cn());
  },
  stop: function () {
    this._call && ((this._call = null), (this._time = 1 / 0), cn());
  },
};
function L3(t, n, e) {
  var i = new ut();
  return (i.restart(t, n, e), i);
}
function z0() {
  (jn(), ++a2);
  for (var t = lt, n; t;)
    ((n = Z1 - t._time) >= 0 && t._call.call(void 0, n), (t = t._next));
  --a2;
}
function Ee() {
  ((Z1 = (ct = P2.now()) + mt), (a2 = b2 = 0));
  try {
    z0();
  } finally {
    ((a2 = 0), A0(), (Z1 = 0));
  }
}
function T0() {
  var t = P2.now(),
    n = t - ct;
  n > I3 && ((mt -= n), (ct = t));
}
function A0() {
  for (var t, n = lt, e, i = 1 / 0; n;)
    n._call
      ? (i > n._time && (i = n._time), (t = n), (n = n._next))
      : ((e = n._next), (n._next = null), (n = t ? (t._next = e) : (lt = e)));
  ((j2 = t), cn(i));
}
function cn(t) {
  if (!a2) {
    b2 && (b2 = clearTimeout(b2));
    var n = t - Z1;
    n > 24
      ? (t < 1 / 0 && (b2 = setTimeout(Ee, Math.ceil(t - P2.now() - mt) + 1)),
        g2 && (g2 = clearInterval(g2)))
      : (g2 || ((ct = P2.now()), (g2 = setInterval(T0, I3))), (a2 = 1), D3(Ee));
  }
}
function $e(t, n, e) {
  var i = new ut();
  return (
    (n = n == null ? 0 : +n),
    i.restart(
      (r) => {
        (i.stop(), t(r + n));
      },
      n,
      e,
    ),
    i
  );
}
function R0(t) {
  return ((t *= 2) <= 1 ? t * t * t : (t -= 2) * t * t + 2) / 2;
}
var Nn = 3;
(function t(n) {
  n = +n;
  function e(i) {
    return Math.pow(i, n);
  }
  return ((e.exponent = t), e);
})(Nn);
(function t(n) {
  n = +n;
  function e(i) {
    return 1 - Math.pow(1 - i, n);
  }
  return ((e.exponent = t), e);
})(Nn);
(function t(n) {
  n = +n;
  function e(i) {
    return ((i *= 2) <= 1 ? Math.pow(i, n) : 2 - Math.pow(2 - i, n)) / 2;
  }
  return ((e.exponent = t), e);
})(Nn);
function ft(t) {
  return (Math.pow(2, -10 * t) - 0.0009765625) * 1.0009775171065494;
}
var Sn = 1.70158;
(function t(n) {
  n = +n;
  function e(i) {
    return (i = +i) * i * (n * (i - 1) + i);
  }
  return ((e.overshoot = t), e);
})(Sn);
(function t(n) {
  n = +n;
  function e(i) {
    return --i * i * ((i + 1) * n + i) + 1;
  }
  return ((e.overshoot = t), e);
})(Sn);
(function t(n) {
  n = +n;
  function e(i) {
    return (
      ((i *= 2) < 1
        ? i * i * ((n + 1) * i - n)
        : (i -= 2) * i * ((n + 1) * i + n) + 2) / 2
    );
  }
  return ((e.overshoot = t), e);
})(Sn);
var l2 = 2 * Math.PI,
  Mn = 1,
  En = 0.3;
(function t(n, e) {
  var i = Math.asin(1 / (n = Math.max(1, n))) * (e /= l2);
  function r(s) {
    return n * ft(-(--s)) * Math.sin((i - s) / e);
  }
  return (
    (r.amplitude = function (s) {
      return t(s, e * l2);
    }),
    (r.period = function (s) {
      return t(n, s);
    }),
    r
  );
})(Mn, En);
(function t(n, e) {
  var i = Math.asin(1 / (n = Math.max(1, n))) * (e /= l2);
  function r(s) {
    return 1 - n * ft((s = +s)) * Math.sin((s + i) / e);
  }
  return (
    (r.amplitude = function (s) {
      return t(s, e * l2);
    }),
    (r.period = function (s) {
      return t(n, s);
    }),
    r
  );
})(Mn, En);
(function t(n, e) {
  var i = Math.asin(1 / (n = Math.max(1, n))) * (e /= l2);
  function r(s) {
    return (
      ((s = s * 2 - 1) < 0
        ? n * ft(-s) * Math.sin((i - s) / e)
        : 2 - n * ft(s) * Math.sin((i + s) / e)) / 2
    );
  }
  return (
    (r.amplitude = function (s) {
      return t(s, e * l2);
    }),
    (r.period = function (s) {
      return t(n, s);
    }),
    r
  );
})(Mn, En);
var I0 = vn("start", "end", "cancel", "interrupt"),
  D0 = [],
  F3 = 0,
  ke = 1,
  un = 2,
  Z2 = 3,
  Ce = 4,
  fn = 5,
  G2 = 6;
function yt(t, n, e, i, r, s) {
  var o = t.__transition;
  if (!o) t.__transition = {};
  else if (e in o) return;
  L0(t, e, {
    name: n,
    index: i,
    group: r,
    on: I0,
    tween: D0,
    time: s.time,
    delay: s.delay,
    duration: s.duration,
    ease: s.ease,
    timer: null,
    state: F3,
  });
}
function $n(t, n) {
  var e = y1(t, n);
  if (e.state > F3) throw new Error("too late; already scheduled");
  return e;
}
function S1(t, n) {
  var e = y1(t, n);
  if (e.state > Z2) throw new Error("too late; already running");
  return e;
}
function y1(t, n) {
  var e = t.__transition;
  if (!e || !(e = e[n])) throw new Error("transition not found");
  return e;
}
function L0(t, n, e) {
  var i = t.__transition,
    r;
  ((i[n] = e), (e.timer = L3(s, 0, e.time)));
  function s(u) {
    ((e.state = ke),
      e.timer.restart(o, e.delay, e.time),
      e.delay <= u && o(u - e.delay));
  }
  function o(u) {
    var l, h, f, d;
    if (e.state !== ke) return c();
    for (l in i)
      if (((d = i[l]), d.name === e.name)) {
        if (d.state === Z2) return $e(o);
        d.state === Ce
          ? ((d.state = G2),
            d.timer.stop(),
            d.on.call("interrupt", t, t.__data__, d.index, d.group),
            delete i[l])
          : +l < n &&
            ((d.state = G2),
            d.timer.stop(),
            d.on.call("cancel", t, t.__data__, d.index, d.group),
            delete i[l]);
      }
    if (
      ($e(function () {
        e.state === Z2 &&
          ((e.state = Ce), e.timer.restart(a, e.delay, e.time), a(u));
      }),
      (e.state = un),
      e.on.call("start", t, t.__data__, e.index, e.group),
      e.state === un)
    ) {
      for (
        e.state = Z2, r = new Array((f = e.tween.length)), l = 0, h = -1;
        l < f;
        ++l
      )
        (d = e.tween[l].value.call(t, t.__data__, e.index, e.group)) &&
          (r[++h] = d);
      r.length = h + 1;
    }
  }
  function a(u) {
    for (
      var l =
          u < e.duration
            ? e.ease.call(null, u / e.duration)
            : (e.timer.restart(c), (e.state = fn), 1),
        h = -1,
        f = r.length;
      ++h < f;
    )
      r[h].call(t, l);
    e.state === fn && (e.on.call("end", t, t.__data__, e.index, e.group), c());
  }
  function c() {
    ((e.state = G2), e.timer.stop(), delete i[n]);
    for (var u in i) return;
    delete t.__transition;
  }
}
function W2(t, n) {
  var e = t.__transition,
    i,
    r,
    s = !0,
    o;
  if (e) {
    n = n == null ? null : n + "";
    for (o in e) {
      if ((i = e[o]).name !== n) {
        s = !1;
        continue;
      }
      ((r = i.state > un && i.state < fn),
        (i.state = G2),
        i.timer.stop(),
        i.on.call(r ? "interrupt" : "cancel", t, t.__data__, i.index, i.group),
        delete e[o]);
    }
    s && delete t.__transition;
  }
}
function F0(t) {
  return this.each(function () {
    W2(this, t);
  });
}
function O0(t, n) {
  var e, i;
  return function () {
    var r = S1(this, t),
      s = r.tween;
    if (s !== e) {
      i = e = s;
      for (var o = 0, a = i.length; o < a; ++o)
        if (i[o].name === n) {
          ((i = i.slice()), i.splice(o, 1));
          break;
        }
    }
    r.tween = i;
  };
}
function B0(t, n, e) {
  var i, r;
  if (typeof e != "function") throw new Error();
  return function () {
    var s = S1(this, t),
      o = s.tween;
    if (o !== i) {
      r = (i = o).slice();
      for (var a = { name: n, value: e }, c = 0, u = r.length; c < u; ++c)
        if (r[c].name === n) {
          r[c] = a;
          break;
        }
      c === u && r.push(a);
    }
    s.tween = r;
  };
}
function Y0(t, n) {
  var e = this._id;
  if (((t += ""), arguments.length < 2)) {
    for (var i = y1(this.node(), e).tween, r = 0, s = i.length, o; r < s; ++r)
      if ((o = i[r]).name === t) return o.value;
    return null;
  }
  return this.each((n == null ? O0 : B0)(e, t, n));
}
function kn(t, n, e) {
  var i = t._id;
  return (
    t.each(function () {
      var r = S1(this, i);
      (r.value || (r.value = {}))[n] = e.apply(this, arguments);
    }),
    function (r) {
      return y1(r, i).value[n];
    }
  );
}
function O3(t, n) {
  var e;
  return (
    typeof n == "number"
      ? I1
      : n instanceof k2
        ? Ne
        : (e = k2(n))
          ? ((n = e), Ne)
          : b0
  )(t, n);
}
function V0(t) {
  return function () {
    this.removeAttribute(t);
  };
}
function q0(t) {
  return function () {
    this.removeAttributeNS(t.space, t.local);
  };
}
function H0(t, n, e) {
  var i,
    r = e + "",
    s;
  return function () {
    var o = this.getAttribute(t);
    return o === r ? null : o === i ? s : (s = n((i = o), e));
  };
}
function X0(t, n, e) {
  var i,
    r = e + "",
    s;
  return function () {
    var o = this.getAttributeNS(t.space, t.local);
    return o === r ? null : o === i ? s : (s = n((i = o), e));
  };
}
function U0(t, n, e) {
  var i, r, s;
  return function () {
    var o,
      a = e(this),
      c;
    return a == null
      ? void this.removeAttribute(t)
      : ((o = this.getAttribute(t)),
        (c = a + ""),
        o === c
          ? null
          : o === i && c === r
            ? s
            : ((r = c), (s = n((i = o), a))));
  };
}
function Z0(t, n, e) {
  var i, r, s;
  return function () {
    var o,
      a = e(this),
      c;
    return a == null
      ? void this.removeAttributeNS(t.space, t.local)
      : ((o = this.getAttributeNS(t.space, t.local)),
        (c = a + ""),
        o === c
          ? null
          : o === i && c === r
            ? s
            : ((r = c), (s = n((i = o), a))));
  };
}
function G0(t, n) {
  var e = dt(t),
    i = e === "transform" ? M0 : O3;
  return this.attrTween(
    t,
    typeof n == "function"
      ? (e.local ? Z0 : U0)(e, i, kn(this, "attr." + t, n))
      : n == null
        ? (e.local ? q0 : V0)(e)
        : (e.local ? X0 : H0)(e, i, n),
  );
}
function W0(t, n) {
  return function (e) {
    this.setAttribute(t, n.call(this, e));
  };
}
function K0(t, n) {
  return function (e) {
    this.setAttributeNS(t.space, t.local, n.call(this, e));
  };
}
function J0(t, n) {
  var e, i;
  function r() {
    var s = n.apply(this, arguments);
    return (s !== i && (e = (i = s) && K0(t, s)), e);
  }
  return ((r._value = n), r);
}
function Q0(t, n) {
  var e, i;
  function r() {
    var s = n.apply(this, arguments);
    return (s !== i && (e = (i = s) && W0(t, s)), e);
  }
  return ((r._value = n), r);
}
function t5(t, n) {
  var e = "attr." + t;
  if (arguments.length < 2) return (e = this.tween(e)) && e._value;
  if (n == null) return this.tween(e, null);
  if (typeof n != "function") throw new Error();
  var i = dt(t);
  return this.tween(e, (i.local ? J0 : Q0)(i, n));
}
function n5(t, n) {
  return function () {
    $n(this, t).delay = +n.apply(this, arguments);
  };
}
function e5(t, n) {
  return (
    (n = +n),
    function () {
      $n(this, t).delay = n;
    }
  );
}
function i5(t) {
  var n = this._id;
  return arguments.length
    ? this.each((typeof t == "function" ? n5 : e5)(n, t))
    : y1(this.node(), n).delay;
}
function r5(t, n) {
  return function () {
    S1(this, t).duration = +n.apply(this, arguments);
  };
}
function s5(t, n) {
  return (
    (n = +n),
    function () {
      S1(this, t).duration = n;
    }
  );
}
function o5(t) {
  var n = this._id;
  return arguments.length
    ? this.each((typeof t == "function" ? r5 : s5)(n, t))
    : y1(this.node(), n).duration;
}
function a5(t, n) {
  if (typeof n != "function") throw new Error();
  return function () {
    S1(this, t).ease = n;
  };
}
function l5(t) {
  var n = this._id;
  return arguments.length ? this.each(a5(n, t)) : y1(this.node(), n).ease;
}
function c5(t, n) {
  return function () {
    var e = n.apply(this, arguments);
    if (typeof e != "function") throw new Error();
    S1(this, t).ease = e;
  };
}
function u5(t) {
  if (typeof t != "function") throw new Error();
  return this.each(c5(this._id, t));
}
function f5(t) {
  typeof t != "function" && (t = f3(t));
  for (var n = this._groups, e = n.length, i = new Array(e), r = 0; r < e; ++r)
    for (var s = n[r], o = s.length, a = (i[r] = []), c, u = 0; u < o; ++u)
      (c = s[u]) && t.call(c, c.__data__, u, s) && a.push(c);
  return new T1(i, this._parents, this._name, this._id);
}
function h5(t) {
  if (t._id !== this._id) throw new Error();
  for (
    var n = this._groups,
      e = t._groups,
      i = n.length,
      r = e.length,
      s = Math.min(i, r),
      o = new Array(i),
      a = 0;
    a < s;
    ++a
  )
    for (
      var c = n[a], u = e[a], l = c.length, h = (o[a] = new Array(l)), f, d = 0;
      d < l;
      ++d
    )
      (f = c[d] || u[d]) && (h[d] = f);
  for (; a < i; ++a) o[a] = n[a];
  return new T1(o, this._parents, this._name, this._id);
}
function p5(t) {
  return (t + "")
    .trim()
    .split(/^|\s+/)
    .every(function (n) {
      var e = n.indexOf(".");
      return (e >= 0 && (n = n.slice(0, e)), !n || n === "start");
    });
}
function d5(t, n, e) {
  var i,
    r,
    s = p5(n) ? $n : S1;
  return function () {
    var o = s(this, t),
      a = o.on;
    (a !== i && (r = (i = a).copy()).on(n, e), (o.on = r));
  };
}
function g5(t, n) {
  var e = this._id;
  return arguments.length < 2
    ? y1(this.node(), e).on.on(t)
    : this.each(d5(e, t, n));
}
function m5(t) {
  return function () {
    var n = this.parentNode;
    for (var e in this.__transition) if (+e !== t) return;
    n && n.removeChild(this);
  };
}
function y5() {
  return this.on("end.remove", m5(this._id));
}
function v5(t) {
  var n = this._name,
    e = this._id;
  typeof t != "function" && (t = mn(t));
  for (var i = this._groups, r = i.length, s = new Array(r), o = 0; o < r; ++o)
    for (
      var a = i[o], c = a.length, u = (s[o] = new Array(c)), l, h, f = 0;
      f < c;
      ++f
    )
      (l = a[f]) &&
        (h = t.call(l, l.__data__, f, a)) &&
        ("__data__" in l && (h.__data__ = l.__data__),
        (u[f] = h),
        yt(u[f], n, e, f, u, y1(l, e)));
  return new T1(s, this._parents, n, e);
}
function x5(t) {
  var n = this._name,
    e = this._id;
  typeof t != "function" && (t = u3(t));
  for (var i = this._groups, r = i.length, s = [], o = [], a = 0; a < r; ++a)
    for (var c = i[a], u = c.length, l, h = 0; h < u; ++h)
      if ((l = c[h])) {
        for (
          var f = t.call(l, l.__data__, h, c),
            d,
            y = y1(l, e),
            w = 0,
            _ = f.length;
          w < _;
          ++w
        )
          (d = f[w]) && yt(d, n, e, w, f, y);
        (s.push(f), o.push(l));
      }
  return new T1(s, o, n, e);
}
var w5 = z2.prototype.constructor;
function _5() {
  return new w5(this._groups, this._parents);
}
function b5(t, n) {
  var e, i, r;
  return function () {
    var s = s2(this, t),
      o = (this.style.removeProperty(t), s2(this, t));
    return s === o ? null : s === e && o === i ? r : (r = n((e = s), (i = o)));
  };
}
function B3(t) {
  return function () {
    this.style.removeProperty(t);
  };
}
function j5(t, n, e) {
  var i,
    r = e + "",
    s;
  return function () {
    var o = s2(this, t);
    return o === r ? null : o === i ? s : (s = n((i = o), e));
  };
}
function N5(t, n, e) {
  var i, r, s;
  return function () {
    var o = s2(this, t),
      a = e(this),
      c = a + "";
    return (
      a == null && (c = a = (this.style.removeProperty(t), s2(this, t))),
      o === c ? null : o === i && c === r ? s : ((r = c), (s = n((i = o), a)))
    );
  };
}
function S5(t, n) {
  var e,
    i,
    r,
    s = "style." + n,
    o = "end." + s,
    a;
  return function () {
    var c = S1(this, t),
      u = c.on,
      l = c.value[s] == null ? a || (a = B3(n)) : void 0;
    ((u !== e || r !== l) && (i = (e = u).copy()).on(o, (r = l)), (c.on = i));
  };
}
function M5(t, n, e) {
  var i = (t += "") == "transform" ? S0 : O3;
  return n == null
    ? this.styleTween(t, b5(t, i)).on("end.style." + t, B3(t))
    : typeof n == "function"
      ? this.styleTween(t, N5(t, i, kn(this, "style." + t, n))).each(
          S5(this._id, t),
        )
      : this.styleTween(t, j5(t, i, n), e).on("end.style." + t, null);
}
function E5(t, n, e) {
  return function (i) {
    this.style.setProperty(t, n.call(this, i), e);
  };
}
function $5(t, n, e) {
  var i, r;
  function s() {
    var o = n.apply(this, arguments);
    return (o !== r && (i = (r = o) && E5(t, o, e)), i);
  }
  return ((s._value = n), s);
}
function k5(t, n, e) {
  var i = "style." + (t += "");
  if (arguments.length < 2) return (i = this.tween(i)) && i._value;
  if (n == null) return this.tween(i, null);
  if (typeof n != "function") throw new Error();
  return this.tween(i, $5(t, n, e ?? ""));
}
function C5(t) {
  return function () {
    this.textContent = t;
  };
}
function P5(t) {
  return function () {
    var n = t(this);
    this.textContent = n ?? "";
  };
}
function z5(t) {
  return this.tween(
    "text",
    typeof t == "function"
      ? P5(kn(this, "text", t))
      : C5(t == null ? "" : t + ""),
  );
}
function T5(t) {
  return function (n) {
    this.textContent = t.call(this, n);
  };
}
function A5(t) {
  var n, e;
  function i() {
    var r = t.apply(this, arguments);
    return (r !== e && (n = (e = r) && T5(r)), n);
  }
  return ((i._value = t), i);
}
function R5(t) {
  var n = "text";
  if (arguments.length < 1) return (n = this.tween(n)) && n._value;
  if (t == null) return this.tween(n, null);
  if (typeof t != "function") throw new Error();
  return this.tween(n, A5(t));
}
function I5() {
  for (
    var t = this._name,
      n = this._id,
      e = Y3(),
      i = this._groups,
      r = i.length,
      s = 0;
    s < r;
    ++s
  )
    for (var o = i[s], a = o.length, c, u = 0; u < a; ++u)
      if ((c = o[u])) {
        var l = y1(c, n);
        yt(c, t, e, u, o, {
          time: l.time + l.delay + l.duration,
          delay: 0,
          duration: l.duration,
          ease: l.ease,
        });
      }
  return new T1(i, this._parents, t, e);
}
function D5() {
  var t,
    n,
    e = this,
    i = e._id,
    r = e.size();
  return new Promise(function (s, o) {
    var a = { value: o },
      c = {
        value: function () {
          --r === 0 && s();
        },
      };
    (e.each(function () {
      var u = S1(this, i),
        l = u.on;
      (l !== t &&
        ((n = (t = l).copy()),
        n._.cancel.push(a),
        n._.interrupt.push(a),
        n._.end.push(c)),
        (u.on = n));
    }),
      r === 0 && s());
  });
}
var L5 = 0;
function T1(t, n, e, i) {
  ((this._groups = t), (this._parents = n), (this._name = e), (this._id = i));
}
function Y3() {
  return ++L5;
}
var M1 = z2.prototype;
T1.prototype = {
  constructor: T1,
  select: v5,
  selectAll: x5,
  selectChild: M1.selectChild,
  selectChildren: M1.selectChildren,
  filter: f5,
  merge: h5,
  selection: _5,
  transition: I5,
  call: M1.call,
  nodes: M1.nodes,
  node: M1.node,
  size: M1.size,
  empty: M1.empty,
  each: M1.each,
  on: g5,
  attr: G0,
  attrTween: t5,
  style: M5,
  styleTween: k5,
  text: z5,
  textTween: R5,
  remove: y5,
  tween: Y0,
  delay: i5,
  duration: o5,
  ease: l5,
  easeVarying: u5,
  end: D5,
  [Symbol.iterator]: M1[Symbol.iterator],
};
var F5 = { time: null, delay: 0, duration: 250, ease: R0 };
function O5(t, n) {
  for (var e; !(e = t.__transition) || !(e = e[n]);)
    if (!(t = t.parentNode)) throw new Error(`transition ${n} not found`);
  return e;
}
function B5(t) {
  var n, e;
  t instanceof T1
    ? ((n = t._id), (t = t._name))
    : ((n = Y3()), ((e = F5).time = jn()), (t = t == null ? null : t + ""));
  for (var i = this._groups, r = i.length, s = 0; s < r; ++s)
    for (var o = i[s], a = o.length, c, u = 0; u < a; ++u)
      (c = o[u]) && yt(c, t, n, u, o, e || O5(c, n));
  return new T1(i, this._parents, t, n);
}
z2.prototype.interrupt = F0;
z2.prototype.transition = B5;
var V2 = (t) => () => t;
function Y5(t, { sourceEvent: n, target: e, transform: i, dispatch: r }) {
  Object.defineProperties(this, {
    type: { value: t, enumerable: !0, configurable: !0 },
    sourceEvent: { value: n, enumerable: !0, configurable: !0 },
    target: { value: e, enumerable: !0, configurable: !0 },
    transform: { value: i, enumerable: !0, configurable: !0 },
    _: { value: r },
  });
}
function P1(t, n, e) {
  ((this.k = t), (this.x = n), (this.y = e));
}
P1.prototype = {
  constructor: P1,
  scale: function (t) {
    return t === 1 ? this : new P1(this.k * t, this.x, this.y);
  },
  translate: function (t, n) {
    return (t === 0) & (n === 0)
      ? this
      : new P1(this.k, this.x + this.k * t, this.y + this.k * n);
  },
  apply: function (t) {
    return [t[0] * this.k + this.x, t[1] * this.k + this.y];
  },
  applyX: function (t) {
    return t * this.k + this.x;
  },
  applyY: function (t) {
    return t * this.k + this.y;
  },
  invert: function (t) {
    return [(t[0] - this.x) / this.k, (t[1] - this.y) / this.k];
  },
  invertX: function (t) {
    return (t - this.x) / this.k;
  },
  invertY: function (t) {
    return (t - this.y) / this.k;
  },
  rescaleX: function (t) {
    return t.copy().domain(t.range().map(this.invertX, this).map(t.invert, t));
  },
  rescaleY: function (t) {
    return t.copy().domain(t.range().map(this.invertY, this).map(t.invert, t));
  },
  toString: function () {
    return "translate(" + this.x + "," + this.y + ") scale(" + this.k + ")";
  },
};
var ht = new P1(1, 0, 0);
P1.prototype;
function zt(t) {
  t.stopImmediatePropagation();
}
function m2(t) {
  (t.preventDefault(), t.stopImmediatePropagation());
}
function V5(t) {
  return (!t.ctrlKey || t.type === "wheel") && !t.button;
}
function q5() {
  var t = this;
  return t instanceof SVGElement
    ? ((t = t.ownerSVGElement || t),
      t.hasAttribute("viewBox")
        ? ((t = t.viewBox.baseVal),
          [
            [t.x, t.y],
            [t.x + t.width, t.y + t.height],
          ])
        : [
            [0, 0],
            [t.width.baseVal.value, t.height.baseVal.value],
          ])
    : [
        [0, 0],
        [t.clientWidth, t.clientHeight],
      ];
}
function Pe() {
  return this.__zoom || ht;
}
function H5(t) {
  return (
    -t.deltaY *
    (t.deltaMode === 1 ? 0.05 : t.deltaMode ? 1 : 0.002) *
    (t.ctrlKey ? 10 : 1)
  );
}
function X5() {
  return navigator.maxTouchPoints || "ontouchstart" in this;
}
function U5(t, n, e) {
  var i = t.invertX(n[0][0]) - e[0][0],
    r = t.invertX(n[1][0]) - e[1][0],
    s = t.invertY(n[0][1]) - e[0][1],
    o = t.invertY(n[1][1]) - e[1][1];
  return t.translate(
    r > i ? (i + r) / 2 : Math.min(0, i) || Math.max(0, r),
    o > s ? (s + o) / 2 : Math.min(0, s) || Math.max(0, o),
  );
}
function Z5() {
  var t = V5,
    n = q5,
    e = U5,
    i = H5,
    r = X5,
    s = [0, 1 / 0],
    o = [
      [-1 / 0, -1 / 0],
      [1 / 0, 1 / 0],
    ],
    a = 250,
    c = C0,
    u = vn("start", "zoom", "end"),
    l,
    h,
    f,
    d = 500,
    y = 150,
    w = 0,
    _ = 10;
  function j(m) {
    m.property("__zoom", Pe)
      .on("wheel.zoom", R, { passive: !1 })
      .on("mousedown.zoom", F)
      .on("dblclick.zoom", B)
      .filter(r)
      .on("touchstart.zoom", I)
      .on("touchmove.zoom", X)
      .on("touchend.zoom touchcancel.zoom", H)
      .style("-webkit-tap-highlight-color", "rgba(0,0,0,0)");
  }
  ((j.transform = function (m, v, g, b) {
    var E = m.selection ? m.selection() : m;
    (E.property("__zoom", Pe),
      m !== E
        ? T(m, v, g, b)
        : E.interrupt().each(function () {
            P(this, arguments)
              .event(b)
              .start()
              .zoom(null, typeof v == "function" ? v.apply(this, arguments) : v)
              .end();
          }));
  }),
    (j.scaleBy = function (m, v, g, b) {
      j.scaleTo(
        m,
        function () {
          var E = this.__zoom.k,
            k = typeof v == "function" ? v.apply(this, arguments) : v;
          return E * k;
        },
        g,
        b,
      );
    }),
    (j.scaleTo = function (m, v, g, b) {
      j.transform(
        m,
        function () {
          var E = n.apply(this, arguments),
            k = this.__zoom,
            z =
              g == null
                ? S(E)
                : typeof g == "function"
                  ? g.apply(this, arguments)
                  : g,
            D = k.invert(z),
            O = typeof v == "function" ? v.apply(this, arguments) : v;
          return e(C($(k, O), z, D), E, o);
        },
        g,
        b,
      );
    }),
    (j.translateBy = function (m, v, g, b) {
      j.transform(
        m,
        function () {
          return e(
            this.__zoom.translate(
              typeof v == "function" ? v.apply(this, arguments) : v,
              typeof g == "function" ? g.apply(this, arguments) : g,
            ),
            n.apply(this, arguments),
            o,
          );
        },
        null,
        b,
      );
    }),
    (j.translateTo = function (m, v, g, b, E) {
      j.transform(
        m,
        function () {
          var k = n.apply(this, arguments),
            z = this.__zoom,
            D =
              b == null
                ? S(k)
                : typeof b == "function"
                  ? b.apply(this, arguments)
                  : b;
          return e(
            ht
              .translate(D[0], D[1])
              .scale(z.k)
              .translate(
                typeof v == "function" ? -v.apply(this, arguments) : -v,
                typeof g == "function" ? -g.apply(this, arguments) : -g,
              ),
            k,
            o,
          );
        },
        b,
        E,
      );
    }));
  function $(m, v) {
    return (
      (v = Math.max(s[0], Math.min(s[1], v))),
      v === m.k ? m : new P1(v, m.x, m.y)
    );
  }
  function C(m, v, g) {
    var b = v[0] - g[0] * m.k,
      E = v[1] - g[1] * m.k;
    return b === m.x && E === m.y ? m : new P1(m.k, b, E);
  }
  function S(m) {
    return [(+m[0][0] + +m[1][0]) / 2, (+m[0][1] + +m[1][1]) / 2];
  }
  function T(m, v, g, b) {
    m.on("start.zoom", function () {
      P(this, arguments).event(b).start();
    })
      .on("interrupt.zoom end.zoom", function () {
        P(this, arguments).event(b).end();
      })
      .tween("zoom", function () {
        var E = this,
          k = arguments,
          z = P(E, k).event(b),
          D = n.apply(E, k),
          O = g == null ? S(D) : typeof g == "function" ? g.apply(E, k) : g,
          U = Math.max(D[1][0] - D[0][0], D[1][1] - D[0][1]),
          q = E.__zoom,
          J = typeof v == "function" ? v.apply(E, k) : v,
          a1 = c(q.invert(O).concat(U / q.k), J.invert(O).concat(U / J.k));
        return function (e1) {
          if (e1 === 1) e1 = J;
          else {
            var i1 = a1(e1),
              u2 = U / i1[2];
            e1 = new P1(u2, O[0] - i1[0] * u2, O[1] - i1[1] * u2);
          }
          z.zoom(null, e1);
        };
      });
  }
  function P(m, v, g) {
    return (!g && m.__zooming) || new L(m, v);
  }
  function L(m, v) {
    ((this.that = m),
      (this.args = v),
      (this.active = 0),
      (this.sourceEvent = null),
      (this.extent = n.apply(m, v)),
      (this.taps = 0));
  }
  L.prototype = {
    event: function (m) {
      return (m && (this.sourceEvent = m), this);
    },
    start: function () {
      return (
        ++this.active === 1 &&
          ((this.that.__zooming = this), this.emit("start")),
        this
      );
    },
    zoom: function (m, v) {
      return (
        this.mouse &&
          m !== "mouse" &&
          (this.mouse[1] = v.invert(this.mouse[0])),
        this.touch0 &&
          m !== "touch" &&
          (this.touch0[1] = v.invert(this.touch0[0])),
        this.touch1 &&
          m !== "touch" &&
          (this.touch1[1] = v.invert(this.touch1[0])),
        (this.that.__zoom = v),
        this.emit("zoom"),
        this
      );
    },
    end: function () {
      return (
        --this.active === 0 && (delete this.that.__zooming, this.emit("end")),
        this
      );
    },
    emit: function (m) {
      var v = g1(this.that).datum();
      u.call(
        m,
        this.that,
        new Y5(m, {
          sourceEvent: this.sourceEvent,
          target: j,
          transform: this.that.__zoom,
          dispatch: u,
        }),
        v,
      );
    },
  };
  function R(m, ...v) {
    if (!t.apply(this, arguments)) return;
    var g = P(this, v).event(m),
      b = this.__zoom,
      E = Math.max(
        s[0],
        Math.min(s[1], b.k * Math.pow(2, i.apply(this, arguments))),
      ),
      k = F1(m);
    if (g.wheel)
      ((g.mouse[0][0] !== k[0] || g.mouse[0][1] !== k[1]) &&
        (g.mouse[1] = b.invert((g.mouse[0] = k))),
        clearTimeout(g.wheel));
    else {
      if (b.k === E) return;
      ((g.mouse = [k, b.invert(k)]), W2(this), g.start());
    }
    (m2(m),
      (g.wheel = setTimeout(z, y)),
      g.zoom("mouse", e(C($(b, E), g.mouse[0], g.mouse[1]), g.extent, o)));
    function z() {
      ((g.wheel = null), g.end());
    }
  }
  function F(m, ...v) {
    if (f || !t.apply(this, arguments)) return;
    var g = m.currentTarget,
      b = P(this, v, !0).event(m),
      E = g1(m.view).on("mousemove.zoom", O, !0).on("mouseup.zoom", U, !0),
      k = F1(m, g),
      z = m.clientX,
      D = m.clientY;
    (Qr(m.view),
      zt(m),
      (b.mouse = [k, this.__zoom.invert(k)]),
      W2(this),
      b.start());
    function O(q) {
      if ((m2(q), !b.moved)) {
        var J = q.clientX - z,
          a1 = q.clientY - D;
        b.moved = J * J + a1 * a1 > w;
      }
      b.event(q).zoom(
        "mouse",
        e(C(b.that.__zoom, (b.mouse[0] = F1(q, g)), b.mouse[1]), b.extent, o),
      );
    }
    function U(q) {
      (E.on("mousemove.zoom mouseup.zoom", null),
        t0(q.view, b.moved),
        m2(q),
        b.event(q).end());
    }
  }
  function B(m, ...v) {
    if (t.apply(this, arguments)) {
      var g = this.__zoom,
        b = F1(m.changedTouches ? m.changedTouches[0] : m, this),
        E = g.invert(b),
        k = g.k * (m.shiftKey ? 0.5 : 2),
        z = e(C($(g, k), b, E), n.apply(this, v), o);
      (m2(m),
        a > 0
          ? g1(this).transition().duration(a).call(T, z, b, m)
          : g1(this).call(j.transform, z, b, m));
    }
  }
  function I(m, ...v) {
    if (t.apply(this, arguments)) {
      var g = m.touches,
        b = g.length,
        E = P(this, v, m.changedTouches.length === b).event(m),
        k,
        z,
        D,
        O;
      for (zt(m), z = 0; z < b; ++z)
        ((D = g[z]),
          (O = F1(D, this)),
          (O = [O, this.__zoom.invert(O), D.identifier]),
          E.touch0
            ? !E.touch1 &&
              E.touch0[2] !== O[2] &&
              ((E.touch1 = O), (E.taps = 0))
            : ((E.touch0 = O), (k = !0), (E.taps = 1 + !!l)));
      (l && (l = clearTimeout(l)),
        k &&
          (E.taps < 2 &&
            ((h = O[0]),
            (l = setTimeout(function () {
              l = null;
            }, d))),
          W2(this),
          E.start()));
    }
  }
  function X(m, ...v) {
    if (this.__zooming) {
      var g = P(this, v).event(m),
        b = m.changedTouches,
        E = b.length,
        k,
        z,
        D,
        O;
      for (m2(m), k = 0; k < E; ++k)
        ((z = b[k]),
          (D = F1(z, this)),
          g.touch0 && g.touch0[2] === z.identifier
            ? (g.touch0[0] = D)
            : g.touch1 && g.touch1[2] === z.identifier && (g.touch1[0] = D));
      if (((z = g.that.__zoom), g.touch1)) {
        var U = g.touch0[0],
          q = g.touch0[1],
          J = g.touch1[0],
          a1 = g.touch1[1],
          e1 = (e1 = J[0] - U[0]) * e1 + (e1 = J[1] - U[1]) * e1,
          i1 = (i1 = a1[0] - q[0]) * i1 + (i1 = a1[1] - q[1]) * i1;
        ((z = $(z, Math.sqrt(e1 / i1))),
          (D = [(U[0] + J[0]) / 2, (U[1] + J[1]) / 2]),
          (O = [(q[0] + a1[0]) / 2, (q[1] + a1[1]) / 2]));
      } else if (g.touch0) ((D = g.touch0[0]), (O = g.touch0[1]));
      else return;
      g.zoom("touch", e(C(z, D, O), g.extent, o));
    }
  }
  function H(m, ...v) {
    if (this.__zooming) {
      var g = P(this, v).event(m),
        b = m.changedTouches,
        E = b.length,
        k,
        z;
      for (
        zt(m),
          f && clearTimeout(f),
          f = setTimeout(function () {
            f = null;
          }, d),
          k = 0;
        k < E;
        ++k
      )
        ((z = b[k]),
          g.touch0 && g.touch0[2] === z.identifier
            ? delete g.touch0
            : g.touch1 && g.touch1[2] === z.identifier && delete g.touch1);
      if (
        (g.touch1 && !g.touch0 && ((g.touch0 = g.touch1), delete g.touch1),
        g.touch0)
      )
        g.touch0[1] = this.__zoom.invert(g.touch0[0]);
      else if (
        (g.end(),
        g.taps === 2 &&
          ((z = F1(z, this)), Math.hypot(h[0] - z[0], h[1] - z[1]) < _))
      ) {
        var D = g1(this).on("dblclick.zoom");
        D && D.apply(this, arguments);
      }
    }
  }
  return (
    (j.wheelDelta = function (m) {
      return arguments.length
        ? ((i = typeof m == "function" ? m : V2(+m)), j)
        : i;
    }),
    (j.filter = function (m) {
      return arguments.length
        ? ((t = typeof m == "function" ? m : V2(!!m)), j)
        : t;
    }),
    (j.touchable = function (m) {
      return arguments.length
        ? ((r = typeof m == "function" ? m : V2(!!m)), j)
        : r;
    }),
    (j.extent = function (m) {
      return arguments.length
        ? ((n =
            typeof m == "function"
              ? m
              : V2([
                  [+m[0][0], +m[0][1]],
                  [+m[1][0], +m[1][1]],
                ])),
          j)
        : n;
    }),
    (j.scaleExtent = function (m) {
      return arguments.length
        ? ((s[0] = +m[0]), (s[1] = +m[1]), j)
        : [s[0], s[1]];
    }),
    (j.translateExtent = function (m) {
      return arguments.length
        ? ((o[0][0] = +m[0][0]),
          (o[1][0] = +m[1][0]),
          (o[0][1] = +m[0][1]),
          (o[1][1] = +m[1][1]),
          j)
        : [
            [o[0][0], o[0][1]],
            [o[1][0], o[1][1]],
          ];
    }),
    (j.constrain = function (m) {
      return arguments.length ? ((e = m), j) : e;
    }),
    (j.duration = function (m) {
      return arguments.length ? ((a = +m), j) : a;
    }),
    (j.interpolate = function (m) {
      return arguments.length ? ((c = m), j) : c;
    }),
    (j.on = function () {
      var m = u.on.apply(u, arguments);
      return m === u ? j : m;
    }),
    (j.clickDistance = function (m) {
      return arguments.length ? ((w = (m = +m) * m), j) : Math.sqrt(w);
    }),
    (j.tapDistance = function (m) {
      return arguments.length ? ((_ = +m), j) : _;
    }),
    j
  );
}
const G5 = "Topology",
  W5 = [-179.14733999999999, -14.552548999999999, 179.77847, 71.352561],
  K5 = {
    scale: [0.003589293992939929, 0.0008590596905969058],
    translate: [-179.14733999999999, -14.552548999999999],
  },
  J5 = {
    states: {
      type: "GeometryCollection",
      geometries: [
        {
          type: "MultiPolygon",
          arcs: [[[0]], [[1, 2, 3, 4, 5]]],
          id: "01",
          properties: { name: "Alabama" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[6]],
            [[7]],
            [[8]],
            [[9]],
            [[10]],
            [[11]],
            [[12]],
            [[13]],
            [[14]],
            [[15]],
            [[16]],
            [[17]],
            [[18]],
            [[19]],
            [[20]],
            [[21]],
            [[22]],
            [[23]],
            [[24]],
            [[25]],
            [[26]],
            [[27]],
            [[28]],
            [[29]],
            [[30]],
            [[31]],
            [[32]],
            [[33]],
            [[34]],
            [[35]],
            [[36]],
            [[37]],
            [[38]],
            [[39]],
            [[40]],
            [[41]],
            [[42]],
            [[43]],
            [[44]],
            [[45]],
            [[46]],
            [[47]],
            [[48]],
            [[49]],
            [[50]],
            [[51]],
            [[52]],
            [[53]],
            [[54]],
            [[55]],
            [[56]],
            [[57]],
            [[58]],
            [[59]],
            [[60]],
            [[61]],
            [[62]],
            [[63]],
            [[64]],
            [[65]],
            [[66]],
            [[67]],
            [[68]],
            [[69]],
            [[70]],
            [[71]],
            [[72]],
            [[73]],
            [[74]],
            [[75]],
            [[76]],
            [[77]],
            [[78]],
            [[79]],
            [[80]],
            [[81]],
            [[82]],
            [[83]],
            [[84]],
            [[85]],
            [[86]],
            [[87]],
            [[88]],
            [[89]],
            [[90]],
            [[91]],
            [[92]],
            [[93]],
            [[94]],
            [[95]],
            [[96]],
            [[97]],
            [[98]],
            [[99]],
            [[100]],
            [[101]],
            [[102]],
            [[103]],
            [[104]],
            [[105]],
            [[106]],
            [[107]],
            [[108]],
            [[109]],
            [[110]],
            [[111]],
            [[112]],
            [[113]],
            [[114]],
            [[115]],
            [[116]],
            [[117]],
            [[118]],
            [[119]],
            [[120]],
            [[121]],
            [[122]],
            [[123]],
            [[124]],
            [[125]],
            [[126]],
            [[127]],
            [[128]],
            [[129]],
            [[130]],
            [[131]],
            [[132]],
            [[133]],
            [[134]],
            [[135]],
            [[136]],
            [[137]],
            [[138]],
            [[139]],
            [[140]],
            [[141]],
            [[142]],
          ],
          id: "02",
          properties: { name: "Alaska" },
        },
        {
          type: "Polygon",
          arcs: [[143, 144, 145, 146, 147]],
          id: "04",
          properties: { name: "Arizona" },
        },
        {
          type: "Polygon",
          arcs: [[148, 149, 150, 151, 152, 153]],
          id: "08",
          properties: { name: "Colorado" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[154]],
            [[155]],
            [[156]],
            [[157]],
            [[158]],
            [[159]],
            [[160]],
            [[161]],
            [[162]],
            [[163, 164, -4]],
          ],
          id: "12",
          properties: { name: "Florida" },
        },
        {
          type: "Polygon",
          arcs: [[165, 166, 167, 168, -164, -3]],
          id: "13",
          properties: { name: "Georgia" },
        },
        {
          type: "Polygon",
          arcs: [[169, 170, 171, 172, 173]],
          id: "18",
          properties: { name: "Indiana" },
        },
        {
          type: "Polygon",
          arcs: [[174, 175, 176, -151]],
          id: "20",
          properties: { name: "Kansas" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[177]],
            [[178]],
            [[179]],
            [[180]],
            [[181]],
            [[182]],
            [[183]],
            [[184, 185]],
          ],
          id: "23",
          properties: { name: "Maine" },
        },
        {
          type: "MultiPolygon",
          arcs: [[[186]], [[187]], [[188, 189, 190, 191, 192, 193, 194, 195]]],
          id: "25",
          properties: { name: "Massachusetts" },
        },
        {
          type: "Polygon",
          arcs: [[196, 197, 198, 199, 200]],
          id: "27",
          properties: { name: "Minnesota" },
        },
        {
          type: "Polygon",
          arcs: [[201, 202, 203, 204, 205, 206, 207, 208]],
          id: "34",
          properties: { name: "New Jersey" },
        },
        {
          type: "MultiPolygon",
          arcs: [[[209]], [[210]], [[211, 212, 213, -167, 214]]],
          id: "37",
          properties: { name: "North Carolina" },
        },
        {
          type: "Polygon",
          arcs: [[215, -201, 216, 217]],
          id: "38",
          properties: { name: "North Dakota" },
        },
        {
          type: "Polygon",
          arcs: [[-152, -177, 218, 219, 220, 221]],
          id: "40",
          properties: { name: "Oklahoma" },
        },
        {
          type: "Polygon",
          arcs: [[222, 223, -204, 224, 225, 226, 227]],
          id: "42",
          properties: { name: "Pennsylvania" },
        },
        {
          type: "Polygon",
          arcs: [[228, -217, -200, 229, 230, 231]],
          id: "46",
          properties: { name: "South Dakota" },
        },
        {
          type: "Polygon",
          arcs: [[-221, 232, 233, 234, 235, 236, 237]],
          id: "48",
          properties: { name: "Texas" },
        },
        {
          type: "Polygon",
          arcs: [[-232, 238, -149, 239, 240, 241]],
          id: "56",
          properties: { name: "Wyoming" },
        },
        {
          type: "Polygon",
          arcs: [[-195, 242, 243, 244]],
          id: "09",
          properties: { name: "Connecticut" },
        },
        {
          type: "Polygon",
          arcs: [[245, 246, 247, 248, 249, 250, 251, -219, -176, 252]],
          id: "29",
          properties: { name: "Missouri" },
        },
        {
          type: "Polygon",
          arcs: [[253, -227, 254, 255, 256]],
          id: "54",
          properties: { name: "West Virginia" },
        },
        {
          type: "Polygon",
          arcs: [[257, 258, 259, -174, 260, -247]],
          id: "17",
          properties: { name: "Illinois" },
        },
        {
          type: "Polygon",
          arcs: [[-153, -222, -238, 261, -147]],
          id: "35",
          properties: { name: "New Mexico" },
        },
        {
          type: "Polygon",
          arcs: [[-252, 262, 263, 264, -235, 233, -233, -220]],
          id: "05",
          properties: { name: "Arkansas" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[265]],
            [[266]],
            [[267]],
            [[268]],
            [[269]],
            [[270]],
            [[271]],
            [[272]],
            [[273, 274, 275, -144, 276]],
          ],
          id: "06",
          properties: { name: "California" },
        },
        {
          type: "MultiPolygon",
          arcs: [[[-209, 277]], [[-225, -203, 278, 279]]],
          id: "10",
          properties: { name: "Delaware" },
        },
        {
          type: "Polygon",
          arcs: [[280, 281]],
          id: "11",
          properties: { name: "District of Columbia" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[282]],
            [[283]],
            [[284]],
            [[285]],
            [[286]],
            [[287]],
            [[288]],
            [[289]],
          ],
          id: "15",
          properties: { name: "Hawaii" },
        },
        {
          type: "Polygon",
          arcs: [[-199, 290, -258, -246, 291, -230]],
          id: "19",
          properties: { name: "Iowa" },
        },
        {
          type: "MultiPolygon",
          arcs: [[[-261, -173, 292, -257, 293, 294, -248]], [[295, -250]]],
          id: "21",
          properties: { name: "Kentucky" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[296, 297]],
            [[298]],
            [[299]],
            [[-226, -280, 300, 301, 302, 303, -281, 304, -255]],
          ],
          id: "24",
          properties: { name: "Maryland" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[305]],
            [[306]],
            [[307]],
            [[308]],
            [[309]],
            [[310]],
            [[311]],
            [[312]],
            [[313]],
            [[314, 315, -171]],
            [[316]],
            [[317, 318, 319, 320, 321, 322]],
          ],
          id: "26",
          properties: { name: "Michigan" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[323]],
            [[324]],
            [[325]],
            [[326]],
            [[-264, 327, -6, 328, 329]],
          ],
          id: "28",
          properties: { name: "Mississippi" },
        },
        {
          type: "Polygon",
          arcs: [[330, -218, -229, -242, 331]],
          id: "30",
          properties: { name: "Montana" },
        },
        {
          type: "Polygon",
          arcs: [[332, -185, 333, -190, 334]],
          id: "33",
          properties: { name: "New Hampshire" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[335]],
            [[336]],
            [[337]],
            [[338, -207]],
            [[339]],
            [[340]],
            [[341, 342, -196, -245, 343, -205, -224]],
          ],
          id: "36",
          properties: { name: "New York" },
        },
        {
          type: "MultiPolygon",
          arcs: [[[344]], [[345]], [[-316, 346, -228, -254, -293, -172]]],
          id: "39",
          properties: { name: "Ohio" },
        },
        {
          type: "Polygon",
          arcs: [[347, 348, 349, 274, -275, -274, 350]],
          id: "41",
          properties: { name: "Oregon" },
        },
        {
          type: "Polygon",
          arcs: [[-251, -296, -249, -295, 351, -215, -166, -2, -328, -263]],
          id: "47",
          properties: { name: "Tennessee" },
        },
        {
          type: "Polygon",
          arcs: [[352, -240, -154, -146, 353]],
          id: "49",
          properties: { name: "Utah" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[354]],
            [[-302, 355]],
            [[356, -297]],
            [[-256, -305, -282, -304, 357, -212, -352, -294]],
          ],
          id: "51",
          properties: { name: "Virginia" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[358]],
            [[359]],
            [[360]],
            [[361]],
            [[362]],
            [[363]],
            [[364]],
            [[365]],
            [[366]],
            [[367]],
            [[368, -348, 369]],
          ],
          id: "53",
          properties: { name: "Washington" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[370]],
            [[371]],
            [[372]],
            [[373]],
            [[374]],
            [[375]],
            [[376]],
            [[377]],
            [[378]],
            [[379]],
            [[380, -323, 321, -321, 319, -319, 381, -259, -291, -198]],
          ],
          id: "55",
          properties: { name: "Wisconsin" },
        },
        {
          type: "MultiPolygon",
          arcs: [[[382]], [[383]], [[384]]],
          id: "60",
          properties: { name: "American Samoa" },
        },
        {
          type: "MultiPolygon",
          arcs: [[[385]]],
          id: "66",
          properties: { name: "Guam" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[386]],
            [[387]],
            [[388]],
            [[389]],
            [[390]],
            [[391]],
            [[392]],
            [[393]],
          ],
          id: "69",
          properties: { name: "Commonwealth of the Northern Mariana Islands" },
        },
        {
          type: "Polygon",
          arcs: [[-231, -292, -253, -175, -150, -239]],
          id: "31",
          properties: { name: "Nebraska" },
        },
        {
          type: "Polygon",
          arcs: [[-214, 394, -168]],
          id: "45",
          properties: { name: "South Carolina" },
        },
        {
          type: "MultiPolygon",
          arcs: [[[395]], [[396]], [[397]], [[398]], [[399]]],
          id: "72",
          properties: { name: "Puerto Rico" },
        },
        {
          type: "MultiPolygon",
          arcs: [[[400]], [[401]], [[402]]],
          id: "78",
          properties: { name: "United States Virgin Islands" },
        },
        {
          type: "Polygon",
          arcs: [[-369, 403, -332, -241, -353, 404, -349]],
          id: "16",
          properties: { name: "Idaho" },
        },
        {
          type: "Polygon",
          arcs: [[-275, -350, -405, -354, -145, -276]],
          id: "32",
          properties: { name: "Nevada" },
        },
        {
          type: "Polygon",
          arcs: [[405, -335, -189, -343]],
          id: "50",
          properties: { name: "Vermont" },
        },
        {
          type: "MultiPolygon",
          arcs: [
            [[406]],
            [[407]],
            [[408]],
            [[409]],
            [[410]],
            [[411]],
            [[412]],
            [[-265, -330, 413, -236]],
          ],
          id: "22",
          properties: { name: "Louisiana" },
        },
        {
          type: "MultiPolygon",
          arcs: [[[-192, 414]], [[415]], [[416]], [[417]], [[-243, -194, 418]]],
          id: "44",
          properties: { name: "Rhode Island" },
        },
      ],
    },
    nation: {
      type: "GeometryCollection",
      geometries: [
        {
          type: "MultiPolygon",
          arcs: [
            [[0]],
            [
              [
                164, 4, 328, 413, 236, 261, 147, 276, 350, 369, 403, 330, 215,
                196, 380, 317, 381, 259, 169, 314, 346, 222, 341, 405, 332, 185,
                333, 190, 414, 192, 418, 243, 343, 205, 338, 207, 277, 201, 278,
                300, 355, 302, 357, 212, 394, 168,
              ],
            ],
            [[6]],
            [[7]],
            [[8]],
            [[9]],
            [[10]],
            [[11]],
            [[12]],
            [[13]],
            [[14]],
            [[15]],
            [[16]],
            [[17]],
            [[18]],
            [[19]],
            [[20]],
            [[21]],
            [[22]],
            [[23]],
            [[24]],
            [[25]],
            [[26]],
            [[27]],
            [[28]],
            [[29]],
            [[30]],
            [[31]],
            [[32]],
            [[33]],
            [[34]],
            [[35]],
            [[36]],
            [[37]],
            [[38]],
            [[39]],
            [[40]],
            [[41]],
            [[42]],
            [[43]],
            [[44]],
            [[45]],
            [[46]],
            [[47]],
            [[48]],
            [[49]],
            [[50]],
            [[51]],
            [[52]],
            [[53]],
            [[54]],
            [[55]],
            [[56]],
            [[57]],
            [[58]],
            [[59]],
            [[60]],
            [[61]],
            [[62]],
            [[63]],
            [[64]],
            [[65]],
            [[66]],
            [[67]],
            [[68]],
            [[69]],
            [[70]],
            [[71]],
            [[72]],
            [[73]],
            [[74]],
            [[75]],
            [[76]],
            [[77]],
            [[78]],
            [[79]],
            [[80]],
            [[81]],
            [[82]],
            [[83]],
            [[84]],
            [[85]],
            [[86]],
            [[87]],
            [[88]],
            [[89]],
            [[90]],
            [[91]],
            [[92]],
            [[93]],
            [[94]],
            [[95]],
            [[96]],
            [[97]],
            [[98]],
            [[99]],
            [[100]],
            [[101]],
            [[102]],
            [[103]],
            [[104]],
            [[105]],
            [[106]],
            [[107]],
            [[108]],
            [[109]],
            [[110]],
            [[111]],
            [[112]],
            [[113]],
            [[114]],
            [[115]],
            [[116]],
            [[117]],
            [[118]],
            [[119]],
            [[120]],
            [[121]],
            [[122]],
            [[123]],
            [[124]],
            [[125]],
            [[126]],
            [[127]],
            [[128]],
            [[129]],
            [[130]],
            [[131]],
            [[132]],
            [[133]],
            [[134]],
            [[135]],
            [[136]],
            [[137]],
            [[138]],
            [[139]],
            [[140]],
            [[141]],
            [[142]],
            [[154]],
            [[155]],
            [[156]],
            [[157]],
            [[158]],
            [[159]],
            [[160]],
            [[161]],
            [[162]],
            [[177]],
            [[178]],
            [[179]],
            [[180]],
            [[181]],
            [[182]],
            [[183]],
            [[186]],
            [[187]],
            [[209]],
            [[210]],
            [[265]],
            [[266]],
            [[267]],
            [[268]],
            [[269]],
            [[270]],
            [[271]],
            [[272]],
            [[282]],
            [[283]],
            [[284]],
            [[285]],
            [[286]],
            [[287]],
            [[288]],
            [[289]],
            [[297, 356]],
            [[298]],
            [[299]],
            [[305]],
            [[306]],
            [[307]],
            [[308]],
            [[309]],
            [[310]],
            [[311]],
            [[312]],
            [[313]],
            [[316]],
            [[323]],
            [[324]],
            [[325]],
            [[326]],
            [[335]],
            [[336]],
            [[337]],
            [[339]],
            [[340]],
            [[344]],
            [[345]],
            [[354]],
            [[358]],
            [[359]],
            [[360]],
            [[361]],
            [[362]],
            [[363]],
            [[364]],
            [[365]],
            [[366]],
            [[367]],
            [[370]],
            [[371]],
            [[372]],
            [[373]],
            [[374]],
            [[375]],
            [[376]],
            [[377]],
            [[378]],
            [[379]],
            [[382]],
            [[383]],
            [[384]],
            [[385]],
            [[386]],
            [[387]],
            [[388]],
            [[389]],
            [[390]],
            [[391]],
            [[392]],
            [[393]],
            [[395]],
            [[396]],
            [[397]],
            [[398]],
            [[399]],
            [[400]],
            [[401]],
            [[402]],
            [[406]],
            [[407]],
            [[408]],
            [[409]],
            [[410]],
            [[411]],
            [[412]],
            [[415]],
            [[416]],
            [[417]],
          ],
        },
      ],
    },
  },
  Q5 = [
    [
      [25302, 52136],
      [56, 31],
      [1, 25],
      [14, -40],
      [-9, -28],
      [-10, 16],
      [-18, -2],
      [-20, -17],
      [-14, 15],
    ],
    [
      [25338, 57677],
      [0, 15],
      [150, -6],
      [63, 0],
      [160, -13],
      [93, -2],
      [37, 2],
      [159, -4],
      [61, -5],
    ],
    [
      [26061, 57664],
      [15, -321],
      [23, -443],
      [18, -379],
      [13, -294],
      [15, -311],
      [33, -713],
      [9, -32],
      [-4, -36],
      [13, -45],
      [5, -149],
      [10, -72],
      [17, -69],
      [3, -82],
      [9, -36],
      [-10, -117],
      [18, -28],
      [12, -40],
      [-10, -52],
      [-11, 0],
      [2, -24],
      [-14, -21],
      [-13, -52],
      [3, -56],
      [-2, -86],
      [-7, -86],
      [-14, -72],
      [-3, -45],
      [6, -124],
      [-2, -44],
      [19, -87],
      [3, -120],
      [-7, -57],
      [2, -43],
      [-8, -80],
      [1, -79],
      [-7, -21],
      [5, -51],
      [-3, -54],
      [20, -91],
      [7, -64],
      [2, -61],
    ],
    [
      [26229, 53027],
      [-67, 0],
      [-71, -5],
      [-110, -4],
      [-174, 0],
      [-135, 7],
      [-166, -2],
      [3, -38],
      [-13, -115],
      [2, -23],
      [23, -79],
      [3, -41],
      [36, -80],
      [3, -69],
      [-15, -102],
      [3, -55],
      [20, -51],
      [-18, -35],
      [-8, -82],
      [-9, -15],
      [7, -24],
      [-15, -26],
    ],
    [
      [25528, 52188],
      [-38, -35],
      [-40, -24],
      [-56, -4],
      [18, 41],
      [12, -26],
      [35, 27],
      [3, 34],
      [-15, 48],
      [-7, 43],
      [-20, 47],
      [-7, 90],
      [9, 74],
      [-3, 76],
      [-7, 48],
      [-20, 32],
      [-15, -46],
      [2, -38],
      [-9, -57],
      [1, -41],
      [-6, -32],
      [-1, -144],
      [-8, -66],
      [-15, -4],
      [1, 36],
      [-20, 40],
      [-15, -16],
      [-5, 23],
      [-18, -22],
    ],
    [
      [25284, 52292],
      [-3, 222],
      [-3, 357],
      [-6, 423],
      [-10, 773],
      [9, 283],
      [21, 710],
      [5, 212],
      [33, 1120],
      [6, 160],
      [19, 643],
      [12, 362],
      [-16, 35],
      [-13, 85],
    ],
    [
      [8053, 88108],
      [6, 38],
      [18, -11],
      [-20, -43],
      [-4, 16],
    ],
    [
      [7905, 86007],
      [29, 90],
      [15, -17],
      [-1, -46],
      [-28, -74],
      [-15, 19],
      [0, 28],
    ],
    [
      [7695, 85792],
      [26, -14],
      [-3, -36],
      [-23, 50],
    ],
    [
      [7642, 85774],
      [22, -17],
      [-7, -33],
      [-14, 14],
      [-1, 36],
    ],
    [
      [7602, 85813],
      [20, -2],
      [-5, -34],
      [-15, 36],
    ],
    [
      [7594, 84711],
      [8, 45],
      [20, -13],
      [-8, -73],
      [-15, -17],
      [-5, 58],
    ],
    [
      [7543, 85532],
      [12, 28],
      [21, -40],
      [-33, -2],
      [0, 14],
    ],
    [
      [7540, 87187],
      [29, 79],
      [8, 112],
      [31, -29],
      [-28, -64],
      [-9, -49],
      [5, -24],
      [-36, -25],
    ],
    [
      [7464, 85521],
      [14, 55],
      [18, -28],
      [23, -4],
      [-33, -33],
      [-22, 10],
    ],
    [
      [7385, 86976],
      [17, 6],
      [5, -88],
      [-22, 82],
    ],
    [
      [7168, 84530],
      [29, 89],
      [15, 6],
      [26, -66],
      [5, 20],
      [-21, 65],
      [6, 54],
      [9, 10],
      [27, -25],
      [21, 19],
      [-29, 54],
      [16, 56],
      [29, -31],
      [15, 4],
      [-14, 56],
      [12, 17],
      [20, -20],
      [14, 45],
      [-18, 6],
      [-13, 33],
      [20, 3],
      [22, 67],
      [34, 18],
      [-12, 35],
      [-3, 68],
      [27, 66],
      [7, -31],
      [53, 51],
      [7, -7],
      [-12, -118],
      [-13, -18],
      [-26, -103],
      [5, -84],
      [36, 11],
      [2, 69],
      [22, -9],
      [21, -71],
      [20, 48],
      [12, -33],
      [-17, -117],
      [9, -22],
      [9, 72],
      [27, 47],
      [7, -25],
      [-3, -115],
      [-30, -89],
      [-32, 23],
      [-11, 81],
      [-21, -26],
      [13, -99],
      [-22, -20],
      [-39, 13],
      [-16, -54],
      [-8, 36],
      [2, 74],
      [-10, 2],
      [-9, -114],
      [-8, -24],
      [-31, -17],
      [2, -37],
      [-16, -22],
      [-45, -13],
      [-86, 76],
      [-21, -13],
      [-15, 29],
    ],
    [
      [7129, 86075],
      [41, 28],
      [18, -43],
      [-5, -48],
      [-13, -16],
      [-29, -3],
      [-16, 59],
      [4, 23],
    ],
    [
      [6962, 82933],
      [31, 45],
      [8, -48],
      [-37, -9],
      [-2, 12],
    ],
    [
      [6905, 82759],
      [20, 62],
      [19, 20],
      [11, -11],
      [25, 17],
      [5, -40],
      [19, -37],
      [36, 16],
      [-2, -37],
      [-19, -31],
      [-46, -6],
      [-32, -13],
      [-32, 25],
      [-4, 35],
    ],
    [
      [6789, 83718],
      [20, 17],
      [4, 76],
      [18, 75],
      [25, 34],
      [5, 44],
      [15, -8],
      [34, 70],
      [33, 36],
      [39, -15],
      [29, 1],
      [0, -112],
      [26, -57],
      [4, 45],
      [17, 53],
      [-18, 48],
      [6, 25],
      [53, -14],
      [-3, 35],
      [-52, 44],
      [-19, -4],
      [-1, 127],
      [31, 61],
      [29, 29],
      [20, -12],
      [22, -56],
      [6, -133],
      [15, 13],
      [9, 77],
      [-5, 55],
      [35, -38],
      [7, 47],
      [-37, 36],
      [-21, 58],
      [7, 44],
      [17, -6],
      [51, -87],
      [9, 4],
      [30, -41],
      [11, 10],
      [-31, 75],
      [-20, 34],
      [-7, 44],
      [17, 0],
      [30, -58],
      [29, 12],
      [41, -29],
      [7, 49],
      [36, 15],
      [-8, -63],
      [-39, -106],
      [-7, -83],
      [19, -36],
      [0, 95],
      [16, 43],
      [16, -49],
      [5, 46],
      [17, 32],
      [5, 41],
      [14, 10],
      [10, -31],
      [22, 72],
      [17, 8],
      [-4, -45],
      [28, -16],
      [-11, -38],
      [-11, 20],
      [-18, -15],
      [19, -36],
      [-5, -49],
      [19, 22],
      [11, -51],
      [27, 1],
      [-24, -53],
      [-16, 33],
      [-24, 2],
      [-15, -48],
      [16, -9],
      [-8, -53],
      [26, -8],
      [-26, -89],
      [23, 17],
      [13, 47],
      [5, -35],
      [47, -4],
      [-3, -41],
      [-36, -78],
      [-13, -110],
      [-38, 13],
      [-2, 39],
      [-10, -41],
      [-23, 42],
      [-17, -6],
      [-23, 49],
      [-15, -13],
      [-24, 19],
      [-8, -46],
      [27, 1],
      [15, -17],
      [45, -87],
      [-8, -70],
      [-23, -52],
      [-11, 36],
      [-19, -50],
      [-19, 30],
      [-6, 38],
      [-21, 18],
      [-20, -12],
      [-17, -37],
      [29, 2],
      [20, -49],
      [-38, -53],
      [-34, 12],
      [-4, -20],
      [25, -34],
      [14, 13],
      [35, 1],
      [22, -43],
      [-11, -28],
      [-24, -8],
      [-34, -33],
      [-8, 11],
      [-19, -29],
      [3, -49],
      [-27, -50],
      [-13, 20],
      [7, 34],
      [-23, 50],
      [7, 47],
      [27, 62],
      [-8, 24],
      [-15, -21],
      [-34, -105],
      [-3, -24],
      [-22, 32],
      [-22, -10],
      [-5, -35],
      [26, -6],
      [10, -63],
      [-16, -61],
      [-25, -20],
      [1, -70],
      [-25, -41],
      [-12, 13],
      [-23, -82],
      [-19, -30],
      [-18, 21],
      [-31, -20],
      [22, 116],
      [11, 11],
      [26, 71],
      [24, 31],
      [-2, 37],
      [-33, -23],
      [3, 52],
      [22, 102],
      [29, 52],
      [-7, 30],
      [-15, -45],
      [-34, -61],
      [-26, -112],
      [-24, -59],
      [-14, -11],
      [-5, -44],
      [-19, -30],
      [-4, 84],
      [-26, 58],
      [-33, 27],
      [3, 100],
      [-4, 106],
      [-13, 83],
      [-11, 32],
      [-23, 20],
      [-27, 5],
      [14, 30],
      [-15, 37],
      [5, 23],
    ],
    [
      [6782, 82633],
      [27, 101],
      [51, 97],
      [21, -4],
      [16, -54],
      [-12, -23],
      [-55, -73],
      [-29, -79],
      [-19, 35],
    ],
    [
      [6519, 81925],
      [26, 41],
      [5, 38],
      [13, 22],
      [8, -32],
      [-6, -43],
      [5, -68],
      [-7, -33],
      [-36, 13],
      [-8, 62],
    ],
    [
      [6240, 82171],
      [5, 47],
      [14, 25],
      [13, -59],
      [-13, -63],
      [-19, 50],
    ],
    [
      [6225, 82357],
      [9, 35],
      [3, -82],
      [-10, -1],
      [-2, 48],
    ],
    [
      [6080, 82757],
      [21, 48],
      [48, -3],
      [25, -54],
      [-35, 23],
      [-16, -26],
      [-43, -6],
      [0, 18],
    ],
    [
      [5919, 82533],
      [19, 25],
      [11, -57],
      [-9, -11],
      [-21, 43],
    ],
    [
      [5642, 81925],
      [8, 64],
      [19, 12],
      [27, -58],
      [-8, -18],
      [-21, 37],
      [-25, -37],
    ],
    [
      [5573, 81984],
      [16, -49],
      [-27, 12],
      [11, 37],
    ],
    [
      [5524, 80844],
      [-1, 36],
      [13, 24],
      [20, -25],
      [-9, -59],
      [-19, -15],
      [-4, 39],
    ],
    [
      [5506, 81836],
      [8, 67],
      [10, 10],
      [11, -62],
      [-29, -15],
    ],
    [
      [5485, 80904],
      [12, 85],
      [-11, 46],
      [31, -2],
      [4, -99],
      [-27, -38],
      [-9, 8],
    ],
    [
      [5445, 80747],
      [10, 13],
      [16, -42],
      [-1, -34],
      [-23, -4],
      [-2, 67],
    ],
    [
      [5429, 81185],
      [17, -21],
      [5, 49],
      [17, 46],
      [5, -22],
      [-8, -58],
      [9, -13],
      [1, -44],
      [-10, -61],
      [13, -30],
      [-7, -19],
      [-17, 22],
      [-2, -21],
      [-20, 8],
      [-3, 164],
    ],
    [
      [5385, 80755],
      [21, 25],
      [11, -30],
      [-20, -26],
      [-12, 31],
    ],
    [
      [5377, 81028],
      [9, 39],
      [23, 41],
      [5, -36],
      [-23, -38],
      [-9, -58],
      [-5, 52],
    ],
    [
      [5303, 81352],
      [14, 11],
      [5, -42],
      [-19, 31],
    ],
    [
      [5265, 80882],
      [33, 98],
      [15, 27],
      [-5, 18],
      [-22, 0],
      [-4, 76],
      [22, 50],
      [27, -44],
      [-1, 38],
      [-13, 52],
      [30, -13],
      [18, 114],
      [12, -23],
      [-2, -43],
      [-9, -2],
      [-5, -75],
      [12, -18],
      [0, 33],
      [13, 1],
      [-4, -60],
      [-11, -37],
      [-22, 12],
      [-1, -45],
      [-28, -71],
      [-18, -24],
      [-31, -141],
      [-6, 77],
    ],
    [
      [5246, 85264],
      [5, 41],
      [14, -83],
      [-7, -25],
      [-12, 67],
    ],
    [
      [5238, 81460],
      [22, 42],
      [36, -14],
      [-1, -78],
      [-50, 12],
      [-7, 38],
    ],
    [
      [5213, 85252],
      [8, 77],
      [5, -57],
      [-13, -20],
    ],
    [
      [5096, 81334],
      [16, 74],
      [25, 25],
      [18, -23],
      [-2, -46],
      [10, 5],
      [12, 47],
      [15, -32],
      [26, -26],
      [26, 25],
      [7, -66],
      [-9, -60],
      [-14, 40],
      [-22, 3],
      [-14, 23],
      [-3, 40],
      [-10, -12],
      [0, -69],
      [11, -20],
      [11, -87],
      [-11, -60],
      [-36, 35],
      [-10, 59],
      [-18, -18],
      [-18, -90],
      [4, 58],
      [-10, 43],
      [0, 104],
      [-4, 28],
    ],
    [
      [5033, 85142],
      [7, 131],
      [39, 52],
      [21, 6],
      [39, 76],
      [5, -2],
      [-55, -273],
      [-22, -32],
      [-32, -4],
      [-2, 46],
    ],
    [
      [4937, 81216],
      [27, 3],
      [-4, -71],
      [-26, 47],
      [3, 21],
    ],
    [
      [4863, 81217],
      [10, 31],
      [36, 8],
      [-9, -51],
      [-37, -10],
      [0, 22],
    ],
    [
      [4804, 81100],
      [4, 51],
      [17, 20],
      [25, -19],
      [12, -29],
      [35, -42],
      [6, -41],
      [-30, 44],
      [-23, -57],
      [-28, 74],
      [-11, -38],
      [-7, 37],
    ],
    [
      [4656, 80881],
      [30, 66],
      [26, -27],
      [0, -83],
      [-11, -53],
      [-13, -21],
      [-27, 58],
      [-5, 60],
    ],
    [
      [4587, 90956],
      [19, 44],
      [21, 16],
      [24, -17],
      [22, 6],
      [9, -37],
      [-1, -50],
      [-75, -13],
      [-18, 19],
      [-1, 32],
    ],
    [
      [4545, 80324],
      [1, 51],
      [68, -54],
      [19, -39],
      [26, 0],
      [18, -28],
      [-20, -23],
      [-10, -33],
      [-22, 40],
      [-17, -9],
      [-31, 37],
      [-18, -29],
      [-22, 57],
      [8, 30],
    ],
    [
      [4451, 81463],
      [14, -1],
      [-5, -38],
      [-9, 39],
    ],
    [
      [3979, 80040],
      [12, 22],
      [16, -18],
      [-21, -37],
      [-7, 33],
    ],
    [
      [3880, 79918],
      [22, 34],
      [33, -11],
      [24, 18],
      [5, -24],
      [-9, -45],
      [-26, -13],
      [-47, 27],
      [-2, 14],
    ],
    [
      [3807, 79887],
      [60, 24],
      [9, -35],
      [-15, -32],
      [-13, 37],
      [-34, -4],
      [-7, 10],
    ],
    [
      [3781, 79848],
      [17, 29],
      [7, -36],
      [-18, -14],
      [-6, 21],
    ],
    [
      [3751, 80090],
      [13, 56],
      [14, -15],
      [18, 18],
      [12, -21],
      [-22, -33],
      [13, -48],
      [30, 0],
      [1, -41],
      [-23, 3],
      [-18, -79],
      [-23, 24],
      [-2, 78],
      [16, 35],
      [-9, 20],
      [-16, -21],
      [-4, 24],
    ],
    [
      [3635, 79967],
      [5, 36],
      [28, 54],
      [30, -6],
      [3, -58],
      [20, 6],
      [14, -15],
      [8, -44],
      [13, 13],
      [-2, -41],
      [-26, -36],
      [-12, 11],
      [-18, -45],
      [-6, 28],
      [-25, 1],
      [-17, -20],
      [-18, 91],
      [3, 25],
    ],
    [
      [3608, 79782],
      [7, 15],
      [27, -33],
      [-32, -11],
      [-2, 29],
    ],
    [
      [3261, 87028],
      [35, 25],
      [57, 0],
      [22, -20],
      [23, 10],
      [9, -24],
      [21, 10],
      [10, 30],
      [-8, 38],
      [34, 68],
      [37, -11],
      [0, 37],
      [25, 46],
      [33, -40],
      [24, 32],
      [23, 9],
      [15, 54],
      [19, -132],
      [27, -10],
      [29, 34],
      [29, -20],
      [27, -40],
      [-12, -65],
      [11, -44],
      [-11, -40],
      [13, -11],
      [4, -65],
      [-13, -38],
      [21, -54],
      [2, -58],
      [21, 10],
      [-11, -34],
      [2, -48],
      [-71, -21],
      [-6, -34],
      [-20, 19],
      [-26, -18],
      [-28, -58],
      [8, -64],
      [-26, -8],
      [-23, 71],
      [-38, 47],
      [-57, -4],
      [-14, 35],
      [-28, 18],
      [-27, 58],
      [-35, 42],
      [-40, 19],
      [-32, 72],
      [-25, 10],
      [-2, 70],
      [-28, 97],
    ],
    [
      [3147, 79003],
      [17, 23],
      [22, 53],
      [25, 5],
      [37, 40],
      [9, 27],
      [28, -21],
      [14, 19],
      [8, 44],
      [22, -19],
      [3, 72],
      [24, -11],
      [-17, 106],
      [20, 32],
      [8, -16],
      [15, 18],
      [-18, 35],
      [4, 39],
      [17, 23],
      [29, -1],
      [9, -68],
      [15, 7],
      [-7, 50],
      [13, 31],
      [-53, 47],
      [-14, -21],
      [-32, 81],
      [0, 46],
      [31, 92],
      [42, 50],
      [36, 32],
      [6, -15],
      [23, 13],
      [16, -63],
      [-16, -42],
      [7, -35],
      [17, -18],
      [14, 53],
      [6, -33],
      [15, 29],
      [-1, 41],
      [18, 63],
      [15, -58],
      [11, 26],
      [20, -62],
      [-8, -56],
      [-23, -13],
      [-24, -70],
      [-40, -70],
      [2, -39],
      [34, 54],
      [58, 64],
      [4, 22],
      [22, 22],
      [7, -19],
      [-5, -72],
      [-16, -51],
      [-26, -34],
      [-6, -23],
      [-45, -51],
      [-30, -20],
      [12, -46],
      [-16, -1],
      [-4, -61],
      [-16, 17],
      [-7, -70],
      [-20, 25],
      [-4, -76],
      [-36, -13],
      [-22, 30],
      [-10, -31],
      [-12, 23],
      [-21, -37],
      [-6, 11],
      [-44, -73],
      [-3, -31],
      [-23, 4],
      [-16, -23],
      [-13, -60],
      [-28, 23],
      [-9, -45],
      [-49, 40],
      [-15, 36],
    ],
    [
      [3070, 93368],
      [7, 34],
      [34, 50],
      [123, 108],
      [63, 74],
      [48, 74],
      [45, 56],
      [42, 64],
      [84, 105],
      [55, 56],
      [146, 167],
      [172, 154],
      [133, 90],
      [87, 45],
      [135, 15],
      [52, -11],
      [34, -31],
      [-41, -11],
      [7, -38],
      [-10, -71],
      [-31, -77],
      [1, -70],
      [12, -56],
      [-21, -59],
      [-49, -33],
      [-4, -20],
      [49, 7],
      [42, -151],
      [40, -3],
      [36, 32],
      [42, -1],
      [49, -30],
      [47, 21],
      [69, 15],
      [32, -58],
      [50, 21],
      [18, -34],
      [52, 32],
      [18, 26],
      [84, -65],
      [18, 59],
      [26, 44],
      [37, 150],
      [18, 26],
      [40, -9],
      [8, -39],
      [32, -12],
      [31, 27],
      [26, 0],
      [-32, 110],
      [-71, 55],
      [-45, 24],
      [-48, -1],
      [-60, -60],
      [13, 112],
      [-3, 83],
      [-62, 114],
      [-22, 91],
      [-26, 35],
      [-59, 14],
      [-8, 56],
      [-32, 90],
      [7, 50],
      [27, 18],
      [10, 43],
      [16, -37],
      [24, 28],
      [27, -89],
      [36, -91],
      [24, -10],
      [-19, -101],
      [3, -55],
      [28, -50],
      [57, -123],
      [53, -68],
      [39, 18],
      [30, 28],
      [9, 49],
      [-45, 2],
      [-10, 45],
      [-56, 70],
      [-53, 112],
      [10, 52],
      [0, 60],
      [14, 23],
      [1, 57],
      [33, 93],
      [30, -32],
      [22, 3],
      [1, 28],
      [-38, 55],
      [-25, -8],
      [-28, 57],
      [-87, -29],
      [-32, -37],
      [-34, 0],
      [-39, -19],
      [-34, 17],
      [-20, 43],
      [-17, -16],
      [-21, 23],
      [-4, -51],
      [-36, 39],
      [-91, 42],
      [-54, 31],
      [-48, 15],
      [-22, 30],
      [1, 98],
      [-22, 163],
      [-52, 216],
      [-20, 58],
      [-36, 62],
      [-91, 101],
      [-145, 228],
      [-21, 24],
      [-51, 87],
      [-50, 49],
      [-54, 37],
      [-51, 23],
      [-29, 35],
      [-19, 70],
      [-54, 84],
      [-45, 40],
      [-81, 41],
      [-42, -6],
      [37, 40],
      [92, 59],
      [20, 46],
      [3, 57],
      [19, 76],
      [11, 236],
      [-8, 117],
      [179, -31],
      [68, 6],
      [144, 42],
      [79, 28],
      [77, 15],
      [77, 63],
      [41, 65],
      [29, 30],
      [53, 87],
      [81, 192],
      [21, 92],
      [7, 79],
      [-2, 186],
      [39, 233],
      [84, 183],
      [65, 179],
      [37, 77],
      [129, 162],
      [96, -35],
      [69, -3],
      [68, 40],
      [64, 53],
      [93, 104],
      [74, 108],
      [44, 86],
      [114, 188],
      [33, 31],
      [99, 63],
      [7, -47],
      [55, -44],
      [82, -12],
      [68, 15],
      [13, 24],
      [32, -3],
      [61, 17],
      [73, 51],
      [74, 85],
      [71, 121],
      [36, 88],
      [86, 185],
      [68, 76],
      [12, -68],
      [47, -38],
      [39, -2],
      [39, -20],
      [16, -82],
      [27, 41],
      [99, -49],
      [15, -98],
      [-54, -71],
      [-35, -63],
      [-41, -4],
      [12, -146],
      [81, -15],
      [44, 59],
      [-7, 76],
      [16, 8],
      [31, 67],
      [23, 12],
      [19, -48],
      [4, 63],
      [-27, 43],
      [35, 55],
      [21, -47],
      [-3, 65],
      [15, 22],
      [71, -74],
      [45, -66],
      [13, -42],
      [-11, -33],
      [1, -109],
      [9, -49],
      [61, 10],
      [35, -37],
      [16, -40],
      [48, 62],
      [30, 75],
      [112, 0],
      [69, 42],
      [53, -11],
      [40, -34],
      [84, -2],
      [61, -32],
      [45, -35],
      [9, -34],
      [-26, -11],
      [-26, -83],
      [-26, -30],
      [14, -93],
      [25, 5],
      [19, -24],
      [45, -6],
      [10, -28],
      [69, -20],
      [33, 9],
      [-17, -43],
      [9, -25],
      [-53, -26],
      [-8, -24],
      [20, -25],
      [89, 6],
      [72, -41],
      [14, -33],
      [28, 5],
      [44, 86],
      [57, 15],
      [24, -18],
      [10, 34],
      [40, 7],
      [29, -27],
      [15, -59],
      [42, 27],
      [38, 8],
      [58, 83],
      [13, -22],
      [45, 20],
      [21, -15],
      [34, 26],
      [12, -30],
      [66, -8],
      [62, -72],
      [28, -1],
      [19, -24],
      [26, 31],
      [24, -8],
      [37, -73],
      [0, -45],
      [35, -19],
      [41, 51],
      [1, -63],
      [26, 57],
      [81, -77],
      [14, -67],
      [24, -23],
      [49, 1],
      [43, -15],
      [29, 36],
      [23, -73],
      [48, -10],
      [29, 45],
      [43, -12],
      [62, 12],
      [66, -10],
      [49, -38],
      [50, -3],
      [17, 28],
      [65, -95],
      [28, -8],
      [32, -54],
      [45, -16],
      [20, -30],
      [45, -12],
      [17, -26],
      [27, 32],
      [66, -20],
      [45, 77],
      [48, 6],
      [9, 20],
      [84, 49],
      [18, 24],
      [86, 30],
      [42, -25],
      [48, 32],
      [9, -18],
      [79, -73],
      [53, -37],
      [70, -80],
      [26, -67],
      [37, -11],
      [87, -97],
      [68, -40],
      [52, -62],
      [27, -47],
      [61, -13],
      [58, -45],
      [0, -9012],
      [2, -971],
      [-1, -889],
      [130, -95],
      [17, 100],
      [135, -145],
      [81, 180],
      [170, 20],
      [1, -39],
      [-33, -272],
      [47, -112],
      [66, -76],
      [26, -22],
      [11, -116],
      [29, -80],
      [266, -580],
      [30, -299],
      [-8, -93],
      [22, 4],
      [51, 108],
      [111, 158],
      [11, 23],
      [68, 8],
      [32, 139],
      [-2, 209],
      [30, -19],
      [18, 19],
      [19, 71],
      [-1, 39],
      [-32, 47],
      [45, 48],
      [68, 28],
      [131, 158],
      [62, -115],
      [28, -88],
      [11, -2],
      [24, -70],
      [0, -104],
      [-12, -24],
      [1, -37],
      [16, -47],
      [-5, -42],
      [18, -76],
      [73, -38],
      [5, -66],
      [32, -73],
      [24, 0],
      [29, -108],
      [-6, -69],
      [26, -20],
      [-6, -46],
      [22, -71],
      [114, -152],
      [32, -119],
      [46, -120],
      [50, -110],
      [-23, -49],
      [33, -134],
      [47, -140],
      [28, -176],
      [57, -182],
      [32, -161],
      [30, -111],
      [25, -123],
      [53, -180],
      [32, -155],
      [-33, -140],
      [89, -52],
      [-21, -205],
      [71, -81],
      [-8, -61],
      [11, -57],
      [7, -119],
      [71, 14],
      [33, -77],
      [82, -115],
      [23, -48],
      [85, -47],
      [44, -115],
      [44, -33],
      [11, -116],
      [23, -15],
      [27, -36],
      [40, 23],
      [28, -143],
      [-3, -90],
      [-20, -107],
      [-18, -67],
      [1, -60],
      [10, -38],
      [-5, -118],
      [12, -104],
      [11, -46],
      [6, -133],
      [12, -63],
      [-32, -100],
      [-24, -122],
      [-1, -33],
      [-20, -90],
      [-23, -77],
      [-37, -97],
      [-27, -55],
      [-19, -14],
      [3, -46],
      [-19, -23],
      [-12, 40],
      [-1, 56],
      [-13, 24],
      [-1, -44],
      [-12, -22],
      [-18, 18],
      [-13, 52],
      [-4, 108],
      [3, 57],
      [-17, 33],
      [8, 103],
      [-9, 6],
      [-16, 56],
      [-6, 64],
      [30, 63],
      [17, 63],
      [15, -8],
      [-3, 75],
      [-11, 82],
      [14, 122],
      [-9, 190],
      [-10, 67],
      [-43, 164],
      [-22, 55],
      [-12, 48],
      [-7, -34],
      [23, -62],
      [25, -85],
      [7, -72],
      [22, -90],
      [10, -131],
      [-16, -43],
      [-2, -79],
      [7, -92],
      [11, -62],
      [-9, -28],
      [-11, 96],
      [-8, 12],
      [3, -70],
      [-4, -74],
      [-36, -102],
      [-14, -5],
      [-24, 49],
      [19, 73],
      [11, 73],
      [-3, 38],
      [-25, -10],
      [10, -72],
      [-8, -42],
      [-33, -56],
      [-7, 1],
      [-23, 108],
      [-11, -45],
      [-25, 54],
      [-17, 18],
      [-12, 50],
      [-28, 68],
      [0, 76],
      [31, 31],
      [22, 51],
      [-20, 47],
      [7, 75],
      [-9, 39],
      [23, 44],
      [3, 24],
      [-18, 1],
      [-3, 74],
      [7, 43],
      [-41, -17],
      [6, -45],
      [11, -16],
      [-1, -37],
      [-13, -85],
      [-1, -60],
      [-19, -73],
      [-18, 13],
      [7, -93],
      [-10, -43],
      [-24, 52],
      [-25, 22],
      [-9, 30],
      [-12, 132],
      [-16, 70],
      [21, -29],
      [7, 75],
      [27, 37],
      [12, 147],
      [-8, 102],
      [10, 57],
      [6, -21],
      [12, 42],
      [7, 92],
      [-21, -11],
      [-4, -58],
      [-19, -30],
      [-21, -61],
      [13, -113],
      [-8, -42],
      [-33, 3],
      [-12, -43],
      [3, -30],
      [-17, -14],
      [-7, 34],
      [4, 67],
      [-19, 23],
      [-12, 128],
      [-32, -17],
      [0, -48],
      [-28, 118],
      [-3, 123],
      [8, 25],
      [25, 1],
      [7, 66],
      [13, 49],
      [30, 12],
      [16, -72],
      [7, 63],
      [-15, 168],
      [9, 3],
      [30, -45],
      [4, -59],
      [11, -32],
      [6, 23],
      [-9, 77],
      [-22, 35],
      [-19, 48],
      [-3, 53],
      [-11, 13],
      [-12, -25],
      [-10, 49],
      [-23, 32],
      [-5, 57],
      [12, 23],
      [-4, 64],
      [-22, 28],
      [-37, 66],
      [-13, 69],
      [-15, 33],
      [-13, 79],
      [29, 43],
      [-11, 58],
      [-18, -47],
      [-19, 18],
      [-2, -27],
      [-23, 58],
      [-31, 8],
      [-11, 56],
      [-27, -28],
      [-54, 76],
      [-8, 75],
      [15, 73],
      [18, -22],
      [33, 4],
      [9, 48],
      [-22, 3],
      [-32, 36],
      [2, 35],
      [-18, 125],
      [13, 81],
      [-24, -10],
      [-15, 19],
      [-16, 53],
      [7, 103],
      [20, 2],
      [16, -36],
      [33, -24],
      [63, -89],
      [5, 15],
      [-25, 58],
      [-20, 19],
      [-66, 130],
      [-3, 95],
      [-17, -15],
      [-2, -65],
      [-20, 3],
      [-39, 166],
      [-55, 147],
      [-11, 140],
      [9, 65],
      [-2, 52],
      [27, 41],
      [-13, 100],
      [-8, -2],
      [-9, -85],
      [-20, -30],
      [0, -42],
      [12, -22],
      [-13, -57],
      [-10, 10],
      [-22, -20],
      [-25, 11],
      [-36, 34],
      [-7, -15],
      [-35, 36],
      [-40, 174],
      [-4, 110],
      [-42, 140],
      [-13, 79],
      [19, 1],
      [-11, 174],
      [-19, -56],
      [1, -58],
      [-35, 132],
      [-8, 177],
      [-8, 92],
      [-21, 135],
      [-32, 116],
      [-36, 37],
      [-5, -16],
      [28, -38],
      [4, -41],
      [17, -39],
      [20, -131],
      [-15, 11],
      [-34, 140],
      [-22, 36],
      [-22, 10],
      [41, -92],
      [13, -85],
      [17, -29],
      [-7, -97],
      [9, -88],
      [13, -23],
      [-5, -24],
      [27, -124],
      [3, -55],
      [25, -139],
      [2, -32],
      [-14, 11],
      [27, -204],
      [9, -85],
      [1, -69],
      [-12, 8],
      [-1, -61],
      [12, -64],
      [-29, 23],
      [-19, 32],
      [-14, -4],
      [-18, 43],
      [-15, 66],
      [-10, 84],
      [-22, -16],
      [-33, 50],
      [-27, -37],
      [-50, -19],
      [3, 81],
      [-25, 16],
      [-4, 19],
      [30, 39],
      [-10, 69],
      [5, 53],
      [-28, 109],
      [0, 36],
      [-22, 84],
      [13, 24],
      [-2, 90],
      [-19, 64],
      [-12, 10],
      [15, -131],
      [-12, -125],
      [-27, -5],
      [-42, 70],
      [-26, 30],
      [-15, 150],
      [-11, -68],
      [-13, -22],
      [-44, 54],
      [-14, -20],
      [-10, 50],
      [-12, -18],
      [-3, -54],
      [45, -35],
      [7, 7],
      [45, -44],
      [33, -66],
      [30, -104],
      [-11, -44],
      [-24, -44],
      [6, -11],
      [33, 44],
      [7, 30],
      [27, 1],
      [7, -105],
      [26, -78],
      [16, -157],
      [-19, -44],
      [-43, -32],
      [-11, 10],
      [9, 47],
      [-18, 16],
      [-12, -17],
      [7, -39],
      [-10, -37],
      [-43, 22],
      [-11, -23],
      [5, -60],
      [-8, -35],
      [-29, 5],
      [-8, 78],
      [-36, 35],
      [3, 15],
      [-28, 74],
      [-17, 19],
      [-29, -19],
      [-35, 70],
      [-16, 15],
      [-56, 107],
      [-51, 75],
      [-2, 50],
      [-30, 70],
      [-37, 64],
      [-5, 28],
      [4, 75],
      [-15, 48],
      [-55, 121],
      [-30, 47],
      [-96, 89],
      [-36, 71],
      [-43, 66],
      [-98, 104],
      [-42, 49],
      [-91, 144],
      [-30, 39],
      [5, 29],
      [31, 89],
      [24, -14],
      [-9, -27],
      [24, 3],
      [0, 43],
      [21, 70],
      [-22, 7],
      [2, 77],
      [-14, 116],
      [7, 35],
      [22, 41],
      [-5, 34],
      [16, 30],
      [-13, 56],
      [-19, -51],
      [-2, -59],
      [-25, -21],
      [-21, -72],
      [-1, -49],
      [-107, -100],
      [-12, -28],
      [-28, -28],
      [-95, 22],
      [-67, 36],
      [-26, 32],
      [-123, 125],
      [-17, 56],
      [18, -10],
      [34, 24],
      [11, 71],
      [-33, 131],
      [3, 42],
      [-20, -17],
      [-31, 44],
      [6, -50],
      [45, -120],
      [-10, -21],
      [-54, -51],
      [-39, 0],
      [-49, 55],
      [-61, 24],
      [-32, 23],
      [-81, 40],
      [-45, 11],
      [-59, -4],
      [-63, -33],
      [-77, -12],
      [-80, -28],
      [-54, -48],
      [-39, 39],
      [-45, -26],
      [-64, -120],
      [-46, -115],
      [6, 65],
      [36, 103],
      [62, 117],
      [46, 2],
      [-16, 66],
      [-49, 48],
      [-8, 25],
      [-10, -82],
      [-26, 84],
      [-26, 30],
      [-17, -9],
      [-16, 27],
      [-71, 19],
      [9, 28],
      [38, 23],
      [-42, 33],
      [-19, -6],
      [-2, 25],
      [37, 156],
      [-15, 15],
      [-13, -36],
      [-29, -22],
      [-1, -57],
      [-20, -66],
      [-39, 12],
      [-70, 97],
      [1, 31],
      [-26, 36],
      [-39, 26],
      [-41, -35],
      [-22, 27],
      [13, 29],
      [31, 32],
      [25, 74],
      [-14, 10],
      [-18, -49],
      [-79, -93],
      [-29, -23],
      [-38, 5],
      [1, -54],
      [60, 27],
      [11, -24],
      [2, -53],
      [-17, 2],
      [-28, -37],
      [-18, 6],
      [-41, -38],
      [-41, -77],
      [-12, 2],
      [-12, 48],
      [47, 77],
      [-37, -12],
      [-17, 11],
      [-1, 54],
      [23, 83],
      [13, 27],
      [18, 2],
      [20, -31],
      [24, 17],
      [22, 41],
      [38, 13],
      [57, 58],
      [42, 20],
      [-9, 25],
      [-19, -2],
      [1, 71],
      [-11, -49],
      [-19, -20],
      [1, 30],
      [25, 65],
      [1, 21],
      [-33, -58],
      [-45, -47],
      [-19, -3],
      [-4, 30],
      [63, 112],
      [-6, 38],
      [-29, -60],
      [-38, -14],
      [-12, 26],
      [-15, -49],
      [-20, -14],
      [-54, 13],
      [-10, 58],
      [27, 19],
      [11, -9],
      [18, 25],
      [40, 16],
      [29, 28],
      [23, 65],
      [-25, 2],
      [-14, -46],
      [-23, -19],
      [-45, -2],
      [-18, 68],
      [-12, 3],
      [-17, -69],
      [-21, -8],
      [-4, 59],
      [16, 26],
      [17, -6],
      [-11, 44],
      [-3, 55],
      [13, 34],
      [26, 114],
      [96, 6],
      [-7, 38],
      [-91, -5],
      [-21, -63],
      [-27, -26],
      [-21, -77],
      [-31, -48],
      [-23, 12],
      [20, 36],
      [-10, 113],
      [-12, 53],
      [18, 30],
      [-22, 10],
      [-14, -23],
      [-1, -51],
      [12, -63],
      [-14, -63],
      [1, -41],
      [-13, -15],
      [-26, 48],
      [-2, -67],
      [-27, -45],
      [-21, 22],
      [0, 52],
      [-11, 19],
      [-7, -73],
      [-9, 15],
      [4, 129],
      [9, 62],
      [-15, 11],
      [-17, -130],
      [9, -111],
      [-4, -29],
      [-19, -9],
      [1, 49],
      [-27, 34],
      [-7, -46],
      [16, -65],
      [-13, -8],
      [-38, 16],
      [-34, -48],
      [-28, 9],
      [-5, 31],
      [14, 95],
      [42, 151],
      [1, 53],
      [49, 123],
      [16, 81],
      [-6, 18],
      [-73, -211],
      [-1, -35],
      [-18, -58],
      [-8, 8],
      [-8, 69],
      [-12, -1],
      [-3, -81],
      [-11, -54],
      [-18, -42],
      [-3, -64],
      [-16, -68],
      [-21, 27],
      [-7, -44],
      [24, -28],
      [-5, -91],
      [10, -8],
      [19, 85],
      [37, 6],
      [11, -22],
      [4, -91],
      [-14, -45],
      [-31, -32],
      [-22, -76],
      [1, -63],
      [21, 20],
      [17, 75],
      [30, 44],
      [30, -89],
      [0, -44],
      [10, -43],
      [-23, -192],
      [-26, 0],
      [-9, 52],
      [-19, 9],
      [1, -36],
      [-27, -44],
      [0, -17],
      [28, 14],
      [23, -27],
      [61, -124],
      [26, -85],
      [-15, -77],
      [-13, -26],
      [-34, -35],
      [-17, 16],
      [-14, -18],
      [-29, -6],
      [9, 51],
      [-26, 67],
      [9, 60],
      [-17, 63],
      [-16, -126],
      [0, -62],
      [-12, -41],
      [-19, 69],
      [-9, -8],
      [-7, -59],
      [-18, -33],
      [-34, 50],
      [-29, -40],
      [-15, 52],
      [-27, -21],
      [-22, 5],
      [-9, 28],
      [24, 74],
      [-9, 14],
      [-27, -38],
      [-29, -175],
      [-30, -42],
      [-9, 18],
      [14, 55],
      [13, 84],
      [-15, 172],
      [-16, 5],
      [-5, -28],
      [1, -81],
      [13, -53],
      [-10, -4],
      [-10, -72],
      [-17, 11],
      [-8, -20],
      [-5, -68],
      [-11, -17],
      [4, -47],
      [25, -31],
      [-6, -74],
      [-27, 32],
      [-12, 127],
      [8, 37],
      [-11, 78],
      [-17, 6],
      [6, -52],
      [-8, -49],
      [5, -196],
      [-5, -64],
      [-27, 74],
      [-1, 43],
      [-16, 28],
      [-34, 31],
      [3, -40],
      [24, -36],
      [-1, -63],
      [-69, -158],
      [-32, -91],
      [0, -36],
      [-16, -10],
      [-9, -86],
      [-12, 2],
      [-3, 70],
      [34, 211],
      [0, 29],
      [-26, -65],
      [-19, -111],
      [-12, 11],
      [-9, 142],
      [-13, -52],
      [-11, 2],
      [16, -62],
      [-5, -80],
      [-39, 0],
      [-8, -61],
      [-18, -24],
      [-22, -55],
      [7, -43],
      [-15, -41],
      [-16, -10],
      [0, 54],
      [-16, 36],
      [-13, -45],
      [-1, -53],
      [-22, -17],
      [-24, 31],
      [-9, -23],
      [-21, 38],
      [-7, 43],
      [-12, -36],
      [-21, -27],
      [6, -35],
      [-20, 0],
      [-5, -39],
      [-41, -7],
      [-6, 76],
      [-22, -14],
      [-21, 22],
      [3, 22],
      [-21, 8],
      [-3, 70],
      [8, 36],
      [16, 18],
      [5, 71],
      [32, 31],
      [9, -11],
      [29, 51],
      [33, 3],
      [0, 45],
      [33, 21],
      [34, 62],
      [31, -9],
      [-11, 69],
      [22, 26],
      [3, 32],
      [37, 102],
      [-13, 15],
      [-24, -22],
      [-60, -109],
      [-30, -20],
      [-18, -39],
      [-39, 16],
      [-43, 67],
      [-15, 40],
      [-5, 46],
      [18, 117],
      [13, 45],
      [15, 133],
      [27, 79],
      [17, 33],
      [35, 99],
      [11, 98],
      [0, 71],
      [23, 32],
      [5, 156],
      [4, 27],
      [-18, 44],
      [-22, 163],
      [39, 35],
      [5, 27],
      [63, 27],
      [89, 164],
      [92, 118],
      [51, -161],
      [41, -16],
      [13, -27],
      [34, 112],
      [30, 8],
      [36, -45],
      [19, 10],
      [63, -48],
      [65, -20],
      [30, -55],
      [-1, 27],
      [-22, 63],
      [-29, 36],
      [-38, -14],
      [-51, 63],
      [-24, -1],
      [-40, 42],
      [-25, 68],
      [-39, 66],
      [-29, 28],
      [18, 55],
      [24, 9],
      [31, 124],
      [23, 18],
      [8, 60],
      [46, 27],
      [30, 45],
      [-32, 50],
      [-20, 4],
      [-43, -64],
      [-11, -49],
      [-19, -14],
      [-12, -70],
      [0, -70],
      [-18, -31],
      [-25, 19],
      [-36, 7],
      [-74, -17],
      [-26, 43],
      [-28, 16],
      [-14, -52],
      [-87, -84],
      [-39, -154],
      [-36, -12],
      [-19, -31],
      [-33, 2],
      [-39, -63],
      [-48, -109],
      [-1, -29],
      [26, -124],
      [-2, -23],
      [-38, 25],
      [-19, -18],
      [-30, -52],
      [-21, -92],
      [-27, -29],
      [-32, -74],
      [-6, -73],
      [8, -34],
      [19, -24],
      [-40, -56],
      [-9, -67],
      [-13, -4],
      [-28, -70],
      [-19, -7],
      [-9, 28],
      [-25, -11],
      [4, -68],
      [16, -13],
      [-3, -30],
      [25, -42],
      [8, -35],
      [-12, -73],
      [-19, -47],
      [-7, -62],
      [-25, -21],
      [-4, -22],
      [-39, -2],
      [-15, 12],
      [-40, -31],
      [-18, 3],
      [-19, -60],
      [23, 16],
      [15, -20],
      [15, 30],
      [19, 1],
      [7, -50],
      [-16, -116],
      [-19, -16],
      [-26, -51],
      [-28, 37],
      [5, -34],
      [-13, -18],
      [-18, 18],
      [7, 35],
      [2, 75],
      [-22, 71],
      [3, -119],
      [-9, -55],
      [-18, -15],
      [-13, 25],
      [-6, -35],
      [16, -28],
      [-9, -53],
      [-49, -10],
      [17, -93],
      [-8, -32],
      [-27, -21],
      [-10, 8],
      [-24, -45],
      [-12, 13],
      [-36, -37],
      [5, -26],
      [20, -18],
      [-23, -32],
      [-7, -43],
      [2, -61],
      [-12, -44],
      [-24, -35],
      [24, -26],
      [-6, -59],
      [10, -60],
      [27, 63],
      [59, -23],
      [16, 22],
      [12, -22],
      [15, 25],
      [22, -78],
      [19, -27],
      [19, 13],
      [23, -34],
      [18, -53],
      [8, -53],
      [15, -22],
      [-28, -14],
      [-14, -118],
      [-12, -39],
      [-30, -25],
      [-11, -55],
      [-24, -33],
      [-48, 0],
      [-15, -17],
      [-4, -94],
      [-12, -33],
      [-27, 1],
      [-5, -20],
      [10, -79],
      [11, -32],
      [-27, -36],
      [-20, 15],
      [-2, -45],
      [20, -46],
      [-11, -81],
      [-21, -30],
      [-6, -33],
      [9, -24],
      [-23, 0],
      [-14, -52],
      [-26, 66],
      [-9, -7],
      [5, -57],
      [-4, -40],
      [-21, -3],
      [-12, -43],
      [-17, 16],
      [0, 27],
      [-20, -1],
      [-4, -39],
      [-22, -24],
      [-23, 31],
      [-28, -17],
      [-35, -69],
      [15, -52],
      [-9, -51],
      [-40, -44],
      [-28, -2],
      [1, -53],
      [14, -25],
      [-6, -40],
      [-20, -16],
      [-36, 59],
      [-10, 30],
      [-20, -20],
      [-5, -63],
      [1, -69],
      [-26, -27],
      [-3, -97],
      [-65, -7],
      [-21, 24],
      [-2, -74],
      [8, -71],
      [-20, 0],
      [-12, 37],
      [-21, 3],
      [-4, -39],
      [-32, -27],
      [-39, -92],
      [-15, -12],
      [-5, -44],
      [13, -11],
      [47, 64],
      [4, -50],
      [-6, -53],
      [-15, -7],
      [0, -31],
      [18, -38],
      [-10, -38],
      [-18, -26],
      [-2, -49],
      [-26, -44],
      [-8, -32],
      [2, -42],
      [-32, 14],
      [-31, -28],
      [-4, -70],
      [-12, -12],
      [-19, 75],
      [-8, -53],
      [-27, -42],
      [-11, -53],
      [-24, -6],
      [5, -50],
      [-17, -27],
      [-25, 43],
      [-24, 67],
      [-22, -16],
      [0, -51],
      [11, -5],
      [1, -36],
      [-29, -10],
      [-13, -67],
      [6, -32],
      [18, -6],
      [5, -52],
      [-36, -4],
      [-24, -15],
      [-17, 77],
      [-51, -38],
      [-18, -51],
      [-16, -3],
      [-9, -49],
      [19, -1],
      [27, 25],
      [20, -17],
      [6, -54],
      [-16, -47],
      [-43, 44],
      [-23, 11],
      [-5, -70],
      [-33, 6],
      [-23, 21],
      [-20, -33],
      [-27, -88],
      [2, -44],
      [47, -20],
      [32, -36],
      [-3, -29],
      [-32, -42],
      [1, -23],
      [18, -4],
      [25, 31],
      [16, -7],
      [-55, -78],
      [-23, -63],
      [1, -52],
      [-13, 50],
      [-10, -17],
      [16, -66],
      [-6, -50],
      [-7, 39],
      [-10, -2],
      [-2, -53],
      [-25, 80],
      [0, 95],
      [-19, -60],
      [8, -73],
      [-4, -67],
      [-24, -6],
      [3, 58],
      [-35, 1],
      [-16, -80],
      [-25, -9],
      [-75, -43],
      [-29, -22],
      [-7, -22],
      [-3, -74],
      [-17, 46],
      [5, 80],
      [-23, -19],
      [10, -30],
      [1, -104],
      [-16, -71],
      [6, -46],
      [-24, -81],
      [-32, -30],
      [2, 52],
      [24, 4],
      [-1, 40],
      [-10, 4],
      [2, 111],
      [18, 72],
      [-29, 39],
      [-28, 12],
      [-13, -18],
      [3, -45],
      [-12, -21],
      [-13, 22],
      [-25, -13],
      [-9, -82],
      [-35, -74],
      [-26, -20],
      [-37, 28],
      [-6, -29],
      [11, -44],
      [-20, -81],
      [1, -31],
      [-21, -37],
      [-12, 105],
      [-10, 13],
      [-14, -37],
      [-11, 14],
      [-18, -31],
      [31, -13],
      [-2, -68],
      [-32, -10],
      [-16, 25],
      [5, 39],
      [-13, 24],
      [-22, -22],
      [-19, -90],
      [-61, -85],
      [-26, 2],
      [-11, 29],
      [-26, -29],
      [-13, 4],
      [10, 156],
      [29, 96],
      [1, 46],
      [-15, 16],
      [-31, -2],
      [-24, -29],
      [-24, -101],
      [4, -129],
      [-40, -140],
      [-7, -12],
      [-14, -85],
      [-21, 36],
      [-19, -12],
      [13, -65],
      [10, -17],
      [1, -56],
      [-25, -38],
      [-19, 33],
      [0, 45],
      [-16, 15],
      [-13, -60],
      [10, -49],
      [-17, -47],
      [-14, 27],
      [-32, -8],
      [-16, 18],
      [-14, 74],
      [32, 6],
      [-21, 47],
      [-8, 104],
      [-21, 56],
      [-11, 7],
      [-16, -33],
      [-10, -65],
      [7, -27],
      [14, 0],
      [18, -70],
      [-11, -46],
      [14, -95],
      [0, -52],
      [-22, 30],
      [-20, -19],
      [3, -26],
      [-17, -30],
      [-18, -7],
      [-22, 28],
      [-16, 59],
      [4, 36],
      [-13, 56],
      [-21, 37],
      [-31, -25],
      [-10, -56],
      [49, -85],
      [4, -31],
      [-50, -111],
      [-24, -21],
      [-20, -33],
      [16, -56],
      [27, 2],
      [9, 24],
      [22, -50],
      [13, -83],
      [-26, 6],
      [8, 34],
      [-17, 6],
      [-10, -28],
      [-16, 22],
      [-17, 62],
      [-25, -39],
      [2, -69],
      [-18, -1],
      [-28, -50],
      [-23, 18],
      [-37, 10],
      [-45, -5],
      [-34, -14],
      [-41, -40],
      [-29, -71],
      [-4, -69],
      [-29, -53],
      [-51, -33],
      [-29, 3],
      [-28, 28],
      [-9, 30],
      [-9, 74],
      [-10, 30],
      [-1, 55],
      [8, 29],
      [44, 41],
      [14, 25],
      [23, 110],
      [19, 110],
      [-1, 29],
      [22, 54],
      [14, 13],
      [25, -46],
      [38, 39],
      [25, 49],
      [25, 0],
      [37, 81],
      [34, 20],
      [36, -14],
      [31, 5],
      [1, -37],
      [28, -72],
      [9, -61],
      [-5, -50],
      [27, 24],
      [-8, 52],
      [2, 37],
      [30, -30],
      [-15, 42],
      [2, 77],
      [-10, 109],
      [32, 46],
      [26, 21],
      [42, -15],
      [21, 14],
      [10, 69],
      [-16, 4],
      [4, 28],
      [18, 10],
      [7, 38],
      [18, -4],
      [26, 99],
      [3, -32],
      [15, -20],
      [21, 48],
      [-5, 83],
      [-20, -9],
      [27, 68],
      [64, 206],
      [33, 52],
      [23, 62],
      [19, 13],
      [27, 42],
      [25, 68],
      [27, 14],
      [35, 39],
      [37, 20],
      [89, 70],
      [30, -9],
      [10, 18],
      [45, 5],
      [10, -10],
      [-20, -27],
      [-1, -47],
      [14, -2],
      [-3, -49],
      [-29, -18],
      [-3, -85],
      [38, -98],
      [11, 22],
      [27, -39],
      [4, 19],
      [-29, 53],
      [-3, 85],
      [-6, 32],
      [26, -28],
      [57, 3],
      [7, -86],
      [23, 7],
      [26, -36],
      [7, 22],
      [-14, 40],
      [27, 15],
      [-56, 89],
      [-32, 36],
      [1, 58],
      [-16, -7],
      [39, 166],
      [15, 123],
      [11, 56],
      [23, 44],
      [36, 96],
      [18, 13],
      [40, 74],
      [30, 81],
      [82, 96],
      [41, 74],
      [35, 39],
      [68, 106],
      [17, 42],
      [29, -68],
      [19, -14],
      [31, 19],
      [8, 59],
      [-13, 47],
      [-2, 46],
      [15, 122],
      [29, 108],
      [41, 130],
      [24, 62],
      [22, 37],
      [40, 41],
      [21, 52],
      [22, 87],
      [14, 15],
      [26, 62],
      [30, 25],
      [8, -74],
      [18, -15],
      [4, 41],
      [-10, 105],
      [-23, -2],
      [-6, 34],
      [2, 95],
      [9, 59],
      [25, 409],
      [14, 42],
      [38, 16],
      [12, 53],
      [-20, -9],
      [-34, 77],
      [-3, 62],
      [9, 97],
      [20, 106],
      [27, 33],
      [29, 101],
      [49, 102],
      [4, 57],
      [19, 93],
      [-5, 45],
      [13, 33],
      [-3, 43],
      [13, 38],
      [-20, 0],
      [-11, -32],
      [0, -38],
      [-21, -53],
      [-28, -31],
      [-38, -27],
      [-21, -31],
      [-29, -22],
      [-5, -21],
      [-41, -28],
      [-44, -61],
      [-79, -73],
      [-26, 5],
      [-28, 53],
      [-5, 73],
      [-20, 49],
      [-40, 38],
      [2, 46],
      [11, 17],
      [9, 167],
      [-12, -3],
      [-25, -101],
      [-41, -54],
      [-6, -58],
      [5, -58],
      [-8, -37],
      [-14, -12],
      [-3, -32],
      [9, -80],
      [16, -91],
      [19, -76],
      [-26, -87],
      [-28, -21],
      [-42, 32],
      [-39, 161],
      [-47, 208],
      [-26, 73],
      [-23, 42],
      [-31, 13],
      [16, 65],
      [-16, 44],
      [-25, -9],
      [-6, -87],
      [-15, 7],
      [1, -65],
      [-29, -30],
      [-24, 79],
      [3, 26],
      [-19, 19],
      [-11, -30],
      [-16, 6],
      [-1, 59],
      [-22, -18],
      [-25, 61],
      [18, 47],
      [-17, 89],
      [-44, -52],
      [-46, -72],
      [-31, -62],
      [-20, -95],
      [-13, 57],
      [-36, -33],
      [-94, -124],
      [-10, -41],
      [0, -49],
      [-41, -38],
      [-8, -26],
      [-22, -10],
      [-15, -44],
      [-20, -15],
      [-4, 55],
      [-29, 45],
      [-54, -20],
      [-29, 33],
      [49, 47],
      [15, -39],
      [18, 12],
      [5, 50],
      [25, 77],
      [3, 60],
      [-8, 85],
      [1, 81],
      [-16, 74],
      [5, 21],
      [-16, 20],
      [-29, 97],
      [-20, 139],
      [29, 128],
      [21, 23],
      [24, 79],
      [24, 26],
      [-15, 77],
      [-18, 44],
      [-15, 64],
      [-10, 107],
      [-50, 162],
      [-3, 74],
      [-25, 67],
      [-10, 63],
      [-30, 85],
      [-10, 44],
      [-22, 9],
      [-11, -37],
      [-2, -74],
      [6, -37],
      [-8, -56],
      [-12, -21],
      [-27, -10],
      [-18, 21],
      [-19, -54],
      [-36, -29],
      [-50, -68],
      [-73, -48],
      [-88, -28],
      [-75, 10],
      [-51, 38],
      [-13, 32],
      [-13, 99],
      [23, 18],
      [-18, 69],
      [-54, 62],
      [-32, 108],
      [-5, 34],
      [-33, 51],
      [-18, 62],
      [-42, 8],
      [-31, 42],
      [-47, 110],
      [23, 32],
      [24, 55],
      [-2, 36],
      [-24, 6],
      [-38, -54],
      [-48, 10],
      [-16, 51],
      [11, 32],
      [32, 1],
      [57, 128],
      [10, -4],
      [17, 45],
      [-16, 34],
      [-4, 41],
      [32, 24],
      [-27, 7],
      [5, 70],
      [27, 78],
      [-17, 3],
      [-18, -48],
      [-40, 42],
      [-6, 40],
      [22, 49],
      [27, -6],
      [19, 23],
      [0, 45],
      [-17, -21],
      [-30, 32],
      [-16, 54],
      [2, 23],
      [-20, 7],
      [-13, 35],
      [-10, -14],
      [-12, -99],
      [-14, -6],
      [-38, 16],
      [-10, 21],
      [-10, 66],
      [1, 129],
      [-11, 19],
      [-43, 10],
      [-18, 37],
      [-10, 98],
      [42, 44],
      [6, 38],
      [-17, 46],
      [-30, 31],
      [-45, -27],
      [0, -46],
      [-21, 23],
      [-9, 88],
      [8, 147],
      [6, 11],
      [-2, -107],
      [92, 47],
      [0, 19],
      [-35, 20],
      [-20, 28],
      [-24, 82],
      [2, 18],
      [36, 19],
      [55, -8],
      [33, 25],
      [-29, 134],
      [-4, 46],
      [3, 84],
      [21, 77],
      [101, 278],
      [4, 29],
      [27, 77],
      [29, 61],
      [5, 70],
      [18, 67],
      [21, 34],
      [19, -4],
      [9, 23],
      [-11, 115],
      [26, 188],
      [18, 70],
      [38, 61],
      [-18, 24],
      [4, 22],
      [58, 133],
      [60, 46],
      [48, 11],
      [42, -45],
      [43, -11],
      [32, -84],
      [24, -6],
      [6, -26],
      [54, -88],
      [73, 24],
      [61, 124],
      [4, 47],
      [44, 29],
      [63, 172],
      [23, 89],
      [23, 39],
      [-9, 58],
      [14, 5],
      [28, -28],
      [22, -5],
      [13, -77],
      [52, 0],
      [45, 20],
      [26, -20],
      [77, 28],
      [48, 38],
      [9, 51],
      [56, 128],
      [38, 135],
      [0, 71],
      [-12, 81],
      [-23, 95],
      [-17, 121],
      [-1, 118],
      [-5, 52],
      [-71, 157],
      [-9, 32],
      [-41, 28],
      [-27, 1],
      [10, 97],
      [27, 33],
      [14, -25],
      [35, -20],
      [51, 7],
      [-10, 45],
      [31, 10],
      [41, 81],
      [2, 114],
      [-42, 122],
      [-47, 68],
      [-25, 48],
      [-1, -32],
      [-27, -48],
      [-20, -86],
      [-42, -30],
      [-42, 42],
      [-59, -93],
      [-81, -34],
      [-18, -71],
      [-85, -103],
      [-21, -70],
      [-5, -99],
      [-44, -70],
      [-4, 93],
      [-15, 110],
      [-23, 50],
      [-28, -3],
      [4, 34],
      [-32, 46],
      [-9, 36],
      [-38, -60],
      [16, -45],
      [21, -7],
      [16, -39],
      [24, 11],
      [2, -48],
      [-22, -81],
      [-19, -11],
      [-22, 82],
      [-55, 76],
      [-41, 33],
      [-64, 13],
      [-41, -27],
      [-27, 12],
      [-52, 3],
      [-45, -22],
      [-108, -112],
      [-58, -17],
      [-111, 74],
      [-94, 45],
      [-47, 14],
      [-88, 40],
      [-49, 79],
      [-20, 96],
      [1, 74],
      [20, 36],
      [-6, 64],
      [-28, 63],
      [-45, 56],
      [-1, 59],
      [-46, 64],
      [-10, 56],
      [39, -33],
      [33, 3],
      [9, 27],
      [24, 15],
      [16, 32],
      [-3, 55],
      [35, 61],
      [-38, 63],
      [-19, 9],
      [-29, -16],
      [-39, 15],
      [-64, 52],
      [-104, 21],
      [-49, 52],
      [-38, 63],
      [-55, 60],
      [-46, 30],
      [-15, 93],
    ],
    [
      [2812, 78476],
      [27, 27],
      [-1, 59],
      [18, 0],
      [10, 36],
      [0, 57],
      [21, 33],
      [5, 57],
      [-10, 16],
      [11, 87],
      [46, 106],
      [16, -26],
      [27, 16],
      [28, -3],
      [-9, 65],
      [-12, 5],
      [9, 77],
      [-6, 26],
      [18, 76],
      [40, 67],
      [54, 37],
      [29, -53],
      [31, 1],
      [2, -23],
      [-21, -74],
      [5, -60],
      [-55, -95],
      [-65, -72],
      [-19, -66],
      [-1, -36],
      [-28, -81],
      [-15, -58],
      [-25, -10],
      [-28, -71],
      [-15, -17],
      [-4, -51],
      [-15, 21],
      [-27, -49],
      [-54, -69],
      [13, 45],
    ],
    [
      [2752, 78371],
      [29, 49],
      [-1, -45],
      [-26, -25],
      [-2, 21],
    ],
    [
      [2615, 78610],
      [4, 50],
      [19, 16],
      [4, -44],
      [-9, -45],
      [-12, -8],
      [-6, 31],
    ],
    [
      [2607, 82847],
      [50, -13],
      [29, 5],
      [10, -14],
      [-27, -68],
      [-23, 4],
      [-9, 46],
      [-20, 10],
      [-10, 30],
    ],
    [
      [2611, 78728],
      [8, -39],
      [-15, 13],
      [7, 26],
    ],
    [
      [2547, 78457],
      [17, 17],
      [23, -3],
      [-2, 19],
      [27, 23],
      [19, -10],
      [10, -25],
      [-17, -105],
      [-30, 50],
      [-25, -29],
      [-19, 14],
      [-3, 49],
    ],
    [
      [2517, 78521],
      [8, 26],
      [23, -16],
      [1, -31],
      [-14, -31],
      [-13, 16],
      [-5, 36],
    ],
    [
      [2497, 78313],
      [4, 72],
      [33, -18],
      [-7, -57],
      [-30, 3],
    ],
    [
      [2431, 83489],
      [9, 43],
      [22, 15],
      [12, -10],
      [29, 22],
      [-2, -56],
      [-32, -62],
      [-5, 31],
      [-33, 17],
    ],
    [
      [2316, 78170],
      [5, 42],
      [40, 72],
      [31, -27],
      [1, -27],
      [-13, -58],
      [-19, 2],
      [-17, -26],
      [-15, -48],
      [-15, 21],
      [2, 49],
    ],
    [
      [2228, 78152],
      [9, -32],
      [-16, 2],
      [7, 30],
    ],
    [
      [2183, 78046],
      [17, 42],
      [16, -37],
      [-12, -55],
      [-19, -1],
      [-2, 51],
    ],
    [
      [2036, 90914],
      [2, 37],
      [25, 87],
      [-3, 75],
      [8, 18],
      [-5, 57],
      [21, 3],
      [8, -42],
      [-4, -48],
      [12, -34],
      [64, -57],
      [77, -48],
      [55, -20],
      [58, 87],
      [58, 58],
      [58, -14],
      [29, -69],
      [23, -15],
      [15, -104],
      [-2, -38],
      [53, -56],
      [56, -14],
      [22, -32],
      [9, -35],
      [36, -20],
      [88, -20],
      [14, 6],
      [102, -55],
      [-27, -131],
      [-22, -43],
      [-51, 35],
      [-43, -1],
      [-50, -29],
      [-44, -89],
      [-10, -61],
      [1, -53],
      [-20, -46],
      [-30, 22],
      [3, 24],
      [-26, 119],
      [-32, 62],
      [-50, 60],
      [-39, -5],
      [-11, 69],
      [-17, 55],
      [-54, 80],
      [-86, 69],
      [-65, 11],
      [-47, -44],
      [-18, -58],
      [-36, -34],
      [-28, 33],
      [-49, 36],
      [-24, 83],
      [-7, 56],
      [3, 73],
    ],
    [
      [1818, 77819],
      [15, 59],
      [33, 49],
      [12, -2],
      [27, -39],
      [-1, -41],
      [-28, -51],
      [-32, -27],
      [-22, -1],
      [-4, 53],
    ],
    [
      [1695, 87369],
      [6, 69],
      [25, 52],
      [11, -3],
      [-4, -58],
      [12, -54],
      [33, -70],
      [48, -63],
      [22, -14],
      [25, 13],
      [57, -94],
      [-21, -19],
      [-9, 37],
      [-51, 8],
      [-26, -17],
      [-33, 46],
      [-58, 136],
      [-37, 31],
    ],
    [
      [1687, 87598],
      [8, -5],
      [5, -84],
      [-20, 42],
      [7, 47],
    ],
    [
      [1421, 77626],
      [35, 0],
      [33, -31],
      [9, 30],
      [14, -2],
      [33, 27],
      [25, -1],
      [-6, -28],
      [10, -29],
      [8, 15],
      [31, -24],
      [23, 16],
      [10, -11],
      [32, 11],
      [5, -12],
      [41, -7],
      [-25, -23],
      [-16, 6],
      [-14, -22],
      [-44, -1],
      [-22, -35],
      [-8, 16],
      [-16, -19],
      [-19, 4],
      [-18, 25],
      [-52, 3],
      [-9, -15],
      [-29, 19],
      [-10, 49],
      [-11, -1],
      [-10, 40],
    ],
    [
      [1064, 77503],
      [55, 37],
      [11, -28],
      [25, 50],
      [3, -22],
      [19, 38],
      [5, 29],
      [18, -29],
      [27, 8],
      [8, 34],
      [6, -24],
      [35, 37],
      [1, 42],
      [44, 10],
      [-13, 41],
      [43, -5],
      [13, 34],
      [-1, 36],
      [-32, 7],
      [-23, 29],
      [5, 26],
      [21, -16],
      [12, 36],
      [-2, 39],
      [38, 46],
      [33, -32],
      [22, -76],
      [1, -31],
      [-21, -85],
      [-34, 8],
      [-4, -43],
      [33, -79],
      [-3, -24],
      [-15, 21],
      [-17, -10],
      [-4, -27],
      [-16, -4],
      [-20, 23],
      [-19, -95],
      [-25, 31],
      [-64, -55],
      [-13, 29],
      [-29, 12],
      [-23, -6],
      [-13, -35],
      [-22, -8],
      [-33, 6],
      [-32, 25],
    ],
    [
      [1013, 77451],
      [17, 17],
      [7, -29],
      [-22, -4],
      [-2, 16],
    ],
    [
      [1005, 77685],
      [16, -19],
      [-11, -12],
      [-5, 31],
    ],
    [
      [949, 77433],
      [5, 9],
      [40, -3],
      [1, -26],
      [-19, 3],
      [-22, -24],
      [-5, 41],
    ],
    [
      [890, 77452],
      [11, 14],
      [28, -1],
      [15, -90],
      [-16, 5],
      [-17, 49],
      [-21, 23],
    ],
    [
      [821, 77563],
      [14, 45],
      [26, -9],
      [23, -80],
      [-20, -38],
      [15, -56],
      [-13, -34],
      [-18, -2],
      [-18, 22],
      [3, 57],
      [-7, 2],
      [-8, 77],
      [3, 16],
    ],
    [
      [811, 77269],
      [5, 56],
      [12, 10],
      [10, -27],
      [19, 10],
      [-12, 22],
      [34, 30],
      [10, -23],
      [-2, -55],
      [-23, 0],
      [13, -52],
      [-29, 29],
      [2, -40],
      [-12, 12],
      [-5, -39],
      [-7, 45],
      [-15, 22],
    ],
    [
      [601, 77040],
      [11, 67],
      [15, 16],
      [7, 36],
      [-13, 66],
      [4, 27],
      [32, 7],
      [7, 59],
      [-13, 69],
      [10, 45],
      [15, 4],
      [18, -20],
      [19, 59],
      [9, -14],
      [3, -74],
      [-20, -29],
      [-2, -50],
      [13, -20],
      [19, 4],
      [31, 26],
      [30, 5],
      [7, -64],
      [-7, -88],
      [-15, -12],
      [-36, 18],
      [-13, -52],
      [-18, -12],
      [-13, -41],
      [-23, 31],
      [-6, -25],
      [6, -48],
      [-11, 17],
      [-13, -26],
      [-4, 55],
      [-14, 29],
      [-19, -108],
      [-14, 11],
      [-2, 32],
    ],
    [
      [469, 77371],
      [13, 9],
      [2, -26],
      [-14, -17],
      [-1, 34],
    ],
    [
      [402, 77131],
      [18, 33],
      [24, -17],
      [26, 34],
      [50, 39],
      [21, 43],
      [2, 128],
      [12, 16],
      [16, -10],
      [15, -44],
      [-26, -98],
      [5, -86],
      [-7, -38],
      [-33, -31],
      [-36, 61],
      [-27, -33],
      [-40, -10],
      [-1, -43],
      [-10, 5],
      [-9, 51],
    ],
    [
      [257, 77332],
      [8, 29],
      [29, 17],
      [39, -5],
      [11, -42],
      [-2, -30],
      [19, -32],
      [15, 17],
      [18, -17],
      [33, 34],
      [-10, -40],
      [-41, -32],
      [-12, -71],
      [4, -31],
      [-12, -31],
      [-8, 16],
      [-9, -44],
      [8, -57],
      [-8, -5],
      [-9, 56],
      [-14, -24],
      [-16, 48],
      [-13, 8],
      [4, 28],
      [41, 25],
      [-3, 64],
      [-20, 1],
      [-13, 34],
      [-39, 66],
      [0, 18],
    ],
    [
      [130, 77016],
      [32, -12],
      [-3, -18],
      [-27, 7],
      [-2, 23],
    ],
    [
      [81, 76979],
      [27, -17],
      [7, -23],
      [-25, 5],
      [-9, 35],
    ],
    [
      [77, 77233],
      [14, 52],
      [20, -35],
      [0, -61],
      [-19, -10],
      [-15, 54],
    ],
    [
      [43, 76751],
      [8, 25],
      [10, -22],
      [5, -50],
      [-12, -2],
      [-10, -32],
      [-1, 81],
    ],
    [
      [3, 76640],
      [12, 18],
      [6, -59],
      [-18, -25],
      [0, 66],
    ],
    [
      [99917, 77451],
      [12, -2],
      [12, 35],
      [26, 14],
      [31, -61],
      [-9, -68],
      [-24, -42],
      [-12, -5],
      [-25, 29],
      [-11, 29],
      [0, 71],
    ],
    [
      [99678, 77049],
      [5, 24],
      [26, -29],
      [19, 3],
      [27, -24],
      [4, -31],
      [24, -42],
      [27, -78],
      [25, -26],
      [11, -57],
      [44, -11],
      [21, -33],
      [-18, -19],
      [-9, 14],
      [-29, -16],
      [-15, 41],
      [-41, 72],
      [-30, 101],
      [-30, 43],
      [-17, -8],
      [-22, 25],
      [-22, 51],
    ],
    [
      [99628, 77446],
      [9, 11],
      [20, -16],
      [11, -33],
      [-14, -49],
      [-10, -4],
      [-16, 91],
    ],
    [
      [99570, 77271],
      [19, -7],
      [21, -67],
      [-22, 15],
      [-18, 59],
    ],
    [
      [99530, 77510],
      [7, 22],
      [17, -22],
      [3, -34],
      [-17, -20],
      [-10, 54],
    ],
    [
      [99282, 77351],
      [24, 27],
      [15, 50],
      [39, 26],
      [6, 63],
      [16, 96],
      [11, 18],
      [20, -52],
      [-12, -32],
      [-8, -57],
      [-20, -53],
      [21, -18],
      [0, -35],
      [-13, -10],
      [-42, 17],
      [-17, -31],
      [-4, -70],
      [-11, 2],
      [-25, 40],
      [0, 19],
    ],
    [
      [98911, 77903],
      [26, -13],
      [-18, -27],
      [-8, 40],
    ],
    [
      [98408, 78327],
      [22, -8],
      [3, -26],
      [-24, 15],
      [-1, 19],
    ],
    [
      [98376, 78346],
      [14, -8],
      [0, -29],
      [-14, 37],
    ],
    [
      [98352, 78374],
      [20, -27],
      [-12, -2],
      [-8, 29],
    ],
    [
      [98210, 77943],
      [6, 31],
      [19, 27],
      [23, -6],
      [26, 67],
      [41, 5],
      [-17, -40],
      [-5, -37],
      [10, -104],
      [-21, 0],
      [-17, 52],
      [-35, -19],
      [-30, 24],
    ],
    [
      [97960, 78551],
      [47, 86],
      [33, 11],
      [100, -20],
      [29, -63],
      [24, -15],
      [35, -94],
      [2, -18],
      [-35, -8],
      [-21, 38],
      [-17, -71],
      [-9, -13],
      [-38, 15],
      [-26, -41],
      [-27, 32],
      [-12, 40],
      [-3, 63],
      [-32, 56],
      [-35, -24],
      [-15, 26],
    ],
    [
      [13347, 81071],
      [9, 23],
      [10, -28],
      [-5, -52],
      [-16, 34],
      [2, 23],
    ],
    [
      [13279, 80906],
      [61, 56],
      [7, -80],
      [13, -14],
      [-20, -68],
      [-24, -1],
      [-33, 63],
      [-4, 44],
    ],
    [
      [13241, 80901],
      [26, 65],
      [8, -25],
      [-26, -58],
      [-8, 18],
    ],
    [
      [13234, 81005],
      [16, 62],
      [-2, 43],
      [13, 20],
      [-14, 43],
      [-2, 70],
      [5, 39],
      [11, 9],
      [19, -32],
      [5, -35],
      [13, -7],
      [17, -40],
      [0, -165],
      [-9, -34],
      [-27, -2],
      [-13, 32],
      [-23, -36],
      [-9, 33],
    ],
    [
      [13172, 81388],
      [4, 66],
      [6, 1],
      [52, -135],
      [-12, -28],
      [-1, -68],
      [-15, -111],
      [-23, 74],
      [-9, 113],
      [-2, 88],
    ],
    [
      [12999, 82714],
      [4, 48],
      [9, -30],
      [-13, -18],
    ],
    [
      [12979, 82569],
      [2, 29],
      [21, 40],
      [21, -38],
      [-1, -22],
      [-24, -37],
      [-19, 28],
    ],
    [
      [12954, 82690],
      [20, 33],
      [17, 52],
      [-5, -50],
      [-18, -75],
      [-14, 40],
    ],
    [
      [12888, 80934],
      [18, 6],
      [-4, -53],
      [-14, 47],
    ],
    [
      [12850, 82395],
      [7, 53],
      [10, -24],
      [22, -97],
      [10, -68],
      [-13, -15],
      [-21, 61],
      [-9, 4],
      [-6, 86],
    ],
    [
      [12838, 82543],
      [18, 86],
      [21, 30],
      [30, -20],
      [24, 22],
      [28, -42],
      [4, -36],
      [-18, -53],
      [6, -82],
      [-16, -19],
      [-44, -22],
      [-23, 65],
      [-24, 29],
      [-6, 42],
    ],
    [
      [12768, 81460],
      [21, 27],
      [-2, -46],
      [-16, -11],
      [-3, 30],
    ],
    [
      [12700, 80811],
      [9, 0],
      [10, -128],
      [-15, 29],
      [-4, 99],
    ],
    [
      [12674, 81692],
      [9, 23],
      [1, 61],
      [20, -30],
      [1, -32],
      [-22, -72],
      [-9, 50],
    ],
    [
      [12659, 81749],
      [12, 9],
      [-1, -36],
      [-11, 27],
    ],
    [
      [12637, 81497],
      [8, 92],
      [8, 25],
      [32, -9],
      [10, -16],
      [-2, -35],
      [-16, -42],
      [8, -16],
      [20, 40],
      [5, 43],
      [13, -19],
      [19, 68],
      [19, -2],
      [16, -39],
      [-5, -60],
      [-15, -35],
      [-19, 15],
      [-13, -35],
      [17, -22],
      [-2, -37],
      [-22, -21],
      [-22, -50],
      [-9, -97],
      [-23, 78],
      [17, 61],
      [-1, 78],
      [-29, 51],
      [-14, -16],
    ],
    [
      [12629, 82086],
      [11, 22],
      [24, 102],
      [28, 10],
      [11, 20],
      [-22, 13],
      [-1, 47],
      [15, -22],
      [9, 34],
      [-36, 62],
      [14, 29],
      [-10, 86],
      [23, 49],
      [45, -24],
      [71, -17],
      [24, -82],
      [11, -73],
      [-5, -69],
      [14, -6],
      [13, -68],
      [17, -48],
      [17, 5],
      [57, -119],
      [12, -52],
      [33, -111],
      [3, -126],
      [29, -29],
      [8, -82],
      [8, -32],
      [31, -50],
      [13, -58],
      [-10, -6],
      [-19, 46],
      [-75, 98],
      [-3, -31],
      [-23, -74],
      [11, -8],
      [14, 47],
      [8, -19],
      [23, 10],
      [5, -37],
      [20, -13],
      [10, -29],
      [-38, -14],
      [8, -36],
      [32, 21],
      [14, -52],
      [16, -14],
      [11, -87],
      [8, -9],
      [-12, -49],
      [-20, 9],
      [2, -32],
      [22, -22],
      [11, 8],
      [3, 46],
      [14, 36],
      [9, -21],
      [5, -91],
      [-15, -34],
      [4, -36],
      [-22, -94],
      [-29, -40],
      [18, -23],
      [27, 59],
      [15, -10],
      [0, -203],
      [7, -72],
      [-20, -105],
      [-37, -9],
      [-26, 48],
      [-14, -19],
      [-17, 38],
      [-1, 37],
      [-38, -2],
      [17, 53],
      [27, -10],
      [1, 39],
      [-19, 42],
      [-19, 13],
      [-35, 78],
      [9, 38],
      [10, 115],
      [-15, 9],
      [-11, -58],
      [7, 101],
      [8, 28],
      [-11, 39],
      [-5, -55],
      [-27, -21],
      [14, -103],
      [-18, -58],
      [-47, 56],
      [-4, 35],
      [17, 58],
      [-18, 100],
      [-20, -5],
      [-10, 50],
      [-21, 3],
      [12, -78],
      [18, -65],
      [6, -72],
      [-7, -36],
      [15, -17],
      [20, -145],
      [24, -26],
      [-4, 58],
      [24, 18],
      [28, -65],
      [4, -124],
      [-14, -16],
      [-18, 74],
      [-7, -7],
      [23, -170],
      [-29, 0],
      [-26, 32],
      [-2, 60],
      [-20, 40],
      [-49, 177],
      [-10, 22],
      [-2, 84],
      [-12, 10],
      [-8, 61],
      [29, 8],
      [-27, 33],
      [3, 119],
      [-33, -28],
      [-10, 26],
      [-18, -19],
      [-9, 42],
      [6, 84],
      [33, 30],
      [11, -63],
      [17, 20],
      [-13, 29],
      [6, 39],
      [14, 20],
      [14, -14],
      [22, 44],
      [-29, 96],
      [14, 12],
      [-16, 32],
      [4, 66],
      [-24, -21],
      [-49, 87],
      [-4, 28],
      [16, -1],
      [-9, 50],
      [3, 35],
      [-27, 18],
      [6, -57],
      [-10, -13],
      [-32, 39],
      [-16, 58],
      [12, 52],
      [28, 14],
      [37, -54],
      [28, 35],
      [-17, 67],
      [-18, 16],
      [-12, -20],
      [-9, 17],
      [8, 30],
      [-2, 42],
      [7, 63],
      [-5, 16],
      [-13, -47],
      [-27, -65],
      [-22, -33],
      [-23, 38],
      [-5, 45],
    ],
    [
      [12611, 83642],
      [15, 25],
      [14, -33],
      [-27, -31],
      [-2, 39],
    ],
    [
      [12594, 82026],
      [14, 28],
      [11, -6],
      [4, -52],
      [-8, -48],
      [-10, 3],
      [-11, 75],
    ],
    [
      [12476, 82024],
      [28, 22],
      [1, -43],
      [31, 33],
      [8, 75],
      [7, -2],
      [-9, -101],
      [-22, -24],
      [-20, -56],
      [-18, 17],
      [8, 30],
      [-14, 49],
    ],
    [
      [12463, 83115],
      [17, 52],
      [16, 17],
      [7, 33],
      [33, -1],
      [1, 26],
      [28, -40],
      [11, -83],
      [18, -54],
      [31, -2],
      [9, -21],
      [10, 26],
      [-29, 44],
      [-13, 80],
      [-2, 55],
      [-35, 79],
      [11, 53],
      [34, 26],
      [51, -37],
      [25, -9],
      [47, -44],
      [31, -20],
      [7, 14],
      [57, -11],
      [30, -74],
      [14, -82],
      [3, -56],
      [9, -23],
      [23, -11],
      [16, -48],
      [5, -46],
      [33, -52],
      [9, -64],
      [15, -34],
      [-31, -38],
      [-20, -42],
      [-26, -24],
      [-16, 16],
      [-31, 4],
      [-43, 24],
      [5, -48],
      [-23, -51],
      [-40, 25],
      [-19, 29],
      [-12, -47],
      [-15, -20],
      [-25, -2],
      [-17, 15],
      [-3, 87],
      [-11, 32],
      [-30, -64],
      [13, -29],
      [-2, -90],
      [-23, -3],
      [-2, -31],
      [10, -51],
      [-11, -51],
      [-2, -62],
      [-17, -50],
      [4, -39],
      [-9, -64],
      [-10, -11],
      [-25, 15],
      [-14, -103],
      [-15, 19],
      [-12, 52],
      [-7, 63],
      [-1, 109],
      [-10, 87],
      [2, 75],
      [14, 48],
      [-3, 57],
      [15, 101],
      [-12, 28],
      [-22, -1],
      [5, 77],
      [-20, 56],
      [-8, 75],
      [2, 43],
      [-5, 91],
    ],
    [
      [12311, 84926],
      [43, -96],
      [7, -47],
      [14, -9],
      [8, -130],
      [19, 1],
      [21, 38],
      [11, -23],
      [20, -2],
      [21, -29],
      [54, 13],
      [-3, -89],
      [25, -75],
      [2, -52],
      [21, -52],
      [14, -87],
      [17, -55],
      [2, -142],
      [21, -60],
      [4, -65],
      [-9, -2],
      [-5, 47],
      [-38, 120],
      [-10, 115],
      [-19, 37],
      [-9, 53],
      [-21, 0],
      [26, -101],
      [4, -34],
      [-13, -23],
      [35, -121],
      [23, -49],
      [-2, -62],
      [24, -113],
      [-19, 6],
      [15, -102],
      [0, -27],
      [-25, -62],
      [-20, 26],
      [-17, -1],
      [4, -34],
      [-21, -104],
      [-38, -83],
      [-24, -25],
      [-2, -33],
      [-31, -65],
      [-29, 3],
      [-9, 89],
      [-4, 135],
      [21, 80],
      [15, 23],
      [-16, 31],
      [-1, 69],
      [14, 6],
      [12, -39],
      [6, 23],
      [-40, 141],
      [-1, 58],
      [-18, 60],
      [-5, 82],
      [-11, 43],
      [8, 125],
      [-12, 81],
      [-3, 95],
      [-11, 91],
      [4, 44],
      [-20, 93],
      [-17, 45],
      [-9, 77],
      [-6, 101],
      [3, 42],
    ],
    [
      [12292, 85061],
      [35, -45],
      [27, -125],
      [-10, -5],
      [-22, 115],
      [-23, 19],
      [-7, 41],
    ],
    [
      [12202, 85643],
      [15, -71],
      [0, -46],
      [-10, 29],
      [-5, 88],
    ],
    [
      [12106, 83714],
      [16, 11],
      [1, 26],
      [28, 65],
      [-4, 68],
      [36, 64],
      [18, -12],
      [25, -85],
      [15, 10],
      [18, -58],
      [23, -24],
      [38, 4],
      [22, -14],
      [12, -79],
      [-2, -49],
      [-20, 35],
      [-19, -2],
      [-1, -22],
      [21, -25],
      [11, -46],
      [29, -278],
      [-1, -71],
      [12, -56],
      [0, -58],
      [18, -142],
      [5, -107],
      [-5, -112],
      [-11, 1],
      [8, -81],
      [3, -240],
      [-9, -111],
      [-11, 6],
      [-28, 70],
      [-10, 86],
      [-21, 59],
      [-40, 212],
      [4, 48],
      [22, 23],
      [-18, 30],
      [-26, -31],
      [-14, 88],
      [-11, -15],
      [-17, 42],
      [-12, 55],
      [2, 34],
      [-14, -22],
      [-10, 24],
      [-30, 2],
      [-19, 96],
      [19, 3],
      [10, -29],
      [10, 13],
      [-3, 105],
      [19, 53],
      [6, 38],
      [-39, 86],
      [24, 63],
      [-4, 22],
      [14, 35],
      [4, 53],
      [-33, 16],
      [-21, -28],
      [-14, 79],
      [-26, 72],
    ],
    [
      [12097, 84881],
      [16, 18],
      [19, -7],
      [16, -52],
      [-29, -6],
      [-22, 47],
    ],
    [
      [12062, 83572],
      [4, 48],
      [-3, 66],
      [25, 9],
      [34, -62],
      [15, -74],
      [12, -19],
      [17, 30],
      [23, -10],
      [-16, -82],
      [-24, -14],
      [-27, -161],
      [-12, 6],
      [-40, -30],
      [-9, 8],
      [3, 102],
      [25, 47],
      [1, 50],
      [-22, 4],
      [2, 29],
      [-13, 31],
      [5, 22],
    ],
    [
      [11978, 85151],
      [9, 14],
      [7, -59],
      [-16, 45],
    ],
    [
      [11978, 84786],
      [30, 41],
      [3, -53],
      [-16, -19],
      [-17, 31],
    ],
    [
      [11861, 84371],
      [5, 174],
      [16, 33],
      [8, -9],
      [29, 60],
      [3, 51],
      [-12, 92],
      [32, -2],
      [0, -54],
      [12, -60],
      [28, 61],
      [29, -6],
      [17, -20],
      [17, 49],
      [36, 50],
      [14, -55],
      [41, -30],
      [25, -53],
      [-12, -78],
      [-31, -76],
      [4, -49],
      [12, -5],
      [8, 60],
      [32, 108],
      [15, 12],
      [34, -55],
      [46, -10],
      [11, -32],
      [29, -16],
      [15, -79],
      [-4, -67],
      [-22, -44],
      [-37, 49],
      [-10, -8],
      [12, -40],
      [18, -18],
      [33, -75],
      [-21, -29],
      [-25, -2],
      [4, -28],
      [21, -13],
      [23, 24],
      [7, -95],
      [14, -69],
      [12, -143],
      [-14, -42],
      [-42, -11],
      [-17, 12],
      [-44, 95],
      [-65, 99],
      [-27, 50],
      [-22, -26],
      [-9, 29],
      [-4, -32],
      [30, -55],
      [22, -8],
      [-21, -31],
      [6, -25],
      [0, -72],
      [-9, -50],
      [-31, -87],
      [-51, 47],
      [-1, 38],
      [-42, 85],
      [-20, 90],
      [-12, -38],
      [-19, 43],
      [-10, 79],
      [4, 25],
      [-18, 86],
      [2, 24],
      [-16, 57],
      [-26, 30],
      [-7, 49],
      [-25, 36],
    ],
    [
      [9331, 87212],
      [28, -14],
      [12, -44],
      [-27, -9],
      [-13, 67],
    ],
    [
      [9232, 87245],
      [16, 14],
      [58, -26],
      [-3, -31],
      [-21, -10],
      [-50, 53],
    ],
    [
      [8867, 87809],
      [26, 35],
      [27, 3],
      [15, -16],
      [-18, -53],
      [-50, 31],
    ],
    [
      [8817, 87545],
      [4, 86],
      [28, 16],
      [21, -89],
      [-11, -44],
      [-37, -10],
      [-5, 41],
    ],
    [
      [8816, 87079],
      [2, 14],
      [43, 47],
      [1, -36],
      [-40, -59],
      [-6, 34],
    ],
    [
      [8698, 86532],
      [8, 21],
      [3, 71],
      [23, 12],
      [-3, 42],
      [21, 54],
      [16, 7],
      [-3, 41],
      [30, 34],
      [9, 30],
      [43, 75],
      [22, 118],
      [27, 44],
      [-3, 40],
      [10, 71],
      [27, 34],
      [4, -43],
      [24, 2],
      [-17, -51],
      [9, -17],
      [24, 28],
      [8, -22],
      [-11, -37],
      [-62, -118],
      [-49, -129],
      [-8, -80],
      [-33, -60],
      [30, -57],
      [-19, -42],
      [-23, -8],
      [-22, 15],
      [-17, -57],
      [-9, 6],
      [-45, -47],
      [-14, 23],
    ],
    [
      [8692, 87068],
      [44, 270],
      [11, -41],
      [12, 13],
      [-4, 66],
      [44, 84],
      [0, -54],
      [-12, -32],
      [-3, -82],
      [-20, -37],
      [20, -42],
      [-24, -97],
      [2, -46],
      [-17, -104],
      [-24, 45],
      [-3, 25],
      [-25, 7],
      [-1, 25],
    ],
    [
      [8672, 87628],
      [15, 31],
      [17, -19],
      [17, -48],
      [-24, -45],
      [-25, 81],
    ],
    [
      [17950, 55027],
      [5, 31],
      [24, -13],
      [25, 26],
      [-2, 40],
      [18, 63],
      [1, 79],
      [-15, 136],
      [-16, 8],
      [-7, -13],
      [-13, 25],
      [-3, -17],
      [-14, 68],
      [7, 67],
      [2, 142],
      [-15, 41],
      [9, 65],
      [-8, 51],
      [19, 9],
      [28, 138],
      [9, 24],
      [-4, 46],
      [4, 110],
      [8, 12],
      [-2, 74],
      [-7, 64],
      [1, 51],
      [6, 6],
      [-2, 55],
      [-7, 20],
      [28, 116],
      [0, 69],
      [8, 28],
      [23, 29],
      [10, 40],
      [17, 21],
      [1, 19],
      [25, 65],
      [-1, 49],
      [-11, 54],
      [-14, 19],
      [-31, 100],
      [-13, 7],
      [2, 58],
      [-26, 239],
      [-23, 63],
      [-7, 69],
      [-16, 57],
      [1, 147],
    ],
    [
      [17974, 57684],
      [6, 95],
      [-10, 22],
      [21, 43],
      [0, 72],
      [-9, 178],
      [-6, 65],
      [-11, 47],
      [-4, 58],
      [6, 36],
      [0, 103],
      [-9, 38],
      [3, 39],
      [-7, 31],
      [3, 51],
      [-5, 59],
      [4, 56],
      [9, 24],
      [-10, 31],
      [-12, 97],
      [4, 43],
      [-7, 80],
      [25, 31],
      [9, 29],
      [5, -14],
      [12, 25],
      [17, -1],
      [2, -25],
      [24, 19],
      [13, -3],
      [18, -71],
      [-2, -28],
      [21, -51],
      [24, 11],
      [24, 183],
      [5, 15],
      [1, 230],
      [-2, 272],
      [0, 437],
    ],
    [
      [18136, 60011],
      [200, 0],
      [222, 0],
      [313, 1],
      [97, 1],
      [160, 2],
      [6, -7],
      [235, 0],
      [162, 1],
    ],
    [
      [19531, 60009],
      [0, -1691],
      [-1, -237],
      [1, -30],
      [0, -925],
      [-1, -608],
      [1, -145],
      [-1, -113],
      [0, -2847],
    ],
    [
      [19530, 53413],
      [-64, 2],
      [-201, -1],
      [-128, -1],
      [-172, 0],
      [-359, 476],
      [-212, 269],
      [-102, 136],
      [-368, 471],
      [5, 66],
      [-5, 17],
      [1, 60],
      [8, 16],
      [17, 103],
    ],
    [
      [19530, 64667],
      [242, 0],
      [154, 2],
      [327, 0],
      [66, -5],
      [137, -1],
      [242, 1],
      [7, 2],
      [217, 2],
    ],
    [
      [20922, 64668],
      [282, 1],
      [135, 0],
      [140, 0],
      [0, -1163],
    ],
    [
      [21479, 63506],
      [1, -381],
      [0, -434],
      [1, -193],
      [0, -1270],
      [1, -137],
      [0, -1089],
    ],
    [
      [21482, 60002],
      [-183, 3],
      [-22, 5],
      [-62, 1],
    ],
    [
      [21215, 60011],
      [-204, -3],
      [-169, -5],
      [-184, 0],
      [-34, 2],
      [-301, -1],
      [-186, -2],
      [-2, 9],
      [-152, -1],
      [-230, -1],
      [-222, 0],
    ],
    [
      [19531, 60009],
      [0, 583],
      [1, 36],
      [0, 738],
      [-5, 129],
      [0, 517],
      [2, 216],
      [0, 1857],
      [1, 46],
      [0, 536],
    ],
    [
      [27414, 45876],
      [14, 60],
      [5, -33],
      [-14, -44],
      [-5, 17],
    ],
    [
      [27386, 45813],
      [9, 39],
      [11, 4],
      [-5, -33],
      [-15, -10],
    ],
    [
      [27310, 45701],
      [52, 90],
      [6, -30],
      [-45, -80],
      [-13, 20],
    ],
    [
      [27118, 45540],
      [19, 106],
      [20, 46],
      [25, 43],
      [3, 23],
      [36, 66],
      [38, -67],
      [4, -52],
      [14, -43],
      [-4, -11],
      [-40, -48],
      [-3, 27],
      [-27, -5],
      [-3, -24],
      [-46, -73],
      [-36, -15],
      [0, 27],
    ],
    [
      [27062, 45510],
      [39, 24],
      [-10, -43],
      [-17, -14],
      [-13, 8],
      [1, 25],
    ],
    [
      [27020, 45533],
      [6, 35],
      [12, -10],
      [-5, -41],
      [-13, 16],
    ],
    [
      [26992, 48019],
      [5, -18],
      [19, -211],
      [8, -28],
      [17, -26],
      [7, 17],
      [14, -21],
      [-14, -31],
      [-9, -1],
      [-21, 50],
      [-7, 28],
      [-13, 115],
      [-6, 76],
      [0, 50],
    ],
    [
      [26806, 45614],
      [15, 13],
      [4, -23],
      [-20, -10],
      [1, 20],
    ],
    [
      [26322, 51623],
      [29, 47],
      [0, -29],
      [-16, -37],
      [-11, -6],
      [-2, 25],
    ],
    [
      [26229, 53027],
      [6, -79],
      [11, -52],
      [2, -83],
      [6, -75],
      [14, -48],
      [136, -25],
      [261, -56],
      [206, -51],
      [135, -34],
      [-5, -14],
      [2, -57],
      [7, -26],
      [-3, -71],
      [11, -76],
      [37, 13],
      [0, 75],
      [6, 47],
      [3, 119],
      [-12, 91],
      [4, 60],
      [-1, 49],
      [8, 16],
      [-4, 24],
      [12, -8],
      [9, 59],
      [15, -7],
      [7, -33],
      [17, -3],
      [18, -28],
      [7, -25],
      [33, -19],
      [17, -18],
      [14, 15],
      [13, -19],
    ],
    [
      [27221, 52688],
      [4, -13],
      [-4, -113],
      [3, -92],
      [-4, -22],
      [10, -25],
      [4, -95],
      [1, -113],
      [23, -389],
      [13, -129],
      [0, -51],
      [28, -302],
      [32, -288],
      [29, -229],
      [65, -412],
      [38, -200],
      [4, -63],
      [10, -83],
      [-18, -57],
      [-4, -54],
      [-1, -87],
      [5, -130],
      [6, -96],
      [16, -145],
      [35, -269],
      [15, -166],
      [5, -84],
      [5, -29],
      [11, -140],
      [17, -152],
      [9, -66],
      [6, -94],
      [13, -109],
      [17, -258],
      [-1, -235],
      [-7, -175],
      [-5, -210],
      [-3, -37],
      [-8, -286],
      [0, -169],
      [-3, -80],
      [-7, -81],
      [0, -44],
      [-6, 23],
      [3, 51],
      [-5, 20],
      [-16, -25],
      [-10, -102],
      [-6, -17],
      [-1, -64],
      [-8, -40],
      [-2, -78],
      [5, -33],
      [-2, -46],
      [6, -16],
      [-8, -53],
      [-8, -13],
      [-1, -49],
      [21, 39],
      [25, 194],
      [7, 41],
      [0, -41],
      [-8, -83],
      [-34, -222],
      [-9, -82],
      [-25, -93],
      [-34, -139],
      [-24, -66],
      [-3, 12],
      [34, 122],
      [14, 40],
      [7, 53],
      [3, 81],
      [5, 32],
      [-6, 23],
      [-9, -11],
      [-7, 26],
      [-6, -18],
      [-34, -22],
      [-14, -41],
      [-9, -6],
      [-18, 45],
      [-18, -13],
      [-7, -41],
      [-27, -18],
      [-23, -6],
      [-17, 52],
      [-8, 68],
      [2, 79],
      [6, 60],
      [6, -3],
      [-2, 49],
      [-12, 97],
      [-11, 47],
      [2, 34],
      [-8, 62],
      [-11, 32],
      [-5, 85],
      [-6, 18],
      [-11, -15],
      [-9, 101],
      [-24, 31],
      [-1, 16],
      [-21, 38],
      [-21, 55],
      [-11, -13],
      [-8, -39],
      [-16, 126],
      [-15, 148],
      [-5, 173],
      [-7, 109],
      [-7, 57],
      [-28, 113],
      [-11, 9],
      [-1, 52],
      [-12, 23],
      [0, -64],
      [-14, -11],
      [-1, 66],
      [-8, 113],
      [-12, 51],
      [3, 24],
      [13, -3],
      [9, -39],
      [11, 159],
      [-2, 86],
      [-8, 14],
      [0, 40],
      [8, 10],
      [-4, 31],
      [-12, -4],
      [-5, -33],
      [-11, -11],
      [8, -148],
      [-9, -20],
      [-20, -11],
      [-5, -50],
      [0, 75],
      [-6, 50],
      [-17, 94],
      [-26, 177],
      [-9, 94],
      [-19, 140],
      [-27, 149],
      [-14, 56],
      [-4, 58],
      [-10, 61],
      [10, -19],
      [1, -30],
      [15, 30],
      [10, 72],
      [12, 28],
      [13, 98],
      [13, 34],
      [-2, 23],
      [14, 26],
      [11, 84],
      [-5, 75],
      [-22, 21],
      [5, -113],
      [-22, 30],
      [6, 34],
      [-1, 65],
      [-5, 39],
      [-38, 71],
      [1, -65],
      [-11, -28],
      [11, -37],
      [16, -6],
      [11, -110],
      [-10, -42],
      [0, -62],
      [-4, -27],
      [-21, -6],
      [-3, -32],
      [7, -38],
      [-9, -30],
      [-4, 40],
      [2, 83],
      [-14, 85],
      [-9, 26],
      [-8, 58],
      [6, 182],
      [-5, 66],
      [-4, 164],
      [9, 1],
      [0, -93],
      [4, -89],
      [9, -7],
      [-4, 153],
      [9, 37],
      [1, 41],
      [8, 44],
      [0, 38],
      [7, 50],
      [0, 39],
      [9, 47],
      [1, 91],
      [5, 83],
      [-6, 66],
      [2, 56],
      [-13, 29],
      [4, 42],
      [-9, 109],
      [12, 64],
      [-21, 110],
      [3, 31],
      [-8, 55],
      [-10, 3],
      [5, 33],
      [-1, 49],
      [-7, 13],
      [-47, 23],
      [-9, -51],
      [-7, -4],
      [-9, 100],
      [3, 45],
      [-14, 32],
      [-12, 9],
      [-2, 63],
      [-7, 58],
      [-11, 45],
      [-15, 6],
      [-5, 44],
      [-24, 48],
      [0, 111],
      [-4, 67],
      [-12, 7],
      [-10, 38],
      [-13, 17],
      [-13, 61],
      [0, 42],
      [-9, 35],
      [-5, 51],
      [-14, 44],
      [-28, 62],
      [-40, 72],
      [-26, 75],
      [-11, -2],
      [-26, -33],
      [-31, 29],
      [-1, -35],
      [-26, -69],
      [9, -99],
      [-3, -28],
      [-10, -7],
      [-15, 15],
      [-5, 26],
      [-24, -22],
      [-31, -73],
      [-65, -132],
      [-6, 2],
      [7, 44],
      [-10, 12],
      [-7, -39],
      [-15, -41],
      [-36, 1],
      [13, -49],
      [2, -38],
      [16, -22],
      [30, 53],
      [29, 40],
      [27, 84],
      [3, -13],
      [-24, -82],
      [-28, -43],
      [-35, -66],
      [-12, -14],
      [-10, 33],
      [-16, 22],
      [-23, 51],
      [-19, 7],
      [-17, -28],
      [-13, 94],
      [-5, 119],
      [8, 42],
      [0, -105],
      [6, -91],
      [7, -22],
      [10, 39],
      [1, 97],
      [-17, 105],
      [-18, 60],
      [-17, 13],
      [-15, 40],
      [-16, 71],
      [-27, 47],
      [-22, 69],
      [-41, 95],
      [-47, 76],
      [-58, 70],
      [-31, 20],
      [-62, 18],
      [-33, -5],
      [-47, -25],
      [-65, -49],
      [-32, -15],
      [-7, 10],
      [-63, -51],
    ],
    [
      [26061, 57664],
      [39, -2],
      [136, 6],
      [183, 1],
    ],
    [
      [26419, 57669],
      [196, -2],
      [-1, 6],
      [143, 10],
    ],
    [
      [26757, 57683],
      [-3, -72],
      [-31, -68],
      [-26, -105],
      [1, -36],
      [-8, -26],
      [3, -64],
      [30, -82],
      [17, -7],
      [23, -104],
      [23, -51],
      [28, 16],
      [8, -12],
      [8, -64],
      [3, -64],
      [12, -30],
      [3, -50],
      [11, -52],
      [0, -51],
      [7, -68],
      [12, -24],
      [8, -67],
      [14, -48],
      [11, -101],
      [9, -1],
      [19, -72],
      [29, -52],
      [29, -98],
      [4, -61],
      [9, -41],
      [1, -40],
      [13, -38],
      [12, -2],
      [17, -37],
      [18, -93],
      [15, -26],
      [4, -24],
      [-7, -43],
      [4, -39],
      [-4, -32],
      [28, -82],
      [-4, -30],
      [13, -42],
      [11, 5],
      [-2, -41],
      [8, -45],
      [27, -55],
      [9, 1],
      [16, -58],
      [19, -43],
      [-5, -67],
      [12, -64],
      [2, -49],
      [9, -15],
      [0, -85],
      [4, -32],
      [-5, -45],
      [6, -8],
      [4, -48],
      [-5, -41],
      [12, -48],
      [25, -26],
      [0, -23],
      [23, -81],
      [-4, -34],
      [15, -105],
      [4, 4],
      [6, -76],
      [-10, -44],
      [11, -67],
      [-4, -26],
      [5, -62],
      [21, -34],
      [11, 17],
      [22, -71],
      [9, -4],
    ],
    [
      [27376, 54230],
      [12, -12],
      [-5, -64],
      [-14, -29],
      [-10, 15],
      [-6, -48],
      [10, -8],
      [-16, -60],
      [-21, 23],
      [-3, -56],
      [11, -11],
      [-9, -59],
      [-17, -54],
      [-17, 13],
      [-3, -16],
      [12, -33],
      [8, 5],
      [-1, -84],
      [-7, -62],
      [-28, -26],
      [0, -22],
      [17, 10],
      [6, -24],
      [-23, -131],
      [-6, -91],
      [7, -13],
      [-5, -30],
      [-5, -97],
      [-13, -22],
      [-8, -59],
      [-9, -3],
      [0, -71],
      [-7, -69],
      [-7, 2],
      [-12, -44],
      [13, -24],
      [11, 24],
      [1, -81],
      [-16, -161],
      [5, -70],
    ],
    [
      [25527, 65491],
      [15, -41],
      [12, 20],
      [7, -15],
      [-6, -40],
      [27, -23],
      [29, 1],
      [28, 25],
      [52, 75],
      [31, 59],
    ],
    [
      [25722, 65552],
      [90, -1],
      [198, -1],
      [187, 1],
      [87, 1],
      [0, -75],
    ],
    [
      [26284, 65477],
      [1, -242],
      [0, -1380],
      [-3, -437],
      [0, -441],
      [-2, -278],
      [0, -238],
    ],
    [
      [26280, 62461],
      [-19, -45],
      [-2, -20],
      [16, -71],
      [2, -31],
      [-11, -38],
      [3, -37],
      [17, -7],
      [4, -25],
      [-13, -46],
      [6, -44],
      [-22, 3],
      [-16, -23],
      [-9, 5],
      [-35, -63],
      [-14, -39],
      [-19, 10],
      [-10, 43],
      [-26, -7],
      [-16, 7],
      [-12, -33],
      [4, -125],
      [6, -71],
      [-16, -40],
      [-7, -44],
      [-30, -34],
      [-19, -161],
      [-19, -39],
      [-14, 24],
      [-10, -13],
      [-6, -63],
      [-16, -72],
      [1, -87],
      [-5, -70],
      [-8, -24],
      [-23, -18],
      [-4, -36],
      [-13, 58],
      [-22, 1],
      [-26, 55],
      [-1, 94],
      [-21, 67],
      [-8, -2],
      [1, -34],
      [13, -12],
      [-1, -25],
      [-13, -2],
      [-8, -29],
      [-8, 23],
      [-9, -29],
      [9, -17],
      [-6, -42],
      [-18, -9],
      [-2, -94],
      [5, -38],
      [-23, -9],
      [-2, -63],
      [-11, -29],
      [-7, 24],
      [5, 51],
      [-10, 10],
      [-10, -25],
      [-10, 22],
      [-12, 89],
      [-17, -2],
      [-14, -52],
      [-29, -27],
      [-10, -30],
      [-5, -97],
      [-7, -27],
      [-11, -3],
      [-8, 62],
      [-18, 13],
      [-22, 57],
      [-22, 44],
      [-20, 6],
      [-14, -37],
      [-14, 19],
      [-6, 49],
      [-8, 6],
      [-7, -66],
      [11, -64],
      [-13, -40],
      [-11, 3],
      [3, 56],
      [-5, 30],
      [-42, -31],
      [-11, 52],
      [-9, 4],
      [-10, -40],
      [10, -91],
      [-12, -47],
      [-23, 32],
    ],
    [
      [25386, 60941],
      [-11, 2],
      [-4, 34],
      [12, -9],
      [-16, 92],
      [24, -8],
      [-15, 29],
      [15, 67],
      [1, 60],
      [-8, 26],
      [19, 19],
      [2, 38],
      [-12, -19],
      [22, 73],
      [-14, 60],
      [-4, 59],
      [9, -10],
      [9, 68],
      [5, -35],
      [7, 41],
      [8, -33],
      [13, 102],
      [8, 9],
      [13, 84],
      [-2, 38],
      [24, 42],
      [0, 66],
      [9, 83],
      [7, 32],
      [14, 12],
      [14, 76],
      [-1, 42],
      [-15, 94],
      [11, 111],
      [-18, 40],
      [1, 79],
      [-16, 55],
      [-3, 73],
      [19, 60],
      [-9, 50],
      [2, 60],
      [6, 32],
      [13, 9],
      [0, 347],
      [-1, 0],
      [0, 397],
      [1, 12],
      [0, 294],
      [1, 247],
      [0, 1196],
      [1, 254],
    ],
    [
      [21479, 63506],
      [257, -1],
      [104, 0],
      [263, -1],
      [273, 1],
      [163, 0],
      [279, -1],
      [263, -1],
      [144, 0],
      [133, 0],
    ],
    [
      [23358, 63503],
      [16, -60],
      [13, -11],
      [1, -43],
      [13, 6],
      [5, -36],
      [26, -14],
      [8, 41],
      [24, -13],
      [-4, -28],
      [7, -33],
      [11, -11],
      [-4, -42],
      [-9, -1],
      [3, -36],
      [12, 16],
      [-1, -49],
      [-10, -6],
      [-13, 24],
      [-5, -75],
      [-15, -19],
      [-7, -41],
      [2, -41],
      [-17, -24],
      [1, -48],
      [15, -41],
      [1, -29],
      [16, -31],
      [12, -61],
      [14, 0],
      [5, -21],
      [-9, -25],
      [6, -79],
      [18, -52],
      [-3, -28],
      [15, -13],
      [5, -31],
      [14, -11],
      [9, 16],
      [5, -31],
      [20, -3],
      [-5, -41],
      [0, -444],
      [-1, -120],
      [0, -696],
      [-1, -52],
      [0, -779],
      [-1, -97],
      [0, -281],
    ],
    [
      [23550, 60009],
      [-249, 1],
      [-196, -1],
      [-169, 0],
      [-218, 0],
      [-208, -1],
      [-258, 2],
      [-103, 0],
      [-154, 3],
      [-149, -4],
      [-209, -4],
      [-155, -3],
    ],
    [
      [30863, 68384],
      [14, 7],
      [-7, -35],
      [-7, 28],
    ],
    [
      [30827, 68345],
      [7, 83],
      [6, -34],
      [19, -55],
      [-15, -45],
      [-5, 34],
      [-12, 17],
    ],
    [
      [30819, 68560],
      [3, 42],
      [11, -71],
      [-14, 29],
    ],
    [
      [30732, 68434],
      [14, 2],
      [3, -41],
      [-17, 39],
    ],
    [
      [30712, 67988],
      [8, 37],
      [1, -75],
      [-9, 38],
    ],
    [
      [30703, 68290],
      [8, 41],
      [25, 45],
      [11, -50],
      [-9, -8],
      [14, -78],
      [-11, -39],
      [-18, -13],
      [-12, 24],
      [5, 25],
      [-3, 50],
      [-10, 3],
    ],
    [
      [30697, 68452],
      [13, 68],
      [2, 64],
      [9, 25],
      [6, -26],
      [-9, -35],
      [1, -36],
      [-8, -70],
      [-10, -29],
      [-4, 39],
    ],
    [
      [30213, 67064],
      [-35, 81],
      [0, 69],
      [6, 42],
      [-41, 128],
      [-9, 53],
      [8, 101],
      [-4, 10],
      [6, 88],
      [-6, 23],
      [-5, 313],
      [0, 89],
      [-11, 861],
      [-15, 757],
    ],
    [
      [30107, 69679],
      [21, 15],
      [0, 33],
      [25, -41],
      [-1, -38],
      [7, -43],
      [11, -15],
      [13, 85],
      [2, 86],
      [-6, 28],
      [12, 36],
      [8, -3],
      [12, -44],
      [21, -9],
      [1, 39],
      [-24, 83],
      [-1, 32],
      [22, 107],
      [14, 27],
      [11, 43],
      [8, -1],
      [15, 41],
      [24, 38],
      [-9, 71],
      [21, 66],
      [23, 45],
      [5, 56],
      [-7, 28],
      [-14, 0],
      [0, 66],
      [10, 38],
      [-8, 14],
      [15, 51],
      [5, 46],
      [-15, 44],
      [16, 115],
      [8, 18],
      [-1, 37],
      [17, 32],
      [14, 59],
      [11, 8],
      [17, 324],
      [215, 890],
      [13, -3],
      [27, -38],
      [11, 4],
      [-3, -58],
      [1, -141],
      [4, -18],
      [37, -73],
      [25, 43],
      [26, 30],
      [28, 2],
      [11, 52],
      [30, 11],
      [25, -12],
      [0, 62],
      [16, 23],
      [25, -6],
      [23, -36],
      [4, -32],
      [33, -68],
      [36, -132],
      [0, -15],
      [28, -51],
      [0, -545],
      [3, -693],
      [-1, -71],
      [9, -30],
      [-15, -39],
      [14, -70],
      [-15, -34],
      [1, -136],
      [23, -18],
      [3, 20],
      [10, -57],
      [19, -28],
      [30, -23],
      [14, 19],
      [8, -62],
      [1, -56],
      [-13, 8],
      [-11, -22],
      [7, -68],
      [16, -63],
      [-9, -73],
      [-10, -41],
      [23, -116],
      [0, -23],
      [18, -40],
      [13, 28],
      [1, 46],
      [18, -30],
      [19, -3],
      [13, -56],
      [6, -51],
      [-8, -14],
      [10, -32],
      [12, -98],
      [15, -38],
      [1, -118],
      [-12, -50],
      [-10, 2],
      [-4, -32],
      [-32, -113],
      [-24, -25],
      [4, -22],
      [-15, -8],
      [6, 42],
      [-4, 85],
      [-27, -30],
      [12, -58],
      [-12, -43],
      [-11, 13],
      [-13, -58],
      [-13, 18],
      [-10, -12],
      [2, -35],
      [16, -40],
      [-22, -57],
      [-13, 46],
      [-6, 57],
      [-13, -10],
      [-3, -38],
      [-8, 3],
      [-7, 59],
      [-7, -62],
      [-9, -14],
      [-8, -74],
      [-7, 19],
      [-6, -48],
      [-4, 42],
      [-20, -51],
      [-5, 27],
      [-12, -92],
      [-16, 39],
      [0, 36],
      [-10, -21],
      [-11, 9],
      [2, -66],
      [-16, -71],
      [11, -33],
      [-35, -16],
      [-23, 32],
      [-16, 107],
      [6, 29],
      [22, 27],
      [-9, 45],
      [-13, -35],
      [2, 44],
      [-10, -3],
      [1, -68],
      [-5, 0],
      [0, 64],
      [-24, -56],
      [5, -35],
      [-6, -43],
      [14, -67],
      [-3, -45],
      [-23, -77],
      [9, -11],
      [-12, -31],
      [11, -56],
      [-5, -69],
      [-16, -10],
      [-3, 85],
      [6, 4],
      [-3, 55],
      [-17, 45],
      [-4, 64],
      [15, 51],
      [-19, 40],
      [6, 26],
      [-10, 10],
      [-18, -21],
      [1, 113],
      [11, 44],
      [1, 50],
      [-7, 14],
      [-7, -46],
      [-14, -40],
      [-11, 33],
      [-7, -32],
      [-15, -4],
      [14, -81],
      [-3, -48],
      [-12, -23],
      [-10, -71],
      [-4, -72],
      [-13, -78],
      [19, -30],
      [-13, -28],
      [10, -57],
      [-10, -38],
      [-27, 4],
      [-13, -72],
      [-15, -1],
      [-2, -58],
      [-11, -9],
      [0, 52],
      [7, 37],
      [-9, 15],
      [-3, -30],
      [-12, -13],
      [5, 65],
      [-18, -9],
      [1, -52],
      [-16, -37],
      [-5, -50],
      [-12, 51],
      [-2, -47],
      [-15, -32],
      [-12, 26],
      [-3, -66],
      [-13, 51],
      [-13, -92],
      [-23, -27],
      [-5, -19],
      [-5, 83],
      [-16, 5],
      [-15, -42],
      [-5, -39],
      [-20, 4],
      [-7, -49],
      [-20, 4],
      [-10, -49],
      [-3, -50],
      [5, -29],
      [-8, -32],
      [-13, 29],
      [-22, -31],
      [-9, -46],
      [6, -67],
      [-8, -43],
      [-10, -15],
      [3, -33],
      [-14, -24],
      [-14, 4],
      [-10, -25],
      [-11, -98],
      [5, -19],
      [-14, -80],
      [1, -22],
      [-14, -74],
      [-9, -13],
    ],
    [
      [30332, 65028],
      [13, -24],
      [29, 5],
      [18, 17],
      [12, 70],
      [16, -105],
      [-1, -30],
      [-10, -16],
      [-33, 4],
      [-41, 60],
      [-3, 19],
    ],
    [
      [30177, 65078],
      [18, 0],
      [19, 90],
      [27, 60],
      [11, -15],
      [7, -70],
      [15, -27],
      [10, 40],
      [-1, -84],
      [-41, 1],
      [-31, -9],
      [-18, -47],
      [-16, 61],
    ],
    [
      [29500, 66699],
      [224, -22],
    ],
    [
      [29724, 66677],
      [199, -23],
      [126, -12],
      [10, 46],
      [21, 1],
      [-1, 62],
      [15, 36],
      [19, -18],
      [9, 62],
      [36, 32],
      [15, -30],
      [8, 13],
    ],
    [
      [30181, 66846],
      [2, -72],
      [9, -136],
      [25, -47],
      [12, 42],
      [14, -34],
      [-16, -90],
      [-23, -7],
      [-38, -35],
      [12, -50],
      [-18, -50],
      [-7, 9],
      [-5, -59],
      [-4, 41],
      [-11, -53],
      [11, -74],
      [-13, 10],
      [-5, -28],
      [8, -26],
      [-5, -27],
      [14, -14],
      [6, 36],
      [14, 8],
      [9, -47],
      [24, -28],
      [12, -42],
      [2, -46],
      [21, -93],
      [-1, -50],
      [-7, -39],
      [-12, -5],
      [3, -24],
      [21, -51],
      [12, 8],
      [8, -24],
      [8, -83],
      [-5, -50],
      [13, -48],
      [23, -35],
      [34, -12],
      [9, -23],
      [19, 44],
      [19, 8],
      [27, 33],
      [6, 25],
      [-1, 79],
      [-6, 61],
      [-13, -31],
      [0, 97],
      [-5, 55],
      [-15, 34],
      [-9, -7],
      [-5, -39],
      [-11, 59],
      [13, 11],
      [21, -18],
      [23, -58],
      [18, -123],
      [9, -119],
      [2, -137],
      [-15, -129],
      [-2, -44],
      [-7, 9],
      [12, 112],
      [-7, 23],
      [-26, -5],
      [-43, -40],
      [-30, 8],
      [-7, -28],
      [-17, -7],
      [-15, -62],
      [-33, -10],
      [-34, -66],
      [-16, -47],
      [-21, -28],
      [-23, -15],
      [6, 26],
      [35, 34],
      [16, 47],
      [24, 49],
      [5, 40],
      [-2, 117],
      [6, 41],
      [-26, 26],
      [0, -59],
      [-7, 14],
      [-4, -50],
      [-14, 3],
      [2, -32],
      [-31, -11],
      [-7, -49],
      [2, -44],
      [-6, -29],
      [-25, -23],
      [-12, 17],
      [-10, -14],
    ],
    [
      [30097, 65246],
      [-3, 189],
      [-18, 18],
    ],
    [
      [30076, 65453],
      [-8, 41],
    ],
    [
      [30068, 65494],
      [-10, 48],
      [-19, 33],
      [-5, 56],
      [2, 81],
      [-12, -6],
      [0, 147],
      [-116, -13],
    ],
    [
      [29908, 65840],
      [-1, 18],
      [-202, 13],
      [-22, -4],
      [-42, 6],
      [-3, -39],
      [-14, -6],
      [1, 45],
      [-54, 3],
      [-118, 14],
      [-15, -1],
    ],
    [
      [29438, 65889],
      [-6, 42],
      [34, 395],
      [34, 373],
    ],
    [
      [22823, 73980],
      [83, -1],
      [266, 0],
      [229, -1],
      [0, 449],
      [27, -37],
      [28, 20],
      [29, -53],
      [8, -35],
      [14, -202],
      [7, -25],
      [18, -251],
      [-6, -69],
      [4, -54],
      [14, -43],
      [29, -45],
      [24, -12],
      [8, 19],
      [44, -11],
      [11, -58],
      [61, -7],
      [48, -21],
      [8, -66],
      [-3, -49],
      [6, -12],
      [42, 2],
      [5, 15],
      [22, -2],
      [23, 20],
      [-1, 48],
      [33, 46],
      [39, 18],
      [9, -22],
      [53, 0],
      [72, -98],
      [26, 4],
      [1, -49],
      [-19, -7],
      [-4, -37],
      [16, -31],
      [41, 13],
      [15, -54],
      [-6, -34],
      [6, -49],
      [24, -127],
      [25, 27],
      [-8, 84],
      [13, 45],
      [15, -11],
      [42, 16],
      [16, -44],
      [-2, -65],
      [17, -41],
      [14, 9],
      [9, -36],
      [41, -9],
      [5, -67],
      [-4, -31],
      [20, -21],
      [23, 13],
      [-3, -75],
      [22, 28],
      [14, -22],
      [19, 24],
      [34, 17],
      [46, 113],
      [17, 13],
      [13, 32],
      [25, 30],
      [14, -13],
      [0, -67],
      [17, -17],
      [-6, -26],
      [10, -48],
      [16, -3],
      [35, 29],
      [6, -29],
      [25, 15],
      [26, -18],
      [19, 13],
      [48, 8],
      [29, -28],
      [9, -66],
      [34, -53],
      [15, 35],
      [20, 9],
      [13, -20],
      [23, 6],
      [11, -18],
      [25, 22],
      [-27, -56],
      [-10, 20],
      [-4, -34],
      [-17, -15],
      [-26, -58],
      [-37, -34],
      [-14, -37],
      [-52, -44],
      [-48, -54],
      [-15, -6],
      [-42, -45],
      [-4, -14],
      [-51, -77],
      [-37, -79],
      [-72, -183],
      [-17, -69],
      [-55, -178],
      [-26, -72],
      [-26, -41],
      [-26, -88],
      [-11, -11],
      [-28, -83],
      [-10, -10],
      [-61, -134],
      [-9, -25],
      [8, -50],
      [14, -46],
    ],
    [
      [24276, 71309],
      [-21, 50],
      [-14, -11],
      [-3, -29],
      [-16, -14],
      [9, -19],
      [-11, -43],
      [-22, 16],
      [0, -685],
      [-10, -10],
      [-6, -59],
      [-24, 7],
      [-10, -56],
      [-14, 13],
      [-8, -38],
      [-25, -23],
      [-20, -47],
      [-20, -148],
      [-22, -49],
      [-7, -114],
      [1, -53],
      [21, -21],
      [10, 9],
      [14, -32],
      [-1, -31],
      [23, -85],
      [-1, -50],
      [-15, -47],
      [1, -29],
      [-17, -49],
      [2, -91],
      [-4, -32],
      [6, -91],
      [-16, -58],
      [11, -34],
      [-2, -65],
      [6, -41],
      [-7, -42],
      [3, -75],
      [-12, -80],
      [5, -36],
      [16, -27],
      [31, -87],
      [-1, -24],
      [14, -16],
      [9, -44],
      [50, -9],
      [12, -17],
      [10, -78],
      [14, -38],
      [50, -51],
      [22, -39],
      [14, -40],
      [0, -53],
      [8, -15],
      [5, -84],
      [17, -45],
      [27, -41],
      [3, -29],
      [36, -90],
      [39, -29],
      [15, -55],
      [30, -136],
      [9, -75],
      [-8, -113],
      [2, -71],
      [10, -37],
      [-4, -44],
      [8, -53],
    ],
    [
      [24498, 67577],
      [-204, 0],
      [-224, 0],
      [-116, -1],
      [-223, 0],
      [-180, 1],
      [-313, 0],
      [-199, 0],
    ],
    [
      [23039, 67577],
      [0, 1215],
      [1, 101],
      [-1, 302],
      [0, 479],
      [-10, 65],
      [-36, 59],
      [-18, 4],
      [-14, 55],
      [-9, 73],
      [-26, 98],
      [5, 46],
      [25, 62],
      [22, 39],
      [12, 63],
      [14, 46],
      [4, 128],
    ],
    [
      [23008, 70412],
      [-4, 106],
      [6, 37],
      [-11, 188],
      [-1, 129],
      [-13, 27],
      [-20, 98],
      [-5, 49],
      [-4, 119],
      [-11, 57],
      [-2, 39],
      [5, 68],
      [-6, 112],
      [5, 17],
      [6, 117],
      [-6, -11],
      [-11, 51],
      [1, 171],
      [-5, 92],
      [-2, 114],
      [3, 50],
      [-7, 103],
      [1, 217],
      [-5, 3],
      [-7, 89],
      [-11, 92],
      [-8, 17],
      [-11, 101],
      [-3, 58],
      [-11, 34],
      [-5, 121],
      [-16, 101],
      [-3, 110],
      [7, 53],
      [-8, 93],
      [3, 52],
      [-1, 107],
      [-7, 59],
      [7, 76],
      [9, 24],
      [3, 62],
      [-15, 80],
      [-8, 124],
      [-6, 24],
      [-11, 98],
      [3, 40],
    ],
    [
      [28860, 63072],
      [14, 65],
    ],
    [
      [28874, 63137],
      [9, 32],
      [5, 61],
      [12, 42],
    ],
    [
      [28900, 63272],
      [17, 44],
      [38, 25],
      [25, 45],
      [0, 69],
      [16, 25],
      [7, 33],
      [34, 72],
      [18, 15],
      [12, 51],
      [10, -8],
      [17, 39],
      [-14, 71],
      [-20, 41],
      [-7, 52],
      [-21, 54],
      [-7, 68],
      [-25, 19],
      [-4, 45],
      [2, 95],
      [-10, 37],
      [-17, -5],
      [-9, 14],
      [-2, 83],
      [7, 30],
      [-8, 22],
      [9, 100],
      [11, -5],
      [23, 113],
      [-24, 120],
      [13, 48],
      [18, 29],
      [16, 56],
      [-4, 24],
      [17, 35],
      [11, 49],
      [14, 124],
      [22, 69],
      [16, 13],
    ],
    [
      [29101, 65083],
      [88, -173],
      [132, -246],
      [3, -19],
      [-20, -187],
      [-12, -65],
      [-4, -65],
      [-6, -22],
    ],
    [
      [29282, 64306],
      [-7, -34],
    ],
    [
      [29275, 64272],
      [-37, -35],
      [-4, -84],
      [-9, -16],
      [-3, -50],
    ],
    [
      [29222, 64087],
      [0, -43],
      [19, -28],
      [16, 18],
      [24, -44],
      [14, -9],
      [4, 44],
      [4, -90],
      [-3, -107],
      [-14, -182],
      [-13, -247],
      [-5, -173],
      [-40, -241],
      [-11, -48],
      [-9, -9],
      [3, -32],
      [-10, -55],
      [-20, -63],
      [-1, -19],
      [-31, -55],
      [-32, -108],
      [-21, -118],
      [-22, -149],
      [-20, -60],
      [-19, -14],
      [-11, 14],
      [6, 88],
      [15, 97],
      [3, 69],
      [-21, 37],
      [-18, 4],
      [-6, 25],
      [-18, -3],
      [-7, -36],
      [-9, 24],
      [-2, 47],
      [-18, 37],
      [-3, 30],
      [-10, -12],
      [-15, 68],
      [-7, -8],
      [-18, 58],
      [-10, 56],
      [-19, 25],
      [6, 140],
      [-12, 29],
    ],
    [
      [28861, 63044],
      [-1, 28],
    ],
    [
      [28814, 58772],
      [18, -19],
      [12, -74],
      [1, -47],
      [-15, 9],
      [2, 45],
      [-18, 86],
    ],
    [
      [28734, 57762],
      [8, 60],
      [8, 0],
      [47, 86],
      [15, 12],
      [14, 33],
      [12, 2],
      [16, 35],
      [13, 10],
      [5, 74],
      [11, 252],
      [0, 54],
      [-8, 95],
      [-6, 105],
      [3, -2],
      [11, -106],
      [5, -95],
      [-3, -136],
      [-15, -286],
      [-24, -8],
      [-50, -64],
      [-43, -78],
      [-19, -43],
    ],
    [
      [27156, 59531],
      [84, -16],
      [55, -3],
      [95, -15],
      [37, 4],
      [114, -21],
      [48, -2],
      [170, -2],
      [279, 0],
      [74, 4],
      [264, 0],
      [106, -1],
      [0, 10],
      [31, -2],
      [120, 0],
      [142, 0],
    ],
    [
      [28775, 59487],
      [2, -58],
      [17, -245],
      [16, -158],
      [23, -156],
      [35, -271],
      [-9, 14],
      [-18, 146],
      [-14, 80],
      [-13, 11],
      [-9, 174],
      [-16, 155],
      [-8, 23],
      [3, 39],
      [-5, 89],
      [-10, 30],
      [-4, 48],
      [-25, 13],
      [-1, 40],
      [-13, -20],
      [6, -61],
      [16, -48],
      [11, 10],
      [0, -67],
      [15, -135],
      [9, -61],
      [-1, -26],
      [11, -75],
      [0, -47],
      [-19, 64],
      [1, 37],
      [-13, 61],
      [-3, 38],
      [-12, 12],
      [6, -38],
      [-3, -28],
      [14, -39],
      [-31, 25],
      [-32, 118],
      [-15, 12],
      [19, -97],
      [10, -17],
      [6, -52],
      [-9, -23],
      [-24, -14],
      [-21, 71],
      [7, -63],
      [10, -27],
      [-7, -14],
      [-31, 45],
      [-13, 5],
      [-5, 29],
      [-18, 24],
      [23, -73],
      [21, -23],
      [-7, -19],
      [-24, -8],
      [-13, -62],
      [-16, -22],
      [-17, 1],
      [-8, 31],
      [-20, 12],
      [-12, 121],
      [0, 61],
      [12, 78],
      [-5, 13],
      [-14, -76],
      [-2, -76],
      [8, -94],
      [11, -77],
      [-5, -42],
      [8, -34],
      [40, 10],
      [37, 47],
      [9, -49],
      [13, 6],
      [13, 30],
      [26, 24],
      [32, -1],
      [14, -41],
      [0, -43],
      [-14, -78],
      [3, -55],
      [2, -164],
      [9, 5],
      [7, 115],
      [3, 150],
      [14, 40],
      [-6, 33],
      [14, 20],
      [25, -21],
      [16, -94],
      [7, -65],
      [-4, -52],
      [7, -98],
      [-8, -25],
      [4, -54],
      [-13, -54],
      [-17, -10],
      [-6, 18],
      [-10, -16],
      [-6, -40],
      [-10, -9],
      [-3, -43],
      [-7, -11],
      [-7, -71],
      [-13, -15],
      [-3, -46],
      [-17, -25],
      [-3, -24],
      [-26, 25],
      [-29, -4],
      [-26, 18],
      [-5, 25],
      [-10, -14],
      [-15, 45],
      [-13, 115],
      [31, 3],
      [5, 45],
      [-28, -25],
      [-12, 11],
      [-9, -33],
      [9, -57],
      [6, -86],
      [-7, 0],
      [-29, 47],
      [-14, -10],
      [-20, 34],
      [-31, 30],
      [-23, 48],
      [-1, -29],
      [17, -61],
      [21, -5],
      [63, -102],
      [46, -28],
      [8, -31],
      [1, -40],
      [-7, -56],
      [-13, -54],
      [1, -28],
      [-9, -53],
      [-15, -42],
      [-50, -112],
      [-50, 112],
      [1, -65],
      [24, -55],
      [36, -43],
      [36, 80],
      [13, 2],
      [27, 30],
      [4, 62],
      [11, -14],
      [3, -66],
      [8, -31],
      [18, -5],
      [-9, 75],
      [20, -29],
      [2, -85],
      [-17, -75],
      [-18, -13],
      [0, -34],
      [-11, -20],
      [-14, -84],
      [-7, -71],
      [-17, 20],
      [1, 80],
      [-10, 19],
      [1, -82],
      [-16, -7],
      [42, -64],
      [23, 123],
      [33, 120],
      [24, 75],
      [47, 176],
      [8, -21],
      [-28, -83],
      [-26, -96],
      [-22, -62],
      [-21, -78],
      [-18, -82],
      [-21, -115],
      [-3, -32],
      [-4, 67],
      [-35, 55],
      [-39, 1],
      [-60, -38],
      [-29, -33],
      [-20, -32],
      [-32, -81],
      [-39, -75],
      [-26, -63],
      [-37, -113],
      [-14, -55],
      [-25, -128],
      [-14, -111],
      [-10, -112],
      [-9, -69],
      [-4, -69],
      [-13, 7],
      [-3, 34],
      [-21, 21],
      [-23, 9],
      [-28, -2],
      [-30, -12],
      [-35, -42],
      [-8, -17],
    ],
    [
      [28030, 56345],
      [-93, 330],
      [-104, 362],
      [-31, 116],
      [-88, 302],
      [-61, 1],
      [-74, 7],
      [-178, 10],
      [4, 135],
      [-42, 199],
      [-30, -73],
      [-5, 21],
      [7, 48],
      [-2, 53],
      [-55, 13],
      [-105, 16],
      [-188, 29],
      [-23, -20],
      [-5, 39],
      [-12, -52],
      [-7, 9],
      [-20, -27],
      [-6, 5],
      [-29, -47],
      [-28, -60],
      [-7, 21],
      [-91, -99],
    ],
    [
      [26419, 57669],
      [9, 275],
      [22, 48],
      [3, -26],
      [28, 4],
      [22, 63],
      [-5, 57],
      [9, 25],
      [-4, 44],
      [17, 62],
      [13, 15],
      [8, 48],
      [16, 8],
      [15, 45],
      [80, 7],
      [11, 50],
      [22, 32],
      [5, 26],
      [10, -7],
      [16, 48],
      [4, 35],
      [16, 4],
      [8, 40],
      [21, 29],
      [24, -18],
      [26, 115],
      [-3, 63],
      [10, 30],
      [15, -36],
      [20, 98],
      [33, 70],
      [10, -40],
      [-5, -70],
      [15, -20],
      [28, 62],
      [15, 93],
      [15, 35],
      [17, 21],
      [12, -5],
      [9, 33],
      [19, -12],
      [4, -50],
      [15, 0],
      [14, 28],
      [33, 200],
      [21, 53],
      [11, 12],
      [8, -23],
      [17, 0],
      [-10, 74],
      [7, 65],
      [6, 12],
      [-4, 80],
      [9, 60],
    ],
    [
      [20923, 73979],
      [188, -1],
      [322, 0],
      [212, 0],
      [92, 0],
      [193, 1],
      [160, -1],
      [135, 0],
      [141, 1],
      [256, 1],
      [201, 0],
    ],
    [
      [23008, 70412],
      [-210, -1],
      [-186, 1],
      [-119, 1],
      [-252, 4],
      [-192, 2],
      [-179, 2],
      [-253, 1],
      [-123, 0],
      [-292, 1],
      [-173, 0],
      [-105, 0],
    ],
    [
      [20924, 70423],
      [0, 2828],
      [-1, 17],
      [0, 711],
    ],
    [
      [23550, 60009],
      [0, -581],
    ],
    [
      [23550, 59428],
      [6, -130],
      [7, -206],
      [6, -127],
      [14, -355],
      [4, -82],
      [15, -387],
      [-2, -319],
      [-3, -261],
      [-1, -235],
      [-2, -170],
      [-2, -417],
      [-5, -642],
    ],
    [
      [23587, 56097],
      [-9, -25],
      [-19, 73],
      [-16, -13],
      [-1, 23],
      [-17, -1],
      [-18, 79],
      [-15, -16],
      [-12, 5],
      [-21, 78],
      [-7, 58],
      [-22, 2],
      [-23, 85],
      [-27, 28],
      [-7, -68],
      [-11, -32],
      [-13, -7],
      [-34, 4],
      [0, 15],
      [-21, -7],
      [-7, 61],
      [-10, 3],
      [-24, -52],
      [-20, 3],
      [1, -45],
      [-13, 9],
      [-9, -31],
      [-29, 61],
      [-1, -30],
      [-30, -29],
      [-15, 13],
      [1, -20],
      [-14, 8],
      [-8, -90],
      [-14, -14],
      [-19, 19],
      [-7, -81],
      [-12, -3],
      [-1, 22],
      [-17, 79],
      [-21, -6],
      [-8, 57],
      [-11, -4],
      [-16, 30],
      [12, 58],
      [-25, 16],
      [-8, -86],
      [-18, -9],
      [-4, 42],
      [-13, 14],
      [-6, -33],
      [-9, 25],
      [-6, 95],
      [-5, 11],
      [-14, -27],
      [-6, 15],
      [3, -73],
      [-16, -57],
      [-13, 19],
      [11, -42],
      [-13, -22],
      [3, -64],
      [-11, -31],
      [-11, 14],
      [-12, 94],
      [10, 30],
      [-2, 66],
      [-9, 28],
      [-10, -19],
      [-2, -42],
      [-13, 19],
      [-9, -7],
      [-11, -64],
      [-20, 5],
      [-5, 30],
      [1, 63],
      [-12, 19],
      [-16, -27],
      [-11, 25],
      [3, 41],
      [-19, 42],
      [-9, -3],
      [-12, -58],
      [-29, -92],
      [-12, -9],
      [-16, 34],
      [-9, 3],
      [4, 65],
      [-5, -1],
      [7, 60],
      [-7, 20],
      [-13, -14],
      [-19, 11],
      [-10, 91],
      [8, 35],
      [-4, 50],
      [-17, -47],
      [-20, 22],
      [-15, 0],
      [-19, 28],
      [-11, -40],
      [-3, -44],
      [-20, -26],
      [-24, 96],
      [-21, 23],
      [-12, -37],
      [-21, 4],
      [-13, 26],
      [-13, 3],
      [-17, 24],
      [-19, 46],
      [-16, -27],
      [-9, 15],
      [-12, -11],
      [-2, 20],
      [-18, -3],
      [-5, 140],
      [-18, 56],
      [4, 22],
      [-16, 5],
      [-18, 57],
      [-4, -92],
      [-12, -4],
      [-22, 47],
      [-17, 2],
      [-6, -49],
      [-30, 15],
      [-24, 78],
      [-37, 143],
      [-20, -19],
      [0, 2257],
      [-123, 0],
      [-179, 0],
      [-150, 0],
      [-175, 1],
      [-210, 0],
    ],
    [
      [21214, 59429],
      [1, 119],
      [0, 463],
    ],
    [
      [27478, 65805],
      [48, 61],
      [45, 74],
      [9, 24],
      [10, 60],
      [13, 3],
      [3, -28],
      [36, 72],
      [47, 74],
    ],
    [
      [27689, 66145],
      [0, -314],
      [1, -2],
      [247, -1],
      [77, 3],
      [167, -2],
      [243, 1],
      [105, 3],
      [111, -4],
      [169, -1],
      [107, 2],
      [14, -59],
      [5, 4],
      [8, -100],
      [15, 4],
      [27, -34],
      [10, -49],
      [-8, -32],
      [14, -21],
      [2, -159],
      [-8, -12],
      [25, -113],
      [1, -34],
      [11, 5],
      [15, -33],
      [-2, -18],
      [25, 3],
      [3, -22],
      [16, 8],
      [-1, -30],
      [13, -55],
    ],
    [
      [28900, 63272],
      [-23, 37],
      [-22, 6],
      [-24, -20],
      [-15, -34],
      [-20, -82],
    ],
    [
      [28796, 63179],
      [-217, -1],
      [-118, -1],
      [-151, 0],
      [-236, 3],
      [-305, -2],
    ],
    [
      [27769, 63178],
      [-167, 0],
      [-124, 0],
      [0, 1068],
    ],
    [
      [27478, 64246],
      [0, 1559],
    ],
    [
      [20920, 69320],
      [5, 4],
      [0, 872],
      [-1, 227],
    ],
    [
      [23039, 67577],
      [-40, 0],
      [5, -22],
      [-7, -37],
      [22, -64],
      [-1, -110],
      [-14, -5],
      [8, -52],
      [-3, -31],
      [24, -3],
      [2, -83],
      [9, -35],
      [-7, -66],
      [-14, -16],
      [5, -56],
      [-8, -28],
      [6, -21],
      [-12, -46],
      [0, -80],
      [-11, -16],
      [-3, -52],
      [-11, -26],
      [1, -76],
      [15, -27],
      [17, -60],
      [10, -87],
      [-4, -45],
      [13, -31],
    ],
    [
      [23041, 66402],
      [-17, -7],
      [-5, 30],
      [-24, -5],
      [-7, 53],
      [-21, 66],
      [7, 52],
      [-11, 16],
      [-21, 3],
      [-1, 40],
      [-28, 35],
      [-12, -17],
      [-8, 48],
      [-43, 13],
      [-5, 28],
      [-18, 20],
      [-1, 38],
      [-25, 25],
      [-15, -14],
      [-15, 13],
      [-7, -23],
      [-18, 14],
      [-16, -13],
      [-16, 11],
      [-18, -17],
      [-25, 9],
      [-20, 21],
      [-8, -11],
      [-9, -74],
      [-12, -29],
      [-19, -9],
      [-31, 69],
      [-36, 62],
      [-58, 85],
      [-9, 59],
      [-112, 0],
      [-186, -1],
      [-153, 1],
      [-214, -1],
      [-206, -2],
      [-62, 4],
      [-178, 0],
      [-143, 1],
      [-293, 1],
    ],
    [
      [20922, 66996],
      [0, 345],
      [-1, 8],
      [0, 1828],
      [-1, 143],
    ],
    [
      [23587, 56097],
      [8, 8],
      [0, -54],
      [11, -25],
      [9, 6],
      [-2, -36],
      [10, -9],
      [5, 27],
      [8, -18],
      [3, 29],
      [21, -27],
      [11, 46],
      [12, -17],
      [5, -30],
      [6, 21],
      [16, -22],
    ],
    [
      [23710, 55996],
      [0, 0],
    ],
    [
      [23710, 55996],
      [1, -11],
      [0, -608],
    ],
    [
      [23711, 55377],
      [0, -1196],
      [8, -12],
      [11, -72],
      [18, -31],
      [9, -83],
      [15, -55],
      [-2, -34],
      [8, -56],
      [-7, -42],
      [3, -45],
      [-7, -28],
      [6, -51],
      [9, -32],
      [13, -6],
      [3, -35],
      [-6, -27],
      [14, -36],
      [-1, -32],
      [8, -15],
      [3, -49],
      [-6, -53],
      [12, -47],
      [6, 2],
      [6, -113],
      [19, 12],
      [-6, -102],
      [8, -31],
      [2, -54],
      [-13, -21],
      [-1, -33],
      [12, -55],
      [-9, -22],
      [-3, -38],
      [4, -63],
      [-9, -33],
      [-9, -63],
      [-3, -73],
      [-12, -25],
      [-2, -68],
      [-14, -30],
      [-3, -40],
      [7, -24],
      [5, -91],
      [-13, -51],
      [-6, -74],
      [16, -52],
      [1, -53],
      [-5, -39],
      [9, -79],
      [-12, -70],
      [9, -19],
      [-11, -51],
      [-14, -39],
      [-7, -78],
      [-13, -74],
      [-17, -45],
      [-2, -25],
      [9, -30],
      [17, -94],
    ],
    [
      [23768, 51502],
      [0, -14],
      [-46, 3],
      [-37, -40],
      [-128, -208],
      [-28, -61],
      [-10, -54],
      [-15, 7],
      [22, 71],
      [9, 47],
      [13, -1],
      [9, 19],
      [8, 46],
      [9, -16],
      [11, 8],
      [-15, 55],
      [-54, -54],
      [-8, 26],
      [17, 90],
      [4, 80],
      [0, 74],
      [-12, 5],
      [-5, 23],
      [-17, -29],
      [-10, -41],
      [-4, -50],
      [-15, -24],
      [-6, 46],
      [-18, -45],
      [-2, -35],
      [9, -32],
      [-10, -50],
      [10, -55],
      [20, -17],
      [-6, -54],
      [11, -20],
      [2, -78],
      [-2, -67],
      [-8, -31],
      [-9, 10],
      [-19, -71],
      [-22, -65],
      [-3, 26],
      [-13, -8],
      [-2, -88],
      [6, -26],
      [13, 44],
      [26, 65],
      [3, 19],
      [32, 99],
      [15, 23],
      [0, 45],
      [26, -15],
      [-20, -61],
      [-62, -153],
      [-24, -69],
      [-4, -25],
      [-32, -91],
      [-40, -143],
      [-15, -8],
      [-69, -146],
      [-35, -80],
      [-53, -89],
      [-61, -112],
      [-34, -87],
      [-13, -42],
      [-15, -74],
      [-53, -111],
      [-24, -68],
      [-47, -155],
      [-32, -143],
      [-11, -83],
      [-14, -59],
      [-33, -221],
      [-24, -197],
      [-11, -127],
      [-10, -192],
      [-2, -108],
      [1, -103],
      [8, -205],
      [14, -207],
      [12, -134],
      [16, -229],
      [11, -260],
      [-7, 47],
      [-5, 147],
      [-12, 189],
      [-11, 152],
      [-24, 16],
      [18, 27],
      [-9, 83],
      [-6, 87],
      [-9, 88],
      [-3, 106],
      [1, 138],
      [-1, 122],
      [11, 276],
      [16, 180],
      [19, 148],
      [14, 70],
      [10, 87],
      [8, 35],
      [-2, 47],
      [13, 86],
      [18, 38],
      [9, 45],
      [18, 127],
      [28, 58],
      [8, 53],
      [16, 2],
      [35, 105],
      [23, 49],
      [24, 23],
      [-4, 43],
      [9, 29],
      [-9, 16],
      [-16, -41],
      [-20, -35],
      [-11, -40],
      [-17, -5],
      [-6, 40],
      [0, 60],
      [-18, 12],
      [-6, -31],
      [0, -84],
      [-5, -25],
      [6, -41],
      [-4, -36],
      [-20, -56],
      [-17, -61],
      [-8, -1],
      [-18, 30],
      [-3, 43],
      [-32, -61],
      [-17, -67],
      [21, -22],
      [24, 57],
      [8, -74],
      [-7, -23],
      [-38, -223],
      [-12, -2],
      [-6, 55],
      [-21, -10],
      [-4, 18],
      [-32, -11],
      [-11, 12],
      [-6, -38],
      [12, -32],
      [15, -1],
      [11, 17],
      [-4, -64],
      [7, -48],
      [15, -34],
      [17, -18],
      [-19, -146],
      [-13, -185],
      [-12, -106],
      [-20, -27],
      [-7, -27],
      [-11, 18],
      [14, 21],
      [3, 59],
      [-8, 3],
      [-6, -31],
      [-29, -75],
      [4, -32],
      [24, -16],
      [25, 38],
      [8, 2],
      [-5, -116],
      [3, -4],
      [-4, -202],
      [-6, -207],
      [-4, -3],
      [10, -230],
      [8, -65],
      [1, -84],
      [9, -1],
      [23, -215],
      [5, -29],
      [-9, -47],
      [4, -34],
      [-1, -62],
      [8, -72],
      [20, -11],
      [1, -35],
      [12, 18],
      [2, -127],
      [-23, 7],
      [-13, -8],
      [0, -19],
      [-21, -12],
      [-6, -99],
      [-20, 11],
      [-7, 40],
      [-15, 3],
      [-6, 55],
      [-11, 4],
      [-18, 98],
      [-31, 12],
      [-11, 33],
      [-17, -9],
      [-7, 16],
      [-23, -17],
      [-4, 18],
      [-13, -1],
      [-3, -29],
      [-10, 31],
      [-20, -14],
      [-8, 22],
      [-6, -22],
      [-14, 20],
      [-8, 30],
      [3, 25],
      [-16, 1],
      [-3, 44],
      [-15, -1],
      [-21, 75],
      [-9, -11],
      [-25, 48],
      [-19, -22],
      [-13, 35],
      [-15, 69],
      [-10, 8],
      [-2, 33],
      [-8, 12],
      [-18, -15],
      [-21, 47],
      [-12, -3],
      [-8, 20],
      [-12, -19],
      [-9, 44],
      [6, 50],
      [-10, 56],
      [-11, 13],
      [-3, 98],
      [-6, 42],
      [-3, 79],
      [-8, 25],
      [-1, 49],
      [-7, 64],
      [-17, 43],
      [2, 31],
      [-13, 26],
      [-7, 37],
      [5, 20],
      [-11, 46],
      [-9, 7],
      [-1, 52],
      [6, 31],
      [-3, 66],
      [4, 29],
      [-4, 86],
      [-16, 25],
      [1, 37],
      [-12, 11],
      [9, 30],
      [5, 86],
      [-3, 31],
      [4, 60],
      [-13, 10],
      [5, 76],
      [-12, 58],
      [-7, -14],
      [-7, 46],
      [-9, -18],
      [-9, 39],
      [-10, -6],
      [-18, 90],
      [-9, 11],
      [-3, 38],
      [-8, -9],
      [-10, 38],
      [0, 50],
      [-7, 26],
      [3, 41],
      [-13, 48],
      [2, 47],
      [-17, 16],
      [-7, 81],
      [-10, 23],
      [-8, 70],
      [-35, 53],
      [-4, 53],
      [-7, -2],
      [-13, 59],
      [2, 38],
      [-17, 100],
      [3, 47],
      [-9, 39],
      [9, 29],
      [-12, 11],
      [-9, 47],
      [4, 39],
      [-14, 28],
      [1, 33],
      [-15, 28],
      [-4, 51],
      [2, 41],
      [-8, 26],
      [-4, 73],
      [-6, 1],
      [-9, 88],
      [-8, 1],
      [-6, 47],
      [1, 76],
      [-7, 106],
      [-18, 46],
      [-10, 40],
      [3, 14],
      [-9, 71],
      [-23, 41],
      [-2, 30],
      [-17, 46],
      [-18, 25],
      [-13, 84],
      [0, 21],
      [-26, 21],
      [-6, 44],
      [-23, 7],
      [3, 57],
      [-2, 65],
      [-5, 5],
      [-6, -67],
      [-6, 27],
      [2, 53],
      [-17, 27],
      [-13, 108],
      [-8, -4],
      [-9, 32],
      [-13, -25],
      [-7, 44],
      [-8, -27],
      [-37, -13],
      [-19, 31],
      [-6, -8],
      [-15, 22],
      [-22, -14],
      [-12, 24],
      [-17, -7],
      [-4, -22],
      [-26, 21],
      [-11, 50],
      [-13, -3],
      [-20, 40],
      [-14, -18],
      [-10, -111],
      [-34, 19],
      [-9, -37],
      [-7, 11],
      [-22, -32],
      [-7, 10],
      [-8, -54],
      [2, -23],
      [-13, -40],
      [0, -50],
      [-7, 0],
      [-2, -59],
      [-11, -30],
      [1, -33],
      [-7, -58],
      [2, -52],
      [-5, -48],
      [-10, -5],
      [-3, -72],
      [-5, -37],
      [10, -22],
      [-5, -38],
      [-18, -38],
      [-10, 8],
      [-7, -67],
      [-17, -43],
      [-7, -36],
      [-4, -84],
      [-14, -8],
      [-17, 15],
      [-15, -11],
      [-14, 46],
      [-27, 24],
      [-27, 111],
      [-24, 33],
      [-10, -8],
      [-22, 38],
      [-18, 77],
      [-13, 24],
      [-39, 21],
      [-17, 28],
      [-19, 61],
      [-11, 12],
      [-19, 81],
      [0, 24],
      [-14, 47],
      [-21, 7],
      [-12, 27],
      [-5, 34],
      [-30, 78],
      [-9, 43],
      [-7, 110],
      [-12, 56],
      [-7, 60],
      [-13, 63],
      [0, 59],
      [-7, 57],
      [6, 72],
      [-3, 54],
      [2, 55],
      [-7, 68],
      [-11, 30],
      [-3, 44],
      [-13, 39],
      [-1, 30],
      [-13, 34],
      [2, 33],
      [-13, 177],
      [-7, 40],
      [-12, 4],
      [-11, 91],
      [-15, 0],
      [-14, 66],
      [-12, 10],
      [-3, 24],
      [-15, 34],
      [-12, -4],
      [-7, 28],
      [-31, 39],
      [0, 39],
      [-44, 118],
      [-13, 107],
      [-12, 37],
      [-18, 26],
      [-9, 33],
      [-9, 2],
      [-2, 36],
      [-24, 106],
      [-20, 35],
      [-4, 54],
      [-14, 32],
      [-21, 7],
      [-35, 78],
      [-11, 88],
      [-10, 24],
      [-6, 68],
      [-13, 89],
      [-9, 41],
      [-19, 38],
      [-11, -19],
      [-11, 41],
    ],
    [
      [20232, 53938],
      [-5, 28],
      [-16, 20],
      [1, 23],
      [-10, 25],
      [-3, 38],
      [7, 18],
      [1, 101],
      [331, 0],
      [250, -1],
      [226, 0],
      [183, 1],
      [0, 1212],
      [2, 254],
      [0, 149],
      [2, 417],
      [2, 232],
      [0, 1518],
      [1, 434],
      [0, 809],
      [-1, 213],
      [11, 0],
    ],
    [
      [20922, 66996],
      [0, -2328],
    ],
    [
      [19530, 64667],
      [-136, -2],
      [-143, -1],
      [-52, -3],
      [-133, 1],
      [-93, 2],
      [0, 442],
      [1, 219],
      [-1, 508],
    ],
    [
      [18973, 65833],
      [0, 676],
      [1, 163],
      [0, 1090],
      [-1, 26],
      [0, 516],
      [-1, 267],
      [1, 140],
    ],
    [
      [18973, 68711],
      [-2, 175],
      [-1, 282],
      [1, 156],
      [75, 2],
      [22, -12],
      [85, 2],
      [11, 8],
      [45, -5],
      [25, 8],
      [87, -2],
      [194, 5],
      [11, -7],
      [221, 0],
      [316, 0],
      [14, -4],
      [144, -2],
      [178, -1],
      [23, 7],
      [132, 0],
      [251, -2],
      [115, -1],
    ],
    [
      [29908, 65840],
      [0, -107],
      [3, -222],
      [0, -150],
      [-3, -209],
      [-12, -8],
      [3, -76],
      [-8, -29],
    ],
    [
      [29891, 65039],
      [-7, 19],
      [-17, 2],
      [-21, -24],
      [-18, 3],
      [-13, -24],
      [-16, 28],
      [-6, -37],
      [-49, -35],
      [-3, 20],
      [-15, 0],
      [-27, -33],
      [-6, 21],
      [-26, 1],
      [-7, -26],
      [-18, 23],
      [-40, -27],
      [-3, 60],
      [-9, -17],
      [-19, -82],
      [-12, 0],
      [-22, -73],
      [-13, 23],
      [-24, -58],
      [-7, 13],
      [-23, -28],
      [5, -22],
      [-10, -32],
      [-29, -11],
      [-22, -54],
      [-9, 15],
      [-15, -35],
    ],
    [
      [29390, 64649],
      [1, 33],
      [-20, 102],
      [68, 130],
      [-19, 97],
      [4, 161],
      [5, 295],
      [9, 422],
    ],
    [
      [23231, 64184],
      [167, -9],
      [159, -8],
      [156, 3],
      [130, 8],
      [62, 0],
      [197, 12],
      [152, 13],
      [101, 14],
      [12, -38],
      [1, -33],
      [18, -14],
      [-1, -36],
      [16, -57],
      [10, -2],
      [1, -56],
      [11, -31],
      [19, -7],
    ],
    [
      [24442, 63943],
      [-8, -18],
      [-17, -144],
      [-2, -71],
      [6, -165],
      [14, -99],
      [7, -28],
      [-8, -66],
      [5, -38],
      [15, -34],
      [4, -28],
      [-3, -61],
      [26, -77],
      [15, -57],
      [11, -14],
      [10, -69],
      [13, -8],
      [11, -76],
      [16, -54],
      [59, -137],
      [20, -90],
      [3, -90],
      [8, -78],
      [-9, -36],
      [11, -85],
      [3, -65],
      [22, -69],
      [11, 7],
      [11, 32],
      [9, 66],
      [19, 4],
      [27, -45],
      [16, -5],
      [38, -82],
      [-2, -60],
      [-12, -29],
      [-13, -59],
      [10, -92],
      [-2, -37],
      [-22, -96],
      [-6, -99],
      [-17, -68],
      [-7, -52],
      [-1, -78],
      [5, -70],
      [18, -50],
      [20, -89],
      [25, -37],
      [11, -54],
      [8, 0],
      [17, -60],
      [16, 7],
      [3, -27],
      [-12, -24],
      [6, -50],
      [20, -5],
      [10, 31],
      [13, -28],
      [1, -29],
      [15, -12],
      [23, -70],
      [-2, -40],
      [14, -3],
      [9, -42],
      [19, -24],
      [0, -57],
      [11, -68],
      [-13, -8],
      [2, -50],
      [26, -161],
      [-4, -62],
      [-15, -12],
      [-8, -56],
      [17, -53],
      [-1, -47],
      [13, -87],
      [11, -46],
      [-1, -53],
      [24, -56],
      [10, 27],
      [-15, 45],
      [14, 12],
      [17, -56],
      [8, -53],
      [11, 14],
    ],
    [
      [25079, 59990],
      [9, -21],
      [-5, -90],
      [-6, -46],
      [-10, -9],
      [-1, -38],
      [17, -37],
      [-3, -28],
      [-16, 3],
      [-4, -44],
      [11, -58],
      [-8, -29],
      [-7, -71],
      [-13, -18],
      [-18, 78],
      [-13, -13],
      [-13, -142],
    ],
    [
      [24999, 59427],
      [-8, -40],
      [-13, 7],
      [2, 31],
    ],
    [
      [24980, 59425],
      [6, 38],
      [-5, 49],
      [-21, 2],
      [-4, -30],
      [9, -58],
    ],
    [
      [24965, 59426],
      [6, -22],
      [-7, -64],
      [10, -59],
      [-5, -37],
      [-24, -1],
      [0, -37],
      [21, -39],
      [1, -27],
      [-15, -15],
      [-30, 16],
      [-3, -21],
      [28, -74],
      [1, -61],
      [-22, -40],
      [-3, -75],
      [-12, -23],
    ],
    [
      [24911, 58847],
      [-179, -6],
      [16, 110],
      [23, 58],
      [0, 23],
      [15, 53],
      [16, 28],
      [3, 43],
      [9, 7],
      [5, 133],
      [-22, 44],
      [3, 15],
      [-5, 71],
      [-349, -1],
      [-323, 1],
      [-141, 0],
      [-222, 1],
      [-210, 1],
    ],
    [
      [23358, 63503],
      [-31, 56],
      [8, 79],
      [-24, 76],
      [-2, 77],
      [-20, 19],
      [1, 32],
      [-18, 26],
      [-12, 110],
      [1, 39],
      [-11, 34],
      [-1, 40],
      [13, 42],
      [-11, 18],
      [-1, -33],
      [-20, 3],
      [1, 63],
    ],
    [
      [26900, 61666],
      [18, -20],
      [35, 40],
      [23, 11],
      [5, 49],
      [3, 98],
      [12, 28],
      [16, -7],
      [6, 30],
      [-3, 101],
      [-10, 105],
      [21, 52],
      [0, 67],
      [14, 88],
      [12, 27],
      [6, 37],
      [13, -40],
      [11, -1],
      [12, -79],
      [-8, -40],
      [11, -20],
      [9, 22],
      [3, 42],
      [9, 20],
      [9, -25],
      [4, 111],
      [-10, 29],
      [-3, 43],
      [19, 19],
      [-3, 96],
      [8, 41],
      [10, 12],
      [3, 55],
      [31, -7],
      [3, 83],
      [25, 76],
      [17, -19],
      [6, -52],
      [11, 3],
      [21, 47],
      [17, 8],
      [11, 54],
      [11, 8],
      [8, 48],
      [16, 57],
      [30, 89],
      [16, 9],
      [4, 83],
      [10, 26],
      [-11, 50],
      [12, 48],
      [0, 57],
      [10, 23],
      [-4, 60],
      [13, -11],
      [-2, 52],
      [7, 20],
      [0, 122],
      [9, 30],
      [0, 58],
      [10, 48],
      [5, 61],
      [10, 23],
      [5, 65],
      [-3, 95],
      [4, 71],
      [-9, 84],
      [-11, 44],
      [9, 50],
      [14, -1],
      [18, 27],
    ],
    [
      [27769, 63178],
      [-3, -600],
      [10, 7],
      [33, 103],
      [12, -1],
      [10, 67],
      [31, 60],
      [13, 75],
      [11, -2],
      [28, -36],
      [11, 54],
      [38, 158],
      [13, -10],
      [-13, -14],
      [13, -18],
      [2, -26],
      [20, -34],
      [17, 1],
      [7, -18],
      [28, -4],
      [14, 38],
      [-7, 49],
      [13, -1],
      [-11, 32],
      [14, -11],
      [9, 37],
      [19, -23],
      [28, 87],
      [24, -20],
      [17, -49],
      [8, -40],
      [18, 20],
      [17, -23],
      [14, 4],
      [0, -37],
      [-16, -15],
      [12, -69],
      [19, -41],
      [-2, -33],
      [9, -12],
      [5, -43],
      [-6, -63],
      [10, -14],
    ],
    [
      [28258, 62713],
      [-9, -45],
      [-21, -175],
      [-78, 209],
      [-66, 179],
      [-4, -62],
      [5, -28],
      [-6, -36],
      [7, -11],
      [-23, -106],
      [6, -15],
      [-11, -54],
      [10, -36],
      [-16, -62],
      [-7, -7],
      [-24, -88],
      [6, -16],
      [-14, -63],
      [-7, 21],
      [-15, -66],
      [-10, -24],
      [0, 36],
      [-23, -71],
      [-20, -130],
      [-35, 101],
      [-9, -69],
      [-17, -82],
      [-1, -71],
      [-8, 1],
      [-10, -57],
      [-15, -138],
      [-28, -94],
      [-46, 53],
      [-17, 109],
      [-31, 47],
      [-14, -121],
      [3, -65],
      [-12, -60],
      [-22, -87],
      [6, -44],
      [-12, -21],
      [-25, -81],
      [-7, -56],
      [6, -29],
      [-8, -30],
      [-6, -60],
      [-10, -51],
      [-18, -51],
      [-30, -104],
      [-21, -112],
      [2, -36],
      [-12, -39],
      [4, -41],
      [17, -34],
      [-12, -40],
      [-18, -34],
      [-1, -32],
      [13, -4],
      [-4, -29],
      [-49, -99],
      [-10, 68],
      [-12, -9],
      [-19, -47],
      [-41, -71],
      [-4, 26],
      [-21, 38],
      [-7, -51],
      [9, -43],
      [-19, -47],
      [-17, -5],
      [-37, -27],
      [-31, -51],
      [-27, 75],
      [-11, 45],
      [-8, -21],
      [-8, -55],
      [-23, -17],
      [-2, -30],
      [-13, -29],
      [-34, -7],
      [-19, 48],
      [0, 24],
      [-12, 25],
      [-18, 3],
      [-7, 52],
      [-14, 31],
      [-2, 90],
      [-15, 22],
      [-1, 33],
      [18, 34],
      [-11, 29],
    ],
    [
      [27075, 60636],
      [-14, -4],
      [-28, 30],
      [-3, 37],
      [-8, 1],
      [-7, 40],
      [-9, -2],
      [-7, 42],
      [-15, 11],
      [-13, 134],
      [-10, 19],
      [-13, 61],
      [1, 34],
      [-15, 19],
      [-8, 39],
      [11, 55],
      [-15, 22],
      [-9, 80],
      [-10, 45],
      [-15, 37],
      [0, 38],
      [8, 0],
      [3, 55],
      [-4, 20],
      [11, 33],
      [1, 58],
      [-8, 36],
      [1, 90],
    ],
    [
      [24442, 63943],
      [12, 16],
      [-2, 50],
      [4, 90],
      [-11, 35],
      [13, 69],
      [31, 43],
      [18, -1],
      [18, 41],
      [1, 61],
      [6, 49],
      [1, 67],
      [10, 27],
      [14, 66],
      [11, 19],
      [6, 106],
      [-1, 98],
      [-13, 75],
      [-13, 6],
      [-20, 85],
      [11, 77],
      [2, 74],
      [6, 55],
      [19, 21],
      [13, -15],
      [23, 40],
      [31, -6],
      [24, 17],
      [16, 56],
      [10, 13],
      [26, -1],
      [18, 57],
      [16, 21],
      [-1, 66],
      [9, 59],
      [0, 52],
      [9, 29],
      [28, 49],
      [-1, 41],
      [8, 72],
      [-3, 58],
      [7, 61],
      [-7, 37],
      [1, 89],
      [-13, 41],
      [-47, 73],
      [-15, 74],
      [3, 60],
      [-16, 63],
      [-22, 37],
      [-2, 26],
      [-22, 35],
      [0, 47],
    ],
    [
      [24658, 66423],
      [45, -2],
      [227, -2],
      [51, -5],
      [194, -11],
      [41, 4],
      [152, 1],
      [82, -5],
    ],
    [
      [25450, 66403],
      [-2, -124],
      [-8, -97],
      [10, -109],
      [21, -117],
      [12, -37],
      [3, -54],
      [13, -139],
      [4, -75],
      [14, -93],
      [8, -20],
      [2, -47],
    ],
    [
      [25386, 60941],
      [-8, -66],
      [-17, -35],
      [-11, -56],
      [7, -105],
      [20, -68],
      [-6, -50],
      [-48, -19],
      [-12, -11],
      [-18, -52],
      [-14, 26],
      [-18, -44],
      [-2, -55],
      [-9, -65],
      [2, -25],
      [17, -65],
      [7, -66],
      [-10, -89],
      [-15, -10],
      [-13, 13],
      [-19, 52],
      [-35, 40],
      [-14, 39],
      [-31, 42],
      [-19, 5],
      [-13, -21],
      [-13, -42],
      [-9, -65],
      [-16, -52],
      [-4, -55],
      [14, -52],
    ],
    [
      [20232, 53938],
      [-214, 0],
      [-254, 0],
      [0, -524],
      [-234, -1],
    ],
    [
      [24911, 58847],
      [4, -38],
      [18, -49],
      [0, -45],
      [-24, 23],
      [-9, -49],
      [20, -36],
      [-11, -33],
      [-11, -1],
      [-9, -52],
      [-17, -22],
      [-9, 21],
      [-15, -41],
      [6, -68],
      [9, -17],
      [12, 23],
      [3, -38],
      [-26, -42],
      [1, -53],
      [9, -10],
      [-3, -40],
      [-22, 56],
      [-9, -9],
      [-5, -58],
      [9, -42],
      [-11, -75],
      [-8, 88],
      [-23, -67],
      [-3, -46],
      [12, -6],
      [2, 43],
      [15, -35],
      [-9, -47],
      [0, -45],
      [-16, -10],
      [4, -47],
      [15, -7],
      [6, -29],
      [-12, -43],
      [15, -58],
      [-10, -25],
      [-12, 21],
      [-9, -26],
      [-9, -100],
      [-25, 13],
      [-3, -49],
    ],
    [
      [24751, 57677],
      [17, -55],
      [0, -45],
      [-18, -44],
      [-31, -44],
      [-4, 59],
      [-11, 2],
      [-2, -29],
      [8, -44],
      [-5, -25],
      [6, -72],
      [-14, -19],
      [-5, 34],
      [2, 57],
      [-10, -27],
      [2, -35],
      [-7, -14],
      [6, -40],
      [20, -2],
      [2, -31],
      [-14, -50],
      [-11, 18],
      [1, 49],
      [-10, -21],
      [0, -64],
      [12, -61],
      [1, -27],
      [-13, -51],
      [6, -83],
      [-25, -57],
      [0, -63],
      [-10, 1],
      [3, 54],
      [-19, -1],
      [-5, -27],
      [8, -45],
      [-7, -30],
      [-19, -15],
      [-4, -71],
      [-16, 43],
      [-9, -29],
      [14, -43],
      [20, 1],
      [2, -25],
      [-13, -28],
      [-16, 33],
      [-12, -32],
      [9, -51],
      [11, 3],
      [3, -24],
      [-8, -61],
      [-24, -6],
      [7, -45],
      [-11, -16],
      [-5, 43],
      [-16, -23],
      [-3, -29],
      [22, -34],
      [-18, -78],
      [7, -55],
      [16, -26],
      [-10, -34],
      [-8, 18],
      [-24, -2],
      [-1, -59],
      [10, -26],
      [13, 14],
      [8, -50],
      [-12, -18],
      [-16, 22],
      [-7, 35],
      [-17, -16],
      [-2, -28],
      [25, -51],
      [2, -33],
      [-28, -41],
      [13, -63],
      [-14, -80],
      [18, 16],
      [-1, 51],
      [14, -27],
      [-4, -54],
      [-17, -10],
      [-3, -19],
      [10, -24],
      [17, 14],
      [10, 73],
      [5, -32],
      [-23, -90],
      [0, -64],
      [12, -68],
      [3, 42],
      [10, 13],
      [2, -23],
      [-13, -52],
      [2, -75],
      [-3, -23],
      [-14, -8],
      [-11, 14],
      [-5, -39],
      [23, -62],
      [-13, -59],
    ],
    [
      [24512, 55359],
      [-219, 4],
      [-154, 5],
      [-157, 7],
      [-86, 0],
      [-185, 2],
    ],
    [
      [16868, 55911],
      [16, -5],
      [28, -53],
      [21, -22],
      [1, -25],
      [16, -61],
      [-5, -43],
      [-13, 25],
      [-26, 7],
      [-6, 35],
      [0, 74],
      [-20, 16],
      [-12, 52],
    ],
    [
      [16867, 55390],
      [9, 4],
      [22, -117],
      [40, -130],
      [-10, 4],
      [-11, -22],
      [-17, 44],
      [-13, 72],
      [-14, 119],
      [-6, 26],
    ],
    [
      [16741, 55926],
      [8, 7],
      [1, -41],
      [-11, 7],
      [2, 27],
    ],
    [
      [16637, 56552],
      [8, -17],
      [11, 14],
      [0, -30],
      [-17, -4],
      [-9, 21],
      [7, 16],
    ],
    [
      [16596, 55679],
      [14, 7],
      [20, -35],
      [8, -31],
      [-13, -15],
      [-20, 21],
      [-9, 53],
    ],
    [
      [16501, 56608],
      [18, -7],
      [13, -22],
      [15, 5],
      [19, -43],
      [19, -4],
      [7, 39],
      [20, -20],
      [-11, -43],
      [-28, -11],
      [-17, -31],
      [-42, 24],
      [-1, 61],
      [-12, 52],
    ],
    [
      [16410, 56520],
      [22, 8],
      [9, 21],
      [13, -8],
      [13, 19],
      [0, -48],
      [18, -13],
      [1, -48],
      [-41, -54],
      [-16, 37],
      [-19, 86],
    ],
    [
      [16354, 56562],
      [16, 17],
      [6, 28],
      [6, -35],
      [13, -26],
      [-21, -6],
      [-20, 22],
    ],
    [
      [15305, 65829],
      [155, -4],
      [9, 6],
      [77, -1],
      [56, 12],
      [28, -8],
      [115, 2],
      [37, 5],
      [95, -1],
      [45, -5],
      [154, -8],
      [114, -4],
      [197, 0],
      [92, 2],
    ],
    [
      [16479, 65825],
      [0, -1],
    ],
    [
      [16479, 65824],
      [0, -1448],
      [1, -34],
      [0, -756],
      [-1, -393],
      [-1, -13],
      [0, -457],
      [-1, -122],
      [2, -263],
      [26, -77],
      [115, -330],
      [114, -336],
      [63, -182],
      [99, -298],
      [125, -377],
      [62, -186],
      [127, -394],
      [313, -989],
      [234, -759],
      [70, -234],
      [147, -492],
    ],
    [
      [17950, 55027],
      [-416, -126],
      [-254, -89],
      [-3, 98],
      [-9, 62],
      [-8, 20],
      [-14, -23],
      [-3, 66],
      [1, 71],
      [-8, 41],
      [9, 61],
      [-9, 161],
      [-13, 127],
      [-9, 54],
      [-40, 193],
      [-25, 61],
      [-10, 51],
      [-15, 37],
      [-9, -2],
      [-19, 95],
      [-26, 59],
      [-14, 15],
      [-20, 57],
      [-25, 88],
      [-24, 39],
      [-2, -47],
      [-21, -23],
      [-18, 14],
      [-10, 25],
      [-15, 6],
      [-4, 38],
      [9, 34],
      [1, 43],
      [-14, 116],
      [-11, 64],
      [-17, 50],
      [-35, 1],
      [-22, -8],
      [-16, -36],
      [-14, 38],
      [-28, 16],
      [-37, 59],
      [-12, 2],
      [-24, 53],
      [-17, 141],
      [-10, 10],
      [-17, 53],
      [-4, -3],
      [-20, 65],
      [-21, 25],
      [-6, 20],
      [-32, 4],
      [-16, -24],
      [-18, 25],
      [-22, -10],
      [-37, 60],
      [-23, 0],
      [-15, 15],
      [-44, -7],
      [-48, -22],
      [-1, 31],
      [-13, 66],
      [-16, 30],
      [-12, -4],
      [-6, 32],
      [13, 143],
      [-11, 60],
      [8, 119],
      [-17, 54],
      [9, 115],
      [1, 140],
      [-18, 56],
      [-14, 7],
      [-3, -21],
      [-27, 55],
      [-11, 48],
      [10, 131],
      [-2, 50],
      [-11, 53],
      [-27, 14],
      [-27, 102],
      [-18, 101],
      [-24, 25],
      [-17, 66],
      [-5, 81],
      [-16, 47],
      [-7, 37],
      [-14, 35],
      [-6, 99],
      [-5, 35],
      [-20, 29],
      [-15, 104],
      [-25, 94],
      [-33, 64],
      [-11, 45],
      [-8, 80],
      [1, 42],
      [-11, 101],
      [2, 92],
      [-11, 16],
      [10, 74],
      [18, -38],
      [9, 30],
      [7, 61],
      [8, 141],
      [-21, 149],
      [-12, 43],
      [-10, 11],
      [-9, -28],
      [-37, 2],
      [-28, 68],
      [-22, 102],
      [-14, 18],
      [-2, 31],
      [-17, 60],
      [-4, 62],
      [5, 129],
      [-12, 89],
      [-2, 52],
      [-12, 14],
      [-6, 33],
      [-1, 64],
      [5, 27],
      [2, 77],
      [-6, 134],
      [14, 28],
      [16, 8],
      [6, -24],
      [7, -88],
      [-9, -9],
      [11, -107],
      [-2, -27],
      [27, -23],
      [27, -80],
      [8, 5],
      [14, -63],
      [12, 3],
      [-6, 40],
      [-12, 19],
      [-10, 87],
      [-7, 109],
      [-21, 54],
      [-2, 46],
      [-22, 26],
      [9, 74],
      [-7, 68],
      [-15, -1],
      [-14, 68],
      [8, -9],
      [9, 26],
      [0, 40],
      [19, -2],
      [10, 39],
      [-10, 71],
      [-26, 44],
      [-13, -30],
      [-14, -6],
      [2, -47],
      [-5, -46],
      [15, -51],
      [-12, -25],
      [-4, -44],
      [19, -56],
      [-7, -14],
      [-11, 29],
      [7, -71],
      [-15, -16],
      [-9, 38],
      [-26, 61],
      [-13, -12],
      [-23, 67],
      [-10, 53],
      [-17, 33],
      [-16, 8],
      [-20, -33],
      [14, 127],
      [3, 48],
      [-12, 92],
      [7, 20],
      [-16, 70],
      [-11, -10],
      [-1, 67],
      [-17, 106],
      [-20, 51],
      [-14, 19],
      [-22, 64],
      [-37, 176],
      [-14, 29],
      [-8, 41],
      [-31, 90],
      [-24, 116],
      [14, 78],
      [-1, 42],
      [-14, 126],
      [-16, 123],
      [-7, 105],
      [3, 99],
      [13, 132],
      [-5, 52],
      [0, 65],
      [-14, 92],
      [-4, 108],
      [-16, 36],
      [-6, 55],
      [-35, 133],
      [-7, 6],
      [0, 43],
      [-8, 43],
      [-22, 32],
      [-49, 151],
      [4, 63],
      [-4, 70],
      [-13, 74],
      [9, 98],
      [14, 109],
      [42, 265],
      [11, 95],
      [7, 119],
      [-12, 37],
      [-1, 97],
      [4, 2],
      [11, 99],
      [12, 244],
      [-5, 126],
      [-15, 128],
      [-8, 96],
      [-9, -4],
      [-17, 54],
      [10, 74],
      [5, 110],
      [-3, 67],
    ],
    [
      [28861, 63044],
      [-1, 28],
    ],
    [
      [28874, 63137],
      [-6, 7],
      [-22, -81],
      [2, -39],
      [11, -31],
      [1, -49],
      [-8, -28],
      [0, -41],
      [14, -52],
      [7, -58],
      [21, -62],
      [10, -68],
      [3, -58],
      [-5, -35],
      [2, -126],
      [16, -48],
      [7, -43],
      [2, -74],
      [34, -137],
      [16, -29],
      [10, 24],
      [4, -36],
      [5, -129],
      [4, -244],
    ],
    [
      [29002, 61700],
      [-105, 1],
      [-74, 9],
      [-2, 72],
      [-25, 1311],
      [0, 86],
    ],
    [
      [28426, 62262],
      [21, 70],
      [37, -118],
      [-36, -118],
    ],
    [
      [28448, 62096],
      [0, 93],
      [-22, 73],
    ],
    [
      [6433, 39922],
      [2, 44],
      [19, 76],
      [12, 7],
      [13, 93],
      [16, 52],
      [3, 58],
      [-17, 94],
      [-4, 45],
      [-1, 105],
      [8, 37],
      [18, -9],
      [18, -32],
      [3, -32],
      [22, -44],
      [15, -47],
      [12, 6],
      [25, -32],
      [39, -77],
      [13, -19],
      [22, -61],
      [16, -57],
      [17, -76],
      [-3, -47],
      [1, -90],
      [8, -10],
      [16, 12],
      [7, -57],
      [-1, -57],
      [22, -82],
      [22, -39],
      [5, -21],
      [-4, -44],
      [-13, -51],
      [-17, -47],
      [-14, -56],
      [-23, -38],
      [-20, -47],
      [-20, -18],
      [-16, 15],
      [-9, -9],
      [-18, -66],
      [-16, -25],
      [-13, -48],
      [-14, -16],
      [-12, -59],
      [1, -33],
      [-8, -37],
      [-5, -59],
      [-20, -63],
      [-15, 61],
      [-22, 52],
      [-22, 29],
      [-10, 95],
      [5, 113],
      [4, 151],
      [-10, 106],
      [1, 46],
      [-9, 12],
      [-5, 114],
      [-7, 66],
      [-9, 8],
      [-8, 108],
    ],
    [
      [6254, 41293],
      [5, 69],
      [11, 56],
      [14, 6],
      [13, -33],
      [10, -78],
      [10, -50],
      [24, 29],
      [18, 35],
      [26, -21],
      [0, -16],
      [17, -51],
      [10, -15],
      [5, -40],
      [31, -37],
      [5, -32],
      [0, -52],
      [-8, -43],
      [-13, -40],
      [-6, 3],
      [-17, -36],
      [-14, 10],
      [-30, -53],
      [-21, -9],
      [-17, 26],
      [-7, 210],
      [-7, 20],
      [-14, -24],
      [-26, 50],
      [-13, 58],
      [-6, 58],
    ],
    [
      [6253, 40841],
      [7, 29],
      [28, 57],
      [10, -30],
      [-4, -44],
      [5, -17],
      [-13, -19],
      [-5, 15],
      [-18, -23],
      [-10, 32],
    ],
    [
      [6153, 41274],
      [7, 27],
      [13, 5],
      [26, -19],
      [17, -60],
      [8, -51],
      [-9, -65],
      [-19, -29],
      [-17, -5],
      [-7, 60],
      [-3, 73],
      [-14, 32],
      [-2, 32],
    ],
    [
      [6084, 41504],
      [6, 52],
      [9, 29],
      [-2, 58],
      [17, -2],
      [3, -14],
      [54, -29],
      [10, 34],
      [4, -42],
      [22, -13],
      [27, 18],
      [17, -25],
      [-8, -55],
      [-18, -51],
      [-20, -21],
      [-35, 32],
      [-26, 31],
      [-15, -14],
      [-29, -5],
      [-16, 17],
    ],
    [
      [5814, 42059],
      [43, 9],
      [13, 49],
      [4, 35],
      [13, 48],
      [14, 15],
      [6, -27],
      [6, -70],
      [20, -84],
      [4, -52],
      [-4, -15],
      [3, -47],
      [18, -55],
      [3, 57],
      [12, -2],
      [-4, -64],
      [8, -24],
      [-1, -29],
      [17, -70],
      [-12, -37],
      [-11, 18],
      [-21, -29],
      [-6, 26],
      [-17, 31],
      [-25, 11],
      [-30, -20],
      [-7, 4],
      [-7, 84],
      [-11, 34],
      [-1, 31],
      [-14, 67],
      [0, 61],
      [-13, 45],
    ],
    [
      [5394, 42585],
      [1, 40],
      [11, 38],
      [4, 49],
      [33, 72],
      [8, 26],
      [23, -18],
      [3, 25],
      [16, -11],
      [8, 14],
      [15, -20],
      [10, -37],
      [5, -45],
      [0, -46],
      [-11, -63],
      [1, -106],
      [-4, -28],
      [-28, -78],
      [-8, 15],
      [-36, 12],
      [-18, 71],
      [-24, 29],
      [-9, 61],
    ],
    [
      [5266, 42374],
      [4, 43],
      [12, 44],
      [19, 45],
      [2, 38],
      [11, 9],
      [2, -31],
      [-5, -57],
      [2, -36],
      [-20, -28],
      [-16, -97],
      [-12, 30],
      [1, 40],
    ],
    [
      [24498, 67577],
      [-5, -52],
      [10, -50],
      [-1, -74],
      [27, -41],
      [13, -76],
      [-18, -60],
      [-6, -52],
      [-9, -24],
      [1, -108],
      [8, -88],
      [0, -68],
      [12, -25],
      [13, -169],
      [33, -64],
      [47, -37],
      [17, -20],
      [18, -109],
      [0, -37],
    ],
    [
      [23231, 64184],
      [4, 28],
      [-10, 56],
      [-13, 16],
      [-15, 58],
      [2, 37],
      [13, 35],
      [-4, 83],
      [10, 51],
      [-7, 27],
      [2, 66],
      [-9, 20],
      [1, 42],
      [-7, 30],
      [5, 27],
      [-5, 93],
      [12, 17],
      [-24, 24],
      [4, 37],
      [-5, 63],
      [13, 41],
      [-20, 27],
      [7, 29],
      [-1, 116],
      [-20, 10],
      [2, 77],
      [-9, 1],
      [-2, -37],
      [-15, 28],
      [3, 56],
      [-11, 39],
      [7, 39],
      [-8, 41],
      [11, 18],
      [-6, 54],
      [8, 20],
      [3, 46],
      [-12, 23],
      [-1, 38],
      [-14, 61],
      [6, 11],
      [3, 66],
      [-16, 6],
      [1, 30],
      [-15, 11],
      [5, 16],
      [-15, 25],
      [1, 83],
      [-22, 56],
      [-3, 48],
      [10, 25],
      [-14, 103],
      [-11, 29],
      [0, 76],
      [9, 44],
      [-4, 44],
      [-14, 8],
    ],
    [
      [26280, 62461],
      [18, 48],
      [7, -2],
      [15, -54],
      [21, -28],
      [14, 29],
      [14, -3],
      [8, 29],
      [8, -8],
      [4, -69],
      [29, -32],
      [10, -84],
      [16, -83],
      [0, -66],
      [5, -26],
      [40, -41],
      [33, 19],
      [29, -46],
      [3, -34],
      [15, -26],
      [5, -50],
      [28, -29],
      [14, 66],
      [26, 22],
      [15, -32],
      [28, -20],
      [11, -24],
      [5, -43],
      [13, 24],
      [30, -1],
      [10, 53],
      [18, 34],
      [9, 39],
      [15, 0],
      [21, 32],
      [7, -33],
      [-3, -44],
      [9, -111],
      [13, -37],
      [21, -6],
      [21, -79],
      [13, -35],
      [2, -44],
    ],
    [
      [27075, 60636],
      [-108, -317],
      [-37, -39],
      [-22, -41],
      [-19, -49],
      [-25, -45],
      [0, -86],
      [-16, -39],
      [-12, -2],
      [-12, -33],
      [3, -59],
      [-6, -45],
      [-25, -36],
      [-29, -4],
      [-16, -80],
      [-2, -50],
      [-16, -4],
      [-33, -35],
      [-39, -52],
      [-21, 2],
      [-33, -49],
      [-8, -27],
    ],
    [
      [26599, 59546],
      [-4, -21],
      [-83, 8],
      [-79, 2],
      [-76, 5],
      [-83, 11],
      [-51, 16],
      [-74, 9],
      [-55, -14],
      [-96, 8],
      [-56, 10],
      [-83, 22],
      [-49, 4],
      [-16, -22],
      [-7, 22],
      [-146, -12],
      [-92, -2],
      [-114, -8],
      [1, 35],
      [-61, 17],
      [10, -147],
      [-6, -64],
      [-137, 6],
      [-126, 0],
      [-84, 6],
      [-33, -10],
    ],
    [
      [24980, 59425],
      [-15, 1],
    ],
    [
      [28739, 61120],
      [-14, 0],
    ],
    [
      [28725, 61120],
      [-1, 72],
      [8, 28],
      [11, -40],
      [-4, -60],
    ],
    [
      [28711, 61320],
      [2, 79],
      [11, 13],
      [7, -30],
      [5, -118],
      [-15, 21],
      [4, 27],
      [-14, 8],
    ],
    [
      [28627, 62072],
      [5, 20],
      [5, -46],
      [-10, 26],
    ],
    [
      [29002, 61700],
      [-1, -43],
      [-9, -105],
      [-5, -15],
      [-20, -211],
      [-18, -120],
    ],
    [
      [28949, 61206],
      [-107, -38],
      [-6, -55],
      [-6, 4],
    ],
    [
      [28830, 61117],
      [-13, 30],
      [-19, -4],
      [-22, -64],
      [-9, -1],
      [-1, 67],
      [7, 70],
      [17, 28],
      [-17, 2],
      [2, 45],
      [11, 40],
      [-21, 9],
      [-12, -33],
      [-4, 28],
      [5, 58],
      [26, 27],
      [-6, 39],
      [-9, -13],
      [-4, 36],
      [15, 112],
      [-15, -24],
      [-7, -47],
      [0, -60],
      [-8, -1],
      [-11, 77],
      [11, 9],
      [-1, 53],
      [-8, 10],
      [-4, -49],
      [-9, -33],
      [6, -27],
      [-9, -62],
      [-4, 29],
      [-17, -23],
      [-9, 12],
      [-16, 83],
      [-9, 13],
      [2, 43],
      [-24, 151],
      [20, 14],
      [5, 39],
      [-8, -7],
      [-9, 51],
      [8, 40],
      [12, 22],
      [6, -25],
      [12, 26],
      [1, -36],
      [22, -9],
      [13, -39],
      [4, 10],
      [-16, 69],
      [-17, 14],
      [-8, 42],
      [-7, -3],
      [-16, 77],
      [-5, -28],
      [-12, 20],
      [-1, -59],
      [-7, 8],
      [3, 101],
      [18, 92],
      [14, -45],
      [8, 10],
      [-3, 124],
      [-8, 17],
      [-17, -47],
      [-12, 4],
      [1, -48],
      [-12, -17],
      [4, 104],
      [16, 101],
      [7, -51],
      [21, -11],
      [11, 31],
      [-6, 54],
      [11, 55],
      [-16, -9],
      [-3, -52],
      [4, -31],
      [-12, 17],
      [3, 63],
      [-6, 59],
      [-7, 14],
      [16, 136],
      [12, 42],
      [-2, 24],
      [14, 25],
      [7, 37],
      [30, -6],
      [-11, 24],
      [18, 70],
      [-10, 6],
      [12, 122],
      [-35, -24],
      [-6, -48],
      [12, -24],
      [4, -32],
      [-12, -14],
      [-34, -97],
      [-7, 31],
      [7, 54],
      [-8, 28],
      [0, -44],
      [-9, -51],
      [8, -34],
      [-7, -46],
      [-6, 96],
      [-15, 14],
      [6, -103],
      [-8, 8],
      [-6, -42],
      [12, -22],
      [-21, -44],
      [-7, -28],
      [-13, 8],
      [-2, 26],
      [-22, 46],
      [3, -46],
      [9, -13],
      [2, -41],
      [27, -54],
      [2, -67],
      [-5, -25],
      [13, -48],
      [-23, -45],
      [7, -37],
      [-3, -40],
      [-9, 4],
      [-7, -55],
      [6, -53],
      [-17, -58],
      [9, -50],
      [-2, -54],
      [6, -73],
      [-2, -89],
      [7, -65],
      [22, -80],
      [8, -62],
      [-9, -45],
      [-14, 7],
      [9, -42],
      [9, 22],
      [8, -14],
      [-7, -47],
      [4, -48],
      [18, -92],
      [-5, -22],
      [5, -97],
      [-9, 19],
      [-11, 58],
      [-8, 4],
      [-5, 64],
      [-8, -9],
      [-2, -57],
      [-7, 38],
      [-8, -3],
      [-5, 48],
      [-12, 45],
      [-23, 23],
      [-35, 3],
      [-8, 129],
      [-8, 13],
      [-4, -31],
      [10, -68],
      [-2, -22],
      [-22, 43],
      [-2, 34],
      [-13, 31],
      [-12, 114],
      [-20, -44],
      [-33, -56],
      [-12, 27],
      [-7, 115],
      [11, 82],
      [15, 57],
      [20, 30],
      [-5, 10],
    ],
    [
      [28423, 61914],
      [-1, 45],
      [7, 27],
      [18, 25],
      [1, 85],
    ],
    [
      [28426, 62262],
      [-9, 37],
      [-20, 6],
      [-8, 17],
      [1, 48],
      [-26, 42],
      [-34, 15],
      [-6, 39],
      [-10, 13],
      [1, 58],
      [9, 18],
      [7, 49],
      [-23, 43],
      [-6, 45],
      [-15, -1],
      [-16, 25],
      [-13, -3],
    ],
    [
      [26327, 70327],
      [8, 17],
      [9, -60],
      [65, -63],
      [-17, -58],
      [-23, 18],
      [-14, 61],
      [-28, 85],
    ],
    [
      [26120, 70229],
      [5, 40],
      [7, -20],
      [-12, -20],
    ],
    [
      [26084, 70289],
      [21, -39],
      [-4, -36],
      [-19, 38],
      [2, 37],
    ],
    [
      [26055, 70019],
      [7, 48],
      [3, 69],
      [6, 15],
      [1, 57],
      [18, -7],
      [-1, -85],
      [4, -83],
      [-19, -44],
      [-19, 30],
    ],
    [
      [26035, 70180],
      [13, 8],
      [-5, -54],
      [-7, 1],
      [-1, 45],
    ],
    [
      [25984, 69839],
      [13, -17],
      [1, -59],
      [-14, 76],
    ],
    [
      [25933, 69486],
      [6, 23],
      [19, -25],
      [-6, -96],
      [-17, 52],
      [-2, 46],
    ],
    [
      [25908, 69335],
      [11, 44],
      [6, -47],
      [-17, 3],
    ],
    [
      [25759, 70041],
      [20, -64],
      [-8, -22],
      [-4, 36],
      [-14, 43],
      [6, 7],
    ],
    [
      [25722, 65552],
      [30, 68],
      [27, 87],
      [37, 261],
      [34, 146],
      [19, 134],
      [10, 99],
      [10, 176],
      [-1, 58],
      [6, 87],
      [-1, 163],
      [-6, 182],
      [-11, 120],
      [-35, 230],
      [-11, 94],
      [-12, 138],
      [-17, 119],
      [0, 48],
      [22, 102],
      [7, 50],
      [1, 77],
      [-9, 134],
      [-14, 90],
      [4, 32],
      [20, 51],
      [24, 151],
      [21, 112],
      [4, 124],
      [9, 134],
      [-11, 112],
      [1, 33],
      [27, 43],
      [20, 15],
      [6, 93],
      [-2, 74],
      [10, 36],
      [13, -18],
      [16, 80],
      [18, -35],
      [17, 13],
      [8, 32],
      [9, 86],
      [10, 16],
      [15, 94],
      [11, 47],
      [9, -7],
      [12, 35],
      [3, -39],
      [-19, -32],
      [-3, -42],
      [12, -81],
      [-23, -81],
      [13, 19],
      [0, -74],
      [-6, -7],
      [-8, -84],
      [7, -95],
      [8, -2],
      [19, 145],
      [3, 98],
      [13, 20],
      [-8, -158],
      [-15, -44],
      [-6, -67],
      [14, -14],
      [8, 65],
      [7, 13],
      [22, 135],
      [5, 78],
      [-1, 56],
      [4, 82],
      [-6, 85],
      [5, 94],
      [17, 49],
      [10, 3],
      [18, 48],
      [18, 16],
      [25, -7],
      [26, 14],
      [12, 20],
      [-1, 33],
      [-33, 17],
      [-14, 47],
      [-8, 114],
      [16, 75],
      [13, 14],
      [20, 69],
      [-2, 31],
      [-18, 27],
      [60, -15],
      [7, 49],
      [61, -102],
      [26, -58],
      [13, 20],
      [11, -16],
      [13, 10],
      [32, -34],
      [24, -85],
      [3, -57],
      [17, -27],
      [33, 4],
      [8, -9],
      [29, -77],
      [23, -7],
      [34, -71],
      [29, 6],
      [21, -78],
      [11, -25],
      [-9, -27],
      [15, -96],
      [11, -30],
      [14, -133],
      [-20, 21],
      [-16, 34],
      [-15, -41],
      [4, -110],
      [12, -44],
      [21, -26],
      [5, -59],
      [1, -98],
      [7, -37],
      [-4, -71],
      [-8, -67],
      [2, -65],
      [-5, -111],
      [-1, -121],
      [-12, -15],
      [-14, -64],
      [-24, 2],
      [-8, -30],
      [-8, -108],
      [-4, -115],
      [-19, -5],
      [-8, -19],
      [0, -49],
      [-42, -6],
      [-13, -35],
      [-9, -76],
      [-5, -124],
      [-8, -42],
      [13, -91],
      [16, -32],
      [9, 33],
      [5, -38],
      [20, -21],
      [13, -38],
      [10, 16],
      [28, 120],
      [14, 0],
      [7, 25],
      [-7, 51],
      [9, 44],
      [9, 87],
      [4, -50],
      [19, 31],
      [5, 29],
      [-21, 31],
      [24, -3],
      [11, 24],
      [5, 41],
      [23, 10],
      [34, 28],
      [9, 45],
      [31, 30],
      [11, -30],
      [23, -25],
      [15, -39],
      [17, -123],
      [10, -37],
      [7, -97],
      [5, -208],
      [17, -178],
      [4, -247],
      [10, -143],
      [18, -110],
      [2, -48],
      [-11, -46],
      [-7, -145],
      [4, -47],
      [-12, -113],
      [-4, -67],
      [-18, -66],
      [-15, 4],
      [-12, -42],
      [1, 66],
      [-9, 27],
      [10, 16],
      [15, 62],
      [-14, 26],
      [-15, -5],
      [-19, -34],
      [-7, -32],
      [9, -27],
      [2, -45],
      [-15, 4],
      [-11, -52],
      [1, -84],
      [-7, -77],
      [-17, -53],
      [-30, -25],
      [-18, -97],
      [2, -127],
      [-3, -44],
      [-15, -25],
      [-1, -70],
      [-16, -39],
      [-6, -39],
      [-13, -4],
      [-7, -65],
      [-11, -11],
      [-17, -72],
      [5, -79],
      [-8, -9],
    ],
    [
      [26661, 65520],
      [-86, -11],
      [-167, -20],
      [-124, -12],
    ],
    [
      [25045, 72671],
      [21, 69],
      [95, 141],
      [7, -2],
      [43, 98],
      [31, 42],
      [6, -11],
      [28, 29],
      [-1, -28],
      [-12, -16],
      [-30, -80],
      [0, -30],
      [-25, -55],
      [-51, -53],
      [-42, -66],
      [2, -20],
      [23, 0],
      [-59, -73],
      [-18, 3],
      [-18, 52],
    ],
    [
      [24721, 71146],
      [19, 40],
      [12, 3],
      [39, 49],
      [38, 34],
      [31, 77],
      [19, 64],
      [16, 27],
      [33, 17],
      [15, -17],
      [29, 27],
      [22, -3],
      [52, 75],
      [30, 94],
      [22, 5],
      [29, 23],
      [10, 39],
      [5, 51],
      [25, 65],
      [14, 16],
      [30, 82],
      [23, 23],
      [21, 56],
      [11, 54],
      [20, 52],
      [58, 85],
      [56, 25],
      [50, -7],
      [23, -39],
      [1, -45],
      [-11, 5],
      [-17, -24],
      [-19, 13],
      [-21, -10],
      [5, -47],
      [-32, -57],
      [-30, -95],
      [-19, -20],
      [-5, -74],
      [-7, 9],
      [-7, -52],
      [-14, -26],
      [-5, -67],
      [-12, -48],
      [-9, -6],
      [-12, -164],
      [6, -52],
      [-9, -35],
      [11, 3],
      [20, 87],
      [3, 44],
      [7, -13],
      [29, 80],
      [28, 43],
      [-12, -55],
      [-12, -24],
      [-15, -77],
      [30, 84],
      [26, 18],
      [14, -13],
      [37, 1],
      [15, -30],
      [8, 8],
      [17, -35],
      [8, -39],
      [15, 11],
      [22, -63],
      [3, -61],
      [17, -49],
      [6, -47],
      [14, -49],
      [19, -15],
      [-2, -79],
      [11, -28],
      [26, -15],
      [42, 10],
      [25, 43],
      [11, -8],
      [14, -72],
      [12, -27],
      [19, -4],
      [8, 46],
      [16, -7],
      [9, -38],
      [4, 69],
      [-7, 53],
      [16, 20],
      [7, -32],
      [-6, -56],
      [17, -26],
      [26, 72],
      [40, 62],
      [59, 110],
      [11, -21],
      [61, 42],
      [46, -16],
      [35, -3],
      [30, 7],
      [62, 85],
      [24, 12],
      [30, -7],
      [32, 14],
      [-22, -84],
      [-2, -135],
      [2, -45],
      [-8, -19],
      [9, -51],
      [16, -8],
      [9, 16],
      [6, -26],
      [15, 3],
      [17, -28],
      [34, 49],
      [13, -4],
      [11, -46],
      [-1, -35],
      [25, 28],
      [7, -7],
      [10, 65],
      [19, 24],
      [23, -19],
      [11, 9],
      [8, 39],
      [27, -5],
      [5, -30],
      [-10, -100],
      [7, -120],
      [1, -95],
      [-29, -2],
      [-8, -65],
      [15, -12],
      [5, 21],
      [15, -4],
      [8, -38],
      [19, -19],
      [-13, -40],
      [24, -75],
      [12, -1],
      [20, -45],
      [8, 38],
      [14, -35],
      [8, 26],
      [-16, 100],
      [14, -15],
      [41, 13],
      [12, -15],
      [14, -91],
      [16, -31],
      [-10, -64],
      [-14, -20],
      [-27, 39],
      [-31, -16],
      [-31, 42],
      [-11, -12],
      [-27, 1],
      [-27, 23],
      [-60, -26],
      [-13, -28],
      [-37, 69],
      [-15, 48],
      [-13, -7],
      [-13, 30],
      [-10, -41],
      [2, -51],
      [-15, -32],
      [1, -45],
      [9, -63],
      [-12, -20],
      [-24, 42],
      [-3, 31],
      [-21, 37],
      [-5, 30],
      [-22, 64],
      [-38, 46],
      [-13, -7],
      [-33, 49],
      [-18, -5],
      [-13, 23],
      [-5, -20],
      [-19, 11],
      [-25, -75],
      [-17, -73],
      [-9, -8],
      [-32, 23],
      [-23, -15],
      [-8, -22],
      [2, -34],
      [-23, 37],
      [-21, 17],
      [-24, -14],
      [-10, 11],
      [-23, -24],
      [-13, -42],
      [-2, -63],
      [-9, -72],
      [-14, 4],
      [-7, -39],
      [-22, -15],
      [-6, -46],
      [-13, -3],
      [0, -45],
      [-12, -9],
      [4, -61],
      [-20, 32],
      [-9, 40],
      [12, 27],
      [1, 34],
      [11, 31],
      [1, 40],
      [13, -4],
      [15, 87],
      [-3, 43],
      [-12, 10],
      [-18, -75],
      [-38, 24],
      [3, -51],
      [-13, -47],
      [-5, -56],
      [-30, -31],
      [-5, -27],
      [-6, 39],
      [3, 55],
      [-4, 67],
      [-8, 32],
      [-10, -19],
      [-5, -120],
      [3, -12],
      [-31, -55],
      [-26, -129],
      [-17, -146],
      [-19, -65],
      [-20, -112],
      [-41, -174],
      [6, -33],
    ],
    [
      [25508, 69434],
      [-19, 14],
      [-8, 47],
      [-13, 28],
      [-2, 29],
      [15, 118],
      [11, 48],
      [-2, 34],
      [-11, 25],
      [-16, -47],
      [-27, -10],
    ],
    [
      [25436, 69720],
      [0, 0],
    ],
    [
      [25436, 69720],
      [-7, 47],
      [7, 24],
      [-3, 38],
      [13, 34],
      [6, 40],
      [-3, 47],
      [8, 69],
      [-14, 75],
      [12, 13],
      [-8, 44],
      [-13, 18],
      [-6, 33],
      [-24, 4],
      [-9, 43],
      [-21, -18],
      [-18, 45],
      [17, 52],
      [-7, 21],
      [0, 47],
      [-40, 48],
      [-14, -14],
      [-24, 47],
      [-12, -15],
      [-21, 21],
      [-2, 25],
      [-27, -2],
      [-3, -32],
      [-14, 0],
      [-4, 29],
      [-17, 16],
      [-12, -13],
      [-86, 142],
      [-287, 231],
      [1, 27],
      [-28, 167],
      [-27, 16],
      [-10, 24],
    ],
    [
      [24739, 71113],
      [0, 0],
    ],
    [
      [24739, 71113],
      [-12, -6],
      [-6, 39],
    ],
    [
      [25252, 52115],
      [30, -13],
      [-14, -20],
      [-12, 9],
      [-4, 24],
    ],
    [
      [25179, 52148],
      [16, 13],
      [30, -29],
      [6, -15],
      [-24, 5],
      [-28, 26],
    ],
    [
      [25119, 52114],
      [15, 7],
      [15, 31],
      [-4, -29],
      [-21, -27],
      [-5, 18],
    ],
    [
      [25071, 52140],
      [21, -1],
      [8, 13],
      [-5, -43],
      [-10, -7],
      [-17, 26],
      [3, 12],
    ],
    [
      [24751, 57677],
      [229, -2],
      [156, 1],
      [202, 1],
    ],
    [
      [25284, 52292],
      [-4, -32],
      [-7, 15],
      [-10, -40],
      [-18, 27],
      [-13, -15],
      [-5, 30],
      [-18, 7],
      [-18, -23],
      [-23, 49],
      [-2, -28],
      [-21, 38],
      [-22, -3],
      [-31, -27],
      [-28, -42],
      [-30, -33],
      [4, 54],
      [-10, 30],
      [-14, -27],
      [9, -17],
      [1, -40],
      [-25, -57],
      [-8, -80],
      [-9, 10],
      [-13, -16],
    ],
    [
      [24969, 52072],
      [-12, 0],
      [-13, 50],
      [-4, 66],
      [0, 69],
      [-15, 77],
      [0, 54],
      [-10, 43],
      [-11, 19],
      [-4, 39],
      [-10, 34],
      [-4, 95],
      [-8, 14],
      [10, 88],
      [-4, 36],
      [7, 25],
      [9, 125],
      [7, 19],
      [-1, 45],
      [7, 22],
      [-7, 36],
      [-165, -2],
      [-134, -1],
      [-226, 0],
      [13, 21],
      [7, 58],
      [-16, 50],
      [-1, 28],
      [10, 46],
      [-3, 41],
      [-12, 30],
      [1, 38],
      [18, -7],
      [17, 20],
      [2, 43],
      [-12, 37],
      [-1, 45],
      [-7, 16],
      [9, 39],
      [4, -50],
      [8, -29],
      [9, 7],
      [0, 29],
      [-13, 75],
      [-1, 74],
      [20, 18],
      [12, 35],
      [-4, 32],
      [-18, -13],
      [-9, 30],
      [5, 38],
      [10, -28],
      [18, 0],
      [1, 106],
      [11, 35],
      [23, 5],
      [4, 18],
      [-29, 11],
      [7, 94],
      [12, 11],
      [2, -43],
      [7, -17],
      [5, 28],
      [-6, 21],
      [24, 78],
      [-2, 50],
      [7, 25],
      [19, 14],
      [0, 50],
      [-19, 26],
      [5, 25],
      [13, -39],
      [5, 36],
      [12, 22],
      [9, 69],
      [-15, 24],
      [2, -62],
      [-32, 11],
      [2, 79],
      [27, 20],
      [7, 27],
      [14, -31],
      [5, 42],
      [-2, 53],
      [12, -8],
      [16, 79],
      [-4, 18],
      [-6, -40],
      [-23, 17],
      [0, 58],
      [8, 20],
      [-8, 35],
      [-10, -20],
      [-23, 49],
      [3, 58],
      [5, 1],
      [17, -48],
      [10, 7],
      [-5, 26],
      [-21, 50],
      [14, 31],
      [8, 37],
      [-7, 37],
      [-6, -46],
      [-20, -26],
      [-6, 14],
      [-3, 52],
      [9, 38],
      [16, 33],
      [2, 27],
      [-31, 30],
      [1, 71],
      [5, 37],
      [21, 52],
      [2, 39],
      [-9, 72],
      [-11, -4],
      [1, -67],
      [-14, -26],
      [-9, 22],
      [3, 48],
      [10, 50],
    ],
    [
      [17580, 73980],
      [234, -2],
      [232, 3],
      [190, -5],
      [190, 2],
      [348, -2],
      [211, 0],
      [232, 2],
      [328, 0],
      [141, 0],
      [292, 0],
      [227, 1],
      [143, -1],
      [294, 0],
      [114, 0],
      [167, 1],
    ],
    [
      [18973, 68711],
      [-21, 23],
      [-6, 49],
      [-24, 59],
      [2, 43],
      [-28, 117],
      [-17, 36],
      [-8, -52],
      [-20, -3],
      [5, -33],
      [-16, -98],
      [15, -64],
      [-32, 26],
      [-9, -16],
      [-24, 13],
      [-3, -19],
      [-30, -40],
      [-13, 63],
      [-22, -8],
      [-13, -25],
      [-10, 13],
      [-21, -30],
      [-8, 22],
      [-14, -8],
      [-12, 35],
      [-16, 7],
      [-9, -35],
      [-9, 0],
      [-2, -61],
      [-8, -45],
      [-24, 38],
      [-8, -20],
      [-11, 24],
      [-33, 2],
      [-17, 22],
      [-17, -23],
      [-15, -72],
      [6, -53],
      [-9, -22],
      [-11, 44],
      [-18, 24],
      [-15, 40],
      [-6, 53],
      [5, 34],
      [-21, 81],
      [9, 48],
      [-5, 50],
      [-18, 109],
      [-32, 58],
      [-26, -44],
      [-4, 40],
      [-28, 53],
      [-11, 97],
      [14, 13],
      [2, 55],
      [-4, 61],
      [-19, 39],
      [2, 26],
      [-17, 15],
      [-7, 73],
      [-24, 73],
      [-1, 35],
      [-14, 54],
      [2, 70],
      [-8, 19],
      [-6, 57],
      [6, 30],
      [-1, 46],
      [-19, 0],
      [7, 95],
      [-15, 25],
      [-12, -2],
      [2, 26],
      [-10, 44],
      [-15, 26],
      [-9, -13],
      [2, -41],
      [-15, -35],
      [-19, -82],
      [-19, -26],
      [-13, 12],
      [-3, -58],
      [-24, -42],
      [-5, 36],
      [-14, 22],
      [-13, 60],
      [-25, 0],
      [4, 53],
      [-8, 36],
      [18, 37],
      [1, 48],
      [-19, 74],
      [18, 89],
      [25, 1],
      [7, 44],
      [-13, 54],
      [6, 49],
      [-19, 27],
      [-4, 54],
      [9, 58],
      [-17, 33],
      [2, 49],
      [19, 7],
      [-1, 79],
      [-6, 30],
      [13, 24],
      [1, 116],
      [13, 65],
      [-7, 69],
      [12, 3],
      [10, 123],
      [-3, 58],
      [-8, 10],
      [-26, -23],
      [-4, -21],
      [-22, 15],
      [-19, -5],
      [-8, 39],
      [6, 39],
      [-7, 30],
      [-14, 9],
      [-4, -30],
      [-15, -21],
      [-6, 17],
      [6, 55],
      [-34, 58],
      [-16, 59],
      [4, 71],
      [-20, 60],
      [-13, -1],
      [-6, 60],
      [-19, 82],
      [-17, 54],
      [-12, 13],
      [-5, 37],
      [-11, 7],
      [2, 38],
      [-9, 41],
      [-24, 10],
      [-32, 45],
      [-7, 54],
      [-47, 87],
      [-11, -2],
      [12, 36],
      [22, 8],
      [3, 22],
      [-16, 7],
      [-5, 57],
      [-11, 5],
      [2, 34],
      [13, 32],
      [-12, 55],
      [2, 63],
      [-13, 24],
      [-7, 47],
      [-8, -6],
      [-8, 88],
      [-15, 21],
      [-39, 152],
      [-1, 279],
      [1, 109],
      [0, 804],
    ],
    [
      [29991, 69339],
      [3, 68],
      [18, 64],
      [-3, 15],
      [11, 74],
      [-13, 36],
      [18, 11],
      [4, 26],
      [22, 42],
      [15, -61],
      [28, -5],
      [13, 70],
    ],
    [
      [30213, 67064],
      [-30, -174],
      [-2, -44],
    ],
    [
      [29724, 66677],
      [-9, 53],
      [-6, -10],
      [-12, 102],
      [9, 73],
      [1, 57],
      [13, 10],
      [8, 45],
      [-6, 52],
      [9, 33],
      [-5, 65],
      [4, 138],
      [12, 64],
      [-6, 60],
      [10, 135],
      [-5, 35],
      [5, 74],
      [15, 33],
      [6, 109],
      [9, 44],
      [19, 43],
      [6, 44],
      [-1, 64],
      [19, 67],
      [0, 85],
      [12, 44],
      [12, 69],
      [0, 47],
      [-10, 68],
      [6, 57],
      [-6, 34],
      [10, 61],
      [35, 32],
      [10, -13],
      [16, 21],
      [5, 52],
      [24, 14],
      [14, 39],
      [7, 45],
      [16, 22],
      [-6, 59],
      [11, 13],
      [2, 73],
      [-10, 38],
      [-11, 102],
      [15, 52],
      [4, 64],
      [18, 75],
      [-13, 89],
      [11, 30],
    ],
    [
      [29842, 64964],
      [3, 18],
      [27, 22],
      [-21, -43],
      [-9, 3],
    ],
    [
      [29812, 64781],
      [5, 20],
      [11, -16],
      [0, -50],
      [-6, 35],
      [-10, 11],
    ],
    [
      [29792, 64880],
      [16, 16],
      [-12, -43],
      [-4, 27],
    ],
    [
      [29275, 64272],
      [5, -67],
      [-9, -39],
      [-38, -78],
      [-11, -1],
    ],
    [
      [28633, 68013],
      [16, 50],
      [-5, -45],
      [-11, -5],
    ],
    [
      [28611, 68032],
      [12, 40],
      [9, -5],
      [-21, -35],
    ],
    [
      [27689, 66145],
      [33, 53],
      [53, 111],
      [29, 91],
      [30, 50],
      [26, 25],
      [11, 70],
      [13, 36],
      [4, 52],
      [36, 56],
      [19, 54],
      [-4, 80],
      [-13, 40],
      [2, 43],
      [-7, 37],
      [-23, 35],
      [1, 92],
      [-18, 15],
      [9, 77],
      [-5, 125],
      [-3, 13],
      [28, 22],
      [38, 42],
      [56, 47],
      [40, 20],
      [33, 2],
      [38, -9],
      [36, 8],
      [86, -42],
      [23, -19],
      [15, -47],
      [23, -46],
      [12, -10],
      [40, 49],
      [35, 1],
      [43, 12],
      [21, -19],
      [23, -1],
      [14, 25],
      [30, 20],
      [18, 40],
      [9, 1],
      [19, 80],
      [30, 64],
      [10, 8],
      [19, 54],
      [14, 5],
      [20, -15],
      [17, 19],
      [9, 53],
      [2, 87],
      [-9, 180],
      [-20, 40],
      [11, 50],
      [14, 11],
      [2, -33],
      [21, 41],
      [-3, 43],
      [-19, 47],
      [-22, -15],
      [5, 29],
      [-15, 51],
      [-15, 1],
      [1, 80],
      [16, 115],
      [19, 5],
      [23, 42],
      [0, 48],
      [18, 22],
      [27, 55],
      [9, -5],
      [16, 29],
      [25, 75],
      [4, 46],
      [12, 51],
      [41, 121],
      [31, 100],
      [56, 141],
      [-1, 12],
      [68, 109],
      [26, 62],
      [18, 0],
      [22, 37],
      [27, -29],
      [19, 10],
      [91, -8],
      [53, -1],
      [107, 14],
      [24, -1],
      [93, 10],
    ],
    [
      [29478, 69336],
      [1, -109],
      [-7, -30],
      [-4, -63],
      [13, -57],
      [-10, -55],
      [-2, -92],
      [-4, -31],
      [4, -70],
      [19, -88],
      [4, -69],
      [-12, -80],
      [7, -114],
      [-4, -36],
      [-19, -63],
      [-5, -89],
      [-8, -79],
      [9, -27],
      [-1, -103],
      [10, -67],
      [-5, -64],
      [12, -57],
      [-16, -97],
      [-7, -114],
      [10, -26],
      [7, 66],
      [19, 0],
      [2, -53],
      [13, -29],
      [-2, -343],
      [-6, -422],
      [0, -74],
      [-4, -37],
      [8, -65],
    ],
    [
      [29390, 64649],
      [-7, -42],
      [-21, -42],
      [-2, -79],
      [-13, 2],
      [9, -60],
      [18, 87],
      [11, -15],
      [10, 42],
      [21, 27],
      [18, 2],
      [4, 33],
      [22, -30],
      [2, 41],
      [9, -28],
      [20, -8],
      [18, -23],
      [23, 28],
      [2, 43],
      [17, 8],
      [10, -12],
      [75, 3],
      [39, 20],
      [14, 18],
      [30, 63],
      [9, 40],
      [12, 13],
      [13, 50],
      [21, 21],
      [12, -2],
      [-18, -52],
      [-9, -6],
      [15, -31],
      [5, -44],
      [17, -12],
      [11, 25],
      [16, -72],
      [15, 17],
      [23, 48],
      [2, 28],
      [17, 11],
      [12, -12],
      [-5, -21],
      [-67, -94],
      [-78, -123],
      [-50, -62],
      [-81, -93],
      [-53, -78],
      [-43, -41],
      [-27, -12],
      [-6, 15],
      [-64, -60],
      [-61, 10],
      [-46, -55],
      [3, 38],
      [-23, -2],
      [3, 25],
      [-11, 39],
      [7, 35],
      [-8, 36],
    ],
    [
      [26861, 65369],
      [16, 17],
      [-2, -36],
      [-14, 19],
    ],
    [
      [26831, 65420],
      [6, 90],
      [11, -35],
      [-3, -35],
      [-14, -42],
      [0, 22],
    ],
    [
      [26661, 65520],
      [1, -26],
      [21, -28],
      [13, 17],
      [37, -82],
      [25, -20],
      [11, -21],
      [18, -66],
      [19, -29],
      [18, 23],
      [2, 50],
      [7, 13],
      [14, -55],
      [19, 2],
      [-1, -37],
      [29, -96],
      [16, -33],
      [22, -21],
      [41, 57],
      [22, 4],
      [17, 35],
      [51, 60],
      [37, -38],
      [19, 15],
      [20, -9],
      [29, 61],
      [29, 86],
      [8, 10],
      [16, 58],
      [44, 102],
      [10, 1],
      [67, 108],
      [30, 17],
      [24, 34],
      [65, 69],
      [17, 24],
    ],
    [
      [15490, 70789],
      [21, 10],
      [13, -45],
      [-1, -55],
      [17, -42],
      [25, -1],
      [32, 51],
      [14, -4],
      [59, -119],
      [7, -61],
      [18, -81],
      [1, -57],
      [7, -52],
      [-3, -67],
      [10, -88],
      [-4, -41],
      [3, -50],
      [33, -54],
      [46, -35],
      [11, -19],
      [17, 14],
      [13, -32],
      [18, -5],
      [23, 39],
      [23, 7],
      [54, 83],
      [12, 45],
      [15, 16],
      [21, -15],
      [29, 12],
      [28, 26],
      [19, -30],
      [17, -9],
      [18, 14],
      [34, -40],
      [9, -75],
      [14, 4],
      [19, 50],
      [34, 4],
      [13, -16],
      [11, 34],
      [47, 51],
      [15, 35],
      [21, -9],
      [21, -51],
      [22, 6],
      [34, 26],
      [20, 5],
      [11, 42],
      [28, 27],
      [29, 46],
      [46, 27],
      [37, 10],
      [13, 57],
      [14, 23],
      [24, -22],
      [64, 39],
      [17, -14],
      [19, 6],
      [28, 42],
      [11, 36],
      [163, 1],
      [250, -3],
      [164, -3],
    ],
    [
      [17338, 70482],
      [16, -107],
      [11, -27],
      [16, -75],
      [18, 5],
      [10, -47],
      [19, -2],
      [16, -48],
      [0, -53],
      [13, -49],
      [7, -54],
      [-24, -108],
      [-1, -55],
      [-10, -23],
      [-24, -150],
      [1, -36],
      [-9, -51],
      [-7, -116],
      [-13, -40],
      [-6, -53],
      [-14, -44],
      [-3, -51],
      [7, -58],
      [-9, -68],
      [-18, -76],
      [0, -21],
      [-32, -49],
      [-14, -93],
      [-8, -97],
      [-10, -66],
      [-18, -48],
      [3, -66],
      [-8, -36],
      [15, -69],
      [-8, -56],
      [13, -35],
      [19, 25],
      [16, -59],
      [20, 12],
      [2, -53],
      [18, -17],
      [1, -31],
      [-10, -62],
      [-12, -17],
      [1, -42],
      [11, -32],
      [-1, -43],
      [-12, -81],
      [0, -54],
      [-11, -11],
      [-2, -59],
      [0, -2105],
    ],
    [
      [17307, 65831],
      [-166, -2],
      [-273, -5],
      [-26, -3],
      [-143, 2],
      [-220, 2],
    ],
    [
      [15305, 65829],
      [-21, 55],
      [-15, 55],
      [-7, 69],
      [2, 33],
      [-14, 81],
      [2, 32],
      [-7, 63],
      [-2, 126],
      [13, 147],
      [-7, 107],
      [-17, 87],
      [-11, 2],
      [-11, 123],
      [15, 90],
      [12, 96],
      [6, 83],
      [0, 52],
      [9, 80],
      [6, 99],
      [-6, 42],
      [17, 53],
      [8, 43],
      [16, 132],
      [15, 193],
      [15, 283],
      [7, 225],
      [4, 188],
      [-2, 8],
      [10, 197],
      [-1, 69],
      [7, 184],
      [0, 92],
      [-5, 39],
      [8, 91],
      [12, 227],
      [8, 117],
      [4, 157],
      [-3, 66],
      [3, 109],
      [-4, 69],
      [5, 24],
      [5, 176],
      [-1, 76],
      [-11, 41],
      [6, 87],
      [-2, 83],
      [-7, 45],
      [16, 36],
      [1, 109],
      [-19, 193],
      [27, -79],
      [14, -14],
      [-3, 38],
      [23, 10],
      [7, 17],
      [11, -28],
      [12, 31],
      [15, 0],
      [20, 51],
    ],
    [
      [26599, 59546],
      [33, -4],
      [78, 1],
      [5, -5],
      [157, -1],
      [61, 3],
      [151, -2],
      [3, 26],
      [77, -5],
      [-8, -28],
    ],
    [
      [18139, 65823],
      [61, -6],
      [262, 13],
      [192, 2],
      [5, -5],
      [196, 3],
      [118, 3],
    ],
    [
      [18136, 60011],
      [0, 880],
      [1, 11],
      [-1, 272],
      [1, 173],
      [-1, 298],
      [1, 318],
      [0, 1661],
      [1, 149],
      [0, 628],
      [1, 266],
      [0, 1156],
    ],
    [
      [28738, 60998],
      [7, -15],
      [-7, -27],
      [0, 42],
    ],
    [
      [28949, 61206],
      [-16, -79],
      [-15, -98],
      [-8, -27],
      [-5, 21],
      [-15, -7],
      [-19, -78],
      [-12, -70],
      [-11, -126],
      [1, -64],
      [-23, -128],
      [7, -14],
      [-18, -91],
      [-12, -79],
      [-9, -11],
      [1, -57],
      [-11, -86],
      [-18, -64],
      [-16, 2],
      [4, -35],
      [-9, -5],
      [-1, 84],
      [-10, 55],
      [-4, 61],
      [2, 70],
      [9, 59],
      [3, 89],
      [10, 105],
      [4, 76],
      [16, 79],
      [18, 110],
      [-4, 34],
      [21, 17],
      [15, 65],
      [1, 28],
      [-20, 21],
      [25, 54],
    ],
    [
      [28739, 61120],
      [-11, -44],
      [-3, 44],
    ],
    [
      [28423, 61914],
      [-20, -21],
      [-13, 21],
      [0, -52],
      [-18, -113],
      [-4, -52],
      [2, -76],
      [15, -59],
      [29, 15],
      [6, 26],
      [15, 0],
      [12, 38],
      [9, -30],
      [-6, -74],
      [19, -64],
      [0, -49],
      [35, -59],
      [25, -2],
      [7, -28],
      [6, 21],
      [24, -9],
      [4, -44],
      [16, -39],
      [8, -59],
      [13, -15],
      [15, -54],
      [20, -23],
      [30, -68],
      [-5, -65],
      [-15, -24],
      [-2, -107],
      [4, -29],
      [-11, -46],
      [13, -23],
      [-19, -30],
      [-31, 64],
      [-11, -27],
      [-7, 25],
      [0, 41],
      [-13, 81],
      [-19, 32],
      [-8, 35],
      [-12, 12],
      [-21, 103],
      [-11, 11],
      [-4, 45],
      [-13, 30],
      [-2, -30],
      [28, -89],
      [20, -114],
      [15, -24],
      [1, -25],
      [16, -14],
      [10, -96],
      [11, -53],
      [30, -4],
      [7, -36],
      [31, -24],
      [-14, -29],
      [-1, -37],
      [13, -8],
      [4, 22],
      [8, -41],
      [5, -110],
      [-8, -90],
      [-18, 63],
      [-21, 45],
      [-9, -42],
      [11, -39],
      [7, -55],
      [9, -14],
      [-22, -24],
      [-18, -4],
      [6, -39],
      [22, 11],
      [-2, -76],
      [14, 12],
      [4, -31],
      [12, -20],
      [6, -49],
      [-9, -97],
      [-4, 15],
      [-16, -18],
      [-15, -34],
      [-10, 68],
      [-29, 61],
      [-14, 45],
      [4, 48],
      [-13, 71],
      [-22, -9],
      [-8, -25],
      [-10, 46],
      [-18, 11],
      [-4, 23],
      [-21, -35],
      [11, -33],
      [12, 8],
      [18, -13],
      [15, -55],
      [9, -2],
      [8, 58],
      [8, -119],
      [1, -67],
      [22, -19],
      [25, -82],
      [1, -65],
      [27, 4],
      [9, 27],
      [1, -33],
      [9, -11],
      [-3, 86],
      [17, 6],
      [13, -29],
      [35, -36],
      [17, 27],
      [11, -11],
      [8, -128],
      [12, -140],
      [9, -71],
      [7, -94],
    ],
    [
      [15775, 72069],
      [4, 105],
      [10, 72],
      [12, -52],
      [-2, -58],
      [19, -32],
      [-18, -27],
      [-5, -26],
      [-18, -12],
      [-2, 30],
    ],
    [
      [15740, 73454],
      [0, 40],
      [20, -41],
      [-17, -26],
      [-3, 27],
    ],
    [
      [15720, 73667],
      [6, 14],
      [26, -115],
      [-18, 42],
      [-14, 59],
    ],
    [
      [15715, 73495],
      [8, 29],
      [12, -47],
      [-15, -33],
      [-5, 51],
    ],
    [
      [15707, 73080],
      [13, 89],
      [14, 59],
      [2, 55],
      [16, 11],
      [7, -19],
      [0, -49],
      [19, -38],
      [3, -26],
      [-15, -19],
      [-17, 15],
      [-1, -29],
      [-13, -34],
      [-14, -7],
      [3, -24],
      [23, 10],
      [11, -42],
      [8, -84],
      [-4, -14],
      [10, -100],
      [8, 27],
      [-5, 67],
      [10, -3],
      [16, -57],
      [16, -13],
      [7, -94],
      [-8, -58],
      [-14, 13],
      [-12, 86],
      [-21, -25],
      [2, 30],
      [-19, 44],
      [3, 93],
      [-5, 56],
      [-18, -4],
      [-3, 30],
      [-22, 54],
    ],
    [
      [15649, 73739],
      [11, -4],
      [34, -53],
      [-8, -8],
      [-22, 20],
      [-15, 45],
    ],
    [
      [15623, 73630],
      [17, 26],
      [2, -33],
      [-19, 7],
    ],
    [
      [15618, 73982],
      [15, 0],
      [4, -29],
      [-17, -2],
      [-2, 31],
    ],
    [
      [15586, 73509],
      [7, 30],
      [20, 1],
      [2, -29],
      [15, -33],
      [17, -9],
      [-18, 69],
      [37, 108],
      [12, -2],
      [37, -58],
      [-19, -50],
      [11, -66],
      [-2, -62],
      [-11, -25],
      [4, -69],
      [-20, -12],
      [-15, 50],
      [-9, -12],
      [-22, 11],
      [-31, 62],
      [-6, 76],
      [-9, 20],
    ],
    [
      [15577, 73617],
      [18, -10],
      [18, -54],
      [-30, 41],
      [-6, 23],
    ],
    [
      [17306, 73978],
      [-1, -290],
      [0, -441],
      [-2, -286],
      [0, -702],
      [1, -52],
      [0, -1247],
      [-7, -48],
      [20, -76],
      [8, -54],
      [0, -63],
      [12, -40],
      [-17, -93],
      [7, -11],
      [11, -93],
    ],
    [
      [15490, 70789],
      [-34, 9],
      [-3, 34],
      [-12, 6],
      [-10, -31],
      [-13, 10],
      [-19, -51],
      [-9, 7],
      [-21, 74],
      [-10, 8],
      [-7, -47],
      [-10, -10],
      [6, 139],
      [1, 124],
      [-4, 165],
      [13, -61],
      [-2, -100],
      [4, -137],
      [17, 0],
      [1, 37],
      [-10, 40],
      [0, 61],
      [12, -37],
      [14, 83],
      [-19, 116],
      [11, 42],
      [25, 53],
      [-17, 37],
      [-6, -27],
      [-18, -2],
      [4, -23],
      [-16, 4],
      [-20, 44],
      [-1, 55],
      [-11, 130],
      [8, 8],
      [6, -52],
      [11, 31],
      [52, 63],
      [-10, 27],
      [-34, 23],
      [-2, 45],
      [-27, 14],
      [-8, -24],
      [8, -90],
      [-16, -21],
      [3, 38],
      [-4, 206],
      [-14, 176],
      [-24, 80],
      [-9, 207],
      [-5, 77],
      [-15, 162],
      [-14, 36],
      [-4, 55],
      [-14, 23],
      [-5, 31],
      [-19, 29],
      [-12, 110],
      [-8, 101],
      [1, 53],
      [-11, 56],
      [12, 58],
      [9, 138],
      [-19, 46],
      [3, 22],
      [17, 1],
      [40, -55],
      [32, -64],
      [10, -1],
      [25, -39],
      [6, 12],
      [41, -55],
      [-1, -20],
      [35, -41],
      [56, -11],
      [21, 13],
      [31, -37],
      [9, 19],
      [10, -18],
      [24, 7],
      [12, -32],
      [41, 2],
      [32, 71],
      [-3, -24],
      [22, -42],
      [7, -45],
      [17, 17],
      [17, -5],
      [-3, -32],
      [14, -20],
      [1, -59],
      [10, 6],
      [3, 53],
      [-14, 34],
      [0, 40],
      [12, 28],
      [21, 10],
      [3, -31],
      [-15, -34],
      [10, -50],
      [7, 6],
      [2, 48],
      [10, 14],
      [8, -100],
      [-15, -10],
      [11, -42],
      [8, -78],
      [13, -21],
      [-8, -25],
      [-16, 2],
      [2, -42],
      [-17, -36],
      [-9, -113],
      [-14, -9],
      [11, 113],
      [-6, 17],
      [-19, -101],
      [-4, -53],
      [-21, -70],
      [-38, -183],
      [-13, -119],
      [12, 8],
      [23, -13],
      [12, 27],
      [21, 17],
      [3, 38],
      [-44, -62],
      [-17, 27],
      [42, 226],
      [31, 74],
      [29, 28],
      [3, 73],
      [16, 73],
      [31, 68],
      [-9, 97],
      [22, -40],
      [14, -187],
      [-22, 0],
      [3, -40],
      [11, -14],
      [-4, -56],
      [7, -19],
      [0, -53],
      [-14, -38],
      [-1, -38],
      [15, -16],
      [-10, -48],
      [-6, -87],
      [4, -21],
      [-10, -57],
      [7, -49],
      [-15, -79],
      [-27, 78],
      [8, 96],
      [-16, -42],
      [-6, -63],
      [30, -83],
      [-10, -16],
      [1, -48],
      [-11, -26],
      [-16, 46],
      [-20, 105],
      [12, 37],
      [1, 61],
      [-7, 25],
      [0, -51],
      [-12, -57],
      [7, -72],
      [-6, -48],
      [13, 14],
      [11, -66],
      [27, -22],
      [11, 37],
      [0, 33],
      [13, 16],
      [8, 79],
      [10, 53],
      [-2, 30],
      [25, -58],
      [10, 25],
      [-4, 36],
      [27, 34],
      [0, 50],
      [-8, 58],
      [-8, 11],
      [6, 35],
      [-10, 40],
      [-7, 71],
      [22, 38],
      [-24, 58],
      [16, 82],
      [-6, 91],
      [15, 46],
      [9, 119],
      [22, 25],
      [-1, 69],
      [-14, 23],
      [-23, 86],
      [1, 74],
      [-10, 49],
      [-15, 4],
      [3, -24],
      [-11, -28],
      [10, -67],
      [18, -50],
      [1, -35],
      [-26, 85],
      [-12, 4],
      [-7, 58],
      [2, 77],
      [18, 24],
      [16, -22],
      [10, 42],
      [-10, 45],
      [-28, 45],
      [-13, 48],
      [1, 39],
      [-29, -33],
      [-7, 33],
      [4, 45],
      [-13, -17],
      [3, 39],
      [24, 28],
      [13, -15],
      [9, -49],
      [19, 7],
      [-10, 108],
      [17, 6],
      [5, 34],
      [-21, 66],
      [-5, 66],
      [8, 44],
      [-13, 30],
      [-17, -6],
      [-11, -41],
      [9, -44],
      [-19, 40],
      [8, 57],
      [-10, 25],
      [-9, -14],
      [-1, 65],
      [-21, 54],
      [11, 21],
      [-5, 36],
      [-13, 16],
      [16, 54],
      [184, 0],
      [97, -6],
      [145, 5],
      [143, -2],
      [190, 0],
      [169, 0],
      [165, 1],
      [178, 0],
      [325, -2],
    ],
    [
      [25685, 69733],
      [6, 80],
      [31, -17],
      [-23, -128],
      [-14, 65],
    ],
    [
      [25568, 69555],
      [12, 14],
      [2, -63],
      [-14, 23],
      [0, 26],
    ],
    [
      [24707, 71654],
      [8, 83],
      [12, 4],
      [-5, -75],
      [-15, -12],
    ],
    [
      [24691, 71507],
      [21, 33],
      [-14, -47],
      [-7, 14],
    ],
    [
      [24655, 71564],
      [5, 21],
      [30, 29],
      [5, -13],
      [-11, -48],
      [-24, -11],
      [-5, 22],
    ],
    [
      [24625, 71464],
      [3, 27],
      [20, 41],
      [1, -19],
      [-24, -49],
    ],
    [
      [24631, 71609],
      [14, -54],
      [-13, -3],
      [-8, 37],
      [7, 20],
    ],
    [
      [24621, 71679],
      [35, 36],
      [11, -55],
      [14, 34],
      [2, -44],
      [-16, -9],
      [-17, -49],
      [-11, 42],
      [-16, 20],
      [-2, 25],
    ],
    [
      [24616, 71401],
      [17, 18],
      [32, 86],
      [14, -32],
      [-30, -33],
      [5, -35],
      [-17, -4],
      [-20, -37],
      [-1, 37],
    ],
    [
      [24563, 71635],
      [15, 17],
      [-1, -44],
      [-14, 27],
    ],
    [
      [24276, 71309],
      [20, -30],
      [34, 11],
      [49, 52],
      [19, 27],
      [18, 0],
      [48, 70],
      [25, 27],
      [6, 26],
      [17, -22],
      [7, 33],
      [25, 10],
      [22, 70],
      [14, -12],
      [14, 35],
      [10, -4],
      [24, -81],
      [-14, -76],
      [-24, -78],
      [9, -73],
      [-16, -35],
      [-11, -77],
      [13, -16],
      [42, 73],
      [5, 54],
      [42, -108],
      [13, -22],
      [9, 10],
      [25, -27],
    ],
    [
      [25508, 69434],
      [-10, -58],
      [-1, -80],
      [-37, -13],
      [-21, -40],
      [3, -47],
      [-11, -59],
      [-9, -15],
      [-11, -83],
      [-12, -42],
      [-7, -104],
      [3, -25],
      [-13, -50],
      [20, -42],
      [12, 7],
      [7, 53],
      [26, 64],
      [10, 3],
      [15, 63],
      [0, 36],
      [31, 133],
      [26, 36],
      [11, -7],
      [11, 34],
      [15, -32],
      [-6, 46],
      [12, 97],
      [27, 109],
      [7, 100],
      [12, -5],
      [21, 32],
      [1, 59],
      [17, 60],
      [22, -3],
      [-2, -87],
      [-16, -5],
      [-2, -142],
      [-12, -40],
      [-8, 4],
      [-5, -53],
      [-14, -52],
      [5, -43],
      [-13, -39],
      [4, -26],
      [-18, -33],
      [-13, -62],
      [-8, -87],
      [-17, -107],
      [-9, -26],
      [-9, -62],
      [-21, -268],
      [9, -94],
      [-2, -71],
      [-12, -41],
      [-23, -46],
      [-3, -62],
      [-8, -37],
      [-14, -162],
      [2, -82],
      [8, -50],
      [-2, -102],
      [-21, -118],
      [-7, -136],
      [-20, -107],
      [-9, -156],
      [8, -76],
      [-5, -38],
      [8, -85],
      [-7, -57],
      [14, -62],
      [0, -85],
      [6, -63],
      [16, -59],
      [-4, -89],
      [-11, -107],
      [6, -145],
    ],
    [
      [2682, 386],
      [26, 11],
      [1, -51],
      [-9, 8],
      [-8, -28],
      [-10, 60],
    ],
    [
      [2636, 452],
      [21, 8],
      [-4, -21],
      [-13, -12],
      [-4, 25],
    ],
    [
      [2313, 271],
      [13, 35],
      [16, 2],
      [19, 68],
      [4, -20],
      [27, 2],
      [4, -44],
      [-7, 13],
      [-29, -30],
      [-23, -89],
      [-11, 47],
      [-13, 16],
    ],
    [
      [90204, 32599],
      [5, 15],
      [34, 16],
      [21, 137],
      [6, 65],
      [7, -11],
      [7, -43],
      [14, -11],
      [-10, -88],
      [-32, -109],
      [-9, -44],
      [-2, -111],
      [-12, -56],
      [-18, 30],
      [-7, 101],
      [8, 50],
      [-12, 59],
    ],
    [
      [90597, 35570],
      [10, 43],
      [4, -16],
      [-8, -45],
      [-6, 18],
    ],
    [
      [90537, 37432],
      [5, 20],
      [1, -49],
      [-6, 29],
    ],
    [
      [90507, 37973],
      [14, 53],
      [0, 59],
      [11, 0],
      [0, -66],
      [-9, -13],
      [-10, -55],
      [-6, 22],
    ],
    [
      [90501, 34555],
      [4, 28],
      [2, 101],
      [9, -12],
      [20, 67],
      [5, -22],
      [-14, -80],
      [4, -63],
      [-13, 7],
      [0, -73],
      [-12, 18],
      [-5, 29],
    ],
    [
      [90487, 38800],
      [6, 39],
      [11, -28],
      [-1, -51],
      [-8, -23],
      [-7, 25],
      [-1, 38],
    ],
    [
      [90486, 35993],
      [20, 2],
      [3, -36],
      [-19, -8],
      [-4, 42],
    ],
    [
      [90472, 34420],
      [4, 45],
      [13, 54],
      [5, -54],
      [-4, -24],
      [7, -40],
      [-2, -61],
      [-9, -29],
      [-14, 109],
    ],
    [
      [90343, 33382],
      [11, 51],
      [21, 35],
      [15, -9],
      [-2, -35],
      [-12, -13],
      [-8, -39],
      [-11, -6],
      [-5, 23],
      [-9, -7],
    ],
    [
      [28030, 56345],
      [-13, -8],
      [-36, -51],
      [-27, -66],
      [-35, -121],
      [-18, -79],
      [-7, -45],
      [-16, -58],
      [-14, -93],
      [-13, -174],
      [3, -55],
      [-7, -48],
      [-14, -47],
      [-23, -41],
      [-9, -97],
      [-17, 10],
      [-17, -16],
      [-11, 39],
      [-16, -33],
      [-10, -63],
      [3, -31],
      [8, 10],
      [0, -33],
      [-15, -20],
      [-18, -45],
      [-9, -52],
      [-34, -59],
      [-10, 38],
      [-11, -7],
      [-1, -32],
      [17, -22],
      [-5, -59],
      [-25, -52],
      [-7, -40],
      [-10, 5],
      [-24, -22],
      [-17, -59],
      [-6, 18],
      [-36, -90],
      [-8, 21],
      [-15, -28],
      [-2, 30],
      [-13, -1],
      [-4, -42],
      [15, -83],
      [-7, -74],
      [-32, -62],
      [-19, -20],
      [-2, 41],
      [-19, 40],
      [-11, -22],
      [-2, -31],
      [12, -15],
      [14, -59],
      [-15, -65],
      [-25, -59],
      [-9, 0],
      [-17, -67],
      [5, -21],
    ],
    [
      [31708, 38299],
      [11, -21],
      [12, 13],
      [9, -36],
      [-17, -36],
      [-12, 19],
      [-3, 61],
    ],
    [
      [31642, 38028],
      [49, 54],
      [35, -32],
      [-18, -26],
      [-21, -7],
      [-11, -24],
      [-8, 12],
      [-17, -17],
      [-9, 40],
    ],
    [
      [31637, 38350],
      [7, -14],
      [0, -44],
      [-7, 58],
    ],
    [
      [31170, 38320],
      [15, 18],
      [17, 49],
      [-4, 63],
      [7, 32],
      [14, 12],
      [20, -6],
      [17, -25],
      [50, 2],
      [20, -22],
      [24, 26],
      [18, -5],
      [25, -25],
      [8, 20],
      [28, 0],
      [27, -20],
      [16, 1],
      [7, -19],
      [6, 24],
      [37, -35],
      [4, 19],
      [18, -18],
      [6, 7],
      [31, -33],
      [14, -49],
      [7, 13],
      [5, -27],
      [10, -6],
      [14, 22],
      [-5, -40],
      [3, -84],
      [13, -30],
      [-7, -43],
      [-11, 19],
      [3, -28],
      [-10, 2],
      [-7, -32],
      [-13, 1],
      [-11, -59],
      [-7, -83],
      [-8, -6],
      [-1, -44],
      [-25, -46],
      [-15, -9],
      [-12, 12],
      [-7, -27],
      [-10, 13],
      [-21, -43],
      [-10, 9],
      [-9, -29],
      [-8, 9],
      [-18, 66],
      [-12, -10],
      [-7, -34],
      [-21, 60],
      [-8, 0],
      [-25, -33],
      [-14, 24],
      [-12, -19],
      [-25, 47],
      [-7, -39],
      [-14, -27],
      [-21, -3],
      [-12, -18],
      [-8, 41],
      [-21, 8],
      [-11, -32],
      [-19, 19],
      [-12, -12],
      [1, 53],
      [10, 31],
      [-11, 12],
      [3, 65],
      [5, 15],
      [1, 75],
      [7, 31],
      [-10, 101],
      [-13, 21],
      [-9, 78],
    ],
    [
      [30985, 38023],
      [20, 12],
      [5, -43],
      [-15, -38],
      [-12, 32],
      [2, 37],
    ],
    [
      [31858, 38286],
      [13, 39],
      [11, -4],
      [15, -28],
      [-13, -4],
      [1, -49],
      [-9, 20],
      [-13, -5],
      [-5, 31],
    ],
    [
      [31828, 37522],
      [7, 36],
      [-4, 40],
      [7, 30],
      [10, -13],
      [8, 22],
      [17, 3],
      [6, -29],
      [39, 5],
      [2, -18],
      [-32, -48],
      [-41, -30],
      [-19, 2],
    ],
    [
      [31779, 38288],
      [6, 50],
      [10, -23],
      [12, 26],
      [19, -21],
      [33, 6],
      [-2, -23],
      [-14, -4],
      [9, -42],
      [-16, -11],
      [-15, 23],
      [-7, -20],
      [-12, 49],
      [-23, -10],
    ],
    [
      [17306, 73978],
      [171, 1],
      [103, 1],
    ],
    [
      [18139, 65823],
      [-119, 3],
      [-36, -2],
      [-58, 9],
      [-63, -7],
      [-79, 0],
      [-293, 0],
      [-184, 5],
    ],
    [
      [29478, 69336],
      [71, 5],
      [115, 0],
      [40, -9],
      [62, -5],
      [57, 2],
      [168, 10],
    ],
    [
      [25149, 51924],
      [13, -63],
      [5, -76],
      [-3, -101],
      [-10, -105],
      [-4, 3],
      [8, 90],
      [4, 100],
      [-1, 46],
      [-12, 106],
    ],
    [
      [25020, 51931],
      [11, 38],
      [32, 81],
      [2, -14],
      [-13, -63],
      [2, -28],
      [13, -33],
      [-15, -50],
      [-3, 47],
      [-10, -10],
      [-17, 10],
      [-2, 22],
    ],
    [
      [24941, 51321],
      [17, 10],
      [-9, -42],
      [-8, 32],
    ],
    [
      [24732, 50824],
      [7, 27],
      [13, -65],
      [-8, -14],
      [-12, 52],
    ],
    [
      [24681, 50807],
      [39, -33],
      [-19, -8],
      [-20, 41],
    ],
    [
      [24628, 50763],
      [25, 19],
      [2, -17],
      [-26, -20],
      [-1, 18],
    ],
    [
      [24275, 51386],
      [10, 27],
      [12, -5],
      [3, 26],
      [22, -6],
      [23, -61],
      [9, 7],
      [6, -29],
      [-15, -36],
      [-1, -40],
      [-14, -19],
      [-59, 115],
      [4, 21],
    ],
    [
      [24969, 52072],
      [-17, -35],
      [-8, 7],
      [-17, -56],
      [-2, -38],
      [-12, -15],
      [3, -40],
      [-28, 17],
      [-11, -45],
      [5, -68],
      [18, -10],
      [13, 25],
      [-4, -59],
      [8, -34],
      [15, -19],
      [13, 11],
      [6, 29],
      [5, 101],
      [-2, 13],
      [24, 54],
      [3, 44],
      [18, -34],
      [13, 6],
      [0, -21],
      [-17, -34],
      [0, -34],
      [15, -17],
      [3, -61],
      [15, 14],
      [11, 82],
      [16, -25],
      [-4, -55],
      [-13, 0],
      [-12, -44],
      [22, 2],
      [-3, -29],
      [-31, -22],
      [13, -66],
      [11, 22],
      [-7, -59],
      [-9, 26],
      [-14, 11],
      [-12, -55],
      [-1, -99],
      [-9, -5],
      [-6, 86],
      [-11, 1],
      [-2, -66],
      [13, -58],
      [-13, 33],
      [-14, 5],
      [-8, -17],
      [-15, 6],
      [18, -39],
      [0, -32],
      [-23, 49],
      [0, -25],
      [12, -32],
      [-12, -14],
      [1, -34],
      [11, -36],
      [20, -11],
      [-1, -22],
      [12, -24],
      [-1, -34],
      [7, -46],
      [9, 30],
      [5, -21],
      [22, -2],
      [16, -34],
      [3, 30],
      [20, -91],
      [11, 44],
      [24, -111],
      [0, -59],
      [6, -13],
      [18, 28],
      [7, -41],
      [-24, -15],
      [-2, -33],
      [16, -3],
      [-8, -52],
      [-11, 24],
      [-12, -96],
      [2, -44],
      [-21, 36],
      [-2, 55],
      [-8, 16],
      [-31, -138],
      [-15, -41],
      [7, 67],
      [9, 29],
      [5, 48],
      [9, 21],
      [0, 54],
      [9, 23],
      [-1, 51],
      [-10, 24],
      [-4, -62],
      [-16, -29],
      [-12, 29],
      [-14, 77],
      [-34, 43],
      [-10, 45],
      [-56, 33],
      [-12, -14],
      [-48, -143],
      [-46, -115],
      [-7, 10],
      [4, 41],
      [-12, 16],
      [-2, 41],
      [6, 3],
      [-12, 100],
      [-11, 27],
      [-9, -1],
      [1, -28],
      [-8, -36],
      [2, 76],
      [-10, 56],
      [-13, -64],
      [-14, 14],
      [-7, -22],
      [-7, 31],
      [-6, -27],
      [10, -63],
      [-12, 4],
      [-7, -27],
      [-4, -54],
      [-8, 7],
      [-5, -57],
      [-8, 12],
      [-19, -33],
      [-6, -76],
      [-16, 16],
      [5, 21],
      [-13, 67],
      [-18, 57],
      [-11, -13],
      [-26, 21],
      [-10, 33],
      [-25, 12],
      [-16, 25],
      [-16, 60],
      [12, 14],
      [7, 58],
      [8, -12],
      [12, -52],
      [7, 22],
      [-1, -68],
      [15, -17],
      [-4, 104],
      [-23, 64],
      [0, 42],
      [-11, 7],
      [-9, -41],
      [-13, -13],
      [2, 41],
      [-10, -7],
      [3, 39],
      [9, 28],
      [-10, 40],
      [-29, -50],
      [-10, 80],
      [-10, -8],
      [-6, 118],
      [-26, 1],
      [6, 33],
      [1, 85],
      [-32, 16],
      [-13, -10],
      [-20, -38],
      [-7, 57],
      [8, 41],
      [8, -3],
      [-2, 46],
      [-16, 8],
      [-14, -22],
      [-9, 20],
      [-2, -40],
      [-24, -36],
      [-14, -34],
      [-6, 32],
      [-18, -16],
      [0, -32],
      [9, -30],
      [18, -8],
      [-9, -30],
      [8, -63],
      [20, 21],
      [5, -18],
      [-13, -14],
      [6, -20],
      [-32, -6],
      [-26, -49],
      [-20, -9],
      [-82, 63],
      [-35, 42],
      [-57, 101],
      [-23, 32],
      [-41, 40],
      [-33, 5],
      [-14, -14],
      [-36, 7],
      [-58, -25],
      [-17, -13],
      [-26, -53],
    ],
    [
      [30097, 65246],
      [-20, -46],
      [-6, 102],
      [2, 64],
      [-10, 22],
      [2, -159],
      [-17, 2],
      [-2, -35],
      [-10, -7],
      [-1, 55],
      [16, 95],
      [8, 68],
      [17, 46],
    ],
    [
      [30029, 65436],
      [5, 7],
      [11, -52],
      [-5, -7],
      [-11, 52],
    ],
    [
      [30019, 65203],
      [6, 51],
      [-4, 23],
      [5, 57],
      [4, -20],
      [0, -85],
      [-11, -26],
    ],
    [
      [29960, 64853],
      [11, 80],
      [5, -14],
      [1, -76],
      [-17, 10],
    ],
    [
      [30068, 65494],
      [-3, -45],
      [-14, -41],
      [-6, 42],
      [4, 35],
      [-19, 54],
      [-8, 40],
      [5, -129],
      [-22, 17],
      [12, -39],
      [1, -75],
      [-12, -11],
      [8, -53],
      [0, -72],
      [-10, -45],
      [-8, -73],
      [-12, 6],
      [-27, -18],
      [-27, -34],
      [-38, -30],
      [-1, 16],
    ],
  ],
  pt = { type: G5, bbox: W5, transform: K5, objects: J5, arcs: Q5 };
class V3 extends Error {}
function ts(t) {
  let n = String(t);
  n.charCodeAt(0) === 65279 && (n = n.slice(1));
  const e = [];
  let i = [],
    r = "",
    s = !1,
    o = 0;
  const a = () => {
    (i.push(r), e.push(i), (i = []), (r = ""));
  };
  for (; o < n.length;) {
    const c = n[o];
    if (s) {
      if (c === '"') {
        if (n[o + 1] === '"') {
          ((r += '"'), (o += 2));
          continue;
        }
        ((s = !1), (o += 1));
        continue;
      }
      ((r += c), (o += 1));
      continue;
    }
    (c === '"' && r === ""
      ? (s = !0)
      : c === ","
        ? (i.push(r), (r = ""))
        : c ===
            `
`
          ? a()
          : c === "\r"
            ? (n[o + 1] ===
                `
` && (o += 1),
              a())
            : (r += c),
      (o += 1));
  }
  if (s) throw new V3("unterminated quoted field");
  return (
    (r !== "" || i.length) && a(),
    e.filter((c) => !(c.length === 1 && c[0].trim() === ""))
  );
}
function ns(t) {
  const n = String(t ?? "");
  return /^[=+@\t\r]/.test(n) || /^-[A-Za-z(]/.test(n) ? `'${n}` : n;
}
function es(t) {
  const n = ns(t);
  return /[",\r\n]|^\s|\s$/.test(n) ? `"${n.replace(/"/g, '""')}"` : n;
}
function ze(t) {
  return `${t.map((n) => n.map(es).join(",")).join(`\r
`)}\r
`;
}
function Te(t, n, e = "text/csv;charset=utf-8") {
  const i = new Blob(["\uFEFF", t], { type: e }),
    r = URL.createObjectURL(i),
    s = document.createElement("a");
  ((s.href = r),
    (s.download = n),
    document.body.appendChild(s),
    s.click(),
    s.remove(),
    setTimeout(() => URL.revokeObjectURL(r), 1e3));
}
const is = "d7ec3976db0316412fbf38cf7c32617c137ab7eba60bd6b86f96a4b2f622948e",
  rs = 5 * 1024 * 1024,
  Ae = {
    first: 1,
    last: 2,
    email: 3,
    tabroom: 4,
    zip: 5,
    school: 6,
    grad: 7,
    conflicts: 8,
    years: 9,
    travel: 10,
    events: 11,
  };
class u1 extends Error {}
const ss = (t) => t.map((n) => n.replace(/\s+/g, " ").trim()).join("");
async function os(t) {
  const n = new TextEncoder().encode(t),
    e = await crypto.subtle.digest("SHA-256", n);
  return [...new Uint8Array(e)]
    .map((i) => i.toString(16).padStart(2, "0"))
    .join("");
}
async function as(t) {
  var o;
  if (!t) throw new u1("No file was selected.");
  if (!/\.csv$/i.test(t.name))
    throw new u1("That isn't a CSV file. Choose a file that ends in .csv.");
  if (t.size === 0) throw new u1("That file is empty.");
  if (t.size > rs) throw new u1("That file is too large.");
  if (!((o = globalThis.crypto) != null && o.subtle))
    throw new u1("This page needs a secure (https) connection to check files.");
  const n = await t.text();
  if (n.includes("\0")) throw new u1("That file can't be read as a CSV.");
  let e;
  try {
    e = ts(n);
  } catch (a) {
    throw a instanceof V3 ? new u1("That file isn't a valid CSV.") : a;
  }
  if (!e.length) throw new u1("That file is empty.");
  const [i, ...r] = e;
  if ((await os(ss(i))) !== is)
    throw new u1("This CSV doesn't match the required format.");
  const s = r.findIndex((a) => a.length !== i.length);
  if (s !== -1)
    throw new u1(`Row ${s + 2} of this CSV doesn't match the required format.`);
  if (!r.length) throw new u1("This CSV has no responses in it.");
  return { header: i, rows: r, judges: r.map(fs), fileName: t.name };
}
const D1 = [
    { key: "ld", label: "LD" },
    { key: "cx", label: "CX / Policy" },
    { key: "pf", label: "PF" },
    { key: "wsd", label: "World Schools" },
    { key: "congress", label: "Congress" },
    { key: "parli", label: "Parliamentarian" },
    { key: "extemp", label: "Extemp" },
    { key: "interp", label: "Interp" },
    { key: "oratory", label: "OO / Info" },
  ],
  hn = Object.fromEntries(D1.map((t) => [t.key, t.label]));
function ls(t) {
  const n = [];
  let e = 0,
    i = "";
  for (const r of String(t))
    (r === "(" && (e += 1),
      r === ")" && (e = Math.max(0, e - 1)),
      r === "," && e === 0
        ? (i.trim() && n.push(i.trim()), (i = ""))
        : (i += r));
  return (i.trim() && n.push(i.trim()), n);
}
function cs(t) {
  const n = new Set();
  return (
    /^LD\b|Lincoln/i.test(t) && n.add("ld"),
    /\bCX\b|Policy/i.test(t) && n.add("cx"),
    /^PF\b|Public Forum/i.test(t) && n.add("pf"),
    /World Schools/i.test(t) && n.add("wsd"),
    /Congress/i.test(t) && n.add("congress"),
    /\bCan Parli/i.test(t) && (n.add("parli"), n.add("congress")),
    /Extemp|\bFX\b|\bDX\b/i.test(t) && n.add("extemp"),
    /Interp|Prose|Poetry|\bHI\b|\bDI\b|\bDUO\b|\bDuet\b|\bPOI\b/i.test(t) &&
      n.add("interp"),
    /\bOO\b|\bINFO\b|Oratory/i.test(t) && n.add("oratory"),
    n
  );
}
function q3(t) {
  const n = String(t ?? ""),
    e = n.match(/\d{5}/);
  if (e) return e[0];
  const i = n.replace(/\D/g, "");
  return i.length >= 3 && i.length < 5 ? i.padStart(5, "0") : "";
}
const us = /^(0|none|no|nope|n\/?a|na|-+|\.)?\.?$/i;
function fs(t, n) {
  const e = ($) => String(t[Ae[$]] ?? "").trim(),
    i = e("first"),
    r = e("last"),
    s = e("years"),
    o = s.match(/\d+(\.\d+)?/),
    a = e("grad"),
    c = a.match(/\b(19|20)\d{2}\b/),
    u = a.match(/\b(19|20)\d/),
    l = c ? Number(c[0]) : u ? +`${u[0]}0` : null,
    h = e("travel"),
    f = [...h.matchAll(/(\d+)\s*-?\s*mile/gi)].map(($) => Number($[1])),
    d = /online/i.test(h),
    y = f.length ? Math.max(...f) : d ? 0 : null,
    w = e("events"),
    _ = new Set();
  ls(w).forEach(($) => cs($).forEach((C) => _.add(C)));
  const j = e("conflicts").replace(/\s+/g, " ");
  return {
    id: n,
    first: i,
    last: r,
    name: `${i} ${r}`.trim() || "(no name)",
    email: e("email"),
    tabroom: e("tabroom"),
    zip: q3(t[Ae.zip]),
    zipRaw: e("zip"),
    school: e("school"),
    gradRaw: a,
    gradYear: l,
    conflictsRaw: j,
    hasConflicts: !us.test(j),
    yearsRaw: s,
    years: o ? Number(o[0]) : null,
    travelRaw: h,
    travelMax: y,
    online: d,
    eventsRaw: w,
    events: _,
  };
}
async function Re(t) {
  const n = await fetch(t);
  if (!n.ok)
    throw new Error(`could not load the zip code table (HTTP ${n.status})`);
  const e = await n.text(),
    i = new Map(),
    r = new Map(),
    s = [];
  for (const o of e.split(`
`)) {
    if (!o) continue;
    const [a, c, u, l, h] = o.split(","),
      f = { zip: a, lat: Number(c), lon: Number(u), city: l, st: h };
    (i.set(a, f), s.push(f));
    const d = a.slice(0, 3);
    (r.has(d) || r.set(d, []), r.get(d).push(f));
  }
  return { byZip: i, byPrefix: r, list: s };
}
function Tt(t, n) {
  if (!n) return null;
  const e = t.byZip.get(n);
  if (e) return { ...e, approx: !1 };
  const i = t.byPrefix.get(n.slice(0, 3));
  if (!i) return null;
  const r = Number(n);
  let s = i[0];
  for (const o of i)
    Math.abs(Number(o.zip) - r) < Math.abs(Number(s.zip) - r) && (s = o);
  return { ...s, approx: !0 };
}
function hs(t, n, e) {
  let i = null,
    r = 1 / 0;
  const s = Math.cos((n * Math.PI) / 180);
  for (const o of t.list) {
    const a = (o.lat - n) ** 2 + ((o.lon - e) * s) ** 2;
    a < r && ((r = a), (i = o));
  }
  return i;
}
const H3 = 3958.8,
  ps = (2 * Math.PI * H3) / 360;
function X3(t, n) {
  const e = Math.PI / 180,
    i = (n.lat - t.lat) * e,
    r = (n.lon - t.lon) * e,
    s =
      Math.sin(i / 2) ** 2 +
      Math.cos(t.lat * e) * Math.cos(n.lat * e) * Math.sin(r / 2) ** 2;
  return 2 * H3 * Math.asin(Math.min(1, Math.sqrt(s)));
}
function ds(t, n) {
  let e = null,
    i = -1;
  const r = new Set();
  for (const s of t) {
    if (r.has(s.loc.zip)) continue;
    r.add(s.loc.zip);
    const o = t.filter((a) => X3(s.loc, a.loc) <= n).length;
    o > i && ((i = o), (e = s.loc));
  }
  return e;
}
const E1 = 975,
  $1 = 610,
  Ie = 48,
  U3 = fi(pt, pt.objects.nation),
  N2 = ai().fitExtent(
    [
      [12, 12],
      [E1 - 12, $1 - 12],
    ],
    U3,
  ),
  S2 = Z4(N2),
  gs = S2(U3),
  ms = S2(pi(pt, pt.objects.states, (t, n) => t !== n)),
  De = { match: 3, out: 2, filtered: 1 },
  ys = (t) =>
    t === null ? "" : t < 10 ? t.toFixed(1) : Math.round(t).toString(),
  vs = (t) => (t === 1 ? 5 : t <= 3 ? 7 : t <= 6 ? 8.5 : 10);
function xs({
  places: t,
  center: n,
  radius: e,
  showCircle: i,
  cities: r,
  onPick: s,
  hoverZip: o,
  onHoverZip: a,
  fitKey: c,
  fitAllKey: u,
}) {
  const l = A.useRef(null),
    h = A.useRef(null),
    f = A.useRef(null),
    d = A.useRef(null),
    [y, w] = A.useState(ht),
    [_, j] = A.useState(null),
    $ = A.useMemo(
      () =>
        !n || !i
          ? null
          : E4()
              .center([n.lon, n.lat])
              .radius(e / ps)
              .precision(2)(),
      [n, e, i],
    ),
    C = $ ? S2($) : null,
    S = n ? N2([n.lon, n.lat]) : null,
    T = A.useMemo(
      () =>
        t
          .map((g) => ({ ...g, xy: N2([g.lon, g.lat]) }))
          .filter((g) => g.xy)
          .sort((g, b) => De[g.status] - De[b.status]),
      [t],
    );
  A.useEffect(() => {
    const g = Z5()
      .scaleExtent([1, Ie])
      .translateExtent([
        [-E1 * 0.3, -$1 * 0.3],
        [E1 * 1.3, $1 * 1.3],
      ])
      .on("zoom", (b) => {
        (w(b.transform), j(null));
      });
    (g1(h.current).call(g).on("dblclick.zoom", null), (f.current = g));
  }, []);
  const P = (g, b = 650) => {
      const [[E, k], [z, D]] = g,
        O = Math.max(
          1,
          Math.min(Ie, 0.86 / Math.max((z - E) / E1, (D - k) / $1, 1e-6)),
        ),
        U = E1 / 2 - (O * (E + z)) / 2,
        q = $1 / 2 - (O * (k + D)) / 2;
      g1(h.current)
        .transition()
        .duration(b)
        .call(f.current.transform, ht.translate(U, q).scale(O));
    },
    L = (g) => {
      $
        ? P(S2.bounds($), g)
        : S &&
          P(
            [
              [S[0] - 60, S[1] - 40],
              [S[0] + 60, S[1] + 40],
            ],
            g,
          );
    },
    R = (g) => {
      const b = T.map((D) => D.xy);
      if ((S && b.push(S), $)) {
        const [[D, O], [U, q]] = S2.bounds($);
        b.push([D, O], [U, q]);
      }
      if (!b.length)
        return P(
          [
            [0, 0],
            [E1, $1],
          ],
          g,
        );
      const E = b.map((D) => D[0]),
        k = b.map((D) => D[1]),
        z = 30;
      return P(
        [
          [Math.min(...E) - z, Math.min(...k) - z],
          [Math.max(...E) + z, Math.max(...k) + z],
        ],
        g,
      );
    };
  (A.useEffect(() => {
    c && L();
  }, [c]),
    A.useEffect(() => {
      R(0);
    }, [u]));
  const F = (g, b) => {
      const E = h.current,
        k = E.createSVGPoint();
      ((k.x = g), (k.y = b));
      const z = k.matrixTransform(E.getScreenCTM().inverse());
      return N2.invert([(z.x - y.x) / y.k, (z.y - y.y) / y.k]);
    },
    B = (g) => {
      d.current = { x: g.clientX, y: g.clientY };
    },
    I = (g) => {
      const b = d.current;
      if (
        !b ||
        Math.hypot(g.clientX - b.x, g.clientY - b.y) > 5 ||
        g.target.closest(".jf-place")
      )
        return;
      const E = F(g.clientX, g.clientY);
      E && s(E[1], E[0]);
    },
    X = (g, b) => {
      const E = l.current.getBoundingClientRect(),
        k = b.getBoundingClientRect();
      (j({ place: g, x: k.left + k.width / 2 - E.left, y: k.top - E.top }),
        a(g.zip));
    },
    H = () => {
      (j(null), a(null));
    },
    m = y.k,
    v = m < 2.2 ? 1 : m < 5 ? 2 : 3;
  return p.jsxs("div", {
    className: "jf-map",
    ref: l,
    children: [
      p.jsxs("svg", {
        ref: h,
        viewBox: `0 0 ${E1} ${$1}`,
        role: "img",
        "aria-label":
          "Map of the United States showing judges and the tournament radius",
        onPointerDown: B,
        onClick: I,
        children: [
          p.jsx("rect", { className: "jf-sea", width: E1, height: $1 }),
          p.jsxs("g", {
            transform: `translate(${y.x},${y.y}) scale(${m})`,
            children: [
              p.jsx("path", { className: "jf-land", d: gs }),
              p.jsx("path", { className: "jf-borders", d: ms }),
              C && p.jsx("path", { className: "jf-radius", d: C }),
              r
                .filter((g) => g.tier <= v)
                .map((g) => {
                  const b = N2([g.lon, g.lat]);
                  return b
                    ? p.jsxs(
                        "g",
                        {
                          className: "jf-city",
                          transform: `translate(${b[0]},${b[1]})`,
                          children: [
                            p.jsx("circle", { r: 1.8 / m }),
                            p.jsx("text", {
                              x: (g.side === "left" ? -4 : 4) / m,
                              y: -3 / m,
                              textAnchor: g.side === "left" ? "end" : "start",
                              fontSize: 10.5 / m,
                              strokeWidth: 3 / m,
                              children: g.name,
                            }),
                          ],
                        },
                        g.name,
                      )
                    : null;
                }),
              T.map((g) => {
                const b = vs(g.judges.length) / m,
                  E = o === g.zip;
                return p.jsxs(
                  "g",
                  {
                    className: `jf-place ${g.status}${E ? " hot" : ""}`,
                    transform: `translate(${g.xy[0]},${g.xy[1]})`,
                    tabIndex: 0,
                    "aria-label": `${g.city || g.zip}: ${g.judges.length} judge${g.judges.length > 1 ? "s" : ""}`,
                    onMouseEnter: (k) => X(g, k.currentTarget),
                    onMouseLeave: H,
                    onFocus: (k) => X(g, k.currentTarget),
                    onBlur: H,
                    children: [
                      E &&
                        p.jsx("circle", { className: "jf-halo", r: b + 6 / m }),
                      p.jsx("circle", { r: b }),
                      g.judges.length > 1 &&
                        p.jsx("text", {
                          dy: 3.4 / m,
                          fontSize: 9.5 / m,
                          children: g.judges.length,
                        }),
                    ],
                  },
                  g.zip,
                );
              }),
              S &&
                p.jsxs("g", {
                  className: "jf-pin",
                  transform: `translate(${S[0]},${S[1]}) scale(${1 / m})`,
                  children: [
                    p.jsx("path", {
                      d: "M0 0 C -2 -6 -9 -10 -9 -17 A 9 9 0 1 1 9 -17 C 9 -10 2 -6 0 0 Z",
                    }),
                    p.jsx("circle", { cy: -17, r: 3.4 }),
                  ],
                }),
            ],
          }),
        ],
      }),
      p.jsxs("div", {
        className: "jf-map-tools",
        children: [
          p.jsx("button", {
            type: "button",
            onClick: () =>
              g1(h.current)
                .transition()
                .duration(300)
                .call(f.current.scaleBy, 1.7),
            "aria-label": "Zoom in",
            children: "+",
          }),
          p.jsx("button", {
            type: "button",
            onClick: () =>
              g1(h.current)
                .transition()
                .duration(300)
                .call(f.current.scaleBy, 1 / 1.7),
            "aria-label": "Zoom out",
            children: "−",
          }),
          p.jsx("button", {
            type: "button",
            className: "wide",
            onClick: () => L(),
            children: i ? "Fit circle" : "Fit pin",
          }),
          p.jsx("button", {
            type: "button",
            className: "wide",
            onClick: () => R(),
            children: "All judges",
          }),
          p.jsx("button", {
            type: "button",
            className: "wide",
            onClick: () =>
              P([
                [0, 0],
                [E1, $1],
              ]),
            children: "Whole US",
          }),
        ],
      }),
      p.jsxs("div", {
        className: "jf-legend",
        "aria-hidden": "true",
        children: [
          p.jsxs("span", {
            children: [p.jsx("i", { className: "sw match" }), "In your list"],
          }),
          p.jsxs("span", {
            children: [
              p.jsx("i", { className: "sw out" }),
              "Outside your range",
            ],
          }),
          p.jsxs("span", {
            children: [
              p.jsx("i", { className: "sw filtered" }),
              "Filtered out",
            ],
          }),
          p.jsxs("span", {
            children: [p.jsx("i", { className: "sw pin" }), "Tournament"],
          }),
        ],
      }),
      _ &&
        p.jsxs("div", {
          className: "jf-tip",
          style: { left: _.x, top: _.y },
          children: [
            p.jsxs("strong", {
              children: [
                _.place.city ? `${_.place.city}, ${_.place.st}` : "Zip",
                " ",
                _.place.zip,
              ],
            }),
            _.place.approx &&
              p.jsx("span", {
                className: "jf-tip-note",
                children: "Approximate location",
              }),
            p.jsxs("ul", {
              children: [
                _.place.judges
                  .slice(0, 10)
                  .map(({ judge: g, status: b, dist: E }) =>
                    p.jsxs(
                      "li",
                      {
                        children: [
                          p.jsx("i", { className: `sw ${b}` }),
                          g.name,
                          E !== null &&
                            p.jsxs("span", {
                              className: "jf-tip-dist",
                              children: [ys(E), " mi"],
                            }),
                        ],
                      },
                      g.id,
                    ),
                  ),
                _.place.judges.length > 10 &&
                  p.jsxs("li", {
                    className: "more",
                    children: ["and ", _.place.judges.length - 10, " more"],
                  }),
              ],
            }),
          ],
        }),
    ],
  });
}
const ws = (t) =>
    t == null
      ? "—"
      : t < 10
        ? t.toFixed(1)
        : Math.round(t).toLocaleString("en-US"),
  _s = [
    { key: "name", label: "Judge" },
    { key: "place", label: "Location" },
    { key: "dist", label: "Distance" },
    { key: "years", label: "Years judging" },
    { key: "travel", label: "Will drive" },
    { key: null, label: "Events" },
    { key: null, label: "Conflicts" },
  ];
function bs(t) {
  return t.travelMax === null
    ? { text: "Not given" }
    : t.travelMax === 0
      ? { text: "Online only" }
      : { text: `${t.travelMax} mi`, online: t.online };
}
function js({
  rows: t,
  sort: n,
  onSort: e,
  excluded: i,
  onToggle: r,
  hoverZip: s,
  onHoverZip: o,
  onlineMode: a,
}) {
  return t.length
    ? p.jsx("div", {
        className: "jf-table-wrap",
        children: p.jsxs("table", {
          className: "jf-table",
          children: [
            p.jsx("thead", {
              children: p.jsxs("tr", {
                children: [
                  p.jsx("th", {
                    className: "jf-check-col",
                    children: p.jsx("span", {
                      className: "sr-only",
                      children: "Include in downloads",
                    }),
                  }),
                  _s.map((c) =>
                    p.jsx(
                      "th",
                      {
                        "aria-sort":
                          n.key === c.key
                            ? n.dir > 0
                              ? "ascending"
                              : "descending"
                            : void 0,
                        children: c.key
                          ? p.jsxs("button", {
                              type: "button",
                              className: "jf-sort",
                              onClick: () => e(c.key),
                              children: [
                                c.label,
                                p.jsx("span", {
                                  "aria-hidden": "true",
                                  children:
                                    n.key === c.key
                                      ? n.dir > 0
                                        ? " ▲"
                                        : " ▼"
                                      : "",
                                }),
                              ],
                            })
                          : c.label,
                      },
                      c.label,
                    ),
                  ),
                ],
              }),
            }),
            p.jsx("tbody", {
              children: t.map(({ judge: c, dist: u, status: l, reason: h }) => {
                const f = l === "match",
                  d = bs(c),
                  y =
                    !a && u !== null && c.travelMax !== null && u > c.travelMax,
                  w = f && i.has(c.id);
                return p.jsxs(
                  "tr",
                  {
                    className: `${w ? "off" : ""}${f ? "" : " nomatch"}${c.loc && s === c.loc.zip ? " hot" : ""}`,
                    onMouseEnter: () => c.loc && o(c.loc.zip),
                    onMouseLeave: () => o(null),
                    children: [
                      p.jsx("td", {
                        className: "jf-check-col",
                        children:
                          f &&
                          p.jsx("input", {
                            type: "checkbox",
                            checked: !w,
                            onChange: () => r(c.id),
                            "aria-label": `Include ${c.name} in downloads and emails`,
                          }),
                      }),
                      p.jsxs("td", {
                        children: [
                          p.jsx("div", {
                            className: "jf-name",
                            children: c.name,
                          }),
                          p.jsx("div", {
                            className: "jf-sub",
                            children: c.email || "No email given",
                          }),
                          !f &&
                            h &&
                            p.jsx("div", {
                              className: "jf-reason",
                              children: h,
                            }),
                        ],
                      }),
                      p.jsx("td", {
                        children: c.loc
                          ? p.jsxs(p.Fragment, {
                              children: [
                                p.jsx("div", {
                                  children: c.loc.city
                                    ? `${c.loc.city}, ${c.loc.st}`
                                    : "—",
                                }),
                                p.jsxs("div", {
                                  className: "jf-sub",
                                  children: [
                                    c.zip,
                                    c.loc.approx &&
                                      p.jsx("span", {
                                        title:
                                          "This zip code isn't in the map data. Placed at the nearest known zip.",
                                        children: " · approx.",
                                      }),
                                  ],
                                }),
                              ],
                            })
                          : p.jsx("span", {
                              className: "jf-sub",
                              children: c.zipRaw
                                ? `Unknown zip ${c.zipRaw}`
                                : "No zip given",
                            }),
                      }),
                      p.jsxs("td", {
                        className: "num",
                        children: [
                          ws(u),
                          u !== null &&
                            p.jsx("span", {
                              className: "jf-unit",
                              children: " mi",
                            }),
                        ],
                      }),
                      p.jsx("td", {
                        className: "num",
                        title: c.yearsRaw,
                        children:
                          c.years !== null
                            ? c.years
                            : p.jsx("span", {
                                className: "jf-sub",
                                children: c.yearsRaw || "—",
                              }),
                      }),
                      p.jsxs("td", {
                        children: [
                          p.jsxs("span", {
                            className: y ? "jf-warn" : "",
                            title: y
                              ? `Said they would drive up to ${c.travelMax} miles`
                              : void 0,
                            children: [y && "⚠ ", d.text],
                          }),
                          d.online &&
                            p.jsx("div", {
                              className: "jf-sub",
                              children: "+ online",
                            }),
                        ],
                      }),
                      p.jsx("td", {
                        children: p.jsx("div", {
                          className: "jf-tags",
                          children: D1.filter((_) => c.events.has(_.key)).map(
                            (_) =>
                              p.jsx(
                                "span",
                                { className: "jf-tag", children: hn[_.key] },
                                _.key,
                              ),
                          ),
                        }),
                      }),
                      p.jsx("td", {
                        className: "jf-conf",
                        children: c.hasConflicts
                          ? c.conflictsRaw
                          : p.jsx("span", {
                              className: "jf-sub",
                              children: "None",
                            }),
                      }),
                    ],
                  },
                  c.id,
                );
              }),
            }),
          ],
        }),
      })
    : p.jsx("p", {
        className: "jf-empty",
        children:
          "No judges match these settings. Try a larger radius or fewer filters.",
      });
}
const Ns = new Date().getFullYear(),
  Ss = 5,
  Ms = 400,
  Es = [30, 60, 90, 120],
  W1 = { match: 3, out: 2, filtered: 1 },
  $s = /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  ks = [
    ["Seattle", "98101", 1],
    ["Portland", "97204", 1],
    ["San Francisco", "94102", 1],
    ["Los Angeles", "90012", 1],
    ["Las Vegas", "89101", 1],
    ["Phoenix", "85003", 1],
    ["Salt Lake City", "84101", 1],
    ["Denver", "80202", 1],
    ["Albuquerque", "87102", 1],
    ["El Paso", "79901", 1],
    ["Dallas", "75201", 1],
    ["Houston", "77002", 1],
    ["Austin", "78701", 1],
    ["San Antonio", "78205", 1],
    ["Oklahoma City", "73102", 1],
    ["Kansas City", "64106", 1],
    ["Minneapolis", "55401", 1],
    ["Chicago", "60602", 1],
    ["St. Louis", "63101", 1],
    ["New Orleans", "70112", 1],
    ["Memphis", "38103", 1],
    ["Nashville", "37203", 1],
    ["Atlanta", "30303", 1],
    ["Miami", "33130", 1],
    ["Charlotte", "28202", 1],
    ["Washington", "20001", 1],
    ["New York", "10007", 1],
    ["Boston", "02108", 1],
    ["Detroit", "48226", 1],
    ["Fort Worth", "76102", 2, "left"],
    ["Waco", "76701", 2],
    ["Lubbock", "79401", 2],
    ["Amarillo", "79101", 2],
    ["Corpus Christi", "78401", 2],
    ["Laredo", "78040", 2],
    ["McAllen", "78501", 2],
    ["Brownsville", "78520", 2],
    ["Midland", "79701", 2],
    ["Abilene", "79601", 2],
    ["Tyler", "75701", 2],
    ["Beaumont", "77701", 2],
    ["College Station", "77840", 2],
    ["Wichita Falls", "76301", 2],
    ["San Angelo", "76903", 2],
    ["Texarkana", "75501", 2],
    ["Shreveport", "71101", 2],
    ["Tulsa", "74103", 2],
    ["Little Rock", "72201", 2],
    ["Killeen", "76541", 2],
    ["Victoria", "77901", 2],
    ["Odessa", "79761", 2, "left"],
    ["Denton", "76201", 2],
    ["Nacogdoches", "75961", 2],
    ["Longview", "75601", 2],
    ["Philadelphia", "19107", 2],
    ["San Marcos", "78666", 3],
    ["Temple", "76501", 3],
    ["Sherman", "75090", 3],
    ["Galveston", "77550", 3],
    ["Conroe", "77301", 3],
    ["Kerrville", "78028", 3],
    ["Del Rio", "78840", 3],
    ["Alpine", "79830", 3],
    ["Big Spring", "79720", 3],
    ["Lufkin", "75901", 3],
    ["Paris", "75460", 3],
    ["Brownwood", "76801", 3],
    ["Stephenville", "76401", 3],
    ["New Braunfels", "78130", 3],
    ["Huntsville", "77340", 3],
  ],
  Le = (t) => (t < 10 ? t.toFixed(1) : Math.round(t).toString()),
  Cs = (t) =>
    String(t || "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "tournament",
  O1 = (t, n, e = `${n}s`) => `${t} ${t === 1 ? n : e}`;
function At(t, n) {
  return t.length <= 1
    ? t[0] || ""
    : t.length === 2
      ? `${t[0]} ${n} ${t[1]}`
      : `${t.slice(0, -1).join(", ")}, ${n} ${t[t.length - 1]}`;
}
function Rt(t) {
  return t
    ? t.city
      ? `${t.city}, ${t.st}`
      : `zip ${t.zip}`
    : "the tournament";
}
async function Ps(t) {
  try {
    return (await navigator.clipboard.writeText(t), !0);
  } catch {
    const n = document.createElement("textarea");
    ((n.value = t),
      (n.style.position = "fixed"),
      (n.style.opacity = "0"),
      document.body.appendChild(n),
      n.select());
    const e = document.execCommand("copy");
    return (n.remove(), e);
  }
}
function It({
  id: t,
  label: n,
  value: e,
  min: i,
  max: r,
  step: s,
  onChange: o,
  onRelease: a,
  display: c,
}) {
  const u = ((e - i) / (r - i)) * 100;
  return p.jsxs("div", {
    className: "jf-slider",
    children: [
      p.jsxs("div", {
        className: "jf-slider-head",
        children: [
          p.jsx("label", { htmlFor: t, children: n }),
          p.jsx("output", { htmlFor: t, children: c }),
        ],
      }),
      p.jsx("input", {
        id: t,
        className: "jf-range",
        type: "range",
        min: i,
        max: r,
        step: s,
        value: e,
        style: { "--pct": `${u}%` },
        "aria-valuetext": c,
        onChange: (l) => o(Number(l.target.value)),
        onPointerUp: a,
        onKeyUp: a,
      }),
    ],
  });
}
function Dt({ checked: t, onChange: n, children: e, hint: i }) {
  return p.jsxs("label", {
    className: "jf-toggle",
    children: [
      p.jsx("input", {
        type: "checkbox",
        checked: t,
        onChange: (r) => n(r.target.checked),
      }),
      p.jsxs("span", { children: [e, i && p.jsx("small", { children: i })] }),
    ],
  });
}
function zs({
  data: t,
  zipTable: n,
  retryZipTable: e,
  checkFile: i,
  onReplace: r,
  onClose: s,
}) {
  const [o, a] = A.useState(null),
    [c, u] = A.useState(null),
    [l, h] = A.useState("inperson"),
    [f, d] = A.useState(null),
    [y, w] = A.useState(""),
    [_, j] = A.useState(""),
    [$, C] = A.useState(""),
    [S, T] = A.useState(60),
    [P, L] = A.useState(!1),
    [R, F] = A.useState(() => new Set()),
    [B, I] = A.useState(!1),
    [X, H] = A.useState(0),
    [m, v] = A.useState(0),
    [g, b] = A.useState(!0),
    [E, k] = A.useState(() => new Set()),
    [z, D] = A.useState({ key: "dist", dir: 1 }),
    [O, U] = A.useState("list"),
    [q, J] = A.useState("email"),
    [a1, e1] = A.useState("Judging invitation"),
    [i1, u2] = A.useState(!1),
    [Cn, Pn] = A.useState(null),
    [Z3, vt] = A.useState(0),
    [G3, W3] = A.useState(0),
    [K3, zn] = A.useState(""),
    [Tn, An] = A.useState(""),
    Rn = A.useRef(null),
    In = A.useRef(null);
  A.useEffect(() => {
    let x = !0;
    return (
      (n ?? e()).then((M) => x && a(M)).catch((M) => x && u(M.message)),
      () => {
        x = !1;
      }
    );
  }, [n]);
  const J3 = () => {
      (u(null),
        e()
          .then(a)
          .catch((x) => u(x.message)));
    },
    f2 = A.useMemo(
      () => t.judges.map((x) => ({ ...x, loc: o ? Tt(o, x.zip) : null })),
      [t, o],
    ),
    A2 = f2.filter((x) => !x.loc),
    Q3 = A.useMemo(
      () =>
        o
          ? ks
              .map(([x, M, N, W]) => {
                const t1 = o.byZip.get(M);
                return t1
                  ? { name: x, tier: N, side: W, lat: t1.lat, lon: t1.lon }
                  : null;
              })
              .filter(Boolean)
          : [],
      [o],
    );
  A.useEffect(() => {
    if (!o || f) return;
    const x = f2.filter((N) => N.loc),
      M = x.length ? ds(x, 60) : Tt(o, "78701");
    (M &&
      (d({ lat: M.lat, lon: M.lon, zip: M.zip, city: M.city, st: M.st }),
      w(M.zip)),
      W3((N) => N + 1));
  }, [o, f2, f]);
  const A1 = A.useMemo(
      () =>
        f2.map((x) => {
          const M = f && x.loc ? X3(f, x.loc) : null,
            N = [...R].filter((wt) => x.events.has(wt)).length,
            W = R.size === 0 || (B ? N === R.size : N > 0),
            t1 = X === 0 || (x.years !== null ? x.years >= X : g),
            w1 = x.gradYear !== null ? Ns - x.gradYear : null,
            l1 = m === 0 || (w1 !== null ? w1 >= m : g),
            c1 = t1 && l1;
          let R1 = !0,
            p2 = null;
          l === "online"
            ? ((R1 = x.online),
              R1 || (p2 = "Did not say they can judge online"))
            : M === null
              ? ((R1 = !1),
                (p2 = x.zipRaw
                  ? `Zip code ${x.zipRaw} isn't in the map data`
                  : "No zip code given"))
              : M > S
                ? ((R1 = !1),
                  (p2 = `${Le(M)} miles away, outside your ${S}-mile radius`))
                : P &&
                  x.travelMax !== null &&
                  M > x.travelMax &&
                  ((R1 = !1),
                  (p2 =
                    x.travelMax === 0
                      ? "Only judges online tournaments"
                      : `Will only drive up to ${x.travelMax} miles`));
          const Yn = W && c1,
            x4 = Yn && R1 ? "match" : Yn ? "out" : "filtered";
          let d2 = null;
          if (W)
            t1
              ? l1
                ? R1 || (d2 = p2)
                : (d2 =
                    w1 === null
                      ? `Graduation year unclear (“${x.gradRaw || "blank"}”)`
                      : `Graduated high school in ${x.gradYear}`)
              : (d2 =
                  x.years === null
                    ? `Experience unclear (“${x.yearsRaw || "blank"}”)`
                    : `${x.years} years judging`);
          else {
            const wt = [...R].map((w4) => hn[w4]);
            d2 = `Doesn't judge ${At(wt, B ? "and" : "or")}`;
          }
          return {
            judge: x,
            dist: M,
            status: x4,
            reason: d2,
            inRange: R1,
            passOther: c1,
          };
        }),
      [f2, f, R, B, X, m, g, l, S, P],
    ),
    r1 = A1.filter((x) => x.status === "match"),
    v1 = r1.filter((x) => !E.has(x.judge.id)),
    t4 = A.useMemo(() => {
      const x = Object.fromEntries(D1.map((M) => [M.key, 0]));
      return (
        A1.forEach((M) => {
          !M.inRange ||
            !M.passOther ||
            M.judge.events.forEach((N) => {
              x[N] += 1;
            });
        }),
        x
      );
    }, [A1]),
    n4 = A.useMemo(() => {
      const x = new Map();
      return (
        A1.forEach((M) => {
          const N = M.judge.loc;
          if (!N) return;
          x.has(N.zip) ||
            x.set(N.zip, {
              zip: N.zip,
              lat: N.lat,
              lon: N.lon,
              city: N.city,
              st: N.st,
              approx: N.approx,
              judges: [],
              status: "filtered",
            });
          const W = x.get(N.zip);
          (W.judges.push(M),
            W1[M.status] > W1[W.status] && (W.status = M.status));
        }),
        x.forEach((M) =>
          M.judges.sort(
            (N, W) =>
              W1[W.status] - W1[N.status] ||
              N.judge.last.localeCompare(W.judge.last),
          ),
        ),
        [...x.values()]
      );
    }, [A1]),
    e4 = (x, M) => {
      var t1, w1;
      const N = z.dir,
        W = (l1, c1) =>
          l1 === null && c1 === null
            ? 0
            : l1 === null
              ? 1
              : c1 === null
                ? -1
                : N * (l1 - c1);
      switch (z.key) {
        case "name":
          return (
            N *
            (x.judge.last.localeCompare(M.judge.last) ||
              x.judge.first.localeCompare(M.judge.first))
          );
        case "place":
          return (
            N *
            (
              ((t1 = x.judge.loc) == null ? void 0 : t1.city) || "~"
            ).localeCompare(
              ((w1 = M.judge.loc) == null ? void 0 : w1.city) || "~",
            )
          );
        case "years":
          return W(x.judge.years, M.judge.years);
        case "travel":
          return W(x.judge.travelMax, M.judge.travelMax);
        default:
          return W(x.dist, M.dist) || x.judge.last.localeCompare(M.judge.last);
      }
    },
    i4 = A.useMemo(
      () =>
        [...(O === "list" ? r1 : A1)].sort(
          (M, N) => W1[N.status] - W1[M.status] || e4(M, N),
        ),
      [O, r1, A1, z],
    ),
    r4 = (x) =>
      D((M) =>
        M.key === x
          ? { key: x, dir: -M.dir }
          : { key: x, dir: x === "years" || x === "travel" ? -1 : 1 },
      ),
    R2 =
      l === "inperson"
        ? r1.filter((x) => x.dist !== null).sort((x, M) => x.dist - M.dist)[0]
        : null,
    Dn = D1.filter((x) => r1.some((M) => M.judge.events.has(x.key))),
    Ln = D1.filter((x) => !Dn.includes(x)),
    s4 = [...v1].sort(
      (x, M) =>
        (x.dist ?? 1 / 0) - (M.dist ?? 1 / 0) ||
        x.judge.last.localeCompare(M.judge.last),
    ),
    x1 = A.useMemo(() => {
      const x = new Set(),
        M = [];
      let N = 0;
      return (
        v1.forEach((W) => {
          const t1 = W.judge;
          (q === "tabroom"
            ? [t1.tabroom || t1.email]
            : q === "both"
              ? [t1.email, t1.tabroom]
              : [t1.email]
          ).forEach((l1) => {
            const c1 = String(l1 || "").trim();
            if (c1) {
              if (!$s.test(c1)) {
                N += 1;
                return;
              }
              x.has(c1.toLowerCase()) || (x.add(c1.toLowerCase()), M.push(c1));
            }
          });
        }),
        { list: M, invalid: N }
      );
    }, [v1, q]),
    Fn = `mailto:?bcc=${x1.list.map((x) => encodeURIComponent(x).replace(/%40/g, "@")).join(",")}&subject=${encodeURIComponent(a1)}`,
    On = Fn.length > 1900,
    xt = (x) => {
      (zn(x),
        clearTimeout(In.current),
        (In.current = setTimeout(() => zn(""), 5e3)));
    },
    Bn =
      l === "online"
        ? "judges-online"
        : `judges-within-${S}-miles-of-${Cs((f == null ? void 0 : f.city) || (f == null ? void 0 : f.zip))}`,
    o4 = () => {
      const x = i1 ? [...t.header, "Distance to tournament (miles)"] : t.header,
        M = [...v1]
          .sort((N, W) => N.judge.id - W.judge.id)
          .map((N) =>
            i1
              ? [
                  ...t.rows[N.judge.id],
                  N.dist === null ? "" : N.dist.toFixed(1),
                ]
              : t.rows[N.judge.id],
          );
      (Te(ze([x, ...M]), `${Bn}.csv`),
        xt(`Downloaded ${O1(M.length, "judge")} in the original format.`));
    },
    a4 = () => {
      const x = [
          "First name",
          "Last name",
          "Email",
          "Tabroom email",
          "Distance (miles)",
          "City",
          "State",
          "ZIP",
          "Years judging",
          "Events",
        ],
        M = s4.map(({ judge: N, dist: W }) => {
          var t1, w1;
          return [
            N.first,
            N.last,
            N.email,
            N.tabroom,
            W === null ? "" : W.toFixed(1),
            ((t1 = N.loc) == null ? void 0 : t1.city) || "",
            ((w1 = N.loc) == null ? void 0 : w1.st) || "",
            N.zip,
            N.years ?? N.yearsRaw,
            D1.filter((l1) => N.events.has(l1.key))
              .map((l1) => l1.label)
              .join("; "),
          ];
        });
      (Te(ze([x, ...M]), `${Bn}-contacts.csv`),
        xt(`Downloaded a contact list of ${O1(M.length, "judge")}.`));
    },
    l4 = async () => {
      if (!x1.list.length) return;
      const x = await Ps(x1.list.join(", "));
      xt(
        x
          ? `Copied ${O1(x1.list.length, "email address", "email addresses")}. Paste them into the Bcc field.`
          : "Copying was blocked by the browser. Use the contacts download instead.",
      );
    },
    c4 = (x) => {
      x.preventDefault();
      const M = q3(y);
      if (!M) {
        j("Enter a 5-digit zip code.");
        return;
      }
      const N = Tt(o, M);
      if (!N) {
        j("That zip code isn't in the map data.");
        return;
      }
      (j(""),
        C(
          N.approx
            ? `${M} isn't in the map data, so the nearest known zip is used instead.`
            : "",
        ),
        w(N.zip),
        d({ lat: N.lat, lon: N.lon, zip: N.zip, city: N.city, st: N.st }),
        vt((W) => W + 1));
    },
    u4 = (x, M) => {
      if (l === "online") return;
      const N = hs(o, x, M);
      (d({
        lat: x,
        lon: M,
        zip: N == null ? void 0 : N.zip,
        city: N == null ? void 0 : N.city,
        st: N == null ? void 0 : N.st,
        picked: !0,
      }),
        N && w(N.zip),
        j(""),
        C(""));
    },
    f4 = (x) => {
      (T(x), vt((M) => M + 1));
    },
    h4 = (x) =>
      F((M) => {
        const N = new Set(M);
        return (N.has(x) ? N.delete(x) : N.add(x), N);
      }),
    p4 = (x) =>
      k((M) => {
        const N = new Set(M);
        return (N.has(x) ? N.delete(x) : N.add(x), N);
      }),
    d4 = () => {
      (F(new Set()), I(!1), H(0), v(0), b(!0), L(!1));
    },
    g4 = async (x) => {
      if (!x) return;
      An("");
      const M = await i(x);
      M.data ? r(M.data) : An(M.error);
    },
    h2 = [];
  (l !== "online" && P && h2.push("willing to drive that far"),
    X && h2.push(`${X}+ years judging`),
    m && h2.push(`out of high school ${m}+ years`));
  const m4 = R.size
      ? ` who judge ${At(
          [...R].map((x) => hn[x]),
          B ? "and" : "or",
        )}`
      : "",
    y4 =
      l === "online"
        ? "available for online tournaments"
        : `within ${S} miles of ${f != null && f.picked ? "a point near " : ""}${Rt(f)}`,
    v4 = `${r1.length === 1 ? "judge" : "judges"} ${y4}${m4}${h2.length ? `, ${h2.join(", ")}` : ""}.`;
  return p.jsxs("div", {
    className: "jf",
    children: [
      p.jsxs("div", {
        className: "card jf-bar",
        children: [
          p.jsxs("div", {
            className: "jf-file",
            children: [
              p.jsx("span", {
                className: "jf-file-icon",
                "aria-hidden": "true",
                children: "CSV",
              }),
              p.jsxs("div", {
                className: "jf-file-text",
                children: [
                  p.jsx("strong", { children: t.fileName }),
                  p.jsxs("span", {
                    children: [
                      O1(t.judges.length, "judge"),
                      " loaded · stays in this browser, never uploaded",
                    ],
                  }),
                ],
              }),
            ],
          }),
          p.jsxs("div", {
            className: "jf-bar-actions",
            children: [
              p.jsx("button", {
                type: "button",
                className: "btn btn-small",
                onClick: () => {
                  var x;
                  return (x = Rn.current) == null ? void 0 : x.click();
                },
                children: "Open another file",
              }),
              p.jsx("button", {
                type: "button",
                className: "btn btn-small",
                onClick: s,
                children: "Close file",
              }),
              p.jsx("input", {
                ref: Rn,
                type: "file",
                accept: ".csv,text/csv",
                hidden: !0,
                onChange: (x) => {
                  var N;
                  const M = (N = x.target.files) == null ? void 0 : N[0];
                  ((x.target.value = ""), g4(M));
                },
              }),
            ],
          }),
          Tn &&
            p.jsx("p", {
              className: "jf-error jf-bar-error",
              role: "alert",
              children: Tn,
            }),
        ],
      }),
      p.jsxs("div", {
        className: "jf-stats",
        children: [
          p.jsxs("div", {
            className: "card jf-stat",
            children: [
              p.jsx("span", {
                className: "jf-stat-label",
                children: "In your list",
              }),
              p.jsx("span", { className: "stat-value", children: r1.length }),
              p.jsxs("span", {
                className: "jf-stat-sub",
                children: ["of ", O1(t.judges.length, "judge")],
              }),
            ],
          }),
          p.jsxs("div", {
            className: "card jf-stat",
            children: [
              p.jsx("span", {
                className: "jf-stat-label",
                children: "Selected to email",
              }),
              p.jsx("span", { className: "stat-value", children: v1.length }),
              p.jsx("span", {
                className: "jf-stat-sub",
                children:
                  r1.length > v1.length
                    ? `${r1.length - v1.length} left out by you`
                    : "Untick a row to leave someone out",
              }),
            ],
          }),
          p.jsxs("div", {
            className: "card jf-stat",
            children: [
              p.jsx("span", {
                className: "jf-stat-label",
                children: "Nearest judge",
              }),
              p.jsx("span", {
                className: "stat-value",
                children: R2 ? `${Le(R2.dist)} mi` : "—",
              }),
              p.jsx("span", {
                className: "jf-stat-sub",
                children: R2
                  ? R2.judge.name
                  : l === "online"
                    ? "Distance not used online"
                    : "No one in range",
              }),
            ],
          }),
          p.jsxs("div", {
            className: "card jf-stat",
            children: [
              p.jsx("span", {
                className: "jf-stat-label",
                children: "Events covered",
              }),
              p.jsxs("span", {
                className: "stat-value",
                children: [
                  Dn.length,
                  p.jsxs("small", { children: [" / ", D1.length] }),
                ],
              }),
              p.jsx("span", {
                className: "jf-stat-sub",
                children: Ln.length
                  ? `No judge for ${At(
                      Ln.map((x) => x.label),
                      "or",
                    )}`
                  : "Every event has a judge",
              }),
            ],
          }),
        ],
      }),
      p.jsxs("div", {
        className: "jf-grid",
        children: [
          p.jsxs("aside", {
            className: "jf-panel",
            "aria-label": "Search settings",
            children: [
              p.jsxs("section", {
                className: "card",
                children: [
                  p.jsx("h2", {
                    className: "card-heading",
                    children: "Tournament",
                  }),
                  p.jsx(_t, {
                    label: "Tournament type",
                    options: [
                      { key: "inperson", label: "In person" },
                      { key: "online", label: "Online" },
                    ],
                    value: l,
                    onChange: h,
                  }),
                  l === "inperson"
                    ? p.jsxs(p.Fragment, {
                        children: [
                          p.jsxs("form", {
                            className: "jf-zip",
                            onSubmit: c4,
                            children: [
                              p.jsx("label", {
                                htmlFor: "jf-zip",
                                children: "Tournament zip code",
                              }),
                              p.jsxs("div", {
                                className: "jf-zip-row",
                                children: [
                                  p.jsx("input", {
                                    id: "jf-zip",
                                    className: "jf-input",
                                    inputMode: "numeric",
                                    autoComplete: "postal-code",
                                    maxLength: 10,
                                    value: y,
                                    onChange: (x) => w(x.target.value),
                                    placeholder: "e.g. 78712",
                                    disabled: !o,
                                  }),
                                  p.jsx("button", {
                                    type: "submit",
                                    className: "btn btn-primary",
                                    disabled: !o,
                                    children: "Go",
                                  }),
                                ],
                              }),
                              _
                                ? p.jsx("p", {
                                    className: "jf-error",
                                    role: "alert",
                                    children: _,
                                  })
                                : $
                                  ? p.jsxs("p", {
                                      className: "jf-hint jf-note",
                                      role: "status",
                                      children: [
                                        $,
                                        " Now at ",
                                        p.jsx("strong", { children: Rt(f) }),
                                        " (",
                                        f == null ? void 0 : f.zip,
                                        ").",
                                      ],
                                    })
                                  : p.jsxs("p", {
                                      className: "jf-hint",
                                      children: [
                                        f &&
                                          p.jsxs(p.Fragment, {
                                            children: [
                                              f.picked ? "Near " : "At ",
                                              p.jsx("strong", {
                                                children: Rt(f),
                                              }),
                                              f.zip ? ` (${f.zip})` : "",
                                              ". ",
                                            ],
                                          }),
                                        "Or click anywhere on the map.",
                                      ],
                                    }),
                            ],
                          }),
                          p.jsx(It, {
                            id: "jf-radius",
                            label: "Radius",
                            value: S,
                            min: Ss,
                            max: Ms,
                            step: 5,
                            onChange: T,
                            onRelease: () => vt((x) => x + 1),
                            display: `${S} miles`,
                          }),
                          p.jsx("div", {
                            className: "jf-presets",
                            role: "group",
                            "aria-label": "Radius presets",
                            children: Es.map((x) =>
                              p.jsxs(
                                "button",
                                {
                                  type: "button",
                                  "aria-pressed": S === x,
                                  onClick: () => f4(x),
                                  children: [x, " mi"],
                                },
                                x,
                              ),
                            ),
                          }),
                          p.jsx(Dt, {
                            checked: P,
                            onChange: L,
                            hint: "Uses each judge's own answer for how far they will drive.",
                            children: "Only judges willing to drive this far",
                          }),
                        ],
                      })
                    : p.jsx("p", {
                        className: "jf-hint",
                        children:
                          "Distance doesn't matter for an online tournament. This shows judges who said they can judge online.",
                      }),
                ],
              }),
              p.jsxs("section", {
                className: "card",
                children: [
                  p.jsxs("div", {
                    className: "jf-card-head",
                    children: [
                      p.jsx("h2", {
                        className: "card-heading",
                        children: "Events",
                      }),
                      R.size > 0 &&
                        p.jsx("button", {
                          type: "button",
                          className: "link-button",
                          onClick: () => F(new Set()),
                          children: "Clear",
                        }),
                    ],
                  }),
                  p.jsx("div", {
                    className: "jf-chips",
                    role: "group",
                    "aria-label": "Events",
                    children: D1.map((x) =>
                      p.jsxs(
                        "button",
                        {
                          type: "button",
                          "aria-pressed": R.has(x.key),
                          onClick: () => h4(x.key),
                          children: [
                            x.label,
                            p.jsx("span", {
                              className: "jf-count",
                              children: t4[x.key],
                            }),
                          ],
                        },
                        x.key,
                      ),
                    ),
                  }),
                  p.jsxs("div", {
                    className: "jf-match",
                    children: [
                      p.jsx("span", { children: "A judge must cover" }),
                      p.jsx(_t, {
                        label: "Event matching",
                        options: [
                          { key: "any", label: "Any" },
                          { key: "all", label: "All" },
                        ],
                        value: B ? "all" : "any",
                        onChange: (x) => I(x === "all"),
                      }),
                    ],
                  }),
                  p.jsx("p", {
                    className: "jf-hint",
                    children:
                      "The numbers show how many judges in range cover each event. With none selected, every event counts.",
                  }),
                ],
              }),
              p.jsx("button", {
                type: "button",
                className: "btn jf-reset",
                onClick: d4,
                children: "Reset filters",
              }),
            ],
          }),
          p.jsxs("div", {
            className: "jf-main-col",
            children: [
              p.jsxs("section", {
                className: "card jf-map-card",
                "aria-label": "Map",
                children: [
                  c
                    ? p.jsxs("div", {
                        className: "jf-map-msg",
                        children: [
                          p.jsxs("p", {
                            children: ["Could not load the map data: ", c, "."],
                          }),
                          p.jsx("button", {
                            type: "button",
                            className: "btn",
                            onClick: J3,
                            children: "Try again",
                          }),
                        ],
                      })
                    : o
                      ? p.jsx(xs, {
                          places: n4,
                          center: f,
                          radius: S,
                          showCircle: l === "inperson",
                          cities: Q3,
                          onPick: u4,
                          hoverZip: Cn,
                          onHoverZip: Pn,
                          fitKey: Z3,
                          fitAllKey: G3,
                        })
                      : p.jsx("div", {
                          className: "jf-map-msg",
                          children: p.jsx("p", {
                            children: "Loading the map…",
                          }),
                        }),
                  p.jsxs("p", {
                    className: "jf-hint jf-map-hint",
                    children: [
                      "Scroll or pinch to zoom and drag to pan",
                      l === "inperson"
                        ? ". Click the map to move the tournament"
                        : "",
                      ". Distances are straight lines between zip code centers, so driving distances usually run 20 to 30% longer.",
                    ],
                  }),
                ],
              }),
              p.jsxs("section", {
                className: "card jf-experience",
                children: [
                  p.jsx("h2", {
                    className: "card-heading",
                    children: "Experience",
                  }),
                  p.jsxs("div", {
                    className: "jf-experience-row",
                    children: [
                      p.jsx(It, {
                        id: "jf-years",
                        label: "Years judging",
                        value: X,
                        min: 0,
                        max: 30,
                        step: 1,
                        onChange: H,
                        display: X ? `${X}+ years` : "Any",
                      }),
                      p.jsx(It, {
                        id: "jf-out",
                        label: "Out of high school",
                        value: m,
                        min: 0,
                        max: 10,
                        step: 1,
                        onChange: v,
                        display: m ? `${m}+ years` : "Any",
                      }),
                      p.jsx(Dt, {
                        checked: g,
                        onChange: b,
                        hint: "For answers like “a lot” or “long ago”.",
                        children: "Keep judges with unclear answers",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      p.jsxs("section", {
        className: "card jf-results",
        "aria-label": "Results",
        children: [
          p.jsxs("div", {
            className: "jf-results-head",
            children: [
              p.jsxs("p", {
                className: "jf-summary",
                children: [
                  p.jsx("span", {
                    className: "jf-summary-num",
                    children: r1.length,
                  }),
                  " ",
                  v4,
                ],
              }),
              p.jsx(_t, {
                label: "Table view",
                options: [
                  { key: "list", label: "Your list" },
                  { key: "all", label: `Everyone (${A1.length})` },
                ],
                value: O,
                onChange: U,
              }),
            ],
          }),
          p.jsxs("div", {
            className: "jf-export-grid",
            children: [
              p.jsxs("div", {
                className: "jf-export-box",
                children: [
                  p.jsx("h3", { children: "Email the selected judges" }),
                  p.jsxs("div", {
                    className: "jf-inline",
                    children: [
                      p.jsx("label", {
                        htmlFor: "jf-email-source",
                        children: "Addresses",
                      }),
                      p.jsxs("select", {
                        id: "jf-email-source",
                        value: q,
                        onChange: (x) => J(x.target.value),
                        children: [
                          p.jsx("option", {
                            value: "email",
                            children: "Email address",
                          }),
                          p.jsx("option", {
                            value: "tabroom",
                            children: "Tabroom email",
                          }),
                          p.jsx("option", {
                            value: "both",
                            children: "Both, without repeats",
                          }),
                        ],
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "jf-inline",
                    children: [
                      p.jsx("label", {
                        htmlFor: "jf-subject",
                        children: "Subject",
                      }),
                      p.jsx("input", {
                        id: "jf-subject",
                        className: "jf-input",
                        value: a1,
                        onChange: (x) => e1(x.target.value),
                      }),
                    ],
                  }),
                  p.jsxs("div", {
                    className: "jf-btn-row",
                    children: [
                      p.jsxs("button", {
                        type: "button",
                        className: "btn btn-primary",
                        onClick: l4,
                        disabled: !x1.list.length,
                        children: [
                          "Copy ",
                          O1(x1.list.length, "address", "addresses"),
                        ],
                      }),
                      On || !x1.list.length
                        ? p.jsx("button", {
                            type: "button",
                            className: "btn",
                            disabled: !0,
                            children: "Open email draft",
                          })
                        : p.jsx("a", {
                            className: "btn",
                            href: Fn,
                            children: "Open email draft",
                          }),
                    ],
                  }),
                  p.jsxs("p", {
                    className: "jf-hint",
                    children: [
                      On
                        ? "Too many addresses for an email link. Copy them and paste into Bcc."
                        : "The draft puts everyone in Bcc, so judges don’t see each other’s addresses.",
                      x1.invalid > 0 &&
                        ` ${O1(x1.invalid, "address", "addresses")} looked invalid and ${x1.invalid === 1 ? "was" : "were"} left out.`,
                    ],
                  }),
                ],
              }),
              p.jsxs("div", {
                className: "jf-export-box",
                children: [
                  p.jsx("h3", { children: "Download" }),
                  p.jsxs("div", {
                    className: "jf-btn-row",
                    children: [
                      p.jsx("button", {
                        type: "button",
                        className: "btn btn-primary",
                        onClick: o4,
                        disabled: !v1.length,
                        children: "Shortened list (.csv)",
                      }),
                      p.jsx("button", {
                        type: "button",
                        className: "btn",
                        onClick: a4,
                        disabled: !v1.length,
                        children: "Contacts for mail merge",
                      }),
                    ],
                  }),
                  p.jsx(Dt, {
                    checked: i1,
                    onChange: u2,
                    children: "Add a distance column to the shortened list",
                  }),
                  p.jsx("p", {
                    className: "jf-hint",
                    children:
                      "The shortened list keeps every original column, in the original order. The contact list is sorted by distance and works with mail merge tools and contact import in Gmail or Outlook.",
                  }),
                ],
              }),
            ],
          }),
          p.jsxs("div", {
            className: "jf-table-bar",
            children: [
              p.jsxs("span", {
                children: [
                  p.jsx("strong", { children: v1.length }),
                  " of ",
                  r1.length,
                  " selected",
                  r1.length > 0 &&
                    p.jsxs(p.Fragment, {
                      children: [
                        " · ",
                        p.jsx("button", {
                          type: "button",
                          className: "link-button",
                          onClick: () => k(new Set()),
                          children: "Select all",
                        }),
                        " · ",
                        p.jsx("button", {
                          type: "button",
                          className: "link-button",
                          onClick: () => k(new Set(r1.map((x) => x.judge.id))),
                          children: "Select none",
                        }),
                      ],
                    }),
                ],
              }),
              p.jsx("span", {
                className: "jf-notice",
                role: "status",
                "aria-live": "polite",
                children: K3,
              }),
            ],
          }),
          p.jsx(js, {
            rows: i4,
            sort: z,
            onSort: r4,
            excluded: E,
            onToggle: p4,
            hoverZip: Cn,
            onHoverZip: Pn,
            onlineMode: l === "online",
          }),
          l === "inperson" &&
            A2.length > 0 &&
            p.jsxs("p", {
              className: "jf-hint jf-unplaced",
              children: [
                A2.length === 1
                  ? "1 judge isn’t"
                  : `${A2.length} judges aren’t`,
                " on the map because the zip code is missing or unknown:",
                " ",
                A2.map((x) => `${x.name} (${x.zipRaw || "blank"})`).join(", "),
                ". They still appear when the tournament is online.",
              ],
            }),
        ],
      }),
      p.jsx("p", {
        className: "jf-foot",
        children:
          "Map boundaries: US Census Bureau (us-atlas). Zip code centers: US Census ZIP Code Tabulation Areas (us-zips) and the zipcodes package by Dav Glass.",
      }),
    ],
  });
}
const Fe = "./data/zip-centroids.txt";
async function Oe(t) {
  try {
    return { data: await as(t) };
  } catch (n) {
    return {
      error: n instanceof u1 ? n.message : "That file couldn't be read.",
    };
  }
}
const Ts = [
  {
    icon: "map",
    title: "See everyone on a map",
    text: "Every judge plotted from their zip code, with a circle around your tournament.",
  },
  {
    icon: "filter",
    title: "Narrow it down",
    text: "Set the distance, pick the events you need, and filter by experience.",
  },
  {
    icon: "mail",
    title: "Reach them fast",
    text: "Copy every address for Bcc, open an email draft, or download a shortened list.",
  },
];
function Lt({ name: t }) {
  const n = {
    map: "M9 4 3 6.5v13L9 17l6 2.5 6-2.5v-13L15 6.5 9 4Zm0 0v13m6-10.5v13",
    filter: "M4 5h16l-6.5 7.5V18l-3 1.5v-7L4 5Z",
    mail: "M3.5 6.5h17v11h-17v-11Zm0 0 8.5 6.5 8.5-6.5",
    upload: "M12 16V5m0 0-4.5 4.5M12 5l4.5 4.5M5 15v3.5h14V15",
    lock: "M7 11V8a5 5 0 0 1 10 0v3M5.5 11h13v9h-13v-9Z",
  };
  return p.jsx("svg", {
    className: "jf-icon",
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    children: p.jsx("path", { d: n[t] }),
  });
}
// Sign-up card for judges (Debate page). The link is the respondent view of the Google Form.
const JUDGE_SIGNUP_URL =
  "https://docs.google.com/forms/d/1LRmtRSVam8yD2vMu3QEffmcp43ZuXtdpbJc-ae_HzJs/viewform";
function JudgeSignupCard() {
  return p.jsxs("section", {
    className: "card judge-signup",
    children: [
      p.jsx("h2", { children: "Judge sign-up" }),
      p.jsx("p", {
        children:
          "Want to judge our tournaments? Sign up on the judge form. It opens in a new tab.",
      }),
      p.jsx("a", {
        className: "btn btn-primary btn-large",
        href: JUDGE_SIGNUP_URL,
        target: "_blank",
        rel: "noopener noreferrer",
        children: "Sign up as a judge",
      }),
      p.jsx("p", { className: "judge-signup-url", children: JUDGE_SIGNUP_URL }),
    ],
  });
}
function Rs() {
  const [t, n] = A.useState(null),
    [e, i] = A.useState(0),
    [r, s] = A.useState(""),
    [o, a] = A.useState(!1),
    [c, u] = A.useState(!1),
    l = A.useRef(null),
    h = A.useRef(null);
  A.useEffect(() => {
    ((h.current = Re(Fe)), h.current.catch(() => {}));
  }, []);
  const f = (w) => {
      (n(w), i((_) => _ + 1));
    },
    d = async (w) => {
      if (!w) return;
      (a(!0), s(""));
      const _ = await Oe(w);
      (a(!1), _.data ? f(_.data) : s(_.error));
    },
    y = () => ((h.current = Re(Fe)), h.current.catch(() => {}), h.current);
  return p.jsxs(p.Fragment, {
    children: [
      p.jsx("header", {
        className: "page-head",
        children: p.jsxs("div", {
          children: [
            p.jsx("h1", { children: "Debate" }),
            p.jsx("p", {
              className: "lede",
              children:
                "Find debate judges near a tournament, narrow them down by event and experience, and email the ones you need.",
            }),
          ],
        }),
      }),
      t ? p.jsx(JudgeSignupCard, {}) : null,
      t
        ? p.jsx(
            zs,
            {
              data: t,
              zipTable: h.current,
              retryZipTable: y,
              checkFile: Oe,
              onReplace: f,
              onClose: () => n(null),
            },
            e,
          )
        : p.jsxs("section", {
            className: "card jf-upload",
            children: [
              p.jsxs("div", {
                className: c ? "jf-drop over" : "jf-drop",
                onDragOver: (w) => {
                  (w.preventDefault(), u(!0));
                },
                onDragLeave: (w) => {
                  w.currentTarget.contains(w.relatedTarget) || u(!1);
                },
                onDrop: (w) => {
                  var _;
                  (w.preventDefault(),
                    u(!1),
                    d((_ = w.dataTransfer.files) == null ? void 0 : _[0]));
                },
                children: [
                  p.jsx("div", {
                    className: "jf-drop-badge",
                    children: p.jsx(Lt, { name: "upload" }),
                  }),
                  p.jsx("h2", { children: "Upload your judge list" }),
                  p.jsx("p", {
                    children:
                      "Drop the CSV file here, or choose it from your computer.",
                  }),
                  p.jsx("button", {
                    type: "button",
                    className: "btn btn-primary",
                    onClick: () => {
                      var w;
                      return (w = l.current) == null ? void 0 : w.click();
                    },
                    disabled: o,
                    children: o ? "Checking…" : "Choose CSV file",
                  }),
                  p.jsx("input", {
                    ref: l,
                    type: "file",
                    accept: ".csv,text/csv",
                    hidden: !0,
                    onChange: (w) => {
                      var j;
                      const _ = (j = w.target.files) == null ? void 0 : j[0];
                      ((w.target.value = ""), d(_));
                    },
                  }),
                  p.jsx("p", {
                    className: "jf-upload-msg",
                    role: "status",
                    "aria-live": "polite",
                    children: r,
                  }),
                ],
              }),
              p.jsxs("div", {
                className: "jf-upload-side",
                children: [
                  p.jsx(JudgeSignupCard, {}),
                  p.jsx("ul", {
                    className: "jf-features",
                    children: Ts.map((w) =>
                      p.jsxs(
                        "li",
                        {
                          children: [
                            p.jsx("span", {
                              className: "jf-feature-icon",
                              children: p.jsx(Lt, { name: w.icon }),
                            }),
                            p.jsxs("span", {
                              children: [
                                p.jsx("strong", { children: w.title }),
                                w.text,
                              ],
                            }),
                          ],
                        },
                        w.title,
                      ),
                    ),
                  }),
                  p.jsxs("p", {
                    className: "jf-private",
                    children: [
                      p.jsx(Lt, { name: "lock" }),
                      " The file is read in your browser and never uploaded anywhere.",
                    ],
                  }),
                ],
              }),
            ],
          }),
    ],
  });
}
export { Rs as default };
