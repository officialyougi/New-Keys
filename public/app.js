"use strict";
(() => {
  // node_modules/preact/dist/preact.mjs
  var n, t, r, i, f, u, o, e, l, c, a, s, h = /* @__PURE__ */ Symbol.for("pv"), p = {}, y = [], v = /^m(i|n|o|s|text|space)$/, w = Array.isArray, d = y.slice, _ = Object.assign;
  function g(n2) {
    n2 && n2.parentNode && n2.remove();
  }
  function k(n2, t3, r3) {
    var i3, f3, u3, o3 = {}, e3 = arguments.length;
    for (u3 in t3) u3 == "key" ? i3 = t3[u3] : u3 == "ref" && typeof n2 != "function" ? f3 = t3[u3] : o3[u3] = t3[u3];
    return e3 > 2 && (o3.children = e3 > 3 ? d.call(arguments, 2) : r3), m(n2, o3, i3, f3, null);
  }
  function m(r3, i3, f3, u3, o3) {
    var e3 = { type: r3, props: i3, key: f3, ref: u3, __k: null, __: null, __b: 0, __e: null, __c: null, constructor: h, __v: o3 || ++t, __i: -1, __u: 0 };
    return !o3 && n.vnode && n.vnode(e3), e3;
  }
  function $(n2) {
    return n2.children;
  }
  function x(n2, t3) {
    this.props = n2, this.context = t3, this.__g = 0;
  }
  function S(n2, t3) {
    if (t3 != null) {
      for (var r3; t3 < n2.__k.length; t3++) if ((r3 = n2.__k[t3]) && r3.__e) return r3.__e;
      if (typeof n2.type != "function" || n2.props.__P) return null;
    }
    return n2.__ && S(n2.__, n2.__i + 1);
  }
  function C(t3) {
    (8 & t3.__g || (t3.__g |= 8, i.push(t3), u++)) && f == n.debounceRendering || ((f = n.debounceRendering) || queueMicrotask)(j);
  }
  function j() {
    try {
      for (var t3, r3, e3, l3, c3, a3, s3, p3 = 1; i.length; ) if (n.__k && n.__k(), i.length > p3 && i.sort(o), t3 = i.shift(), p3 = i.length, t3 && 8 & t3.__g && (c3 = t3.__P) && (l3 = (r3 = t3.__v).__e, a3 = [], s3 = [], (e3 = _({ constructor: h }, r3)).__v = r3.__v + 1, n.vnode && n.vnode(e3), N(c3, e3, r3, t3.__n, c3.namespaceURI, 32 & r3.__u ? [l3] : null, a3, l3 || S(r3), 32 & r3.__u, s3), e3.__v = r3.__v, e3.__.__k[e3.__i] = e3, B(a3, e3, s3), r3.__ = r3.__e = null, e3.__e != l3)) for (; (e3 = e3.__) && e3.__c && !e3.props.__P; ) e3.__e = null, e3.__k.some(function(n2) {
        return n2 && (e3.__e = n2.__e);
      });
    } finally {
      (u = i.length) && (f || queueMicrotask)(j);
    }
  }
  function L(n2, t3, r3, i3, f3, u3, o3, e3, l3, c3, a3) {
    var s3, h3, v3, d3, _3, g3, k3, b = i3.__k || y;
    for (w(t3) || (t3 = [t3]), l3 = H(r3, t3, b, l3, g3 = t3.length), s3 = 0; s3 < g3; s3++) (v3 = r3.__k[s3]) != null && (h3 = ~v3.__i && b[v3.__i] || p, v3.__i = s3, k3 = N(n2, v3, h3, f3, u3, o3, e3, l3, c3, a3), d3 = v3.__e, (h3.ref != v3.ref || 8 & h3.__u) && (h3.ref && E(h3.ref, null, v3, h3), v3.ref && a3.push(v3.ref, v3.__c || d3, v3)), _3 = _3 || d3, !(4 & v3.__u) || v3.__v && l3 && l3 == h3.__e && typeof v3.type == "function" ? typeof v3.type == "function" && k3 !== void 0 ? l3 = k3 : d3 && (l3 = d3.nextSibling) : l3 = I(v3, l3, n2, !h3.__v), h3.__ && (h3.__ = h3.__e = null), v3.__u &= -21);
    return r3.__e = _3, l3;
  }
  function H(n2, t3, r3, i3, f3) {
    var u3, o3, e3, l3, c3, a3, s3, p3, y3, v3 = r3.length, d3 = v3, _3 = 0, g3 = 0, k3 = n2.__k = Array(f3);
    for (u3 = 0; u3 < f3; u3++) (o3 = t3[u3]) != null && typeof o3 != "boolean" && typeof o3 != "function" ? (typeof o3 != "object" || o3.constructor === String ? o3 = k3[u3] = m(null, o3) : w(o3) ? o3 = k3[u3] = m($, { children: o3 }) : o3.constructor === h && o3.__b ? o3 = k3[u3] = m(o3.type, o3.props, o3.key, o3.ref, o3.__v) : k3[u3] = o3, l3 = u3 + _3, o3.__ = n2, o3.__b = n2.__b + 1, e3 = null, ~(c3 = o3.__i = A(o3, r3, l3, d3)) && (d3--, (e3 = r3[c3]) && (e3.__u |= 2)), e3 && e3.__v ? (o3.__u |= 16, c3 == l3 - 1 ? _3-- : c3 == l3 + 1 ? _3++ : c3 != l3 && (c3 > l3 ? _3-- : _3++, g3 = 1)) : (~c3 || (f3 > v3 ? _3-- : f3 < v3 && _3++), typeof o3.type != "function" && (o3.__u |= 4))) : k3[u3] = null;
    if (g3) {
      for (a3 = [], s3 = [], u3 = 0; u3 < f3; u3++) if ((o3 = k3[u3]) && 16 & o3.__u) {
        for (_3 = 0, p3 = a3.length; _3 < p3; ) a3[y3 = _3 + p3 >> 1] < o3.__i ? _3 = y3 + 1 : p3 = y3;
        a3[_3] = o3.__i, s3[u3] = _3 + 1;
      }
      for (_3 = a3.length; u3--; ) s3[u3] && (s3[u3] == _3 ? _3-- : k3[u3].__u |= 4);
    }
    if (d3) for (u3 = 0; u3 < v3; u3++) !(e3 = r3[u3]) || 2 & e3.__u || (e3.__e == i3 && (i3 = S(e3)), F(e3, e3));
    return i3;
  }
  function I(n2, t3, r3, i3) {
    var f3, u3, o3, e3, l3;
    if (typeof n2.type == "function") {
      if (n2.props.__P) return t3;
      if (f3 = n2.__k) for (u3 = 0; u3 < f3.length; u3++) (o3 = f3[u3]) && (o3.__ = n2, t3 = I(o3, t3, r3, !1));
      return t3;
    }
    for (t3 && !t3.parentNode && (t3 = S(n2)) && !t3.parentNode && (t3 = null), e3 = n2.__e, l3 = t3; l3 && l3.nodeType == 8; ) l3 = l3.nextSibling;
    for (e3 != l3 && (!i3 && r3.moveBefore && e3.parentNode ? r3.moveBefore(e3, t3) : r3.insertBefore(e3, t3 || null)), t3 = e3; (t3 = t3 && t3.nextSibling) && t3.nodeType == 8 && !t3.data.startsWith("$s"); ) ;
    return t3;
  }
  function A(n2, t3, r3, i3) {
    var f3, u3 = n2.key, o3 = n2.type, e3 = t3[r3], l3 = e3 && !(2 & e3.__u);
    if (e3 === null && u3 == null || l3 && u3 == e3.key && o3 == e3.type) return r3;
    if (i3 > (l3 ? 1 : 0)) {
      for (f3 = r3 - 1; f3 >= 0; f3--) if ((e3 = t3[f3]) && !(2 & e3.__u) && u3 == e3.key && o3 == e3.type) return f3;
      for (f3 = r3 + 1; f3 < t3.length; f3++) if ((e3 = t3[f3]) && !(2 & e3.__u) && u3 == e3.key && o3 == e3.type) return f3;
    }
    return -1;
  }
  function O(n2, t3, r3) {
    r3 == null && (r3 = ""), t3[0] == "-" ? n2.setProperty(t3, r3) : n2[t3] = r3;
  }
  function P(n2, t3, r3, i3, f3) {
    var u3, o3;
    if (t3 == "style") if (typeof r3 == "string") n2.style.cssText = r3;
    else {
      if (typeof i3 == "string" && (n2.style.cssText = i3 = ""), i3) for (t3 in i3) r3 && t3 in r3 || O(n2.style, t3);
      if (r3) for (t3 in r3) i3 && r3[t3] === i3[t3] || O(n2.style, t3, r3[t3]);
    }
    else if (t3[0] == "o" && t3[1] == "n") typeof r3 != "function" && (r3 = null), (n2.__e || (n2.__e = {}))[t3] = r3, r3 && typeof i3 == "function" || (o3 = a[t3] || (a[t3] = T(t3)), (n2.__a || (n2.__a = {}))[t3] = c, u3 = t3 != (t3 = t3.replace(l, "$1")), (t3 = t3.slice(2))[0] < "a" && (t3 = t3.toLowerCase()), r3 ? n2.addEventListener(t3, o3, u3) : n2.removeEventListener(t3, o3, u3));
    else {
      if (f3 == "http://www.w3.org/2000/svg") t3 = t3.replace(/xlink(H|:h)/, "h").replace(/sName$/, "s");
      else if (t3 != "width" && t3 != "height" && t3 != "href" && t3 != "list" && t3 != "form" && t3 != "tabIndex" && t3 != "download" && t3 != "rowSpan" && t3 != "colSpan" && t3 != "role" && t3 != "popover" && t3 in n2) try {
        return void (n2[t3] = r3 ?? "");
      } catch {
      }
      if (typeof r3 == "function") return;
      r3 == null || r3 === !1 && t3[4] != "-" ? n2.removeAttribute(t3) : n2.setAttribute(t3, t3 == "popover" && r3 == 1 ? "" : r3);
    }
  }
  function T(t3) {
    return function(r3) {
      var i3 = this.__e;
      if (i3) {
        if (i3 = i3[t3], r3[e] == null) r3[e] = c++;
        else if (r3[e] < this.__a[t3]) return;
        return i3(n.event ? n.event(r3) : r3);
      }
    };
  }
  function N(t3, r3, i3, f3, u3, o3, e3, l3, c3, a3) {
    var s3, p3, v3, w2, d3, k3, b, m3, M, C3, j2, H2, I3, q2, A4, O3, P4, T2, N4 = r3.type;
    if (r3.constructor !== h) return null;
    128 & i3.__u && (c3 = 32 & i3.__u, s3 = i3.__c.__z) && (r3.__u |= c3, p3 = o3 = [], s3.nodeType == 8 ? l3 = V(s3, o3) : o3.push(s3), l3 = o3[0] || l3), (s3 = n.__b) && s3(r3);
    n: if (typeof N4 == "function") {
      v3 = e3.length;
      try {
        if (m3 = r3.props, M = (s3 = N4.prototype) && s3.render, C3 = (s3 = N4.contextType) && f3[s3.__c], j2 = s3 ? C3 ? C3.props.value : s3.__ : f3, (w2 = i3.__c) ? (r3.__c = w2, 2 & w2.__g && (w2.__g |= 1)) : (M ? r3.__c = w2 = new N4(m3, j2) : (r3.__c = w2 = new x(m3, j2), w2.constructor = N4, w2.render = G), C3 && C3.sub(w2), w2.state || (w2.state = {}), w2.__n = f3, w2.__g |= 8, w2.__h = [], w2.__k = []), M && (w2.__s || (w2.__s = w2.state), N4.getDerivedStateFromProps && (w2.__s == w2.state && (w2.__s = _({}, w2.__s)), _(w2.__s, N4.getDerivedStateFromProps(m3, w2.__s)))), d3 = w2.props, k3 = w2.state, w2.__v = r3, i3.__c) {
          if (m3 !== d3 && M && !N4.getDerivedStateFromProps && w2.componentWillReceiveProps && w2.componentWillReceiveProps(m3, j2), r3.__v == i3.__v && !(8 & w2.__g) || !(4 & w2.__g) && w2.shouldComponentUpdate && w2.shouldComponentUpdate(m3, w2.__s, j2) === !1) {
            r3.__v != i3.__v && (w2.props = m3, w2.state = w2.__s, w2.__g &= -9), r3.__e = i3.__e, r3.__k = i3.__k, r3.__k.some(function(n2) {
              n2 && (n2.__ = r3);
            }), y.push.apply(w2.__h, w2.__k), w2.__k = [], w2.__h.length && e3.push(w2), l3 = S(i3);
            break n;
          }
          w2.componentWillUpdate && w2.componentWillUpdate(m3, w2.__s, j2), M && w2.componentDidUpdate && w2.__h.push(function() {
            w2.componentDidUpdate(d3, k3, b);
          });
        } else M && !N4.getDerivedStateFromProps && w2.componentWillMount && w2.componentWillMount(), M && w2.componentDidMount && w2.__h.push(w2.componentDidMount);
        w2.context = j2, w2.props = m3, w2.__P = t3, w2.__g &= -5, H2 = n.__r, I3 = M ? 1 : 25;
        do
          w2.__g &= -9, H2 && H2(r3), s3 = w2.render(w2.props, w2.state = w2.__s, w2.context);
        while (8 & w2.__g && --I3);
        M && (y.push.apply(w2.__h, w2.__k), w2.__k = []), w2.state = w2.__s, w2.getChildContext && (f3 = _({}, f3, w2.getChildContext())), M && i3.__c && w2.getSnapshotBeforeUpdate && (b = w2.getSnapshotBeforeUpdate(d3, k3)), q2 = s3 && s3.type === $ && s3.key == null ? s3.props.children : s3, m3.__P && (s3 = l3, u3 = (t3 = m3.__P).namespaceURI, c3 = o3 = null, i3.props && i3.props.__P != t3 && (i3.__k.some(function(n2) {
          n2 && F(n2, n2);
        }), i3.__k = null), l3 = i3.__k && S(i3, 0)), l3 = L(t3, q2, r3, i3, f3, u3, o3, e3, l3, c3, a3), m3.__P && (r3.__e = null, l3 = s3), r3.__u &= -161, p3 && p3.some(g), w2.__h.length && e3.push(w2), 1 & w2.__g && (w2.__g &= -4);
      } catch (t4) {
        if (e3.length = v3, r3.__v = null, c3 || o3) if (t4 && t4.then) {
          if (r3.__u |= 128 | c3, o3) {
            for (~(P4 = o3.indexOf(l3 || void 0)) || (P4 = o3.length); (T2 = o3[P4 - 1]) && T2.nodeType == 8; ) P4--;
            for (; P4 < o3.length; P4++) if (T2 = o3[P4]) if (o3[P4] = null, A4) {
              if (T2 == O3) break;
            } else {
              if (T2.nodeType != 8) break;
              T2.data.startsWith("$s") && (O3 = V(A4 = T2));
            }
          }
          if (!A4) {
            for (; l3 && l3.nodeType == 8 && l3.nextSibling; ) l3 = l3.nextSibling;
            A4 = l3;
          }
          (s3 = V(A4 = r3.__c.__z || (r3.__c.__z = A4))) ? (r3.__e = A4, l3 = s3) : r3.__e = l3, l3 = l3 && l3.nextSibling;
        } else o3 && o3.some(g);
        else r3.__e = i3.__e;
        r3.__k || (r3.__k = i3.__k || []), r3.__k.some(function(n2) {
          n2 && (n2.__ = r3);
        }), t4 && t4.then || z(r3), (s3 = i3.__c) && s3.__v != r3 && ((r3.__c = s3).__v = r3), n.__e(t4, r3, i3);
      }
    } else l3 = r3.__e = D(i3.__e, r3, i3, f3, u3, o3, e3, c3, a3, t3);
    return (s3 = n.diffed) && s3(r3), l3;
  }
  function V(n2, t3) {
    if (n2 && n2.nodeType == 8 && n2.data.startsWith("$s")) for (var r3 = 1; n2 = n2.nextSibling; ) {
      if (n2.nodeType == 8) {
        if (n2.data.startsWith("$s")) r3++;
        else if (n2.data.startsWith("/$s") && !--r3) return n2;
      }
      t3 && t3.push(n2);
    }
  }
  function z(n2) {
    n2 && (n2.__c && (n2.__c.__g |= 4), n2.__k && n2.__k.some(z));
  }
  function B(t3, r3, i3) {
    for (var f3 = 0; f3 < i3.length; ) E(i3[f3++], i3[f3++], i3[f3++]);
    n.__c && n.__c(r3, t3), t3.some(function(r4) {
      try {
        t3 = r4.__h, r4.__h = [], t3.some(function(n2) {
          n2.call(r4);
        });
      } catch (t4) {
        n.__e(t4, r4.__v);
      }
    });
  }
  function D(t3, r3, i3, f3, u3, o3, e3, l3, c3, a3) {
    var s3, h3, y3, w2, _3, k3, b, m3, M = i3.props || p, $2 = r3.props, x3 = r3.type;
    if (x3 == "svg" ? u3 = "http://www.w3.org/2000/svg" : x3 == "math" ? u3 = "http://www.w3.org/1998/Math/MathML" : u3 || (u3 = "http://www.w3.org/1999/xhtml"), o3) {
      for (s3 = 0; s3 < o3.length; s3++) if ((_3 = o3[s3]) && (x3 ? _3.localName == x3 : _3.nodeType == 3)) {
        t3 = _3, o3[s3] = null;
        break;
      }
    }
    if (!t3) {
      if (m3 = a3.ownerDocument || document, !x3) return m3.createTextNode($2);
      t3 = m3.createElementNS(u3, x3, $2.is ? $2 : a3), l3 && (n.__m && n.__m(r3, o3), l3 = !1), o3 = null;
    }
    if (x3) {
      if (a3 = x3 == "template" && t3.content || t3, o3 = x3 == "textarea" && $2.defaultValue != null ? null : o3 && d.call(a3.childNodes), !l3 && o3) for (M = {}, s3 = 0; s3 < t3.attributes.length; s3++) M[(_3 = t3.attributes[s3]).name] = _3.value;
      for (s3 in M) _3 = M[s3], s3 == "dangerouslySetInnerHTML" ? y3 = _3 : s3 == "children" || s3 in $2 || s3 == "value" && "defaultValue" in $2 || s3 == "checked" && "defaultChecked" in $2 || P(t3, s3, null, _3, u3);
      for (s3 in $2) _3 = $2[s3], s3 == "children" ? w2 = _3 : s3 == "dangerouslySetInnerHTML" ? h3 = _3 : s3 == "value" ? k3 = _3 : s3 == "checked" ? b = _3 : l3 && typeof _3 != "function" || M[s3] === _3 || P(t3, s3, _3, M[s3], u3);
      h3 ? (l3 || y3 && (h3.__html == y3.__html || h3.__html == t3.innerHTML) || (t3.innerHTML = h3.__html), r3.__k = []) : (y3 && (t3.textContent = ""), (x3 == "foreignObject" || u3 == "http://www.w3.org/1998/Math/MathML" && v.test(x3)) && (u3 = "http://www.w3.org/1999/xhtml"), L(a3, w2, r3, i3, f3, u3, o3, e3, o3 ? o3[0] : i3.__k && S(i3, 0), l3, c3), o3 && o3.some(g)), l3 && x3 != "textarea" || (s3 = "value", x3 == "progress" && k3 == null ? t3.removeAttribute(s3) : k3 == null || k3 === t3[s3] && (x3 != "progress" || k3) || P(t3, s3, k3, M[s3], u3), s3 = "checked", b != null && b != t3[s3] && P(t3, s3, b, M[s3], u3));
    } else M === $2 || l3 && t3.data == $2 || (t3.data = $2);
    return t3;
  }
  function E(t3, r3, i3, f3) {
    try {
      typeof t3 == "function" ? r3 ? r3.__x = t3(r3) || 1 : f3 && (f3 = f3.__c || f3.__e) && (r3 = f3.__x) && (f3.__x = null, typeof r3 == "function" ? r3() : t3(null)) : t3.current = r3;
    } catch (t4) {
      n.__e(t4, i3);
    }
  }
  function F(t3, r3, i3) {
    var f3, u3, o3, e3;
    if (n.unmount && n.unmount(t3), !(f3 = t3.ref) || f3.current && f3.current != t3.__e || E(f3, null, r3, t3), f3 = t3.__c) {
      if (f3.componentWillUnmount) try {
        f3.componentWillUnmount();
      } catch (t4) {
        n.__e(t4, r3);
      }
      f3.__P = f3.__n = null;
    }
    if (f3 = t3.__k) for (e3 = 0; e3 < f3.length; e3++) f3[e3] && F(f3[e3], r3, typeof t3.type != "function" || i3 && !t3.props.__P);
    i3 || ((f3 = t3.__c) && (f3 = f3.__z) && (u3 = V(f3, o3 = [])) && (f3 == t3.__e && o3.some(g), g(u3), g(f3)), g(t3.__e)), t3.__e = t3.__c = t3.__ = null;
  }
  function G(n2, t3, r3) {
    return this.constructor(n2, r3);
  }
  function J(t3, r3) {
    var i3, f3, u3, o3;
    n.__ && n.__(t3, r3), r3.nodeType == 9 && (r3 = r3.documentElement), f3 = (i3 = t3 && 32 & t3.__u) ? null : r3.__k, r3.__k = m($, { children: [t3] }), u3 = [], o3 = [], N(r3, r3.__k, f3 || p, p, r3.namespaceURI, f3 ? null : r3.firstChild ? d.call(r3.childNodes) : null, u3, f3 ? f3.__e : r3.firstChild, i3, o3), B(u3, r3.__k, o3), r3.__k.props.children = null;
  }
  n = { __e: function(n2, t3, r3, i3) {
    for (var f3, o3, e3; t3 = t3.__; ) if ((f3 = t3.__c) && (t3 = f3.__v) && !(1 & f3.__g)) {
      f3.__g |= 4;
      try {
        if ((e3 = (o3 = f3.constructor) && o3.getDerivedStateFromError) && f3.setState(o3.getDerivedStateFromError(n2)), f3.componentDidCatch && (f3.componentDidCatch(n2, i3 || {}), e3 = 1), e3 && 8 & f3.__g) return void (f3.__g |= 2);
      } catch (t4) {
        n2 = t4;
      }
    }
    throw u = 0, n2;
  } }, t = 0, r = function(n2) {
    return n2 != null && n2.constructor === h;
  }, x.prototype.setState = function(n2, t3) {
    var r3 = this.__s;
    r3 && r3 != this.state || (r3 = this.__s = _({}, this.state)), typeof n2 == "function" && (n2 = n2(_({}, r3), this.props)), n2 && (_(r3, n2), this.__v && (t3 && this.__k.push(t3), C(this)));
  }, x.prototype.forceUpdate = function(n2) {
    this.__v && (this.__g |= 4, n2 && this.__h.push(n2), C(this));
  }, x.prototype.render = $, i = [], u = 0, o = function(n2, t3) {
    return n2.__v.__b - t3.__v.__b;
  }, e = /* @__PURE__ */ Symbol(), l = /(PointerCapture)$|Capture$/i, c = 0, a = {}, s = 0;

  // src/logo.tsx
  var Logo = () => /* @__PURE__ */ k($, null, /* @__PURE__ */ k("svg", { class: "mark", viewBox: "14 0 172 200", "aria-hidden": "true" }, /* @__PURE__ */ k("path", { d: "M129 14h20v40h-20z", fill: "currentColor" }), /* @__PURE__ */ k("path", { d: "M52 62h96v56q0 8-8 8h-27v12h27v17h-27v12h19v17q0 0 0 0h-32q-13 0-13-13v-45H60q-8 0-8-8z", fill: "currentColor" }), /* @__PURE__ */ k("path", { d: "M100 8L168 66q4 6-3 6H35q-7 0-3-6z", fill: "#ff6a3d" }), /* @__PURE__ */ k("path", { d: "M84 84h32v26H84z", fill: "#ffd45c" }), /* @__PURE__ */ k("path", { d: "M100 84v26M84 97h32", stroke: "currentColor", "stroke-width": "5" })), "New Keys");

  // node_modules/preact/hooks/dist/hooks.mjs
  var t2, r2, u2, o2 = Object.is, i2 = 0, f2 = [], c2 = [], e2 = n, a2 = e2.__r, v2 = e2.diffed, l2 = e2.__c, h2 = e2.unmount;
  function m2(n2) {
    var u3 = t2++;
    e2.__h && e2.__h(r2, u3, i2 || n2), i2 = 0;
    var o3 = r2.__H || (r2.__H = { __: [], __h: [] });
    return o3.__[u3] || (o3.__[u3] = {});
  }
  function s2(n2) {
    return i2 = 1, p2(D2, n2);
  }
  function p2(n2, t3, u3) {
    var i3, f3 = m2(2);
    return f3.t = n2, f3.__c || (f3.__ = [u3 ? u3(t3) : D2(void 0, t3), function(n3) {
      var t4 = (f3.__N || f3.__)[0], r3 = f3.t(t4, n3);
      o2(t4, r3) || (f3.__N = [r3, f3.__[1]], f3.__c.setState({}));
    }], f3.__c = r2, r2.__f || (r2.__f = !0, r2.shouldComponentUpdate = (i3 = r2.shouldComponentUpdate, function(n3, t4, r3) {
      var u4 = this.__H;
      if (!u4) return !0;
      var f4 = !1, c3 = this.props != n3;
      if (u4.__.some(function(n4) {
        n4.__N && (f4 = !0, o2(n4.__[0], n4.__N[0]) || (c3 = !0));
      }), i3) {
        var e3 = i3.call(this, n3, t4, r3);
        return f4 ? e3 || c3 : e3;
      }
      return !f4 || c3;
    }))), f3.__;
  }
  function y2(n2, t3) {
    var u3 = m2(3);
    !e2.__s && C2(u3.__H, t3) && (u3.__P = !0, u3.__ = n2, u3.u = t3, r2.__H.__h.push(u3));
  }
  function d2(n2, t3) {
    var u3 = m2(4);
    !e2.__s && C2(u3.__H, t3) && (u3.__P = !1, u3.__ = n2, u3.u = t3, r2.__h.push(u3));
  }
  function _2(n2) {
    return i2 = 5, A2(function() {
      return { current: n2 };
    }, []);
  }
  function A2(n2, t3) {
    var r3 = m2(7);
    return C2(r3.__H, t3) && (r3.__ = n2(), r3.__H = t3), r3.__;
  }
  function x2(n2) {
    for (var t3, r3 = [], u3 = function() {
      try {
        z2(t3);
      } catch (u4) {
        n2 ? e2.__e(u4, { __: (t3 = t3.__P) && t3.__v }) : (t3.__c = function() {
          throw u4;
        }, r3.push(t3));
      }
    }; t3 = c2.shift(); ) u3();
    c2 = r3;
  }
  function O2() {
    var n2;
    do
      for (x2(1); n2 = f2.shift(); ) {
        var t3 = n2.__H;
        if (n2.__P && t3) try {
          t3.__h.some(z2), t3.__h.some(B2), t3.__h = [];
        } catch (r3) {
          t3.__h = [], e2.__e(r3, n2.__v);
        }
      }
    while (c2.length);
  }
  e2.__k = x2, e2.__r = function(n2) {
    a2 && a2(n2);
    var u3 = n2.__c, o3 = u3.__H;
    o3 && (r2 == u3 ? u3.__h = [] : (o3.__h.some(z2), o3.__h.some(B2)), o3.__h = [], o3.__.some(function(n3) {
      n3.__N && (n3.__ = n3.__N), n3.u = n3.__N = void 0;
    })), r2 = u3, t2 = 0;
  }, e2.diffed = function(n2) {
    v2 && v2(n2);
    var t3 = n2.__c;
    t3 && t3.__H && (t3.__H.__h.length && k2(f2.push(t3)), t3.__H.__.some(function(n3) {
      n3.u && (n3.__H = n3.u);
    })), r2 = null;
  }, e2.__c = function(n2, t3) {
    t3.some(function(n3) {
      try {
        n3.__h.some(z2), n3.__h = n3.__h.filter(function(n4) {
          return !n4.__ || B2(n4);
        });
      } catch (t4) {
        n3.__h = [function() {
          throw t4;
        }];
      }
    }), l2 && l2(n2, t3);
  }, e2.unmount = function(n2) {
    h2 && h2(n2);
    var t3, r3, u3 = n2.__c;
    u3 && u3.__H && (u3.__H.__.some(function(u4) {
      try {
        if (u4.__P && u4.__c) {
          if (r3 === void 0) {
            for (r3 = n2.__; r3 && (!r3.__c || !r3.__c.__P); ) r3 = r3.__;
            r3 = r3 && r3.__c;
          }
          u4.__P = r3, k2(c2.push(u4));
        } else z2(u4);
      } catch (n3) {
        t3 = n3;
      }
    }), u3.__H = void 0, t3 && e2.__e(t3, u3.__v));
  };
  var P2 = typeof requestAnimationFrame == "function";
  function g2(n2) {
    var t3 = function() {
      clearTimeout(r3), P2 && cancelAnimationFrame(u3), setTimeout(n2);
    }, r3 = setTimeout(t3, 35), u3 = P2 && requestAnimationFrame(t3);
  }
  function k2(n2) {
    n2 != 1 && u2 == e2.requestAnimationFrame || ((u2 = e2.requestAnimationFrame) || g2)(O2);
  }
  function z2(n2) {
    var t3 = n2.__c;
    typeof t3 == "function" && (n2.__c = void 0, t3());
  }
  function B2(n2) {
    n2.__c = n2.__();
  }
  function C2(n2, t3) {
    return !n2 || n2.length != t3.length || t3.some(function(t4, r3) {
      return !o2(t4, n2[r3]);
    });
  }
  function D2(n2, t3) {
    return typeof t3 == "function" ? t3(n2) : t3;
  }

  // src/art.tsx
  var ink = "#2a1233", Box = ({ x: x3 = 0, y: y3 = 0, s: s3 = 1 }) => /* @__PURE__ */ k("g", { transform: `translate(${x3} ${y3}) scale(${s3})` }, /* @__PURE__ */ k("path", { d: "M0 0h64v46H0z", fill: "#d99a54" }), /* @__PURE__ */ k("path", { d: "M0 0h64v12H0z", fill: "#c78540" }), /* @__PURE__ */ k("path", { d: "M27 0h10v46H27z", fill: "#f0c78e" })), Sofa = () => /* @__PURE__ */ k($, null, /* @__PURE__ */ k("path", { d: "M22 92V66q0-12 12-12h92q12 0 12 12v26z", fill: "#ff6a3d" }), /* @__PURE__ */ k("path", { d: "M12 82q0-9 9-9t9 9v14h100V82q0-9 9-9t9 9v34H12z", fill: "#e4502a" }), /* @__PURE__ */ k("path", { d: "M20 116h8v8h-8zM132 116h8v8h-8z", fill: ink }), /* @__PURE__ */ k("path", { d: "M176 124V62", stroke: ink, "stroke-width": "5" }), /* @__PURE__ */ k("path", { d: "M158 62l9-28h18l9 28z", fill: "#ffd45c" }), /* @__PURE__ */ k("path", { d: "M160 124h32", stroke: ink, "stroke-width": "6" })), Bed = () => /* @__PURE__ */ k($, null, /* @__PURE__ */ k("path", { d: "M18 124V56h10v68zM184 124V82h10v42z", fill: ink }), /* @__PURE__ */ k("path", { d: "M28 88h156v24H28z", fill: "#fff" }), /* @__PURE__ */ k("path", { d: "M78 84h106v28H78z", fill: "#3d6bff" }), /* @__PURE__ */ k("path", { d: "M34 74q0-8 8-8h24q8 0 8 8v14H34z", fill: "#ffd1dd" }), /* @__PURE__ */ k("path", { d: "M120 22h44v32h-44z", fill: "#fff" }), /* @__PURE__ */ k("path", { d: "M124 50l12-15 9 9 6-7 9 13z", fill: "#0f7a55" })), Stove = () => /* @__PURE__ */ k($, null, /* @__PURE__ */ k("path", { d: "M24 62h62v62H24z", fill: "#fff" }), /* @__PURE__ */ k("path", { d: "M32 82h46v30H32z", fill: ink }), /* @__PURE__ */ k("circle", { cx: "36", cy: "72", r: "4", fill: "#ff6a3d" }), /* @__PURE__ */ k("circle", { cx: "50", cy: "72", r: "4", fill: "#ff6a3d" }), /* @__PURE__ */ k("path", { d: "M38 62V48h34v14z", fill: "#0f7a55" }), /* @__PURE__ */ k("path", { d: "M72 53h14", stroke: "#0f7a55", "stroke-width": "5" }), /* @__PURE__ */ k("path", { d: "M118 82h76v8h-76z", fill: ink }), /* @__PURE__ */ k("path", { d: "M126 90v34M186 90v34", stroke: ink, "stroke-width": "6" }), /* @__PURE__ */ k("path", { d: "M146 82V62h20v20z", fill: "#3d6bff" }), /* @__PURE__ */ k("path", { d: "M156 62c-12-6-14-20-6-26 8 6 8 14 6 26zm0 0c10-4 16-14 12-22-8 2-12 12-12 22z", fill: "#0f7a55" })), Desk = () => /* @__PURE__ */ k($, null, /* @__PURE__ */ k("path", { d: "M20 78h110v9H20z", fill: ink }), /* @__PURE__ */ k("path", { d: "M28 87v37M122 87v37", stroke: ink, "stroke-width": "7" }), /* @__PURE__ */ k("path", { d: "M42 40h56v34H42z", fill: ink }), /* @__PURE__ */ k("path", { d: "M47 45h46v24H47z", fill: "#9fe3ff" }), /* @__PURE__ */ k("path", { d: "M148 28h46v96h-46z", fill: "#8c4a2f" }), /* @__PURE__ */ k("path", { d: "M153 34h36v22h-36zM153 62h36v22h-36zM153 90h36v28h-36z", fill: "#5c2c1a" }), /* @__PURE__ */ k("path", { d: "M156 36h7v20h-7zM165 40h6v16h-6zM173 36h9v20h-9zM157 66h8v18h-8zM168 64h6v20h-6z", fill: "#ffd45c" })), ROOMS = [["#ffd9a8", Bed], ["#c9b8ff", Desk], ["#ffb3c6", Sofa], ["#a9e8cf", Stove]], Roof = ({ fill = "#ff6a3d" }) => /* @__PURE__ */ k("svg", { class: "roof", viewBox: "0 0 520 150", "aria-hidden": "true" }, /* @__PURE__ */ k("path", { d: "M392 26h40v78h-40z", fill: "#7a2c4a" }), /* @__PURE__ */ k("path", { d: "M386 18h52v14h-52z", fill: ink }), /* @__PURE__ */ k("path", { d: "M260 6L516 146H4z", fill }), /* @__PURE__ */ k("circle", { cx: "260", cy: "92", r: "22", fill: ink }), /* @__PURE__ */ k("circle", { cx: "260", cy: "92", r: "15", fill: "#ffe28a" }), /* @__PURE__ */ k("path", { d: "M260 77v30M245 92h30", stroke: ink, "stroke-width": "4" })), Leaf = ({ side }) => /* @__PURE__ */ k("div", { class: "leaf " + side }, /* @__PURE__ */ k("svg", { viewBox: "0 0 230 330", "aria-hidden": "true" }, /* @__PURE__ */ k("path", { d: "M0 0h230v330H0z", fill: "#fff3f6" }), [36, 72, 108, 144, 180, 216, 252, 288, 324].map((y3) => /* @__PURE__ */ k("path", { d: `M0 ${y3}h230`, stroke: "#f3cdd8", "stroke-width": "2" })), /* @__PURE__ */ k("g", { transform: side === "l" ? "" : "matrix(-1 0 0 1 230 0)" }, /* @__PURE__ */ k(Win, { x: 48, y: 46 }), /* @__PURE__ */ k(Win, { x: 30, y: 196 }), /* @__PURE__ */ k("path", { d: "M166 178h64v152h-64z", fill: ink }), /* @__PURE__ */ k("path", { d: "M174 186h56v144h-56z", fill: "#0f7a55" }), /* @__PURE__ */ k("path", { d: "M184 200h46v44h-46zM184 256h46v58h-46z", fill: "#0b5f42" })), side === "l" && /* @__PURE__ */ k("circle", { cx: "218", cy: "262", r: "6", fill: "#ffd45c" }))), Win = ({ x: x3, y: y3 }) => /* @__PURE__ */ k("g", { transform: `translate(${x3} ${y3})` }, /* @__PURE__ */ k("path", { d: "M-8-8h112v96H-8z", fill: ink }), /* @__PURE__ */ k("path", { class: "glass", d: "M0 0h96v80H0z" }), /* @__PURE__ */ k("path", { d: "M48 0v80M0 40h96", stroke: ink, "stroke-width": "6" }), /* @__PURE__ */ k("path", { d: "M-14 88h124v12H-14z", fill: "#ff6a3d" }));
  function House({ tags, state }) {
    return /* @__PURE__ */ k("div", { class: "house " + state, "aria-hidden": "true" }, /* @__PURE__ */ k(Roof, null), /* @__PURE__ */ k("div", { class: "walls" }, /* @__PURE__ */ k("div", { class: "rooms" }, ROOMS.map(([bg, F2], i3) => {
      let t3 = tags[i3];
      return /* @__PURE__ */ k("div", { class: "room", style: { background: bg, "--i": i3 } }, /* @__PURE__ */ k("svg", { viewBox: "0 0 216 136", class: t3 ? "things" : "things none" }, /* @__PURE__ */ k("path", { d: "M0 124h216v12H0z", fill: "#2a1233", opacity: ".18" }), /* @__PURE__ */ k("g", { class: "stuff" }, t3 && /* @__PURE__ */ k(F2, null)), t3 && /* @__PURE__ */ k("g", { class: "crate" }, /* @__PURE__ */ k(Box, { x: 62, y: 62, s: 1.35 }))), t3 && /* @__PURE__ */ k("p", { class: "tag" }, /* @__PURE__ */ k("b", null, t3.value), " ", t3.name));
    })), /* @__PURE__ */ k(Leaf, { side: "l" }), /* @__PURE__ */ k(Leaf, { side: "r" })));
  }
  var Van = () => /* @__PURE__ */ k("svg", { class: "van", viewBox: "0 0 420 200", "aria-hidden": "true" }, /* @__PURE__ */ k("path", { d: "M10 20h262v138H10z", fill: "#ffd45c" }), /* @__PURE__ */ k("path", { d: "M272 58h72l54 52v48H272z", fill: "#0f7a55" }), /* @__PURE__ */ k("path", { d: "M288 72h50l38 38h-88z", fill: "#c9f1ff" }), /* @__PURE__ */ k("path", { d: "M10 146h388v18H10z", fill: ink }), /* @__PURE__ */ k("circle", { class: "wheel", cx: "84", cy: "164", r: "28", fill: ink }), /* @__PURE__ */ k("circle", { cx: "84", cy: "164", r: "11", fill: "#fff" }), /* @__PURE__ */ k("circle", { class: "wheel", cx: "322", cy: "164", r: "28", fill: ink }), /* @__PURE__ */ k("circle", { cx: "322", cy: "164", r: "11", fill: "#fff" }), /* @__PURE__ */ k("text", { x: "141", y: "100", "text-anchor": "middle", "font-family": "Sansita Swashed", "font-size": "52", fill: ink }, "New Keys")), Small = ({ lit }) => /* @__PURE__ */ k("svg", { viewBox: "0 0 120 130", "aria-hidden": "true" }, /* @__PURE__ */ k("path", { d: "M60 4l56 44H4z", fill: "#ff6a3d" }), /* @__PURE__ */ k("path", { d: "M12 48h96v78H12z", fill: "#fff3f6" }), /* @__PURE__ */ k("path", { d: "M48 80h24v46H48z", fill: "#0f7a55" }), /* @__PURE__ */ k("path", { d: "M20 62h22v20H20zM78 62h22v20H78z", fill: lit ? "#ffd45c" : ink }), /* @__PURE__ */ k("circle", { cx: "67", cy: "104", r: "2.5", fill: "#ffd45c" })), Hills = () => /* @__PURE__ */ k("svg", { class: "hills", viewBox: "0 0 1440 260", preserveAspectRatio: "none", "aria-hidden": "true" }, /* @__PURE__ */ k("path", { d: "M0 120Q240 10 520 96T1040 70t400 40v150H0z", fill: "#f08bb0" }), /* @__PURE__ */ k("path", { d: "M0 170q300-70 640-20t800-30v140H0z", fill: "#0f7a55" }));

  // node_modules/@noble/hashes/utils.js
  function isBytes(a3) {
    return a3 instanceof Uint8Array || ArrayBuffer.isView(a3) && a3.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a3 && a3.BYTES_PER_ELEMENT === 1;
  }
  var atitle = (title) => title ? `"${title}" ` : "";
  function anumber(n2, title = "") {
    if (typeof n2 != "number")
      throw new TypeError(atitle(title) + "expected number, got " + typeof n2);
    if (!Number.isSafeInteger(n2) || n2 < 0)
      throw new RangeError(atitle(title) + "expected integer >= 0, got " + n2);
    return n2;
  }
  function abool(value, title = "") {
    if (typeof value != "boolean")
      throw new TypeError(atitle(title) + "expected boolean, got type=" + typeof value);
    return value;
  }
  function abytes(value, length, title = "") {
    if (isBytes(value) && (length === void 0 || value.length === length))
      return value;
    length !== void 0 && anumber(length, "length");
    let bytes = isBytes(value), ofLen = length !== void 0 ? ` of length ${length}` : "", got = bytes ? `length=${value.length}` : `type=${typeof value}`, message = atitle(title) + "expected Uint8Array" + ofLen + ", got " + got;
    throw bytes ? new RangeError(message) : new TypeError(message);
  }
  function aexists(instance, checkFinished = !0) {
    if (checkFinished !== !0 && checkFinished !== !1)
      throw new TypeError('"checkFinished" expected boolean, got type=' + typeof checkFinished);
    if (instance.destroyed)
      throw new Error("hash was destroyed");
    if (checkFinished && instance.finished)
      throw new Error("digest() was already called");
  }
  function aoutput(out, instance) {
    abytes(out, void 0, "output");
    let min = instance.outputLen;
    if (!(out.length >= min))
      throw new RangeError('"output" expected length >= ' + min);
  }
  function _i32(arr) {
    return new Int32Array(arr.buffer, arr.byteOffset, Math.floor(arr.byteLength / 4));
  }
  function clean(...arrays) {
    for (let i3 = 0; i3 < arrays.length; i3++)
      arrays[i3].fill(0);
  }
  function createView(arr) {
    return new DataView(arr.buffer, arr.byteOffset, arr.byteLength);
  }
  var isLE = new Uint8Array(new Uint32Array([287454020]).buffer)[0] === 68;
  function byteSwap(word) {
    return word << 24 & 4278190080 | word << 8 & 16711680 | word >>> 8 & 65280 | word >>> 24 & 255;
  }
  function byteSwap32(arr) {
    for (let i3 = 0; i3 < arr.length; i3++)
      arr[i3] = byteSwap(arr[i3]);
    return arr;
  }
  var swap32IfBE = isLE ? (u3) => u3 : byteSwap32;
  function _wrapShortHash(stateful, maxLen, direct, onlyDefaultOpts = !1) {
    let U8_PROTOTYPE = Uint8Array.prototype, GET_PROTOTYPE = Object.getPrototypeOf, IS_VIEW = ArrayBuffer.isView, HAS_OWN = Object.prototype.hasOwnProperty, GET_TAG = Object.getOwnPropertyDescriptor(GET_PROTOTYPE(U8_PROTOTYPE), Symbol.toStringTag).get;
    return Object.freeze(Object.assign((msg, opts) => (
      // These intrinsic checks cannot invoke input-controlled code: Proxies fail isView before
      // getPrototypeOf, while subclasses, Buffer, cross-realm views, and forged metadata stay on the
      // stateful path. Passing all checks guarantees a plain Uint8Array, so abytes(msg) is skipped.
      onlyDefaultOpts && opts !== void 0 || !IS_VIEW(msg) || GET_PROTOTYPE(msg) !== U8_PROTOTYPE || GET_TAG.call(msg) !== "Uint8Array" || HAS_OWN.call(msg, "length") || HAS_OWN.call(msg, "buffer") || HAS_OWN.call(msg, "byteOffset") || HAS_OWN.call(msg, "byteLength") || msg.length > maxLen ? stateful(msg, opts) : direct(msg, msg.length)
    ), stateful));
  }
  function _initHasher(hashC, hashCons, info) {
    let tmp = hashCons(void 0);
    return hashC.outputLen = tmp.outputLen, hashC.blockLen = tmp.blockLen, hashC.canXOF = tmp.canXOF, hashC.create = (opts) => hashCons(opts), info && Object.assign(hashC, info), Object.freeze(hashC);
  }
  function _createHasher(hashCons, info) {
    return _initHasher((msg, opts) => {
      let h3 = hashCons(opts);
      try {
        return h3.update(msg).digest();
      } catch (error) {
        throw h3.destroy(), error;
      }
    }, hashCons, info);
  }
  var oidNist = (suffix) => ({
    // Current NIST hashAlgs suffixes used here fit in one DER subidentifier octet.
    // Larger suffix values would need base-128 OID encoding and a different length byte.
    oid: Uint8Array.from([6, 9, 96, 134, 72, 1, 101, 3, 4, 2, suffix])
  });

  // node_modules/@noble/hashes/sha3.js
  var SHA3_IOTA = /* @__PURE__ */ (() => {
    let t3 = new Int32Array(48);
    for (let round = 0, R = 1; round < 24; round++)
      for (let j2 = 0; j2 < 7; j2++)
        R = (R << 1 ^ (R >> 7) * 113) & 255, R & 2 && (j2 === 0 ? t3[round] ^= 1 : t3[round + 24] ^= 1 << (1 << j2 - 1) - 1);
    return t3;
  })(), rotl = (x3, s3) => x3 << s3 | x3 >>> 32 - s3;
  function _keccakP1600BI(s3, t3, rounds = 24) {
    let v3, c0, c1, c22, c3, c4, c5, c6, c7, c8, c9, d0, d1, d22, d3, d4, d5, d6, d7, d8, d9, e0, e1, e22, e3, e4;
    c0 = s3[0] ^ s3[10] ^ s3[20] ^ s3[30] ^ s3[40], c1 = s3[1] ^ s3[11] ^ s3[21] ^ s3[31] ^ s3[41], c22 = s3[2] ^ s3[12] ^ s3[22] ^ s3[32] ^ s3[42], c3 = s3[3] ^ s3[13] ^ s3[23] ^ s3[33] ^ s3[43], c4 = s3[4] ^ s3[14] ^ s3[24] ^ s3[34] ^ s3[44], c5 = s3[5] ^ s3[15] ^ s3[25] ^ s3[35] ^ s3[45], c6 = s3[6] ^ s3[16] ^ s3[26] ^ s3[36] ^ s3[46], c7 = s3[7] ^ s3[17] ^ s3[27] ^ s3[37] ^ s3[47], c8 = s3[8] ^ s3[18] ^ s3[28] ^ s3[38] ^ s3[48], c9 = s3[9] ^ s3[19] ^ s3[29] ^ s3[39] ^ s3[49];
    let start = 24 - rounds;
    for (let round = start & -2; round < 24; round++) {
      if (round < start)
        t3.set(s3);
      else {
        let a3 = s3, b = t3;
        d0 = rotl(c3, 1) ^ c8, d1 = c22 ^ c9, d22 = rotl(c5, 1) ^ c0, d3 = c4 ^ c1, d4 = rotl(c7, 1) ^ c22, d5 = c6 ^ c3, d6 = rotl(c9, 1) ^ c4, d7 = c8 ^ c5, d8 = rotl(c1, 1) ^ c6, d9 = c0 ^ c7, e0 = a3[0] ^ d0, e1 = rotl(a3[12] ^ d22, 22), e22 = rotl(a3[25] ^ d5, 22), e3 = rotl(a3[37] ^ d7, 11), e4 = rotl(a3[48] ^ d8, 7), v3 = e0 ^ e1 & e22 ^ SHA3_IOTA[round], b[0] = v3, c0 = v3, v3 = e1 ^ ~e22 & e3, b[2] = v3, c22 = v3, v3 = ~e22 ^ (e3 | e4), b[4] = v3, c4 = v3, v3 = e3 ^ e4 & e0, b[6] = v3, c6 = v3, v3 = e4 ^ (e0 | e1), b[8] = v3, c8 = v3, e0 = rotl(a3[6] ^ d6, 14), e1 = rotl(a3[18] ^ d8, 10), e22 = rotl(a3[21] ^ d1, 2), e3 = rotl(a3[33] ^ d3, 23), e4 = rotl(a3[45] ^ d5, 31), v3 = e0 ^ e1 & e22, b[10] = v3, c0 ^= v3, v3 = e1 ^ (e22 | e3), b[12] = v3, c22 ^= v3, v3 = e22 ^ (~e3 | e4), b[14] = v3, c4 ^= v3, v3 = e3 ^ e4 & e0, b[16] = v3, c6 ^= v3, v3 = e4 ^ (e0 | e1), b[18] = v3, c8 ^= v3, e0 = rotl(a3[3] ^ d3, 1), e1 = rotl(a3[14] ^ d4, 3), e22 = rotl(a3[27] ^ d7, 13), e3 = rotl(a3[38] ^ d8, 4), e4 = rotl(a3[40] ^ d0, 9), v3 = e0 ^ e1 & e22, b[20] = v3, c0 ^= v3, v3 = e1 ^ (e22 | e3), b[22] = v3, c22 ^= v3, v3 = e22 ^ e3 & e4, b[24] = v3, c4 ^= v3, v3 = e3 ^ (e4 | ~e0), b[26] = v3, c6 ^= v3, v3 = e4 ^ (e0 | e1), b[28] = v3, c8 ^= v3, e0 = rotl(a3[9] ^ d9, 14), e1 = rotl(a3[10] ^ d0, 18), e22 = rotl(a3[22] ^ d22, 5), e3 = rotl(a3[35] ^ d5, 8), e4 = rotl(a3[46] ^ d6, 28), v3 = e0 ^ (e1 | e22), b[30] = v3, c0 ^= v3, v3 = e1 ^ e22 & ~e3, b[32] = v3, c22 ^= v3, v3 = e22 ^ e3 & e4, b[34] = v3, c4 ^= v3, v3 = e3 ^ (e4 | e0), b[36] = v3, c6 ^= v3, v3 = e4 ^ e0 & e1, b[38] = v3, c8 ^= v3, e0 = rotl(a3[4] ^ d4, 31), e1 = rotl(a3[17] ^ d7, 28), e22 = rotl(a3[29] ^ d9, 20), e3 = rotl(a3[31] ^ d1, 21), e4 = rotl(a3[42] ^ d22, 1), v3 = e0 ^ e1 & e22, b[40] = v3, c0 ^= v3, v3 = e1 ^ (e22 | ~e3), b[42] = v3, c22 ^= v3, v3 = e22 ^ (e3 | e4), b[44] = v3, c4 ^= v3, v3 = e3 ^ e4 & e0, b[46] = v3, c6 ^= v3, v3 = e4 ^ (e0 | e1), b[48] = v3, c8 ^= v3, e0 = a3[1] ^ d1, e1 = rotl(a3[13] ^ d3, 22), e22 = rotl(a3[24] ^ d4, 21), e3 = rotl(a3[36] ^ d6, 10), e4 = rotl(a3[49] ^ d9, 7), v3 = e0 ^ e1 & e22 ^ SHA3_IOTA[round + 24], b[1] = v3, c1 = v3, v3 = e1 ^ ~e22 & e3, b[3] = v3, c3 = v3, v3 = ~e22 ^ (e3 | e4), b[5] = v3, c5 = v3, v3 = e3 ^ e4 & e0, b[7] = v3, c7 = v3, v3 = e4 ^ (e0 | e1), b[9] = v3, c9 = v3, e0 = rotl(a3[7] ^ d7, 14), e1 = rotl(a3[19] ^ d9, 10), e22 = rotl(a3[20] ^ d0, 1), e3 = rotl(a3[32] ^ d22, 22), e4 = rotl(a3[44] ^ d4, 30), v3 = e0 ^ e1 & e22, b[11] = v3, c1 ^= v3, v3 = e1 ^ (e22 | e3), b[13] = v3, c3 ^= v3, v3 = e22 ^ (~e3 | e4), b[15] = v3, c5 ^= v3, v3 = e3 ^ e4 & e0, b[17] = v3, c7 ^= v3, v3 = e4 ^ (e0 | e1), b[19] = v3, c9 ^= v3, e0 = a3[2] ^ d22, e1 = rotl(a3[15] ^ d5, 3), e22 = rotl(a3[26] ^ d6, 12), e3 = rotl(a3[39] ^ d9, 4), e4 = rotl(a3[41] ^ d1, 9), v3 = e0 ^ e1 & e22, b[21] = v3, c1 ^= v3, v3 = e1 ^ (e22 | e3), b[23] = v3, c3 ^= v3, v3 = e22 ^ e3 & e4, b[25] = v3, c5 ^= v3, v3 = e3 ^ (e4 | ~e0), b[27] = v3, c7 ^= v3, v3 = e4 ^ (e0 | e1), b[29] = v3, c9 ^= v3, e0 = rotl(a3[8] ^ d8, 13), e1 = rotl(a3[11] ^ d1, 18), e22 = rotl(a3[23] ^ d3, 5), e3 = rotl(a3[34] ^ d4, 7), e4 = rotl(a3[47] ^ d7, 28), v3 = e0 ^ (e1 | e22), b[31] = v3, c1 ^= v3, v3 = e1 ^ e22 & ~e3, b[33] = v3, c3 ^= v3, v3 = e22 ^ e3 & e4, b[35] = v3, c5 ^= v3, v3 = e3 ^ (e4 | e0), b[37] = v3, c7 ^= v3, v3 = e4 ^ e0 & e1, b[39] = v3, c9 ^= v3, e0 = rotl(a3[5] ^ d5, 31), e1 = rotl(a3[16] ^ d6, 27), e22 = rotl(a3[28] ^ d8, 19), e3 = rotl(a3[30] ^ d0, 20), e4 = rotl(a3[43] ^ d3, 1), v3 = e0 ^ e1 & e22, b[41] = v3, c1 ^= v3, v3 = e1 ^ (e22 | ~e3), b[43] = v3, c3 ^= v3, v3 = e22 ^ (e3 | e4), b[45] = v3, c5 ^= v3, v3 = e3 ^ e4 & e0, b[47] = v3, c7 ^= v3, v3 = e4 ^ (e0 | e1), b[49] = v3, c9 ^= v3;
      }
      round++;
      {
        let a3 = t3, b = s3;
        d0 = rotl(c3, 1) ^ c8, d1 = c22 ^ c9, d22 = rotl(c5, 1) ^ c0, d3 = c4 ^ c1, d4 = rotl(c7, 1) ^ c22, d5 = c6 ^ c3, d6 = rotl(c9, 1) ^ c4, d7 = c8 ^ c5, d8 = rotl(c1, 1) ^ c6, d9 = c0 ^ c7, e0 = a3[0] ^ d0, e1 = rotl(a3[12] ^ d22, 22), e22 = rotl(a3[25] ^ d5, 22), e3 = rotl(a3[37] ^ d7, 11), e4 = rotl(a3[48] ^ d8, 7), v3 = e0 ^ e1 & e22 ^ SHA3_IOTA[round], b[0] = v3, c0 = v3, v3 = e1 ^ ~e22 & e3, b[2] = v3, c22 = v3, v3 = ~e22 ^ (e3 | e4), b[4] = v3, c4 = v3, v3 = e3 ^ e4 & e0, b[6] = v3, c6 = v3, v3 = e4 ^ (e0 | e1), b[8] = v3, c8 = v3, e0 = rotl(a3[6] ^ d6, 14), e1 = rotl(a3[18] ^ d8, 10), e22 = rotl(a3[21] ^ d1, 2), e3 = rotl(a3[33] ^ d3, 23), e4 = rotl(a3[45] ^ d5, 31), v3 = e0 ^ e1 & e22, b[10] = v3, c0 ^= v3, v3 = e1 ^ (e22 | e3), b[12] = v3, c22 ^= v3, v3 = e22 ^ (~e3 | e4), b[14] = v3, c4 ^= v3, v3 = e3 ^ e4 & e0, b[16] = v3, c6 ^= v3, v3 = e4 ^ (e0 | e1), b[18] = v3, c8 ^= v3, e0 = rotl(a3[3] ^ d3, 1), e1 = rotl(a3[14] ^ d4, 3), e22 = rotl(a3[27] ^ d7, 13), e3 = rotl(a3[38] ^ d8, 4), e4 = rotl(a3[40] ^ d0, 9), v3 = e0 ^ e1 & e22, b[20] = v3, c0 ^= v3, v3 = e1 ^ (e22 | e3), b[22] = v3, c22 ^= v3, v3 = e22 ^ e3 & e4, b[24] = v3, c4 ^= v3, v3 = e3 ^ (e4 | ~e0), b[26] = v3, c6 ^= v3, v3 = e4 ^ (e0 | e1), b[28] = v3, c8 ^= v3, e0 = rotl(a3[9] ^ d9, 14), e1 = rotl(a3[10] ^ d0, 18), e22 = rotl(a3[22] ^ d22, 5), e3 = rotl(a3[35] ^ d5, 8), e4 = rotl(a3[46] ^ d6, 28), v3 = e0 ^ (e1 | e22), b[30] = v3, c0 ^= v3, v3 = e1 ^ e22 & ~e3, b[32] = v3, c22 ^= v3, v3 = e22 ^ e3 & e4, b[34] = v3, c4 ^= v3, v3 = e3 ^ (e4 | e0), b[36] = v3, c6 ^= v3, v3 = e4 ^ e0 & e1, b[38] = v3, c8 ^= v3, e0 = rotl(a3[4] ^ d4, 31), e1 = rotl(a3[17] ^ d7, 28), e22 = rotl(a3[29] ^ d9, 20), e3 = rotl(a3[31] ^ d1, 21), e4 = rotl(a3[42] ^ d22, 1), v3 = e0 ^ e1 & e22, b[40] = v3, c0 ^= v3, v3 = e1 ^ (e22 | ~e3), b[42] = v3, c22 ^= v3, v3 = e22 ^ (e3 | e4), b[44] = v3, c4 ^= v3, v3 = e3 ^ e4 & e0, b[46] = v3, c6 ^= v3, v3 = e4 ^ (e0 | e1), b[48] = v3, c8 ^= v3, e0 = a3[1] ^ d1, e1 = rotl(a3[13] ^ d3, 22), e22 = rotl(a3[24] ^ d4, 21), e3 = rotl(a3[36] ^ d6, 10), e4 = rotl(a3[49] ^ d9, 7), v3 = e0 ^ e1 & e22 ^ SHA3_IOTA[round + 24], b[1] = v3, c1 = v3, v3 = e1 ^ ~e22 & e3, b[3] = v3, c3 = v3, v3 = ~e22 ^ (e3 | e4), b[5] = v3, c5 = v3, v3 = e3 ^ e4 & e0, b[7] = v3, c7 = v3, v3 = e4 ^ (e0 | e1), b[9] = v3, c9 = v3, e0 = rotl(a3[7] ^ d7, 14), e1 = rotl(a3[19] ^ d9, 10), e22 = rotl(a3[20] ^ d0, 1), e3 = rotl(a3[32] ^ d22, 22), e4 = rotl(a3[44] ^ d4, 30), v3 = e0 ^ e1 & e22, b[11] = v3, c1 ^= v3, v3 = e1 ^ (e22 | e3), b[13] = v3, c3 ^= v3, v3 = e22 ^ (~e3 | e4), b[15] = v3, c5 ^= v3, v3 = e3 ^ e4 & e0, b[17] = v3, c7 ^= v3, v3 = e4 ^ (e0 | e1), b[19] = v3, c9 ^= v3, e0 = a3[2] ^ d22, e1 = rotl(a3[15] ^ d5, 3), e22 = rotl(a3[26] ^ d6, 12), e3 = rotl(a3[39] ^ d9, 4), e4 = rotl(a3[41] ^ d1, 9), v3 = e0 ^ e1 & e22, b[21] = v3, c1 ^= v3, v3 = e1 ^ (e22 | e3), b[23] = v3, c3 ^= v3, v3 = e22 ^ e3 & e4, b[25] = v3, c5 ^= v3, v3 = e3 ^ (e4 | ~e0), b[27] = v3, c7 ^= v3, v3 = e4 ^ (e0 | e1), b[29] = v3, c9 ^= v3, e0 = rotl(a3[8] ^ d8, 13), e1 = rotl(a3[11] ^ d1, 18), e22 = rotl(a3[23] ^ d3, 5), e3 = rotl(a3[34] ^ d4, 7), e4 = rotl(a3[47] ^ d7, 28), v3 = e0 ^ (e1 | e22), b[31] = v3, c1 ^= v3, v3 = e1 ^ e22 & ~e3, b[33] = v3, c3 ^= v3, v3 = e22 ^ e3 & e4, b[35] = v3, c5 ^= v3, v3 = e3 ^ (e4 | e0), b[37] = v3, c7 ^= v3, v3 = e4 ^ e0 & e1, b[39] = v3, c9 ^= v3, e0 = rotl(a3[5] ^ d5, 31), e1 = rotl(a3[16] ^ d6, 27), e22 = rotl(a3[28] ^ d8, 19), e3 = rotl(a3[30] ^ d0, 20), e4 = rotl(a3[43] ^ d3, 1), v3 = e0 ^ e1 & e22, b[41] = v3, c1 ^= v3, v3 = e1 ^ (e22 | ~e3), b[43] = v3, c3 ^= v3, v3 = e22 ^ (e3 | e4), b[45] = v3, c5 ^= v3, v3 = e3 ^ e4 & e0, b[47] = v3, c7 ^= v3, v3 = e4 ^ (e0 | e1), b[49] = v3, c9 ^= v3;
      }
    }
  }
  function unshuffle32(x3) {
    let t3 = (x3 ^ x3 >>> 1) & 572662306;
    return x3 ^= t3 ^ t3 << 1, t3 = (x3 ^ x3 >>> 2) & 202116108, x3 ^= t3 ^ t3 << 2, t3 = (x3 ^ x3 >>> 4) & 15728880, x3 ^= t3 ^ t3 << 4, t3 = (x3 ^ x3 >>> 8) & 65280, x3 ^ t3 ^ t3 << 8;
  }
  function shuffle32(x3) {
    let t3 = (x3 ^ x3 >>> 8) & 65280;
    return x3 ^= t3 ^ t3 << 8, t3 = (x3 ^ x3 >>> 4) & 15728880, x3 ^= t3 ^ t3 << 4, t3 = (x3 ^ x3 >>> 2) & 202116108, x3 ^= t3 ^ t3 << 2, t3 = (x3 ^ x3 >>> 1) & 572662306, x3 ^ t3 ^ t3 << 1;
  }
  function toBI(s3, words) {
    for (let i3 = 0; i3 < words; i3 += 2) {
      let lo = unshuffle32(s3[i3]), hi = unshuffle32(s3[i3 + 1]);
      s3[i3] = lo & 65535 | hi << 16, s3[i3 + 1] = lo >>> 16 | hi & 4294901760;
    }
  }
  function fromBI(s3, words) {
    for (let i3 = 0; i3 < words; i3 += 2) {
      let ev = s3[i3], od = s3[i3 + 1];
      s3[i3] = shuffle32(ev & 65535 | od << 16), s3[i3 + 1] = shuffle32(ev >>> 16 | od & 4294901760);
    }
  }
  function flipLC(s3) {
    s3[2] = ~s3[2], s3[3] = ~s3[3], s3[14] = ~s3[14], s3[15] = ~s3[15], s3[16] = ~s3[16], s3[17] = ~s3[17], s3[28] = ~s3[28], s3[29] = ~s3[29], s3[34] = ~s3[34], s3[35] = ~s3[35], s3[44] = ~s3[44], s3[45] = ~s3[45];
  }
  var SHA3_SCRATCH = /* @__PURE__ */ new Int32Array(50);
  function wipeScratch() {
    for (let i3 = 0; i3 < 50; i3++)
      SHA3_SCRATCH[i3] = 0;
  }
  function keccakP1600(s3, rounds) {
    toBI(s3, 50), flipLC(s3), _keccakP1600BI(s3, SHA3_SCRATCH, rounds), flipLC(s3), fromBI(s3, 50), wipeScratch();
  }
  function absorbBlocksBI(s3, data, offset, blocks, rateWords, rounds) {
    toBI(s3, 50), flipLC(s3);
    for (let b = 0; b < blocks; b++, offset += rateWords) {
      for (let i3 = 0; i3 < rateWords; i3 += 2) {
        let lo = unshuffle32(data[offset + i3]), hi = unshuffle32(data[offset + i3 + 1]);
        s3[i3] ^= lo & 65535 | hi << 16, s3[i3 + 1] ^= lo >>> 16 | hi & 4294901760;
      }
      _keccakP1600BI(s3, SHA3_SCRATCH, rounds);
    }
    flipLC(s3), fromBI(s3, 50), wipeScratch();
  }
  var setBytes = Uint8Array.prototype.set;
  function keccakOneShotCore(input, len, suffix, blockLen, outputLen, state, state32, stateI32) {
    for (let i3 = 0; i3 < len; i3++)
      state[i3] = input[i3];
    state[len] ^= suffix;
    let inWords = (len >>> 3) + 1 << 1, lastInTail = len >= blockLen - 8;
    lastInTail && (state[blockLen - 1] ^= 128), swap32IfBE(state32), toBI(stateI32, inWords), lastInTail || (stateI32[(blockLen >>> 2) - 1] = -2147483648), flipLC(stateI32), _keccakP1600BI(stateI32, SHA3_SCRATCH, 24), flipLC(stateI32), fromBI(stateI32, outputLen + 7 >>> 3 << 1), swap32IfBE(state32), wipeScratch();
    let out = new Uint8Array(outputLen);
    for (let i3 = 0; i3 < outputLen; i3++)
      out[i3] = state[i3];
    return out;
  }
  var KeccakFixed = class _KeccakFixed {
    state;
    pos = 0;
    posOut = 0;
    finished = !1;
    state32;
    stateI32;
    destroyed = !1;
    blockLen;
    suffix;
    outputLen;
    canXOF = !1;
    constructor(blockLen, suffix, outputLen) {
      this.blockLen = blockLen, this.suffix = suffix, this.outputLen = outputLen;
      let buffer = new ArrayBuffer(200);
      this.state = new Uint8Array(buffer), this.state32 = new Uint32Array(buffer), this.stateI32 = new Int32Array(buffer);
    }
    clone() {
      return this._cloneInto();
    }
    keccak() {
      let { state32 } = this;
      swap32IfBE(state32), keccakP1600(this.stateI32, 24), swap32IfBE(state32), this.posOut = 0, this.pos = 0;
    }
    update(data) {
      aexists(this), abytes(data);
      let { blockLen, state, stateI32 } = this, len = data.length, blockLen32 = blockLen >>> 2, dataI32 = data.byteOffset % 4 === 0 && len >= blockLen ? _i32(data) : void 0;
      for (let pos = 0; pos < len; ) {
        if (dataI32 !== void 0 && this.pos === 0 && pos % 4 === 0 && len - pos >= blockLen) {
          let blocks = Math.floor((len - pos) / blockLen);
          if (isLE && blocks >= 2) {
            absorbBlocksBI(stateI32, dataI32, pos / 4, blocks, blockLen32, 24), pos += blocks * blockLen, this.posOut = 0;
            continue;
          }
          for (let i3 = 0, o3 = pos / 4; i3 < blockLen32; i3++)
            stateI32[i3] ^= dataI32[o3 + i3];
          pos += blockLen, this.keccak();
          continue;
        }
        let take = Math.min(blockLen - this.pos, len - pos);
        for (let i3 = 0; i3 < take; i3++)
          state[this.pos++] ^= data[pos++];
        this.pos === blockLen && this.keccak();
      }
      return this;
    }
    digestInto(out) {
      aexists(this), aoutput(out, this), this.finished = !0;
      let { state, suffix, pos, blockLen, outputLen } = this;
      state[pos] ^= suffix, state[blockLen - 1] ^= 128, this.keccak();
      for (let i3 = 0; i3 < outputLen; i3++)
        out[i3] = state[i3];
      this.destroy();
    }
    digest() {
      aexists(this);
      let out = new Uint8Array(this.outputLen);
      return this.digestInto(out), out;
    }
    destroy() {
      this.destroyed = !0, this.state.fill(0);
    }
    _cloneInto(to) {
      let { blockLen, suffix, outputLen } = this;
      return to ||= new _KeccakFixed(blockLen, suffix, outputLen), to.blockLen = blockLen, to.state32.set(this.state32), to.pos = this.pos, to.posOut = this.posOut, to.finished = this.finished, to.suffix = suffix, to.outputLen = outputLen, to.destroyed = this.destroyed, to;
    }
  }, genKeccak = (suffix, blockLen, outputLen, info) => {
    let stateful = _createHasher(() => new KeccakFixed(blockLen, suffix, outputLen), info), buf = new ArrayBuffer(200), sharedState = new Uint8Array(buf), sharedState32 = new Uint32Array(buf), sharedStateI32 = new Int32Array(buf), busy = !1, hashOneShot = (input, len) => {
      let shared = !busy, b = shared ? buf : new ArrayBuffer(200), state = shared ? sharedState : new Uint8Array(b), state32 = shared ? sharedState32 : new Uint32Array(b), stateI32 = shared ? sharedStateI32 : new Int32Array(b);
      shared && (busy = !0);
      try {
        return keccakOneShotCore(input, len, suffix, blockLen, outputLen, state, state32, stateI32);
      } finally {
        for (let i3 = 0; i3 < 50; i3++)
          stateI32[i3] = 0;
        shared && (busy = !1);
      }
    };
    return _wrapShortHash(stateful, blockLen - 1, hashOneShot);
  };
  var keccak_256 = /* @__PURE__ */ genKeccak(1, 136, 32);

  // src/move.ts
  function checkAddress(raw) {
    let a3 = raw.trim();
    if (!/^0x[0-9a-fA-F]{40}$/.test(a3)) return "shape";
    let hex2 = a3.slice(2), low = hex2.toLowerCase();
    if (/^0+$/.test(hex2)) return "zero";
    if (hex2 === low || hex2 === hex2.toUpperCase()) return "ok";
    let h3 = keccak_256(new TextEncoder().encode(low));
    for (let i3 = 0; i3 < 40; i3++)
      if (((i3 % 2 ? h3[i3 >> 1] & 15 : h3[i3 >> 1] >> 4) >= 8 ? low[i3].toUpperCase() : low[i3]) !== hex2[i3]) return "typo";
    return "ok";
  }
  var same = (a3, b) => a3.trim().toLowerCase() === b.trim().toLowerCase(), SIZES = [1e6, 5e5, 2e5, 1e5, 5e4, 2e4, 1e4, 5e3, 2e3, 1e3, 500, 200, 100], MIN = 300, MAX_BOXES = 6, HOUR = 36e5, random = () => crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32;
  function plan(total, days, start, rnd = random) {
    if (!Number.isSafeInteger(total) || total < MIN) throw new Error("too small");
    if (![1, 3, 7].includes(days)) throw new Error("days");
    let aim = total * (0.75 + rnd() * 0.17), sizes = [], sum = 0;
    for (; sizes.length < MAX_BOXES; ) {
      let fit = SIZES.filter((s4) => sum + s4 <= aim && s4 >= total / 100 && s4 <= Math.max(1e3, total * 0.3));
      if (!fit.length) break;
      let s3 = fit[sizes.length && fit.length > 1 && rnd() < 0.4 ? 1 : 0];
      sizes.push(s3), sum += s3;
    }
    let span = days * 24 * HOUR, gap = HOUR, free = span - gap * (sizes.length + 1), cuts = sizes.map(() => rnd() * free).sort((a3, b) => a3 - b);
    for (let i3 = sizes.length - 1; i3 > 0; i3--) {
      let j2 = Math.floor(rnd() * (i3 + 1));
      [sizes[i3], sizes[j2]] = [sizes[j2], sizes[i3]];
    }
    return { boxes: sizes.map((cents, i3) => ({ cents, at: Math.round(start + gap * (i3 + 1) + cuts[i3]) })), left: total - sum };
  }
  function withGas(p3, start, gas, rnd = random) {
    return { cents: gas, at: Math.round(start + HOUR + rnd() * Math.max(0, p3.boxes[0].at - start - HOUR)) };
  }
  var near = (a3, b) => Math.abs(a3 - b) <= Math.max(a3, b) * 0.015;
  function snoop(out, back) {
    let c3 = [];
    back.some((b) => near(b.cents, out.cents)) && c3.push("amount");
    let hit = !1;
    for (let m3 = 1; m3 < 1 << back.length && !hit; m3++) {
      if ((m3 & m3 - 1) === 0) continue;
      let s3 = 0;
      for (let i3 = 0; i3 < back.length; i3++) m3 >> i3 & 1 && (s3 += back[i3].cents);
      hit = near(s3, out.cents);
    }
    return hit && c3.push("sum"), back.some((b) => b.at - out.at < HOUR) && c3.push("fast"), c3;
  }

  // src/landing.tsx
  var EXAMPLE = [{ name: "USDT", value: "$3,100" }, { name: "BNB", value: "$1,210" }, { name: "ETH", value: "$402" }, { name: "CAKE", value: "$100" }], usd = (c3) => (c3 / 100).toLocaleString("en-US", { style: "currency", currency: "USD", minimumFractionDigits: c3 % 100 ? 2 : 0 }), N2 = 15, SAY = {
    shut: ["Everyone can see inside your wallet", "If someone knows your crypto address, they can see every coin you own. New Keys moves your money to a wallet they don't know about.", "Show me what they see"],
    open: ["Hi, this is all your stuff", "Your ex can see it. Your boss can see it. That guy from the group chat is looking right now.", "Get me out of here"],
    packed: ["All packed", "Plain boxes. Boring amounts. Odd hours. Nothing that says it's you.", "Send the van"],
    drive: ["All packed", "Plain boxes. Boring amounts. Odd hours. Nothing that says it's you."],
    street: ["Now find your house", "You moved in here somewhere. Tap the one you think is yours."],
    guess: ["", "", ""]
  };
  function Landing({ go }) {
    let [ph, set] = s2("shut"), [pick, setPick] = s2(-1), home = _2(Math.floor(random() * N2)), head = _2(null), first = _2(!0);
    y2(() => {
      if (ph === "drive") {
        let t4 = setTimeout(() => set("street"), matchMedia("(prefers-reduced-motion: reduce)").matches ? 50 : 2300);
        return () => clearTimeout(t4);
      }
    }, [ph]), y2(() => {
      if (first.current) {
        first.current = !1;
        return;
      }
      ph !== "drive" && head.current?.focus({ preventScroll: !0 });
    }, [ph]);
    let won = pick === home.current, [t3, p3, b] = ph === "guess" ? won ? ["Okay, lucky", `That was 1 in ${N2}. A snoop has to guess too.`, "Move my money"] : ["Nope!", "Yours has the lights on. You live there and even you couldn't tell.", "Move my money"] : SAY[ph], next = () => {
      ph === "shut" ? set("open") : ph === "open" ? set("packed") : ph === "packed" ? set("drive") : ph === "guess" && go();
    }, street = ph === "street" || ph === "guess";
    return /* @__PURE__ */ k($, null, /* @__PURE__ */ k("header", { class: "bar" }, /* @__PURE__ */ k("a", { class: "logo", href: "#" }, /* @__PURE__ */ k(Logo, null)), /* @__PURE__ */ k("button", { class: "btn small", onClick: go }, "Move my money")), /* @__PURE__ */ k("main", null, /* @__PURE__ */ k("section", { class: "stage p-" + ph }, /* @__PURE__ */ k(Hills, null), /* @__PURE__ */ k("div", { class: "say" }, /* @__PURE__ */ k("h1", { ref: head, tabIndex: -1 }, t3), /* @__PURE__ */ k("p", null, p3), b && /* @__PURE__ */ k("button", { class: "btn big", onClick: next }, b), ph === "guess" && /* @__PURE__ */ k("button", { class: "plain", onClick: () => {
      home.current = Math.floor(random() * N2), setPick(-1), set("shut");
    } }, "Start again")), !street && /* @__PURE__ */ k("div", { class: "plot" }, /* @__PURE__ */ k(House, { tags: EXAMPLE, state: ph === "shut" ? "shut" : ph === "open" ? "open" : ph === "packed" ? "packed" : "empty" })), (ph === "packed" || ph === "drive") && /* @__PURE__ */ k("div", { class: "vanbox" }, /* @__PURE__ */ k(Van, null)), street && /* @__PURE__ */ k("div", { class: "street" }, Array.from({ length: N2 }, (_3, i3) => /* @__PURE__ */ k("button", { style: { "--i": i3 }, disabled: ph === "guess", class: ph === "guess" ? i3 === home.current ? "home" : i3 === pick ? "miss" : "" : "", "aria-label": `House ${i3 + 1}`, onClick: () => {
      setPick(i3), set("guess");
    } }, /* @__PURE__ */ k(Small, { lit: ph === "guess" && i3 === home.current })))), /* @__PURE__ */ k("p", { class: "note" }, "Example wallet and an example street.")), /* @__PURE__ */ k(Clues, null), /* @__PURE__ */ k("section", { class: "how" }, /* @__PURE__ */ k("div", { class: "wrap" }, /* @__PURE__ */ k("h2", null, "Moving day, in three"), /* @__PURE__ */ k("ol", null, /* @__PURE__ */ k("li", null, /* @__PURE__ */ k("div", { class: "shot" }, /* @__PURE__ */ k(Small, { lit: !0 })), /* @__PURE__ */ k("h3", null, "Peek"), /* @__PURE__ */ k("p", null, "Paste your address. See what everyone else sees.")), /* @__PURE__ */ k("li", null, /* @__PURE__ */ k("div", { class: "shot" }, /* @__PURE__ */ k(Van, null)), /* @__PURE__ */ k("h3", null, "Load up"), /* @__PURE__ */ k("p", null, "Make one payment into the van. Only you can open it.")), /* @__PURE__ */ k("li", null, /* @__PURE__ */ k("div", { class: "shot" }, /* @__PURE__ */ k("svg", { viewBox: "0 0 150 110", "aria-hidden": "true" }, /* @__PURE__ */ k(Box, { x: 8, y: 52, s: 1.05 }), /* @__PURE__ */ k(Box, { x: 78, y: 52, s: 1.05 }), /* @__PURE__ */ k(Box, { x: 44, y: 4, s: 1.05 }))), /* @__PURE__ */ k("h3", null, "Unpack"), /* @__PURE__ */ k("p", null, "Send the boxes to your new wallet, one at a time, over a few days."))))), /* @__PURE__ */ k("section", { class: "doors" }, /* @__PURE__ */ k("div", { class: "wrap two" }, /* @__PURE__ */ k("h2", null, "We're movers, not magicians"), /* @__PURE__ */ k("ul", null, /* @__PURE__ */ k("li", null, "Your old wallet stays public. We can't rub it out."), /* @__PURE__ */ k("li", null, "People can see that you left, and that you hired a mover."), /* @__PURE__ */ k("li", null, "NEAR Intents drives the van, so they see both houses. Our server passes them the note, then forgets it."), /* @__PURE__ */ k("li", null, "The busier the street, the better you blend in. On a quiet week, a sharp snoop could still work it out."), /* @__PURE__ */ k("li", null, "Never send money between the two wallets yourself. One slip and everyone knows.")))), /* @__PURE__ */ k("section", { class: "end" }, /* @__PURE__ */ k("h2", null, "Go on, peek at yours"), /* @__PURE__ */ k("p", null, "It's free and takes ten seconds. If you don't like what you see, move $5 to $500 of USDT at a time."), /* @__PURE__ */ k("button", { class: "btn big", onClick: go }, "Peek inside my wallet"))));
  }
  function roomy() {
    let p3 = plan(481200, 3, 0);
    for (let n2 = 0; n2 < 9e3 && (p3.boxes.length < 4 || p3.boxes.some((b, i3) => i3 && b.at - p3.boxes[i3 - 1].at < 8.5 * HOUR)); n2++) p3 = plan(481200, 3, 0);
    return p3;
  }
  function Clues() {
    let [ours, setOurs] = s2(!1), p3 = _2(roomy()), span = 72 * HOUR, dots = ours ? p3.current.boxes.map((b) => [b.at / span, b.cents]) : [[0.012, 480900]];
    return /* @__PURE__ */ k("section", { class: "clues" }, /* @__PURE__ */ k("div", { class: "wrap" }, /* @__PURE__ */ k("h2", null, "Why not just send it?"), /* @__PURE__ */ k("p", { class: "lead" }, "Because $4,812 leaves one wallet, and guess what turns up in another."), /* @__PURE__ */ k("div", { class: "pick", role: "group", "aria-label": "Compare" }, /* @__PURE__ */ k("button", { "aria-pressed": !ours, onClick: () => setOurs(!1) }, "Just sending it"), /* @__PURE__ */ k("button", { "aria-pressed": ours, onClick: () => setOurs(!0) }, "With New Keys")), /* @__PURE__ */ k("div", { class: "rail" + (ours ? " ours" : "") }, /* @__PURE__ */ k("div", { class: "leave" }, /* @__PURE__ */ k("b", null, "$4,812"), " leaves"), /* @__PURE__ */ k("div", { class: "line" }, dots.map(([x3, c3], i3) => /* @__PURE__ */ k("span", { class: "drop", key: (ours ? "o" : "n") + i3, style: { left: `${4 + x3 * 90}%`, "--i": i3 } }, /* @__PURE__ */ k("i", { style: { height: `${30 + Math.sqrt(c3 / 480900) * 150}px` } }), /* @__PURE__ */ k("b", null, usd(c3))))), /* @__PURE__ */ k("div", { class: "days" }, /* @__PURE__ */ k("span", null, "Day 1"), /* @__PURE__ */ k("span", null, "Day 2"), /* @__PURE__ */ k("span", null, "Day 3"))), /* @__PURE__ */ k("p", { class: "verdict", "aria-live": "polite" }, ours ? `${p3.current.boxes.length} boring boxes over three days. They don't even add up. (${usd(p3.current.left)} is still in the van, for later.)` : "Same money, minutes later. Gosh, who could that be?")));
  }

  // src/look.ts
  var RPC = "https://bsc-dataseed.bnbchain.org", PRICES = "https://1click.chaindefuser.com/v0/tokens", TOKENS = [
    ["USDT", "0x55d398326f99059fF775485246999027B3197955"],
    ["USDC", "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d"],
    ["ETH", "0x2170Ed0880ac9A755fd29B2688956BD959F933F8"],
    ["BTCB", "0x7130d2A12B9BCbFAe4f2634d864A1Ee1Ce3Ead9c"],
    ["CAKE", "0x0E09FaBB73Bd3Ade0a17ECC321fD13a19e81cE82"],
    ["FDUSD", "0xc5f0f7b66764F6ec8C8Dff7BA683102295E16409"]
  ], DOORS = [["Permit2", "0x000000000022D473030F116dDEE9F6B43aC78BA3"], ["PancakeSwap", "0x10ED43C718714eb63d5aA57B78B54704E256024E"], ["PancakeSwap Smart Router", "0x13f4EA83D0bd40E75C8222255bc855a974568Dd4"], ["1inch", "0x111111125421cA6dc452d289314280a0f8842A65"]], pad = (a3) => a3.slice(2).toLowerCase().padStart(64, "0"), big = (v3) => {
    if (typeof v3 != "string" || !/^0x[0-9a-fA-F]{1,64}$/.test(v3)) throw new Error("bad answer");
    return BigInt(v3);
  };
  async function json(net, url, init) {
    let r3 = await net(url, { ...init, signal: AbortSignal.timeout(12e3), credentials: "omit", referrerPolicy: "no-referrer" });
    if (!r3.ok) throw new Error("http");
    return r3.json();
  }
  async function batch(net, calls) {
    let r3 = await json(net, RPC, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(calls.map(([method, params], id) => ({ jsonrpc: "2.0", id, method, params }))) });
    if (!Array.isArray(r3) || r3.length !== calls.length) throw new Error("bad answer");
    let out = Array(calls.length);
    for (let x3 of r3) x3 && Number.isInteger(x3.id) && x3.id >= 0 && x3.id < calls.length && (out[x3.id] = x3.result);
    return out;
  }
  async function prices(net) {
    let p3 = {}, want = { BNB: "BNB", USDT: "USDT", USDC: "USDC", ETH: "ETH", BTC: "BTCB" };
    try {
      for (let t3 of await json(net, PRICES)) t3?.symbol && Object.hasOwn(want, t3.symbol) && typeof t3.price == "number" && t3.price > 0 && isFinite(t3.price) && (p3[want[t3.symbol]] ??= t3.price);
    } catch {
    }
    return p3;
  }
  async function look(address, net = (u3, i3) => fetch(u3, i3)) {
    let calls = [["eth_chainId", []], ["eth_getBalance", [address, "latest"]], ["eth_getTransactionCount", [address, "latest"]], ["eth_getCode", [address, "latest"]]];
    for (let [, t3] of TOKENS) calls.push(["eth_call", [{ to: t3, data: "0x70a08231" + pad(address) }, "latest"]]);
    for (let [, t3] of TOKENS) for (let [, s3] of DOORS) calls.push(["eth_call", [{ to: t3, data: "0xdd62ed3e" + pad(address) + pad(s3) }, "latest"]]);
    let [r3, p3] = await Promise.all([batch(net, calls), prices(net)]);
    if (big(r3[0]) !== 56n) throw new Error("wrong chain");
    let items = [], add = (name, wei) => {
      if (wei > 0n) {
        let amount = Number(wei) / 1e18;
        items.push({ name, amount, cents: p3[name] ? Math.round(amount * p3[name] * 100) : null });
      }
    };
    add("BNB", big(r3[1])), TOKENS.forEach(([n2], i3) => add(n2, big(r3[4 + i3])));
    let doors = [], base = 4 + TOKENS.length;
    TOKENS.forEach(([token], i3) => DOORS.forEach(([app], j2) => {
      big(r3[base + i3 * DOORS.length + j2]) > 0n && doors.push({ token, app });
    })), items.sort((a3, b) => (b.cents ?? 0) - (a3.cents ?? 0));
    let code = String(r3[3]);
    return { items, doors, cents: items.reduce((s3, i3) => s3 + (i3.cents ?? 0), 0), sent: Number(big(r3[2])), contract: code.length > 2 && !code.startsWith("0xef0100") };
  }

  // node_modules/@noble/ed25519/index.js
  var freeze = Object.freeze, P3 = 0x7fffffffffffffffffffffffffffffffffffffffffffffffffffffffffffffedn, N3 = 0x1000000000000000000000000000000014def9dea2f79cd65812631a5cf5d3edn, _d = 0x52036cee2b6ffe738cc740797779e89800700a4d4141d8ab75eb4dca135978a3n, Gx = 0x216936d3cd6e53fec0a4e231fdd6dc5c692cc7609525a7b2c9562d608f25d51an, Gy = 0x6666666666666666666666666666666666666666666666666666666666666658n, _a = P3 - 1n, ed25519_CURVE = freeze({
    p: P3,
    n: N3,
    h: 8n,
    a: _a,
    d: _d,
    Gx,
    Gy
  }), LEN = 32, isBytes2 = (a3) => a3 instanceof Uint8Array || ArrayBuffer.isView(a3) && a3.constructor.name === "Uint8Array" && a3.BYTES_PER_ELEMENT === 1, abytes2 = (value, length, title = "") => {
    if (isBytes2(value) && (length === void 0 || value.length === length))
      return value;
    let bytes = isBytes2(value), ofLen = length !== void 0 ? ` of length ${length}` : "", got = bytes ? `length=${value.length}` : `type=${typeof value}`, message = (title ? `"${title}" ` : "") + "expected Uint8Array" + ofLen + ", got " + got;
    throw bytes ? new RangeError(message) : new TypeError(message);
  }, snapshotBytes = (value, title = "", length) => Uint8Array.from(abytes2(value, length, title)), padh = (n2, pad2) => n2.toString(16).padStart(pad2, "0"), hexes = /* @__PURE__ */ Array.from({ length: 256 }, (_3, i3) => padh(i3, 2)), bytesToHex = (bytes) => {
    let batch2 = [], hex2 = "";
    for (let byte of abytes2(bytes))
      batch2.push(hexes[byte]), batch2.length === 4096 && (hex2 += batch2.join(""), batch2.length = 0);
    return hex2 + batch2.join("");
  }, hexToBytes = (hex2) => {
    let e3 = "hex invalid";
    if (typeof hex2 != "string")
      throw new TypeError(e3);
    if (hex2.length % 2 || !/^[\da-f]*$/i.test(hex2))
      throw new RangeError(e3);
    let array = new Uint8Array(hex2.length / 2);
    for (let ai = 0, hi = 0; ai < array.length; ai++, hi += 2) {
      let n1 = hex2.charCodeAt(hi), n2 = hex2.charCodeAt(hi + 1);
      array[ai] = ((n1 & 15) + (n1 >> 6) * 9) * 16 + (n2 & 15) + (n2 >> 6) * 9;
    }
    return array;
  }, concatBytes = (...arrays) => {
    let sum = 0;
    for (let a3 of arrays)
      sum += abytes2(a3).length;
    let res = new Uint8Array(sum), pad2 = 0;
    for (let a3 of arrays)
      res.set(a3, pad2), pad2 += a3.length;
    return res;
  };
  var arange = (n2, min, max, msg = "bad number: out of range") => {
    if (typeof n2 != "bigint")
      throw new TypeError(msg);
    if (min <= n2 && n2 < max)
      return n2;
    throw new RangeError(msg);
  }, abool2 = (value, title) => {
    if (typeof value != "boolean")
      throw new TypeError(`"${title}" expected boolean, got type=${typeof value}`);
    return value;
  }, mod = (a3, b = P3) => {
    if (typeof a3 != "bigint" || typeof b != "bigint")
      throw new TypeError("mod: expected bigint");
    return (a3 %= b) >= 0n ? a3 : b + a3;
  }, P_MASK = (1n << 255n) - 1n, modP = (num) => {
    if (num < 0n)
      throw new RangeError("negative coordinate");
    let r3 = (num >> 255n) * 19n + (num & P_MASK);
    return r3 = (r3 >> 255n) * 19n + (r3 & P_MASK), r3 % P3;
  }, modN = (a3) => mod(a3, N3), invert = (number, modulo) => {
    if (number === 0n)
      throw new Error("invert: expected non-zero number");
    if (modulo <= 1n)
      throw new Error("invert: expected modulus > 1, got " + modulo);
    let a3 = mod(number, modulo), b = modulo, x3 = 0n, u3 = 1n;
    for (; a3 !== 0n; ) {
      let q2 = b / a3, r3 = b - a3 * q2, m3 = x3 - u3 * q2;
      b = a3, a3 = r3, x3 = u3, u3 = m3;
    }
    if (b !== 1n)
      throw new Error("invert: does not exist");
    return mod(x3, modulo);
  }, _hash = (name) => {
    let fn = hashes[name];
    if (typeof fn != "function")
      throw new Error("hashes." + name + " not set");
    return fn;
  }, callHash = (...m3) => abytes2(_hash("sha512")(concatBytes(...m3)), 64, "digest");
  var apoint = (p3) => {
    if (p3 instanceof Point)
      return p3;
    throw new TypeError("Point expected");
  }, B256 = 2n ** 256n, TWO_P = 2n * P3, Point = class _Point {
    static BASE;
    static ZERO;
    X;
    Y;
    Z;
    T;
    // The constructor checks coordinate bounds and that Z is invertible. Use assertValidity()
    // to check the curve equation and the relation between the extended coordinates.
    constructor(X, Y, Z, T2) {
      let max = B256;
      if (this.X = arange(X, 0n, max), this.Y = arange(Y, 0n, max), this.Z = arange(Z, 1n, max), Z === P3 || Z === TWO_P)
        throw new RangeError("bad point: projective Z is zero modulo p");
      this.T = arange(T2, 0n, max), freeze(this);
    }
    static CURVE() {
      return ed25519_CURVE;
    }
    static fromAffine(p3) {
      return new _Point(p3.x, p3.y, 1n, modP(p3.x * p3.y));
    }
    /** RFC8032 5.1.3: Uint8Array to Point. */
    static fromBytes(bytes, zip215 = !1) {
      let normed = snapshotBytes(bytes, "point", LEN);
      abool2(zip215, "zip215");
      let lastByte = normed[31];
      normed[31] = lastByte & -129;
      let y3 = bytesToNumberLE(normed);
      zip215 || arange(y3, 0n, P3);
      let y22 = modP(y3 * y3), u3 = mod(y22 - 1n), v3 = modP(_d * y22 + 1n), { isValid, value: x3 } = uvRatio(u3, v3);
      if (!isValid)
        throw new Error("bad point: y not sqrt");
      let isLastByteOdd = !!(lastByte & 128);
      if (!zip215 && x3 === 0n && isLastByteOdd)
        throw new Error("bad point: x==0, isLastByteOdd");
      return isLastByteOdd !== !!(x3 & 1n) && (x3 = mod(-x3)), new _Point(x3, y3, 1n, modP(x3 * y3));
    }
    static fromHex(hex2, zip215) {
      return _Point.fromBytes(hexToBytes(hex2), zip215);
    }
    get x() {
      return this.toAffine().x;
    }
    get y() {
      return this.toAffine().y;
    }
    /** Checks if the point is valid and on-curve. */
    assertValidity() {
      let a3 = _a, d3 = _d, p3 = this;
      if (p3.is0())
        throw new Error("bad point: ZERO");
      let { X, Y, Z, T: T2 } = p3, X2 = modP(X * X), Y2 = modP(Y * Y), Z2 = modP(Z * Z), Z4 = modP(Z2 * Z2), aX2 = modP(X2 * a3), left = modP(Z2 * (aX2 + Y2)), right = mod(Z4 + modP(d3 * modP(X2 * Y2)));
      if (left !== right)
        throw new Error("bad point: equation left != right (1)");
      let XY = modP(X * Y), ZT = modP(Z * T2);
      if (XY !== ZT)
        throw new Error("bad point: equation left != right (2)");
      return this;
    }
    /** Equality check: compare points P&Q. */
    equals(other) {
      let { X: X1, Y: Y1, Z: Z1 } = this, { X: X2, Y: Y2, Z: Z2 } = apoint(other);
      return modP(X1 * Z2) === modP(X2 * Z1) && modP(Y1 * Z2) === modP(Y2 * Z1);
    }
    is0() {
      return this.equals(I2);
    }
    /** Flip point over y coordinate. */
    negate() {
      return new _Point(mod(-this.X), this.Y, this.Z, mod(-this.T));
    }
    /** Point doubling. Complete formula. Cost: `4M + 4S + 1*a + 6add + 1*2`. */
    double() {
      let { X: X1, Y: Y1, Z: Z1 } = this, a3 = _a, A4 = modP(X1 * X1), B3 = modP(Y1 * Y1), C3 = modP(2n * Z1 * Z1), D3 = modP(a3 * A4), x1y1 = mod(X1 + Y1), E2 = mod(modP(x1y1 * x1y1) - A4 - B3), G3 = mod(D3 + B3), F2 = mod(G3 - C3), H2 = mod(D3 - B3), X3 = modP(E2 * F2), Y3 = modP(G3 * H2), T3 = modP(E2 * H2), Z3 = modP(F2 * G3);
      return new _Point(X3, Y3, Z3, T3);
    }
    /** Point addition. Complete formula. Cost: `9M + 1*a + 1*d + 7add`. */
    add(other) {
      let { X: X1, Y: Y1, Z: Z1, T: T1 } = this, { X: X2, Y: Y2, Z: Z2, T: T2 } = apoint(other), a3 = _a, d3 = _d, A4 = modP(X1 * X2), B3 = modP(Y1 * Y2), C3 = modP(modP(T1 * d3) * T2), D3 = modP(Z1 * Z2), E2 = mod(modP(mod(X1 + Y1) * mod(X2 + Y2)) - A4 - B3), F2 = mod(D3 - C3), G3 = mod(D3 + C3), H2 = mod(B3 - modP(a3 * A4)), X3 = modP(E2 * F2), Y3 = modP(G3 * H2), T3 = modP(E2 * H2), Z3 = modP(F2 * G3);
      return new _Point(X3, Y3, Z3, T3);
    }
    subtract(other) {
      return this.add(apoint(other).negate());
    }
    /**
     * Point-by-scalar multiplication. Safe mode requires `1 <= n < CURVE.n`.
     * Unsafe mode additionally permits `n = 0` and returns the identity point for that case.
     * Uses {@link wNAF} for base point.
     * Uses fake point to mitigate side-channel leakage.
     * @param n - scalar by which point is multiplied
     * @param safe - safe mode guards against timing attacks; unsafe mode is faster
     */
    multiply(n2, safe = !0) {
      if (abool2(safe, "safe"), !safe && n2 === 0n || (arange(n2, 1n, N3), !safe && this.is0()))
        return I2;
      if (n2 === 1n)
        return this;
      if (this.equals(G2))
        return wNAF(n2).p;
      let p3 = I2, f3 = G2, d3 = this;
      for (let i3 = 0; safe ? i3 < 256 : n2 > 0n; i3++)
        n2 & 1n ? p3 = p3.add(d3) : safe && (f3 = f3.add(d3)), d3 = d3.double(), n2 >>= 1n;
      return p3;
    }
    multiplyUnsafe(scalar) {
      return this.multiply(scalar, !1);
    }
    /** Convert point to 2d xy affine point. (X, Y, Z) ∋ (x=X/Z, y=Y/Z) */
    toAffine() {
      let { X, Y, Z } = this;
      if (this.equals(I2))
        return { x: 0n, y: 1n };
      let iz = invert(Z, P3);
      if (modP(Z * iz) !== 1n)
        throw new Error("invalid inverse");
      return { x: modP(X * iz), y: modP(Y * iz) };
    }
    toBytes() {
      let { x: x3, y: y3 } = this.toAffine(), b = numTo32bLE(y3);
      return b[31] |= x3 & 1n ? 128 : 0, b;
    }
    toHex() {
      return bytesToHex(this.toBytes());
    }
    clearCofactor() {
      return this.multiply(8n, !1);
    }
    isSmallOrder() {
      return this.clearCofactor().is0();
    }
    isTorsionFree() {
      return this.multiply(N3 / 2n, !1).double().add(this).is0();
    }
  }, G2 = new Point(Gx, Gy, 1n, mod(Gx * Gy)), I2 = new Point(0n, 1n, 1n, 0n);
  Point.BASE = G2;
  Point.ZERO = I2;
  var numTo32bLE = (num) => hexToBytes(padh(arange(num, 0n, B256), 64)).reverse(), bytesToNumberLE = (b) => BigInt("0x" + bytesToHex(Uint8Array.from(abytes2(b)).reverse())), pow2 = (x3, power) => {
    let r3 = x3;
    for (; power-- > 0; )
      r3 = modP(r3 * r3);
    return r3;
  }, pow_2_252_3 = (x3) => {
    let x22 = modP(x3 * x3), b2 = modP(x22 * x3), b4 = modP(pow2(b2, 2) * b2), b5 = modP(pow2(b4, 1) * x3), b10 = modP(pow2(b5, 5) * b5), b20 = modP(pow2(b10, 10) * b10), b40 = modP(pow2(b20, 20) * b20), b80 = modP(pow2(b40, 40) * b40), b160 = modP(pow2(b80, 80) * b80), b240 = modP(pow2(b160, 80) * b80), b250 = modP(pow2(b240, 10) * b10);
    return modP(pow2(b250, 2) * x3);
  }, RM1 = 0x2b8324804fc1df0b2b4d00993dfbd7a72f431806ad2fe478c4ee1b274a0ea0b0n, uvRatio = (u3, v3) => {
    let v32 = modP(v3 * modP(v3 * v3)), v7 = modP(modP(v32 * v32) * v3), pow = pow_2_252_3(modP(u3 * v7)), x3 = modP(u3 * modP(v32 * pow)), vx2 = modP(v3 * modP(x3 * x3)), root1 = x3, root2 = modP(x3 * RM1), useRoot1 = vx2 === u3, useRoot2 = vx2 === mod(-u3), noRoot = vx2 === mod(-u3 * RM1);
    return useRoot1 && (x3 = root1), (useRoot2 || noRoot) && (x3 = root2), (mod(x3) & 1n) === 1n && (x3 = mod(-x3)), { isValid: useRoot1 || useRoot2, value: x3 };
  }, modL_LE = (hash) => modN(bytesToNumberLE(hash));
  var hashFinishSync = ({ input, finish }) => finish(callHash(input));
  var hasOwn = (o3, k3) => Object.prototype.hasOwnProperty.call(o3, k3), getOwnOption = (opts, key) => {
    if (hasOwn(opts, key))
      return opts[key];
    if (key in opts) {
      for (let p3 = Object.getPrototypeOf(opts); p3 !== null; p3 = Object.getPrototypeOf(p3))
        if (hasOwn(p3, key)) {
          if (p3 === Object.prototype)
            return;
          throw new TypeError(`"${key}" option must be an own property`);
        }
    }
  }, getZip215 = (options) => {
    if (options === null || typeof options != "object" || Array.isArray(options) || ArrayBuffer.isView(options) || Object.prototype.toString.call(options) !== "[object Object]")
      throw new TypeError("expected valid options object");
    let zip215 = getOwnOption(options, "zip215");
    return zip215 === void 0 ? !0 : abool2(zip215, "zip215");
  }, _verify = (sig, msg, publicKey, options) => {
    sig = snapshotBytes(sig, "signature", 64), msg = abytes2(msg, void 0, "message"), publicKey = snapshotBytes(publicKey, "publicKey", LEN);
    let zip215 = getZip215(options), r3 = sig.subarray(0, LEN), s3 = bytesToNumberLE(sig.subarray(LEN, 64)), A4, R, SB;
    try {
      A4 = Point.fromBytes(publicKey, zip215), R = Point.fromBytes(r3, zip215), SB = G2.multiply(s3, !1);
    } catch {
      return { input: Uint8Array.of(), finish: () => !1 };
    }
    return { input: concatBytes(r3, publicKey, msg), finish: (hashed) => {
      if (!zip215 && A4.isSmallOrder())
        return !1;
      let k3 = modL_LE(hashed);
      return R.add(A4.multiply(k3, !1)).subtract(SB).clearCofactor().is0();
    } };
  };
  var verify = (signature, message, publicKey, opts = {}) => hashFinishSync(_verify(signature, message, publicKey, opts));
  var hashes = {
    sha512Async: async (message) => {
      let s3 = globalThis?.crypto?.subtle;
      if (!s3)
        throw new Error("crypto.subtle must be defined, consider polyfill");
      return new Uint8Array(await s3.digest("SHA-512", concatBytes(message)));
    },
    sha512: void 0
  };
  var precompute = () => {
    let points = [], p3 = G2, b;
    for (let w2 = 0; w2 < 33; w2++) {
      b = p3, points.push(b);
      for (let i3 = 1; i3 < 128; i3++)
        b = b.add(p3), points.push(b);
      p3 = b.double();
    }
    return points;
  }, Gpows, ctneg = (cnd, p3) => {
    let n2 = p3.negate();
    return cnd ? n2 : p3;
  }, wNAF = (n2) => {
    let comp = Gpows ??= precompute(), p3 = I2, f3 = G2;
    for (let w2 = 0; w2 < 33; w2++) {
      let wbits = Number(n2 & 255n);
      n2 >>= 8n, wbits > 128 && (wbits -= 256, n2 += 1n);
      let off = w2 * 128, offP = off + Math.abs(wbits) - 1, isOddW = w2 % 2 !== 0, isNeg = wbits < 0;
      wbits === 0 ? f3 = f3.add(ctneg(isOddW, comp[off])) : p3 = p3.add(ctneg(isNeg, comp[offP]));
    }
    if (n2 !== 0n)
      throw new Error("invalid wnaf");
    return { p: p3, f: f3 };
  };

  // node_modules/@noble/hashes/_u64.js
  var fromNumH = (n2) => n2 / 2 ** 32 | 0, fromNumL = (n2) => n2 >>> 0;
  function setU64FromNum(view, byteOffset, n2, isLE2) {
    let h3 = fromNumH(n2), l3 = fromNumL(n2);
    view.setUint32(byteOffset, isLE2 ? l3 : h3, isLE2), view.setUint32(byteOffset + 4, isLE2 ? h3 : l3, isLE2);
  }

  // node_modules/@noble/hashes/_md.js
  var HashMD = class {
    blockLen;
    outputLen;
    canXOF = !1;
    padOffset;
    isLE;
    // For partial updates less than block size
    buffer;
    view;
    finished = !1;
    length = 0;
    pos = 0;
    destroyed = !1;
    constructor(blockLen, outputLen, padOffset, isLE2) {
      anumber(blockLen, "blockLen"), anumber(outputLen, "outputLen"), anumber(padOffset, "padOffset"), abool(isLE2, "isLE"), this.blockLen = blockLen, this.outputLen = outputLen, this.padOffset = padOffset, this.isLE = isLE2, this.buffer = new Uint8Array(blockLen), this.view = createView(this.buffer);
    }
    update(data) {
      aexists(this), abytes(data);
      let { view, buffer, blockLen } = this, len = data.length, processed = !1;
      for (let pos = 0; pos < len; ) {
        let take = Math.min(blockLen - this.pos, len - pos);
        if (take === blockLen) {
          if (len - pos < 2 * blockLen && data.byteLength - pos >= blockLen) {
            buffer.set(len === blockLen ? data : data.subarray(pos, pos + blockLen)), this.process(view, 0), buffer.fill(0), pos += blockLen, processed = !0;
            continue;
          }
          let dataView = createView(data);
          for (; blockLen <= len - pos; pos += blockLen)
            this.process(dataView, pos);
          processed = !0;
          continue;
        }
        buffer.set(pos === 0 && take === len ? data : data.subarray(pos, pos + take), this.pos), this.pos += take, pos += take, this.pos === blockLen && (this.process(view, 0), this.pos = 0, processed = !0);
      }
      return this.length += data.length, processed && this.roundClean(), this;
    }
    digestInto(out) {
      aexists(this), aoutput(out, this), this.finished = !0;
      let { buffer, view, blockLen, isLE: isLE2 } = this, { pos } = this;
      buffer[pos++] = 128, buffer.fill(0, pos), this.padOffset > blockLen - pos && (this.process(view, 0), buffer.fill(0)), setU64FromNum(view, blockLen - 8, this.length * 8, isLE2), this.process(view, 0), this.roundClean();
      let len = this.outputLen, outLen = len / 4, state = this.get();
      if (len % 4 || outLen > state.length)
        throw new Error("invalid outputLen");
      for (let i3 = 0, p3 = 0; i3 < outLen; i3++, p3 += 4) {
        let w2 = state[i3];
        isLE2 ? (out[p3] = w2, out[p3 + 1] = w2 >>> 8, out[p3 + 2] = w2 >>> 16, out[p3 + 3] = w2 >>> 24) : (out[p3] = w2 >>> 24, out[p3 + 1] = w2 >>> 16, out[p3 + 2] = w2 >>> 8, out[p3 + 3] = w2);
      }
    }
    digest() {
      let { buffer, outputLen } = this;
      this.digestInto(buffer);
      let res = buffer.slice(0, outputLen);
      return this.destroy(), res;
    }
    _cloneIntoMeta(to) {
      let { buffer, length, finished, destroyed, pos } = this;
      return to.destroyed = destroyed, to.finished = finished, to.length = length, to.pos = pos, pos && to.buffer.set(buffer), to;
    }
    clone() {
      return this._cloneInto();
    }
  };
  function _primeRoots(out, fn, check2) {
    let h3 = 0;
    for (let p3 = 2, i3 = 0; i3 < out.length; p3++) {
      let d3 = 2;
      for (; p3 % d3; )
        d3++;
      if (d3 === p3) {
        let w2 = fn(p3) % 1 * 4294967296 | 0;
        out[i3++] = w2, h3 = (h3 << 5) - h3 + w2 | 0;
      }
    }
    if (h3 !== check2)
      throw new Error("invalid SHA2 constants");
    return out;
  }
  var SHA256_IV = /* @__PURE__ */ _primeRoots(
    /* @__PURE__ */ new Uint32Array(8),
    Math.sqrt,
    -1516613119
  );
  var SHA512_IV = /* @__PURE__ */ Uint32Array.from([
    1779033703,
    4089235720,
    3144134277,
    2227873595,
    1013904242,
    4271175723,
    2773480762,
    1595750129,
    1359893119,
    2917565137,
    2600822924,
    725511199,
    528734635,
    4215389547,
    1541459225,
    327033209
  ]);

  // node_modules/@noble/hashes/sha2.js
  var SHA256_K = /* @__PURE__ */ _primeRoots(
    /* @__PURE__ */ new Int32Array(64),
    Math.cbrt,
    -366505483
  ), SHA256_W = /* @__PURE__ */ new Int32Array(/* @__PURE__ */ new ArrayBuffer(64)), sha256OneShotBusy = !1;
  function setBig32(out, pos, word) {
    out[pos] = word >>> 24, out[pos + 1] = word >>> 16, out[pos + 2] = word >>> 8, out[pos + 3] = word;
  }
  var SHA256_S = /* @__PURE__ */ new Int32Array(8);
  function sha256Compress(S2, W) {
    let A4 = S2[0], B3 = S2[1], C3 = S2[2], D3 = S2[3], E2 = S2[4], F2 = S2[5], G3 = S2[6], H2 = S2[7], T1 = 0, T2 = 0;
    for (let i3 = 0; i3 < 64; i3 += 2) {
      let j2 = i3 & 15, w0 = W[j2];
      if (i3 >= 16) {
        let W15 = W[j2 + 1 & 15], W2 = W[j2 + 14 & 15];
        w0 = (w0 + ((W15 >>> 7 | W15 << 25) ^ (W15 >>> 18 | W15 << 14) ^ W15 >>> 3) | 0) + (W[j2 + 9 & 15] + ((W2 >>> 17 | W2 << 15) ^ (W2 >>> 19 | W2 << 13) ^ W2 >>> 10) | 0) | 0, W[j2] = w0;
      }
      T1 = ((H2 + SHA256_K[i3] | 0) + w0 | 0) + (G3 ^ E2 & (F2 ^ G3)) | 0, T1 = T1 + ((E2 >>> 6 | E2 << 26) ^ (E2 >>> 11 | E2 << 21) ^ (E2 >>> 25 | E2 << 7)) | 0, T2 = ((A4 >>> 2 | A4 << 30) ^ (A4 >>> 13 | A4 << 19) ^ (A4 >>> 22 | A4 << 10)) + (A4 & B3 ^ C3 & (A4 ^ B3)) | 0, H2 = G3, G3 = F2, F2 = E2, E2 = D3 + T1 | 0, D3 = C3, C3 = B3, B3 = A4, A4 = T1 + T2 | 0;
      let j1 = i3 + 1 & 15, w1 = W[j1];
      if (i3 >= 16) {
        let W15 = W[j1 + 1 & 15], W2 = W[j1 + 14 & 15];
        w1 = (w1 + ((W15 >>> 7 | W15 << 25) ^ (W15 >>> 18 | W15 << 14) ^ W15 >>> 3) | 0) + (W[j1 + 9 & 15] + ((W2 >>> 17 | W2 << 15) ^ (W2 >>> 19 | W2 << 13) ^ W2 >>> 10) | 0) | 0, W[j1] = w1;
      }
      T1 = ((H2 + SHA256_K[i3 + 1] | 0) + w1 | 0) + (G3 ^ E2 & (F2 ^ G3)) | 0, T1 = T1 + ((E2 >>> 6 | E2 << 26) ^ (E2 >>> 11 | E2 << 21) ^ (E2 >>> 25 | E2 << 7)) | 0, T2 = ((A4 >>> 2 | A4 << 30) ^ (A4 >>> 13 | A4 << 19) ^ (A4 >>> 22 | A4 << 10)) + (A4 & B3 ^ C3 & (A4 ^ B3)) | 0, H2 = G3, G3 = F2, F2 = E2, E2 = D3 + T1 | 0, D3 = C3, C3 = B3, B3 = A4, A4 = T1 + T2 | 0;
    }
    S2[0] = A4 + S2[0] | 0, S2[1] = B3 + S2[1] | 0, S2[2] = C3 + S2[2] | 0, S2[3] = D3 + S2[3] | 0, S2[4] = E2 + S2[4] | 0, S2[5] = F2 + S2[5] | 0, S2[6] = G3 + S2[6] | 0, S2[7] = H2 + S2[7] | 0;
  }
  function sha256OneShotCore(input, len, IV, outputLen, W, S2) {
    S2.set(IV);
    for (let start = 0; ; start += 64) {
      let blockLen = Math.min(64, Math.max(0, len - start)), pos = 0;
      for (; pos + 4 <= blockLen; pos += 4) {
        let offset = start + pos;
        W[pos >>> 2] = input[offset] << 24 | input[offset + 1] << 16 | input[offset + 2] << 8 | input[offset + 3];
      }
      for (let i3 = pos >>> 2; i3 < 16; i3++)
        W[i3] = 0;
      let word = 0, shift = 24;
      for (; pos < blockLen; pos++, shift -= 8)
        word |= input[start + pos] << shift;
      len >= start && blockLen < 64 && (W[pos >>> 2] = word | 128 << shift);
      let last = len - start < 56;
      if (last && (W[15] = len * 8), sha256Compress(S2, W), last)
        break;
    }
    let out = new Uint8Array(outputLen);
    for (let pos = 0; pos < outputLen; pos += 4)
      setBig32(out, pos, S2[pos >>> 2]);
    return out;
  }
  function sha256HashOneShot(input, len, IV, outputLen) {
    let shared = !sha256OneShotBusy, W = shared ? SHA256_W : new Int32Array(16), S2 = shared ? SHA256_S : new Int32Array(8);
    shared && (sha256OneShotBusy = !0);
    try {
      return sha256OneShotCore(input, len, IV, outputLen, W, S2);
    } finally {
      for (let i3 = 0; i3 < 16; i3++)
        W[i3] = 0;
      for (let i3 = 0; i3 < 8; i3++)
        S2[i3] = 0;
      shared && (sha256OneShotBusy = !1);
    }
  }
  function sha256Wrap(stateful, IV) {
    let outputLen = stateful.outputLen;
    return _wrapShortHash(stateful, 119, (input, len) => sha256HashOneShot(input, len, IV, outputLen));
  }
  var SHA2_32B = class extends HashMD {
    // Chaining value in one Int32Array(8), updated in place by the shared sha256Compress().
    S;
    constructor(outputLen, IV) {
      super(64, outputLen, 8, !1);
      let S2 = new Int32Array(8);
      S2.set(IV), this.S = S2;
    }
    get() {
      return this.S;
    }
    _cloneInto(to) {
      return (to ||= new this.constructor()).S.set(this.S), this._cloneIntoMeta(to);
    }
    process(view, offset) {
      for (let i3 = 0; i3 < 16; i3++, offset += 4)
        SHA256_W[i3] = view.getInt32(offset, !1);
      sha256Compress(this.S, SHA256_W);
    }
    roundClean() {
      for (let i3 = 0; i3 < 16; i3++)
        SHA256_W[i3] = 0;
    }
    destroy() {
      this.destroyed = !0, this.buffer.fill(0);
      for (let i3 = 0; i3 < 8; i3++)
        this.S[i3] = 0;
    }
  }, _SHA256 = class extends SHA2_32B {
    constructor() {
      super(32, SHA256_IV);
    }
  };
  var SHA512_K = /* @__PURE__ */ (() => {
    let K = new Uint32Array(160), big2 = BigInt, _2n = big2(2), _3n = big2(3), _2_32n = big2(2 ** 32);
    for (let p3 = 2, i3 = 0; i3 < 160; p3++) {
      let d3 = 2;
      for (; p3 % d3; )
        d3++;
      if (d3 < p3)
        continue;
      let n2 = big2(p3) << big2(192), y3 = big2(Math.ceil(Math.cbrt(p3) * 2 ** 40)) << big2(24), x3;
      do
        x3 = y3, y3 = (_2n * x3 + n2 / (x3 * x3)) / _3n;
      while (y3 < x3);
      K[i3++] = Number(x3 / _2_32n), K[i3++] = Number(x3 % _2_32n);
    }
    return K;
  })(), SHA512_W_H = /* @__PURE__ */ new Uint32Array(16), SHA512_W_L = /* @__PURE__ */ new Uint32Array(16), SHA512_S = /* @__PURE__ */ new Int32Array(16), sha512OneShotBusy = !1;
  function sha512Compress(S2, Wh, Wl) {
    let Ah = S2[0] | 0, Al = S2[1] | 0, Bh = S2[2] | 0, Bl = S2[3] | 0, Ch = S2[4] | 0, Cl = S2[5] | 0, Dh = S2[6] | 0, Dl = S2[7] | 0, Eh = S2[8] | 0, El = S2[9] | 0, Fh = S2[10] | 0, Fl = S2[11] | 0, Gh = S2[12] | 0, Gl = S2[13] | 0, Hh = S2[14] | 0, Hl = S2[15] | 0;
    for (let i3 = 0; i3 < 80; i3++) {
      let j2 = i3 & 15;
      if (i3 >= 16) {
        let xh = Wh[j2 + 1 & 15], xl = Wl[j2 + 1 & 15], yh = Wh[j2 + 14 & 15], yl = Wl[j2 + 14 & 15], s0h = xh >>> 1 ^ xl << 31 ^ xh >>> 8 ^ xl << 24 ^ xh >>> 7, s0l = xh << 31 ^ xl >>> 1 ^ xh << 24 ^ xl >>> 8 ^ xh << 25 ^ xl >>> 7, s1h = yh >>> 19 ^ yl << 13 ^ yh << 3 ^ yl >>> 29 ^ yh >>> 6, s1l = yh << 13 ^ yl >>> 19 ^ yh >>> 29 ^ yl << 3 ^ yh << 26 ^ yl >>> 6, lo = Wl[j2 + 9 & 15] + Wl[j2] + (s0l >>> 0) + (s1l >>> 0);
        Wh[j2] = Wh[j2 + 9 & 15] + Wh[j2] + s0h + s1h + (lo / 2 ** 32 | 0), Wl[j2] = lo;
      }
      let S1h = Eh >>> 14 ^ El << 18 ^ Eh >>> 18 ^ El << 14 ^ Eh << 23 ^ El >>> 9, S1l = Eh << 18 ^ El >>> 14 ^ Eh << 14 ^ El >>> 18 ^ Eh >>> 9 ^ El << 23, t1l = (Hl >>> 0) + SHA512_K[2 * i3 + 1] + Wl[j2] + ((Gl ^ El & (Fl ^ Gl)) >>> 0) + (S1l >>> 0), T1h = Hh + SHA512_K[2 * i3] + Wh[j2] + (Gh ^ Eh & (Fh ^ Gh)) + S1h, S0h = Ah >>> 28 ^ Al << 4 ^ Ah << 30 ^ Al >>> 2 ^ Ah << 25 ^ Al >>> 7, S0l = Ah << 4 ^ Al >>> 28 ^ Ah >>> 2 ^ Al << 30 ^ Ah >>> 7 ^ Al << 25, MAJh = Ah & Bh ^ Ch & (Ah ^ Bh), MAJl = Al & Bl ^ Cl & (Al ^ Bl);
      Hh = Gh, Hl = Gl, Gh = Fh, Gl = Fl, Fh = Eh, Fl = El;
      let el = (Dl >>> 0) + t1l;
      Eh = Dh + T1h + (el / 2 ** 32 | 0) | 0, El = el | 0, Dh = Ch, Dl = Cl, Ch = Bh, Cl = Bl, Bh = Ah, Bl = Al;
      let al = t1l + (S0l >>> 0) + (MAJl >>> 0);
      Ah = T1h + S0h + MAJh + (al / 2 ** 32 | 0) | 0, Al = al | 0;
    }
    let l3 = (S2[1] >>> 0) + (Al >>> 0);
    S2[0] += Ah + (l3 / 2 ** 32 | 0), S2[1] = l3, l3 = (S2[3] >>> 0) + (Bl >>> 0), S2[2] += Bh + (l3 / 2 ** 32 | 0), S2[3] = l3, l3 = (S2[5] >>> 0) + (Cl >>> 0), S2[4] += Ch + (l3 / 2 ** 32 | 0), S2[5] = l3, l3 = (S2[7] >>> 0) + (Dl >>> 0), S2[6] += Dh + (l3 / 2 ** 32 | 0), S2[7] = l3, l3 = (S2[9] >>> 0) + (El >>> 0), S2[8] += Eh + (l3 / 2 ** 32 | 0), S2[9] = l3, l3 = (S2[11] >>> 0) + (Fl >>> 0), S2[10] += Fh + (l3 / 2 ** 32 | 0), S2[11] = l3, l3 = (S2[13] >>> 0) + (Gl >>> 0), S2[12] += Gh + (l3 / 2 ** 32 | 0), S2[13] = l3, l3 = (S2[15] >>> 0) + (Hl >>> 0), S2[14] += Hh + (l3 / 2 ** 32 | 0), S2[15] = l3;
  }
  function sha512PaddedWord(input, len, pos) {
    if (pos + 4 <= len)
      return input[pos] << 24 | input[pos + 1] << 16 | input[pos + 2] << 8 | input[pos + 3];
    let word = 0;
    for (let k3 = 0; k3 < 4 && pos + k3 <= len; k3++)
      word |= (pos + k3 < len ? input[pos + k3] : 128) << 24 - 8 * k3;
    return word;
  }
  function sha512OneShotCore(input, len, IV, outputLen, S2, Wh, Wl) {
    S2.set(IV);
    let end = len < 112 ? 128 : 256;
    for (let block = 0; block < end; block += 128) {
      for (let i3 = 0; i3 < 16; i3++)
        Wh[i3] = sha512PaddedWord(input, len, block + i3 * 8), Wl[i3] = sha512PaddedWord(input, len, block + i3 * 8 + 4);
      block + 128 === end && (Wl[15] = len * 8), sha512Compress(S2, Wh, Wl);
    }
    let out = new Uint8Array(outputLen);
    for (let pos = 0; pos < outputLen; pos += 4)
      setBig32(out, pos, S2[pos >>> 2]);
    return out;
  }
  function sha512HashOneShot(input, len, IV, outputLen) {
    let shared = !sha512OneShotBusy, S2 = shared ? SHA512_S : new Int32Array(16), Wh = shared ? SHA512_W_H : new Uint32Array(16), Wl = shared ? SHA512_W_L : new Uint32Array(16);
    shared && (sha512OneShotBusy = !0);
    try {
      return sha512OneShotCore(input, len, IV, outputLen, S2, Wh, Wl);
    } finally {
      clean(S2, Wh, Wl), shared && (sha512OneShotBusy = !1);
    }
  }
  function sha512Wrap(stateful, IV) {
    let outputLen = stateful.outputLen;
    return _wrapShortHash(stateful, 239, (input, len) => sha512HashOneShot(input, len, IV, outputLen));
  }
  var SHA2_64B = class extends HashMD {
    // Chaining value as sixteen high/low u32 halves: Ah, Al, Bh, Bl, ..., Hh, Hl. The shared
    // compressor updates it in place, so `process()` copies no state in or out. Int32Array matches
    // the compressor's other callers (one element type at every call site).
    S;
    constructor(outputLen, IV) {
      super(128, outputLen, 16, !1), this.S = new Int32Array(IV);
    }
    get() {
      return this.S;
    }
    _cloneInto(to) {
      return (to ||= new this.constructor()).S.set(this.S), this._cloneIntoMeta(to);
    }
    process(view, offset) {
      for (let i3 = 0; i3 < 16; i3++, offset += 8)
        SHA512_W_H[i3] = view.getUint32(offset), SHA512_W_L[i3] = view.getUint32(offset + 4);
      sha512Compress(this.S, SHA512_W_H, SHA512_W_L);
    }
    roundClean() {
      clean(SHA512_W_H, SHA512_W_L);
    }
    destroy() {
      this.destroyed = !0, clean(this.buffer, this.S);
    }
  }, _SHA512 = class extends SHA2_64B {
    constructor() {
      super(64, SHA512_IV);
    }
  };
  var sha256 = /* @__PURE__ */ sha256Wrap(
    /* @__PURE__ */ _createHasher(() => new _SHA256(), /* @__PURE__ */ oidNist(1)),
    SHA256_IV
  );
  var sha512 = /* @__PURE__ */ sha512Wrap(
    /* @__PURE__ */ _createHasher(() => new _SHA512(), /* @__PURE__ */ oidNist(3)),
    SHA512_IV
  );

  // node_modules/@scure/base/index.js
  var freeze2 = (fn) => Object.freeze(fn());
  function isBytes3(a3) {
    return a3 instanceof Uint8Array || ArrayBuffer.isView(a3) && a3.constructor.name === "Uint8Array" && "BYTES_PER_ELEMENT" in a3 && a3.BYTES_PER_ELEMENT === 1;
  }
  function abytes3(b) {
    if (!isBytes3(b))
      throw new TypeError("Uint8Array expected");
  }
  function afn(input) {
    if (typeof input != "function")
      throw new TypeError("function expected");
    return !0;
  }
  function astr(label, input) {
    if (typeof input != "string")
      throw new TypeError(`${label}: string expected`);
    return !0;
  }
  function anumber2(n2, title = "number") {
    if (typeof n2 != "number")
      throw new TypeError(`${title}: expected number, got ${typeof n2}`);
    if (!Number.isSafeInteger(n2))
      throw new RangeError(`${title}: expected safe integer, got ${n2}`);
  }
  function chain(...args) {
    let id = (a3) => a3, wrap = (a3, b) => (c3) => a3(b(c3)), encode = args.map((x3) => x3.encode).reduceRight(wrap, id), decode = args.map((x3) => x3.decode).reduce(wrap, id);
    return { encode, decode };
  }
  function bytesChain(...args) {
    return chain(...args);
  }
  function normalize(fn) {
    return afn(fn), { encode: (from) => from, decode: (to) => fn(to) };
  }
  var powers = /* @__PURE__ */ (() => {
    let res = [];
    for (let i3 = 0; i3 < 40; i3++)
      res.push(2 ** i3);
    return res;
  })();
  var asciiDecoder = /* @__PURE__ */ (() => {
    try {
      let decoder = new TextDecoder();
      return decoder.decode(Uint8Array.of(65, 48, 43, 127)) === "A0+\x7F" ? decoder : void 0;
    } catch {
      return;
    }
  })(), B2S_CHUNK = 8192;
  function charcodesToString(codes) {
    let len = codes.length;
    if (asciiDecoder !== void 0 && len >= 12)
      return asciiDecoder.decode(codes);
    if (len <= B2S_CHUNK)
      return String.fromCharCode.apply(null, codes);
    let res = "";
    for (let i3 = 0; i3 < len; i3 += B2S_CHUNK)
      res += String.fromCharCode.apply(null, codes.subarray(i3, i3 + B2S_CHUNK));
    return res;
  }
  function radix2(bits) {
    if (anumber2(bits), bits <= 0 || bits > 8)
      throw new RangeError("radix2: bits should be in (0..8]");
    let mask = powers[bits] - 1;
    return {
      encode: (bytes) => {
        abytes3(bytes);
        let len = bytes.length, res = new Uint8Array(Math.ceil(len * 8 / bits)), carry = 0, pos = 0, j2 = 0;
        for (let i3 = 0; i3 < len; )
          for (i3 + 2 < len ? (carry = carry << 24 | bytes[i3] << 16 | bytes[i3 + 1] << 8 | bytes[i3 + 2], pos += 24, i3 += 3) : (carry = (carry << 8 | bytes[i3]) & 65535, pos += 8, i3++); pos -= bits, res[j2++] = carry >> pos & mask, !(pos < bits); )
            ;
        return pos > 0 && (res[j2] = carry << bits - pos & mask), res;
      },
      decode: (digits) => {
        let len = digits.length, res = new Uint8Array(Math.floor(len * bits / 8)), carry = 0, pos = 0, j2 = 0;
        for (let i3 = 0; i3 < len; i3++)
          for (carry = (carry << bits | digits[i3]) & 65535, pos += bits; pos >= 8; pos -= 8)
            res[j2++] = carry >> pos - 8 & 255;
        if (carry = carry << 8 - pos & 255, pos >= bits)
          throw new Error("Excess padding");
        if (carry > 0)
          throw new Error(`Non-zero padding: ${carry}`);
        return res;
      }
    };
  }
  function alphabet(letters, aliases) {
    let len = letters.length;
    if (len > 128)
      throw new Error("alphabet: max 128 letters");
    let encTable = new Uint8Array(len), decTable = new Int8Array(128).fill(-1);
    for (let i3 = 0; i3 < len; i3++) {
      let code = letters.charCodeAt(i3);
      if (letters.codePointAt(i3) !== code || code > 127)
        throw new Error("alphabet: single-char ASCII letters only");
      encTable[i3] = code, decTable[code] = i3;
    }
    if (aliases !== void 0)
      for (let alias of Object.keys(aliases)) {
        let code = alias.charCodeAt(0), target = decTable[aliases[alias].charCodeAt(0)];
        if (alias.length !== 1 || code > 127 || target === void 0 || target === -1)
          throw new Error(`alphabet: invalid alias ${alias}`);
        decTable[code] = target;
      }
    return {
      encode: (digits) => {
        let codes = new Uint8Array(digits.length);
        for (let i3 = 0; i3 < digits.length; i3++) {
          let d3 = digits[i3], code = encTable[d3];
          if (code === void 0)
            throw new Error(`alphabet.encode: invalid digit ${d3}`);
          codes[i3] = code;
        }
        return charcodesToString(codes);
      },
      decode: (input) => {
        astr("decode", input);
        let slen = input.length, digits = new Uint8Array(slen);
        for (let i3 = 0; i3 < slen; i3++) {
          let code = input.charCodeAt(i3), digit = code < 128 ? decTable[code] : -1;
          if (digit === -1)
            throw new Error(`Unknown letter "${input[i3]}". Allowed: ${letters}`);
          digits[i3] = digit;
        }
        return digits;
      }
    };
  }
  function padding(bits, chr = "=") {
    return anumber2(bits), astr("padding", chr), {
      encode(data) {
        for (; data.length * bits % 8; )
          data += chr;
        return data;
      },
      decode(input) {
        astr("decode", input);
        let end = input.length;
        if (end * bits % 8)
          throw new Error("padding: invalid length");
        for (; end > 0 && input[end - 1] === chr; end--)
          if ((end - 1) * bits % 8 === 0)
            throw new Error("padding: excess padding");
        return input.slice(0, end);
      }
    };
  }
  var hasBase64Builtin = typeof Uint8Array.from([]).toBase64 == "function" && typeof Uint8Array.fromBase64 == "function", ASCII_WHITESPACE = /[\t\n\f\r ]/, decodeBase64Builtin = (s3, isUrl) => {
    astr("base64", s3);
    let alphabet2 = isUrl ? "base64url" : "base64";
    if (s3.length > 0 && ASCII_WHITESPACE.test(s3))
      throw new Error("invalid base64");
    return Uint8Array.fromBase64(s3, { alphabet: alphabet2, lastChunkHandling: "strict" });
  }, base64Fallback = /* @__PURE__ */ freeze2(() => bytesChain(radix2(6), alphabet("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"), padding(6)));
  var base64 = /* @__PURE__ */ freeze2(() => hasBase64Builtin ? {
    encode(b) {
      return abytes3(b), b.toBase64();
    },
    decode(s3) {
      return decodeBase64Builtin(s3, !1);
    }
  } : base64Fallback);
  var B58_GROUP = 656356768;
  var RADIX_BASE_N_MAX_LENGTH = 65536, BASE_N_MAX_BYTES = 2048, BASE_N_MAX_CHARS = 4096, radixBaseN = (BASE, GROUP) => ({
    encode: (bytes) => {
      abytes3(bytes);
      let blen = bytes.length;
      if (blen === 0)
        return new Uint8Array(0);
      if (blen >= RADIX_BASE_N_MAX_LENGTH)
        throw new Error("invalid length");
      let zeros = 0;
      for (; zeros < blen - 1 && bytes[zeros] === 0; )
        zeros++;
      let nlimbs = Math.ceil(blen / 2), limbs = new Uint16Array(nlimbs), odd = blen & 1;
      odd && (limbs[0] = bytes[0]);
      for (let i3 = odd, j3 = odd; i3 < blen; i3 += 2, j3++)
        limbs[j3] = bytes[i3] << 8 | bytes[i3 + 1];
      let groups = [], pos = 0;
      for (; pos < nlimbs; ) {
        let carry = 0;
        for (let i3 = pos; i3 < nlimbs; i3++) {
          let cur = carry * 65536 + limbs[i3], q2 = Math.floor(cur / GROUP);
          carry = cur - q2 * GROUP, limbs[i3] = q2, q2 === 0 && i3 === pos && pos++;
        }
        groups.push(carry);
      }
      let top = groups.length - 1, sig = top * 5;
      for (let v3 = groups[top]; sig++, !(v3 < BASE); v3 = Math.floor(v3 / BASE))
        ;
      let res = new Uint8Array(zeros + sig), j2 = res.length - 1;
      for (let g3 = 0; g3 < top; g3++) {
        let v3 = groups[g3];
        for (let k3 = 0; k3 < 5; k3++)
          res[j2--] = v3 % BASE, v3 = Math.floor(v3 / BASE);
      }
      for (let v3 = groups[top]; j2 >= zeros; v3 = Math.floor(v3 / BASE))
        res[j2--] = v3 % BASE;
      return res;
    },
    decode: (digits) => {
      abytes3(digits);
      let dlen = digits.length;
      if (dlen === 0)
        return new Uint8Array(0);
      if (dlen >= RADIX_BASE_N_MAX_LENGTH)
        throw new Error("invalid length");
      let zeros = 0;
      for (; zeros < dlen - 1 && digits[zeros] === 0; )
        zeros++;
      let limbs = new Uint16Array(Math.ceil(dlen * 6 / 16) + 1), used = 0, i3 = 0, group = dlen % 5 || 5;
      for (; i3 < dlen; ) {
        let gval = 0, factor = 1;
        for (let end = i3 + group; i3 < end; i3++) {
          let d3 = digits[i3];
          if (d3 >= BASE)
            throw new Error(`invalid integer: ${d3}`);
          gval = gval * BASE + d3, factor *= BASE;
        }
        group = 5;
        let carry = gval;
        for (let k3 = 0; k3 < used; k3++) {
          let cur = limbs[k3] * factor + carry;
          carry = Math.floor(cur / 65536), limbs[k3] = cur - carry * 65536;
        }
        for (; carry > 0; carry = Math.floor(carry / 65536))
          limbs[used++] = carry % 65536;
      }
      let valueBytes = used === 0 ? 1 : used * 2 - (limbs[used - 1] < 256 ? 1 : 0), res = new Uint8Array(zeros + valueBytes), j2 = res.length - 1;
      for (let k3 = 0; k3 < used; k3++) {
        let limb = limbs[k3];
        res[j2--] = limb & 255, j2 >= zeros && (res[j2--] = limb >> 8);
      }
      return res;
    }
  }), genBaseN = (radix, abc) => {
    let letters = alphabet(abc);
    return {
      encode(bytes) {
        if (abytes3(bytes), bytes.length > BASE_N_MAX_BYTES)
          throw new Error("invalid length");
        return letters.encode(radix.encode(bytes));
      },
      decode(str) {
        if (astr("baseN.decode", str), str.length > BASE_N_MAX_CHARS)
          throw new Error("invalid length");
        return radix.decode(letters.decode(str));
      }
    };
  }, radix58 = /* @__PURE__ */ radixBaseN(58, B58_GROUP);
  var genBase58 = (abc) => genBaseN(radix58, abc), base58 = /* @__PURE__ */ freeze2(() => genBase58("123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"));
  var hexFallback = /* @__PURE__ */ freeze2(() => bytesChain(
    radix2(4),
    // Case-insensitive decode via table aliases instead of a toLowerCase pass.
    alphabet("0123456789abcdef", { A: "a", B: "b", C: "c", D: "d", E: "e", F: "f" }),
    normalize((s3) => {
      if (astr("hex", s3), s3.length % 2 !== 0)
        throw new TypeError(`hex.decode: odd-length string (${s3.length})`);
      return s3;
    })
  ));
  var hasHexBuiltin = /* Require both directions before enabling the native hex path so encode/decode stay symmetric. */ typeof Uint8Array.from([]).toHex == "function" && typeof Uint8Array.fromHex == "function", hexBuiltin = {
    // Keep local type guards so the native path preserves library-level input errors.
    // Native toHex emits lowercase hex, matching the fallback alphabet and Node's hex strings.
    encode(data) {
      return abytes3(data), data.toHex();
    },
    // Native fromHex accepts either hex case and rejects odd-length / non-hex syntax.
    decode(s3) {
      return astr("hex", s3), Uint8Array.fromHex(s3);
    }
  }, hex = /* @__PURE__ */ freeze2(() => hasHexBuiltin ? hexBuiltin : hexFallback);

  // src/mover.ts
  hashes.sha512 = sha512;
  var USDT = "0x55d398326f99059ff775485246999027b3197955", IN = `nep141:bnb-${USDT}.omdep.near`, BNB = "nep141:bnb.omdep.near", CENT = 10n ** 16n, GAS = 200, MOST = 5e4, PRIVATE = new RegExp(`^(imt:[0-9a-f]{64}:)?${IN.replace(/\./g, "\\.")}$`), NEAR_KEY = "reYaWhvwu8Jzo3WUM3zhn6VrhuMEF4eADL17qtRVifc", MAGIC = "5628f6c600", utf = new TextEncoder(), Say = class extends Error {
  }, DOORWORDS = "We couldn't open your wallet app. Check your connection, or turn off your ad blocker for this site, then try again.", stable = (v3) => Array.isArray(v3) ? `[${v3.map(stable).join()}]` : v3 && typeof v3 == "object" ? `{${Object.keys(v3).filter((k3) => v3[k3] !== void 0).sort().map((k3) => JSON.stringify(k3) + ":" + stable(v3[k3])).join()}}` : JSON.stringify(v3);
  function genuine(r3) {
    try {
      let q2 = r3.quoteRequest, o3 = r3.quote, s3 = {};
      for (let k3 of ["dry", "swapType", "slippageTolerance", "originAsset", "depositType", "destinationAsset", "amount", "refundTo", "refundType", "recipient", "recipientType", "deadline"]) s3[k3] = q2[k3];
      for (let k3 of ["quoteWaitingTimeMs", "referral", "virtualChainRecipient", "virtualChainRefundRecipient", "customRecipientMsg"]) s3[k3] = q2[k3] || void 0;
      for (let k3 of ["amountIn", "amountInFormatted", "amountInUsd", "minAmountIn", "amountOut", "amountOutFormatted", "amountOutUsd", "minAmountOut"]) s3[k3] = o3[k3];
      for (let k3 of ["depositAddress", "depositMemo", "deadline", "timeWhenInactive", "timeEstimate", "refundFee", "withdrawFee"]) o3[k3] && (s3[k3] = o3[k3]);
      return s3.timestamp = r3.timestamp, verify(base58.decode(String(r3.signature).replace(/^ed25519:/, "")), utf.encode(base58.encode(sha256(utf.encode(stable(s3))))), base58.decode(NEAR_KEY));
    } catch {
      return !1;
    }
  }
  function check(r3, kind, old, to, units, now = Date.now()) {
    let no = (why) => {
      throw new Say(`We stopped. ${why} Nothing has moved.`);
    }, q2 = r3?.quoteRequest, o3 = r3?.quote;
    if (!q2 || !o3 || !genuine(r3)) return no("The answer wasn't signed by NEAR Intents.");
    let priv = "CONFIDENTIAL_INTENTS", want = kind === "in" ? { swapType: "EXACT_INPUT", depositType: "ORIGIN_CHAIN", refundType: "ORIGIN_CHAIN", recipientType: priv, recipient: old, destinationAsset: IN } : { swapType: kind === "out" ? "EXACT_OUTPUT" : "EXACT_INPUT", depositType: priv, refundType: priv, recipientType: "DESTINATION_CHAIN", recipient: to, destinationAsset: kind === "gas" ? BNB : IN };
    for (let [k3, v3] of Object.entries({ ...want, dry: !1, originAsset: IN, refundTo: old, amount: String(units), confidentiality: "advanced" })) if (q2[k3] !== v3) return no("The answer didn't match what you asked for.");
    if (q2.appFees?.length || q2.customRecipientMsg || q2.virtualChainRecipient || q2.virtualChainRefundRecipient || o3.depositMemo) return no("The answer had something extra in it.");
    let n2 = (v3) => typeof v3 == "string" && /^[0-9]{1,30}$/.test(v3) ? BigInt(v3) : no("An amount didn't make sense."), pay = n2(o3.amountIn), gets = n2(o3.minAmountOut), extra = units / 100n + CENT * 30n;
    if ((kind === "out" ? pay < units || pay > units + extra || gets < units : pay !== units) || (kind === "in" || kind === "rest") && gets + extra < units) return no("The fee was too high.");
    if (kind === "gas" && !(Number(o3.amountOutUsd) > Number(o3.amountInUsd) * 0.9 && gets > 0n)) return no("The BNB price was off.");
    let until = Date.parse(o3.deadline), at = Date.parse(r3.timestamp);
    return !(until > now + 6e4) || !(Math.abs(now - at) < 6e5) ? no("The answer was out of date. Check your device's clock.") : typeof o3.depositAddress != "string" || !(kind === "in" ? /^0x[0-9a-fA-F]{40}$/ : /^[0-9a-f]{64}$/).test(o3.depositAddress) ? no("The destination didn't look right.") : { id: o3.depositAddress, pay, until };
  }
  function checkWords(payload, old, t3, now = Date.now()) {
    let p3;
    try {
      p3 = JSON.parse(payload);
    } catch {
      throw new Say("We stopped. The message to sign was broken. Nothing has moved.");
    }
    let i3 = p3.intents?.[0], keys = (o3, k3) => Object.keys(o3).sort().join() === k3, n2 = (() => {
      try {
        return hex.encode(base64.decode(p3.nonce));
      } catch {
        return "";
      }
    })(), until = Date.parse(p3.deadline);
    if (!keys(p3, "deadline,intents,nonce,signer_id,verifying_contract") || p3.signer_id !== old || p3.verifying_contract !== "intents.far" || p3.intents.length !== 1 || !keys(i3, "intent,receiver_id,tokens") || i3.intent !== "transfer" || i3.receiver_id !== t3.id || Object.keys(i3.tokens).length !== 1 || !PRIVATE.test(Object.keys(i3.tokens)[0]) || Object.values(i3.tokens)[0] !== String(t3.pay) || n2.length !== 64 || !n2.startsWith(MAGIC) || !(until > now) || until > now + 8 * 864e5) throw new Say("We stopped. The message to sign didn't match your box. Nothing has moved.");
    return until;
  }
  function packSignature(sig) {
    if (!/^0x[0-9a-fA-F]{130}$/.test(sig)) throw new Say("This kind of wallet can't sign the way NEAR Intents needs. Use an ordinary wallet such as MetaMask.");
    let b = hex.decode(sig.slice(2).toLowerCase());
    if (b[64] >= 27 && (b[64] -= 27), b[64] > 1) throw new Say("Your wallet gave a signature we can't use.");
    return "secp256k1:" + base58.encode(b);
  }
  function nonce(salt, until, now = Date.now()) {
    if (!/^[0-9a-f]{8}$/.test(salt)) throw new Say("NEAR Intents didn't answer. Try again.");
    let b = new Uint8Array(32), d3 = new DataView(b.buffer);
    return b.set(hex.decode(MAGIC)), b.set(hex.decode(salt), 5), d3.setBigUint64(9, BigInt(until) * 1000000n, !0), d3.setBigUint64(17, BigInt(now) * 1000000n, !0), crypto.getRandomValues(b.subarray(25)), base64.encode(b);
  }
  var payData = (to, units) => "0xa9059cbb" + to.slice(2).toLowerCase().padStart(64, "0") + units.toString(16).padStart(64, "0"), HARD = { busy: "Too many tries at once. Wait a minute, then try again.", refused: "NEAR Intents turned this down. Nothing has moved. Try again in a few minutes.", unknown: "NEAR Intents doesn't know this one yet. Try again in a minute.", unreachable: "We couldn't reach NEAR Intents. Try again in a minute." }, Mover = class _Mover {
    token = "";
    me;
    eth;
    net;
    constructor(me, eth, net = (u3, i3) => fetch(u3, i3)) {
      this.me = me, this.eth = eth, this.net = net;
    }
    static async connect(eth, old, net) {
      if (!eth) throw new Say("No wallet found here. Open this page in a browser with your wallet, or inside your wallet app's own browser.");
      let [a3] = await eth.request({ method: "eth_requestAccounts" });
      if (a3 = String(a3 ?? "").toLowerCase(), !/^0x[0-9a-f]{40}$/.test(a3)) throw new Say("Your wallet didn't share an account.");
      if (old && a3 !== old.toLowerCase()) throw new Say(`Your wallet is on ${brief(a3)}. Switch it to ${brief(old)}, the one you're leaving.`);
      return new _Mover(a3, eth, net);
    }
    async still() {
      let [a3] = await this.eth.request({ method: "eth_accounts" });
      if (String(a3 ?? "").toLowerCase() !== this.me) throw new Say(`Your wallet switched accounts. Switch it back to ${brief(this.me)}.`);
    }
    async chain() {
      let on = async () => Number(await this.eth.request({ method: "eth_chainId" })) === 56;
      if (!await on()) {
        try {
          await this.eth.request({ method: "wallet_switchEthereumChain", params: [{ chainId: "0x38" }] });
        } catch (e3) {
          if (e3?.code === 4001) throw e3;
          await this.eth.request({ method: "wallet_addEthereumChain", params: [{ chainId: "0x38", chainName: "BNB Smart Chain", nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 }, rpcUrls: ["https://bsc-dataseed.bnbchain.org"], blockExplorerUrls: ["https://bscscan.com"] }] });
        }
        if (!await on()) throw new Say("Switch your wallet to BNB Smart Chain.");
      }
    }
    async ask(what, body = {}) {
      let r3, j2;
      try {
        r3 = await this.net("/api/near", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ do: what, ...body }), credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(3e4) }), j2 = await r3.json();
      } catch {
        throw new Say(HARD.unreachable);
      }
      if (!r3.ok) {
        let e3 = new Say(HARD[j2?.error] ?? "Something went wrong on our side. Nothing has moved.");
        throw e3.code = j2?.error, e3;
      }
      return j2;
    }
    async read(to, data) {
      let v3 = await this.eth.request({ method: "eth_call", params: [{ to, data }, "latest"] });
      if (!/^0x[0-9a-fA-F]{1,64}$/.test(v3)) throw new Say("Your wallet couldn't read your balance.");
      return BigInt(v3);
    }
    /** Pays the money into this wallet's own private balance. `save` runs before the wallet opens, so a closed tab can't lose track. */
    async payIn(cents, save2) {
      await this.chain(), await this.still();
      let units = BigInt(cents) * CENT;
      if (await this.read(USDT, "0x70a08231" + this.me.slice(2).padStart(64, "0")) < units) throw new Say("Your old wallet doesn't have enough USDT yet. Top it up on BNB Smart Chain (BEP20), then press this again.");
      let gas = 90000n, price = BigInt(await this.eth.request({ method: "eth_gasPrice" })) * 11n / 10n;
      if (BigInt(await this.eth.request({ method: "eth_getBalance", params: [this.me, "latest"] })) < gas * price) throw new Say("Your old wallet needs a little BNB for the network fee. A few cents is plenty.");
      let t3 = check(await this.ask("in", { old: this.me, amount: String(units) }), "in", this.me, this.me, units);
      return await this.still(), save2(t3), await this.eth.request({ method: "eth_sendTransaction", params: [{ from: this.me, to: USDT, data: payData(t3.id, units), value: "0x0", gas: "0x" + gas.toString(16), gasPrice: "0x" + price.toString(16) }] });
    }
    async mined(tx) {
      let r3 = await this.eth.request({ method: "eth_getTransactionReceipt", params: [tx] });
      return r3 ? Number(r3.status) === 1 ? "yes" : "no" : "wait";
    }
    /** Signs one box. Nothing leaves until `send`. */
    async sign(kind, to, units) {
      await this.still(), to = to.toLowerCase();
      let t3 = check(await this.ask(kind, kind === "gas" ? { old: this.me, to } : { old: this.me, to, amount: String(units) }), kind, this.me, to, units), { payload } = await this.ask("intent", { old: this.me, ticket: t3.id }), until = checkWords(payload, this.me, t3);
      return { t: t3, s: { payload, signature: await this.words(payload), until } };
    }
    async words(s3) {
      return await this.still(), packSignature(await this.eth.request({ method: "personal_sign", params: ["0x" + hex.encode(utf.encode(s3)), this.me] }));
    }
    async send(s3) {
      if (!(await this.ask("submit", { payload: s3.payload, signature: s3.signature })).ok) throw new Say(HARD.unreachable);
    }
    async fate(id) {
      let { status } = await this.ask("status", { ticket: id });
      return { SUCCESS: "done", REFUNDED: "back", FAILED: "back", INCOMPLETE_DEPOSIT: "short", PENDING_DEPOSIT: "waiting" }[status] ?? "moving";
    }
    /** What's still in the private balance, in USDT units. Goes straight to NEAR Intents, not through us. */
    async balance() {
      let far = async (path, init) => {
        try {
          let r3 = await this.net("https://1click.chaindefuser.com/v0/" + path, { ...init, credentials: "omit", referrerPolicy: "no-referrer", signal: AbortSignal.timeout(2e4) });
          return [r3.status, await r3.json()];
        } catch {
          throw new Say(HARD.unreachable);
        }
      };
      for (let go = 0; go < 2; go++) {
        if (!this.token) {
          let { salt } = await this.ask("salt"), until = Date.now() + 3e5, payload = JSON.stringify({ signer_id: this.me, verifying_contract: "intents.near", deadline: new Date(until).toISOString(), nonce: nonce(salt, until), intents: [] }), [c4, j3] = await far("auth/authenticate", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ signedData: { standard: "erc191", payload, signature: await this.words(payload) } }) });
          if (c4 > 299 || typeof j3.accessToken != "string") throw new Say("NEAR Intents didn't accept the sign-in. Try again.");
          this.token = j3.accessToken;
        }
        let [c3, j2] = await far("account/balances", { headers: { authorization: "Bearer " + this.token } });
        if (c3 === 401) {
          this.token = "";
          continue;
        }
        if (c3 !== 200 || !Array.isArray(j2.balances)) break;
        let mine = j2.balances.filter((b) => PRIVATE.test(String(b?.tokenId)));
        if (!mine.every((b) => /^[0-9]{1,30}$/.test(b.available))) break;
        return mine.reduce((sum, b) => sum + BigInt(b.available), 0n);
      }
      throw new Say("NEAR Intents couldn't show your private balance. Your money is safe there. Try again in a minute.");
    }
  }, brief = (a3) => a3.slice(0, 6) + "\u2060\u2026\u2060" + a3.slice(-4), excuse = (e3) => e3 instanceof Say ? e3.message : e3?.signin ? DOORWORDS : e3?.code === 4001 || /reject|denied|cancel/i.test(String(e3?.message)) ? "You cancelled it in your wallet. Nothing has moved." : e3?.code === -32002 ? "Your wallet is already waiting for you. Open it." : "Your wallet didn't finish. Open it, check, and try again.";

  // src/record.ts
  var KEY = "newkeys.move", A3 = /^0x[0-9a-f]{40}$/;
  function load() {
    try {
      let r3 = JSON.parse(localStorage.getItem(KEY) ?? "null");
      return r3?.v === 1 && A3.test(r3.old) && A3.test(r3.to) && r3.old !== r3.to && Array.isArray(r3.boxes) && r3.boxes.length < 12 && r3.boxes.every((b) => Number.isSafeInteger(b.cents) && b.cents > 0 && Number.isFinite(b.at) && ["wait", "sent", "done"].includes(b.s)) ? r3 : null;
    } catch {
      return null;
    }
  }
  function save(r3) {
    try {
      let s3 = JSON.stringify(r3);
      return localStorage.setItem(KEY, s3), localStorage.getItem(KEY) === s3;
    } catch {
      return !1;
    }
  }
  function forget() {
    try {
      localStorage.removeItem(KEY);
    } catch {
    }
  }
  function reminders(r3) {
    let z3 = (t3) => new Date(t3).toISOString().replace(/[-:]|\.\d+/g, "");
    return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//reminder//EN", ...r3.boxes.filter((b) => b.s === "wait").flatMap((b, i3) => ["BEGIN:VEVENT", `UID:${z3(b.at)}-${i3}@reminder`, `DTSTAMP:${z3(Date.now())}`, `DTSTART:${z3(b.at)}`, `DTEND:${z3(b.at + 6e5)}`, "SUMMARY:Reminder", "BEGIN:VALARM", "ACTION:DISPLAY", "DESCRIPTION:Reminder", "TRIGGER:PT0M", "END:VALARM", "END:VEVENT"]), "END:VCALENDAR", ""].join(`\r
`);
  }

  // src/signin/door.ts
  var KEY2 = "door", q = new URLSearchParams(location.search), returning = q.has("privy_oauth_code") && q.has("privy_oauth_state");
  if (returning) try {
    let h3 = sessionStorage.getItem("door.hash");
    h3 && !location.hash && history.replaceState(null, "", location.pathname + location.search + h3);
  } catch {
  }
  var own = () => window.ethereum, note = (v3) => {
    try {
      v3 ? localStorage.setItem(KEY2, v3) : localStorage.removeItem(KEY2);
    } catch {
    }
  }, byEmail = () => {
    try {
      return localStorage.getItem(KEY2) === "email";
    } catch {
      return !1;
    }
  }, load2 = () => import("./signin/kit.js"), closed = () => Object.assign(new Error("closed"), { code: 4001, closed: !0 });
  function ask(l3) {
    return new Promise((ok, bad) => {
      let d3 = document.createElement("dialog"), add = (tag, cls, text, go) => {
        let n2 = document.createElement(tag);
        return n2.className = cls, n2.textContent = text, go && (n2.type = "button", n2.onclick = () => {
          if (go === "x")
            return d3.close(), bad(closed());
          go === "wallet" && d3.close(), ok(go);
        }), d3.append(n2), n2;
      };
      d3.className = "door", add("button", "doorx", "\xD7", "x").setAttribute("aria-label", "Close");
      let h3 = add("h2", "", l3.title);
      h3.id = "door-t", d3.setAttribute("aria-labelledby", "door-t"), add("p", "", l3.line), add("button", "btn doorgo", "Continue with email or Google", "email"), add("button", "btn doorwallet", "I have a crypto wallet", own() ? "wallet" : "phone"), own() && add("button", "doorphone", "It's on my phone", "phone"), add("p", "doorfine", "New to crypto? Use your email. No password, no app, nothing to set up."), d3.oncancel = () => bad(closed()), d3.onclose = () => d3.remove(), d3.onclick = (e3) => {
        e3.target === d3 && !d3.classList.contains("busy") && (d3.close(), bad(closed()));
      }, document.body.append(d3), d3.showModal();
    });
  }
  function hold() {
    let d3 = document.querySelector("dialog.door"), fresh = !d3;
    d3 ??= document.createElement("dialog"), d3.className = "door busy", d3.replaceChildren(), d3.oncancel = (e3) => e3.preventDefault(), d3.onclose = () => d3.remove();
    let s3 = document.createElement("i"), h3 = document.createElement("h2");
    return h3.textContent = "One moment\u2026", h3.setAttribute("role", "status"), d3.append(s3, h3), fresh && (document.body.append(d3), d3.showModal()), () => {
      d3.open && d3.close();
    };
  }
  var slow = (x3) => {
    throw x3?.closed || x3?.code === 4001 ? x3 : (console.warn("Sign-in:", x3?.message ?? x3), Object.assign(new Error("signin"), { signin: !0 }));
  };
  async function enter(l3) {
    let pick = l3.email ? returning || byEmail() ? "email" : await ask(l3) : own() ? "wallet" : "phone";
    if (pick === "wallet") return own();
    let done = hold();
    try {
      let kit = await load2();
      if (pick === "phone") return await kit.phone(l3, done);
      try {
        sessionStorage.setItem("door.hash", location.hash);
      } catch {
      }
      return note("email"), await kit.email(l3, returning, done);
    } catch (x3) {
      return pick === "email" && note(), slow(x3);
    } finally {
      done();
    }
  }

  // src/main.tsx
  var LEAST = 500, WHY = { shape: "That isn't a full wallet address. It starts with 0x and has 42 characters.", typo: "One of the letters is wrong. Copy the address again rather than typing it.", zero: "That address belongs to nobody. Money sent there is lost." }, qty = (n2) => n2 >= 1e3 ? Math.floor(n2).toLocaleString("en-US") : n2 >= 1 ? (Math.floor(n2 * 100) / 100).toString() : n2 < 1e-4 ? "under 0.0001" : (Math.floor(n2 * 1e4) / 1e4).toString(), tagsOf = (x3) => x3.items.slice(0, 4).map((i3) => ({ name: i3.name, value: i3.cents === null ? qty(i3.amount) : usd(i3.cents) })), when = (t3) => new Date(t3).toLocaleString([], { weekday: "short", hour: "numeric", minute: "2-digit" }), held, wallet = async () => held ??= await enter({ chain: 56, rpc: "https://bsc-dataseed.bnbchain.org", color: "#0f7a55", dark: !1, email: !1, title: "", line: "" }), watcher = (me) => new Mover(me, { request: async () => {
    throw new Say("No wallet");
  } }), Title = ({ children }) => {
    let r3 = _2(null);
    return d2(() => {
      r3.current?.focus({ preventScroll: !0 }), scrollTo(0, 0);
    }, []), /* @__PURE__ */ k("h1", { ref: r3, tabIndex: -1 }, children);
  }, STEPS = ["Peek", "New home", "Boxes", "Move"], Shell = ({ step, art, children }) => /* @__PURE__ */ k("div", { class: "app" }, /* @__PURE__ */ k("header", { class: "bar" }, /* @__PURE__ */ k("a", { class: "logo", href: "#" }, /* @__PURE__ */ k(Logo, null)), /* @__PURE__ */ k("ol", { class: "steps", "aria-label": "Your move" }, STEPS.map((n2, i3) => /* @__PURE__ */ k("li", { class: i3 + 1 < step ? "past" : i3 + 1 === step ? "now" : "", "aria-current": i3 + 1 === step ? "step" : void 0 }, /* @__PURE__ */ k("i", null, i3 + 1 < step ? "\u2713" : i3 + 1), /* @__PURE__ */ k("span", null, n2))))), /* @__PURE__ */ k("main", { class: "desk" }, /* @__PURE__ */ k("div", { class: "work" }, children), /* @__PURE__ */ k("div", { class: "side" }, art))), Yard = ({ tags = [], state, van }) => /* @__PURE__ */ k("div", { class: "yard" }, /* @__PURE__ */ k(House, { tags, state }), van && /* @__PURE__ */ k("div", { class: "parked" }, /* @__PURE__ */ k(Van, null)));
  function Field({ onGood }) {
    let [v3, set] = s2(""), [err, setErr] = s2(""), [busy, setBusy] = s2(!1), alive = _2(!0);
    y2(() => () => {
      alive.current = !1;
    }, []);
    let go = async (raw) => {
      if (busy) return;
      let a3 = raw.trim(), c3 = checkAddress(a3);
      if (c3 !== "ok") return setErr(WHY[c3]);
      setErr(""), setBusy(!0);
      let msg;
      try {
        let x3 = await look(a3);
        if (!alive.current) return;
        msg = onGood(a3.toLowerCase(), x3);
      } catch {
        msg = "We couldn't reach BNB Chain, so we can't tell you anything about this wallet. Check your connection and try again.";
      }
      alive.current && (setBusy(!1), setErr(msg || ""));
    };
    return /* @__PURE__ */ k("form", { onSubmit: (e3) => {
      e3.preventDefault(), go(v3);
    }, noValidate: !0 }, /* @__PURE__ */ k("button", { type: "button", class: "btn big", disabled: busy, onClick: async () => {
      if (!busy)
        try {
          let eth = await wallet(), [a3] = await eth.request({ method: "eth_requestAccounts" });
          if (!a3) throw new Say("Your wallet didn't share an address.");
          alive.current && (set(a3), go(a3));
        } catch (e3) {
          alive.current && setErr(excuse(e3).replace(" Nothing has moved.", ""));
        }
    } }, busy ? "Peeking\u2026" : "Use my wallet"), /* @__PURE__ */ k("p", { class: "or" }, "or paste an address"), /* @__PURE__ */ k("label", { for: "a" }, "Wallet address"), /* @__PURE__ */ k("input", { id: "a", value: v3, onInput: (e3) => {
      set(e3.currentTarget.value), setErr("");
    }, placeholder: "0x", autocomplete: "off", autocapitalize: "off", spellcheck: !1, maxLength: 60, "aria-invalid": !!err, "aria-describedby": "err" }), /* @__PURE__ */ k("p", { id: "err", class: "err", role: "alert" }, err), /* @__PURE__ */ k("button", { class: "btn ghost", disabled: busy }, "Look inside"));
  }
  function NewHome({ old, found, done }) {
    let [v3, set] = s2(""), [clean2, setClean] = s2(!1), [err, setErr] = s2("");
    return /* @__PURE__ */ k("form", { onSubmit: (e3) => {
      e3.preventDefault();
      let c3 = checkAddress(v3);
      if (c3 !== "ok") return setErr(WHY[c3]);
      if (same(v3, old)) return setErr("That's the wallet you're leaving. Use a brand new one.");
      if (!clean2) return setErr("If it's been used before, it may already lead back to you. Make a new one, then tick the box.");
      done(v3.trim().toLowerCase());
    }, noValidate: !0 }, /* @__PURE__ */ k("label", { for: "b" }, "New wallet address"), /* @__PURE__ */ k("input", { id: "b", value: v3, onInput: (e3) => {
      set(e3.currentTarget.value), setErr("");
    }, placeholder: "0x", autocomplete: "off", autocapitalize: "off", spellcheck: !1, maxLength: 60, "aria-invalid": !!err, "aria-describedby": "err2" }), /* @__PURE__ */ k("label", { class: "tick" }, /* @__PURE__ */ k("input", { type: "checkbox", checked: clean2, onChange: (e3) => {
      setClean(e3.currentTarget.checked), setErr("");
    } }), " ", found ? "I hold its recovery phrase, and nobody knows it's mine." : "It's brand new, I hold its recovery phrase, and nothing has ever gone in or out."), /* @__PURE__ */ k("p", { class: "fine" }, "We won't look this one up. Checking both wallets from one place is how secrets get out."), /* @__PURE__ */ k("p", { id: "err2", class: "err", role: "alert" }, err), /* @__PURE__ */ k("button", { class: "btn big" }, "Plan the move"), !found && /* @__PURE__ */ k(Guide, null));
  }
  var Pic = ({ n: n2 }) => /* @__PURE__ */ k("svg", { viewBox: "0 0 120 92", "aria-hidden": "true" }, /* @__PURE__ */ k("path", { d: "M34 6h52q6 0 6 6v74q0 6-6 6H34q-6 0-6-6V12q0-6 6-6z", fill: "#2a1233" }), /* @__PURE__ */ k("path", { d: "M34 14h52v64H34z", fill: ["#ffd45c", "#fff3f6", "#a9e8cf"][n2] }), n2 === 0 ? /* @__PURE__ */ k($, null, /* @__PURE__ */ k("path", { d: "M60 24v26M49 40l11 12 11-12", stroke: "#2a1233", "stroke-width": "6", fill: "none" }), /* @__PURE__ */ k("path", { d: "M46 64h28", stroke: "#2a1233", "stroke-width": "6" })) : n2 === 1 ? [24, 36, 48, 60].map((y3) => /* @__PURE__ */ k($, null, /* @__PURE__ */ k("path", { d: `M41 ${y3}h16M63 ${y3}h16`, stroke: "#f08bb0", "stroke-width": "6" }))) : /* @__PURE__ */ k($, null, /* @__PURE__ */ k("path", { d: "M60 20l22 18H38z", fill: "#ff6a3d" }), /* @__PURE__ */ k("path", { d: "M43 38h34v18H43z", fill: "#fff" }), /* @__PURE__ */ k("path", { d: "M55 44h10v12H55z", fill: "#0f7a55" }), /* @__PURE__ */ k("path", { d: "M41 67h38", stroke: "#2a1233", "stroke-width": "5" }))), Guide = () => /* @__PURE__ */ k("section", { class: "guide" }, /* @__PURE__ */ k("h2", null, "No new wallet? Make one"), /* @__PURE__ */ k("ol", null, /* @__PURE__ */ k("li", null, /* @__PURE__ */ k(Pic, { n: 0 }), /* @__PURE__ */ k("div", null, /* @__PURE__ */ k("b", null, "Get a different wallet app"), /* @__PURE__ */ k("p", null, 'Use MetaMask? Try Trust Wallet, or open MetaMask in a separate browser profile. Tap "Create new wallet".'))), /* @__PURE__ */ k("li", null, /* @__PURE__ */ k(Pic, { n: 1 }), /* @__PURE__ */ k("div", null, /* @__PURE__ */ k("b", null, "Write the secret words on paper"), /* @__PURE__ */ k("p", null, "They are the keys to the house. Never type them into a website, not even this one."))), /* @__PURE__ */ k("li", null, /* @__PURE__ */ k(Pic, { n: 2 }), /* @__PURE__ */ k("div", null, /* @__PURE__ */ k("b", null, "Copy its address"), /* @__PURE__ */ k("p", null, "Pick BNB Smart Chain, tap Receive, and copy the bit that starts with 0x. Paste it above.")))), /* @__PURE__ */ k("p", { class: "fine" }, "Don't just add another account to your usual wallet. It peeks at all your accounts together, and that can link them."));
  function Planner({ have, inside, fees, go }) {
    let top = inside ? Math.min(have, MOST) : MOST, [v3, setV] = s2(String(Math.floor((have < LEAST ? 1e4 : Math.min(have, MOST)) / 100))), [days, setDays] = s2(3), [t0] = s2(Date.now()), [seed, shuffle] = s2(0), made = _2(null), cents = /^\d{1,4}(\.\d{1,2})?$/.test(v3.trim()) ? Math.round(Number(v3) * 100) : 0, bad = cents < LEAST ? `Move at least ${usd(LEAST)}.` : cents > top ? !inside || have > MOST ? `Up to ${usd(MOST)} per move.` : `You have ${usd(have)} in USDT.` : "", k3 = [cents, days, seed].join();
    if (!bad && made.current?.k !== k3) {
      let gas = fees ? GAS : 0, p3 = plan(cents - gas, days, t0);
      made.current = { k: k3, p: p3, g: gas ? withGas(p3, t0, gas) : null };
    }
    let m3 = bad ? null : made.current, all = m3 ? [...m3.g ? [m3.g] : [], ...m3.p.boxes] : [], clues = m3 ? snoop({ cents, at: t0 }, all) : [];
    return /* @__PURE__ */ k($, null, /* @__PURE__ */ k(Title, null, "Let's pack"), /* @__PURE__ */ k("label", { for: "m" }, inside ? "How much to send on, in dollars" : "How much are you moving, in USDT?"), /* @__PURE__ */ k("input", { id: "m", class: "money", inputMode: "decimal", value: v3, onInput: (e3) => setV(e3.currentTarget.value), maxLength: 8, autocomplete: "off", "aria-invalid": !!bad, "aria-describedby": "err3" }), /* @__PURE__ */ k("p", { id: "err3", class: "err", role: "alert" }, bad), !bad && cents > have && /* @__PURE__ */ k("p", { class: "top" }, "Your old wallet has ", usd(have), " in USDT. Top it up to ", usd(cents), " before you pay."), /* @__PURE__ */ k("div", { class: "pick", role: "group", "aria-label": "How long to take" }, [1, 3, 7].map((d3) => /* @__PURE__ */ k("button", { "aria-pressed": days === d3, onClick: () => setDays(d3) }, d3 === 1 ? "1 day" : `${d3} days`))), m3 && /* @__PURE__ */ k($, null, /* @__PURE__ */ k("ul", { class: "list boxes" }, m3.g && /* @__PURE__ */ k("li", null, /* @__PURE__ */ k("b", null, usd(GAS)), /* @__PURE__ */ k("span", null, when(m3.g.at), ", a little BNB for fees")), m3.p.boxes.map((b) => /* @__PURE__ */ k("li", null, /* @__PURE__ */ k("b", null, usd(b.cents)), /* @__PURE__ */ k("span", null, when(b.at)))), /* @__PURE__ */ k("li", null, /* @__PURE__ */ k("b", null, usd(m3.p.left)), /* @__PURE__ */ k("span", null, "stays in the van for later, minus about 1 cent a box in fees"))), m3.g && /* @__PURE__ */ k("p", null, "Why the $2 of BNB? Your new wallet needs it to pay fees. Send it yourself and you've blown your cover."), /* @__PURE__ */ k("h2", null, "We tried to catch you"), /* @__PURE__ */ k("ul", { class: "tests" }, [["amount", "Look for the same amount"], ["sum", "Add the boxes together"], ["fast", "Look for money arriving right away"]].map(([c3, s3]) => /* @__PURE__ */ k("li", { class: clues.includes(c3) ? "bad" : "ok" }, s3, /* @__PURE__ */ k("b", null, clues.includes(c3) ? "Found you" : "Nothing")))), /* @__PURE__ */ k("p", { class: "fine" }, "Those are three common tricks. A real expert has more, and a quiet week makes you easier to spot. Slower is safer."), /* @__PURE__ */ k("button", { class: "btn big", onClick: () => go(cents, days, m3.p, m3.g, t0) }, "Pack the van"), /* @__PURE__ */ k("button", { class: "plain", onClick: () => shuffle(seed + 1) }, "Shuffle the boxes")));
  }
  function Moving({ first, end, more }) {
    let [r3, setR] = s2(first), now = _2(first), [busy, setBusy] = s2(""), [err, setErr] = s2(""), [left, setLeft] = s2(null), [sure, setSure] = s2(!1), [tick, setTick] = s2(Date.now()), m3 = _2(null), alive = _2(!0), [kept, setKept] = s2(!0), put = (f3) => {
      let c3 = structuredClone(now.current);
      f3(c3), now.current = c3, setKept(save(c3)), alive.current && setR(c3);
    }, run = async (what, f3) => {
      if (!busy) {
        setBusy(what), setErr("");
        try {
          m3.current ??= await Mover.connect(await wallet(), now.current.old), await f3(m3.current);
        } catch (e3) {
          alive.current && setErr(excuse(e3));
        }
        alive.current && setBusy("");
      }
    };
    y2(() => {
      let t3 = 0, w2 = watcher(first.old), go = async () => {
        setTick(Date.now());
        let c3 = now.current;
        if (!c3.paid && c3.pay)
          try {
            let f3 = await w2.fate(c3.pay.id);
            f3 === "done" ? put((r4) => {
              let late = Date.now() - r4.t0;
              r4.paid = !0, r4.t0 += late;
              for (let b of r4.boxes) b.at += late;
            }) : f3 === "back" || f3 === "short" ? (put((r4) => {
              delete r4.pay;
            }), setErr("The payment didn't go through. NEAR Intents sends it back to your old wallet.")) : f3 === "waiting" && c3.pay.tx && m3.current && await m3.current.mined(c3.pay.tx) === "no" && (put((r4) => {
              delete r4.pay;
            }), setErr("BNB Chain refused the payment, so your USDT never left."));
          } catch {
          }
        for (let i3 = 0; i3 < c3.boxes.length; i3++) if (c3.boxes[i3].s === "sent" && c3.boxes[i3].id)
          try {
            let id = c3.boxes[i3].id, f3 = await w2.fate(id);
            f3 === "done" ? put((r4) => {
              let b = r4.boxes[i3];
              b.s = "done", delete b.signed, delete b.note;
            }) : f3 === "back" || f3 === "short" ? put((r4) => {
              let b = r4.boxes[i3];
              b.s = "wait", delete b.id, delete b.signed, b.note = "It didn't get through. The money is back in your private balance.";
            }) : f3 === "waiting" && c3.boxes[i3].signed && Date.now() > c3.boxes[i3].signed.until + 6e4 && put((r4) => {
              let b = r4.boxes[i3];
              b.s = "wait", delete b.id, delete b.signed, b.note = "It never left. You can send it again.";
            });
          } catch {
          }
        alive.current && (t3 = setTimeout(go, 7e3));
      };
      return go(), () => {
        alive.current = !1, clearTimeout(t3);
      };
    }, []);
    let pay = () => run("pay", async (m4) => {
      let went = !1;
      try {
        let tx = await m4.payIn(now.current.cents, (t3) => {
          if (put((r4) => {
            r4.pay = { id: t3.id, at: Date.now() };
          }), !save(now.current))
            throw new Say("This browser won't save your move, so a closed tab could lose track of it. Turn off private browsing and try again.");
          went = !0;
        });
        put((r4) => {
          r4.pay && (r4.pay.tx = String(tx));
        });
      } catch (e3) {
        throw (!went || e3?.code === 4001) && put((r4) => {
          delete r4.pay;
        }), e3;
      }
    }), ship = (i3) => run("box" + i3, async (m4) => {
      let b = now.current.boxes[i3];
      if (b.s !== "wait") return;
      let { t: t3, s: s3 } = await m4.sign(b.gas ? "gas" : "out", now.current.to, BigInt(b.cents) * CENT);
      put((r4) => {
        let x3 = r4.boxes[i3];
        x3.s = "sent", x3.id = t3.id, x3.signed = s3, delete x3.note;
      }), await push(m4, i3, !0);
    }), push = async (m4, i3, first2 = !1) => {
      let s3 = now.current.boxes[i3].signed;
      if (s3)
        try {
          await m4.send(s3), put((r4) => {
            delete r4.boxes[i3].note;
          });
        } catch (e3) {
          if (e3?.code === "refused" && first2)
            throw put((r4) => {
              let b = r4.boxes[i3];
              b.s = "wait", delete b.id, delete b.signed;
            }), e3;
          e3?.code === "refused" ? put((r4) => {
            r4.boxes[i3].note = "NEAR Intents may not have taken this one. We're checking.";
          }) : put((r4) => {
            r4.boxes[i3].note = "We lost the connection while sending. We're checking.";
          });
        }
    }, again = (i3) => run("box" + i3, (m4) => push(m4, i3)), see = () => run("left", async (m4) => {
      let b = await m4.balance();
      alive.current && setLeft(b);
    }), back = () => run("back", async (m4) => {
      let b = await m4.balance();
      if (b < CENT * 50n) throw new Say("There's nothing left to send back.");
      let { s: s3 } = await m4.sign("rest", now.current.old, b);
      await m4.send(s3), setLeft(0n), put((r4) => {
        r4.boxes = r4.boxes.filter((b2) => b2.s !== "wait");
      }), setDone("It's on its way to your old wallet. That usually takes under a minute.");
    }), [done, setDone] = s2(""), clear = () => {
      forget(), end();
    }, sent = r3.boxes.filter((b) => b.s === "done").length, all = sent === r3.boxes.length, road = r3.boxes.some((b) => b.s === "sent"), Err = /* @__PURE__ */ k("p", { class: "err", role: "alert" }, err), calendar = () => {
      let u3 = URL.createObjectURL(new Blob([reminders(r3)], { type: "text/calendar" })), a3 = document.createElement("a");
      a3.href = u3, a3.download = "reminders.ics", a3.click(), setTimeout(() => URL.revokeObjectURL(u3), 5e3);
    }, Left = /* @__PURE__ */ k($, null, /* @__PURE__ */ k("h2", null, "What's left"), done ? /* @__PURE__ */ k("p", { role: "status" }, done) : left === null ? /* @__PURE__ */ k($, null, /* @__PURE__ */ k("p", null, "Sign in with your old wallet and look in the van. It's free."), /* @__PURE__ */ k("button", { class: "btn", disabled: !!busy, onClick: see }, busy === "left" ? "Check your wallet\u2026" : "See what's left")) : /* @__PURE__ */ k($, null, /* @__PURE__ */ k("p", null, /* @__PURE__ */ k("b", null, usd(Number(left / CENT))), " is still in the van."), Number(left / CENT) >= LEAST && all && /* @__PURE__ */ k("button", { class: "btn", onClick: () => more(r3, Number(left / CENT)) }, "Send it in more boxes"), left > CENT * 50n && !road && /* @__PURE__ */ k("button", { class: "plain", disabled: !!busy, onClick: back }, busy === "back" ? "Check your wallet\u2026" : "Send it back to my old wallet"))), Forget = /* @__PURE__ */ k($, null, /* @__PURE__ */ k("h2", null, "Forget this move"), /* @__PURE__ */ k("p", null, "This device remembers both wallets so you can finish. Anyone who can open this browser could see that."), sure ? /* @__PURE__ */ k($, null, /* @__PURE__ */ k("p", { class: "err" }, all ? "This can't be undone." : "You'd lose this plan. The money stays in the van, and your old wallet can still open it."), /* @__PURE__ */ k("button", { class: "btn", onClick: clear }, "Yes, forget it"), /* @__PURE__ */ k("button", { class: "plain", onClick: () => setSure(!1) }, "Keep it")) : /* @__PURE__ */ k("button", { class: "btn", disabled: road, onClick: () => setSure(!0) }, "Forget it on this device"));
    if (!r3.paid) return /* @__PURE__ */ k(Shell, { step: 4, art: /* @__PURE__ */ k(Yard, { state: "packed", tags: [{ name: "USDT", value: usd(r3.cents) }], van: !0 }) }, /* @__PURE__ */ k(Title, { key: r3.pay ? "b" : "a" }, r3.pay ? "On its way in" : "Load the van"), r3.pay ? /* @__PURE__ */ k($, null, /* @__PURE__ */ k("p", { class: "lead", role: "status" }, busy ? "Approve it in your wallet." : "This usually takes under a minute. You can close this page and come back."), Err, !busy && tick - r3.pay.at > 24e4 && /* @__PURE__ */ k($, null, /* @__PURE__ */ k("p", null, "NEAR Intents hasn't seen it yet. If your wallet shows the payment, keep waiting. If you never approved it, go back."), /* @__PURE__ */ k("button", { class: "plain", onClick: () => put((r4) => {
      delete r4.pay;
    }) }, "I never paid"))) : /* @__PURE__ */ k($, null, /* @__PURE__ */ k("p", { class: "lead" }, "One payment of ", usd(r3.cents), " from your old wallet, ", brief(r3.old), ". That's the only one you'll make. It waits at NEAR Intents, and only this wallet can open it."), /* @__PURE__ */ k("p", null, "Then pop back when each box is due and press Send. That part's free."), /* @__PURE__ */ k("p", { class: "fine" }, "First move? Try a small amount."), Err, /* @__PURE__ */ k("button", { class: "btn big", disabled: !!busy, onClick: pay }, busy ? "Check your wallet\u2026" : `Pay ${usd(r3.cents)} in`), /* @__PURE__ */ k("button", { class: "plain", disabled: !!busy, onClick: clear }, "Change the plan")));
    let next = r3.boxes.findIndex((b) => b.s === "wait");
    return /* @__PURE__ */ k(Shell, { step: 4, art: /* @__PURE__ */ k(Yard, { state: all && !done ? "shut" : "empty", van: !all }) }, /* @__PURE__ */ k(Title, { key: all ? "z" : "y" }, done ? "Coming back" : all ? "You've moved" : `${sent} of ${r3.boxes.length} boxes delivered`), !all && /* @__PURE__ */ k("p", { class: "lead" }, "Going to ", brief(r3.to), ". Pop back when the next one is due."), /* @__PURE__ */ k("ul", { class: "list cargo" }, r3.boxes.map((b, i3) => /* @__PURE__ */ k("li", { class: b.s }, /* @__PURE__ */ k("b", null, usd(b.cents), b.gas ? " in BNB" : ""), /* @__PURE__ */ k("span", null, b.s === "done" ? "Delivered" : b.s === "sent" ? "On the road" : tick >= b.at ? "Ready to go" : when(b.at)), b.note && /* @__PURE__ */ k("em", null, b.note), b.s === "sent" && b.note && b.signed && /* @__PURE__ */ k("button", { class: "plain", disabled: !!busy, onClick: () => again(i3) }, "Try again"), i3 === next && (tick >= b.at ? /* @__PURE__ */ k("button", { class: "btn", disabled: !!busy, onClick: () => ship(i3) }, busy === "box" + i3 ? "Check your wallet\u2026" : "Send it") : /* @__PURE__ */ k("button", { class: "plain", disabled: !!busy, onClick: () => ship(i3) }, busy === "box" + i3 ? "Check your wallet\u2026" : "Send early"))))), Err, !kept && /* @__PURE__ */ k("p", { class: "err" }, "This browser isn't saving your move. Keep this page open until you're done."), !all && next >= 0 && tick < r3.boxes[next].at && /* @__PURE__ */ k($, null, /* @__PURE__ */ k("button", { class: "btn", onClick: calendar }, "Remind me when it's time"), /* @__PURE__ */ k("p", { class: "fine" }, 'Adds the times to your calendar. They only say "Reminder", so nobody gets curious. Sending early works too, but the wait is what hides you.')), /* @__PURE__ */ k("h2", null, "Don't blow your cover"), /* @__PURE__ */ k("ul", { class: "rules" }, /* @__PURE__ */ k("li", null, "Never send money between the old and new wallet."), /* @__PURE__ */ k("li", null, "Don't give the new address to people who know the old one."), /* @__PURE__ */ k("li", null, "Don't use the same username with both."), /* @__PURE__ */ k("li", null, "Leave a little in the old one. An empty house is a clue.")), Left, Forget);
  }
  function App() {
    let [rec, setRec] = s2(load), [old, setOld] = s2(null), [inside, setInside] = s2(null), [step, set] = s2(1), [dest, setDest] = s2(""), [busy, setBusy] = s2(!1), [err, setErr] = s2(""), [run, setRun] = s2(0), x3 = old?.x, tags = x3 ? tagsOf(x3) : [], me = inside?.a ?? old?.a ?? "", usdt = x3?.items.find((i3) => i3.name === "USDT"), have = inside ? inside.cents : Math.floor((usdt?.amount ?? 0) * 100), reset = () => {
      setRec(null), setOld(null), setInside(null), setDest(""), set(1), setErr("");
    };
    if (rec) return /* @__PURE__ */ k(Moving, { key: run, first: rec, end: reset, more: (r3, cents) => {
      setRec(null), setOld(null), setInside({ a: r3.old, cents, again: !0 }), setDest(r3.to), set(3);
    } });
    let go = (cents, days, p3, gas, t0) => {
      let box = (b, g3) => ({ gas: g3, cents: b.cents, at: b.at, s: "wait" }), r3 = { v: 1, old: me, to: dest, cents, t0, days, paid: !!inside, boxes: [...gas ? [box(gas, !0)] : [], ...p3.boxes.map((b) => box(b, !1))] };
      save(r3), setRun(run + 1), setRec(r3);
    }, find = async () => {
      if (!busy) {
        setBusy(!0), setErr("");
        try {
          let m3 = await Mover.connect(await wallet(), null), b = Number(await m3.balance() / CENT);
          b < LEAST ? setErr(b < 5 ? "There's nothing in this wallet's private balance." : `There's ${usd(b)} there, too little to split into boxes.`) : (setInside({ a: m3.me, cents: b }), set(2));
        } catch (e3) {
          setErr(excuse(e3));
        }
        setBusy(!1);
      }
    };
    return step === 1 && !x3 ? /* @__PURE__ */ k(Shell, { key: "1", step: 1, art: /* @__PURE__ */ k(Yard, { state: "shut" }) }, /* @__PURE__ */ k(Title, null, "Which wallet do people know?"), /* @__PURE__ */ k("p", { class: "lead" }, "The one your friends, your ex and that one group chat have. Let's see what they see."), /* @__PURE__ */ k(Field, { onGood: (a3, h3) => {
      if (h3.contract) return "That's an app, not a person's wallet.";
      setOld({ a: a3, x: h3 });
    } }), /* @__PURE__ */ k("p", { class: "fine" }, "Just looking. We only read what's already public, by asking a BNB Chain server, and we don't save it. If your wallet is on your phone, Privy and WalletConnect help it connect, so they see that address too."), /* @__PURE__ */ k("h2", null, "Already mid-move?"), /* @__PURE__ */ k("p", null, "New phone? New browser? Your old wallet still opens the van."), /* @__PURE__ */ k("p", { class: "err", role: "alert" }, err), /* @__PURE__ */ k("button", { class: "btn", disabled: busy, onClick: find }, busy ? "Check your wallet\u2026" : "Find my money")) : step === 1 && x3 ? /* @__PURE__ */ k(Shell, { key: "1b", step: 1, art: /* @__PURE__ */ k(Yard, { tags, state: "open" }) }, /* @__PURE__ */ k(Title, null, x3.items.length ? `Strangers can see ${usd(x3.cents)}` : "Nobody's home"), /* @__PURE__ */ k("ul", { class: "list" }, x3.items.map((i3) => /* @__PURE__ */ k("li", null, /* @__PURE__ */ k("b", null, i3.name), /* @__PURE__ */ k("span", null, qty(i3.amount)), /* @__PURE__ */ k("span", null, i3.cents === null ? "No price" : usd(i3.cents))))), /* @__PURE__ */ k("p", null, x3.sent ? `It has sent ${x3.sent.toLocaleString("en-US")} transactions. Anyone can read all of them.` : "It has never sent anything."), !!x3.doors.length && /* @__PURE__ */ k($, null, /* @__PURE__ */ k("h2", null, "You left some doors open"), /* @__PURE__ */ k("p", null, "These apps can take coins from this wallet whenever they like. You said yes once and it stuck."), /* @__PURE__ */ k("ul", { class: "list" }, x3.doors.map((d3) => /* @__PURE__ */ k("li", null, /* @__PURE__ */ k("b", null, d3.app), /* @__PURE__ */ k("span", null, "can take your ", d3.token))))), /* @__PURE__ */ k("p", { class: "fine" }, "We checked the seven most common coins and four popular apps. There could be more."), have < LEAST && /* @__PURE__ */ k("p", { class: "top" }, "We move USDT, and you've got ", usd(have), " of it here. Plan your move now and top up before you pay."), /* @__PURE__ */ k("button", { class: "btn big", onClick: () => set(2) }, "Move out"), /* @__PURE__ */ k("button", { class: "plain", onClick: () => setOld(null) }, "Look at another")) : step === 2 ? /* @__PURE__ */ k(Shell, { key: "2", step: 2, art: /* @__PURE__ */ k(Yard, { tags, state: x3 ? "open" : "shut" }) }, /* @__PURE__ */ k(Title, null, "Where to?"), /* @__PURE__ */ k("p", { class: "lead" }, inside ? `Found it! ${usd(inside.cents)} is still in the van. If you already sent boxes to a new wallet, use the same one.` : "You need a brand new wallet that nobody has seen. Got one? Paste its address."), /* @__PURE__ */ k(NewHome, { old: me, found: !!inside, done: (a3) => {
      setDest(a3), set(3);
    } })) : /* @__PURE__ */ k(Shell, { key: "3", step: 3, art: /* @__PURE__ */ k(Yard, { tags, state: x3 ? "packed" : "shut" }) }, /* @__PURE__ */ k(Planner, { have, inside: !!inside, fees: !inside?.again, go }));
  }
  function Root() {
    let [r3, set] = s2(location.hash);
    return y2(() => {
      let f3 = () => {
        set(location.hash), scrollTo(0, 0);
      };
      return addEventListener("hashchange", f3), () => removeEventListener("hashchange", f3);
    }, []), r3 === "#move" ? /* @__PURE__ */ k(App, null) : /* @__PURE__ */ k(Landing, { go: () => {
      location.hash = "move";
    } });
  }
  J(/* @__PURE__ */ k(Root, null), document.getElementById("root"));
})();
