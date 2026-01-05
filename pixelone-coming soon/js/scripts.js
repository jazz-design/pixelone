!function (e, t) {
    "use strict";
    "object" == typeof module && "object" == typeof module.exports ? module.exports = e.document ? t(e, !0) : function (e) {
        if (!e.document)
            throw new Error("jQuery requires a window with a document");
        return t(e)
    }
        : t(e)
}("undefined" != typeof window ? window : this, function (ie, e) {
    "use strict";
    var oe = []
        , r = Object.getPrototypeOf
        , ae = oe.slice
        , g = oe.flat ? function (e) {
            return oe.flat.call(e)
        }
            : function (e) {
                return oe.concat.apply([], e)
            }
        , s = oe.push
        , se = oe.indexOf
        , n = {}
        , i = n.toString
        , ue = n.hasOwnProperty
        , o = ue.toString
        , a = o.call(Object)
        , le = {}
        , v = function (e) {
            return "function" == typeof e && "number" != typeof e.nodeType && "function" != typeof e.item
        }
        , y = function (e) {
            return null != e && e === e.window
        }
        , C = ie.document
        , u = {
            type: !0,
            src: !0,
            nonce: !0,
            noModule: !0
        };
    function m(e, t, n) {
        var r, i, o = (n = n || C).createElement("script");
        if (o.text = e,
            t)
            for (r in u)
                (i = t[r] || t.getAttribute && t.getAttribute(r)) && o.setAttribute(r, i);
        n.head.appendChild(o).parentNode.removeChild(o)
    }
    function x(e) {
        return null == e ? e + "" : "object" == typeof e || "function" == typeof e ? n[i.call(e)] || "object" : typeof e
    }
    var t = "3.7.1"
        , l = /HTML$/i
        , ce = function (e, t) {
            return new ce.fn.init(e, t)
        };
    function c(e) {
        var t = !!e && "length" in e && e.length
            , n = x(e);
        return !v(e) && !y(e) && ("array" === n || 0 === t || "number" == typeof t && 0 < t && t - 1 in e)
    }
    function fe(e, t) {
        return e.nodeName && e.nodeName.toLowerCase() === t.toLowerCase()
    }
    ce.fn = ce.prototype = {
        jquery: t,
        constructor: ce,
        length: 0,
        toArray: function () {
            return ae.call(this)
        },
        get: function (e) {
            return null == e ? ae.call(this) : e < 0 ? this[e + this.length] : this[e]
        },
        pushStack: function (e) {
            var t = ce.merge(this.constructor(), e);
            return t.prevObject = this,
                t
        },
        each: function (e) {
            return ce.each(this, e)
        },
        map: function (n) {
            return this.pushStack(ce.map(this, function (e, t) {
                return n.call(e, t, e)
            }))
        },
        slice: function () {
            return this.pushStack(ae.apply(this, arguments))
        },
        first: function () {
            return this.eq(0)
        },
        last: function () {
            return this.eq(-1)
        },
        even: function () {
            return this.pushStack(ce.grep(this, function (e, t) {
                return (t + 1) % 2
            }))
        },
        odd: function () {
            return this.pushStack(ce.grep(this, function (e, t) {
                return t % 2
            }))
        },
        eq: function (e) {
            var t = this.length
                , n = +e + (e < 0 ? t : 0);
            return this.pushStack(0 <= n && n < t ? [this[n]] : [])
        },
        end: function () {
            return this.prevObject || this.constructor()
        },
        push: s,
        sort: oe.sort,
        splice: oe.splice
    },
        ce.extend = ce.fn.extend = function () {
            var e, t, n, r, i, o, a = arguments[0] || {}, s = 1, u = arguments.length, l = !1;
            for ("boolean" == typeof a && (l = a,
                a = arguments[s] || {},
                s++),
                "object" == typeof a || v(a) || (a = {}),
                s === u && (a = this,
                    s--); s < u; s++)
                if (null != (e = arguments[s]))
                    for (t in e)
                        r = e[t],
                            "__proto__" !== t && a !== r && (l && r && (ce.isPlainObject(r) || (i = Array.isArray(r))) ? (n = a[t],
                                o = i && !Array.isArray(n) ? [] : i || ce.isPlainObject(n) ? n : {},
                                i = !1,
                                a[t] = ce.extend(l, o, r)) : void 0 !== r && (a[t] = r));
            return a
        }
        ,
        ce.extend({
            expando: "jQuery" + (t + Math.random()).replace(/\D/g, ""),
            isReady: !0,
            error: function (e) {
                throw new Error(e)
            },
            noop: function () { },
            isPlainObject: function (e) {
                var t, n;
                return !(!e || "[object Object]" !== i.call(e)) && (!(t = r(e)) || "function" == typeof (n = ue.call(t, "constructor") && t.constructor) && o.call(n) === a)
            },
            isEmptyObject: function (e) {
                var t;
                for (t in e)
                    return !1;
                return !0
            },
            globalEval: function (e, t, n) {
                m(e, {
                    nonce: t && t.nonce
                }, n)
            },
            each: function (e, t) {
                var n, r = 0;
                if (c(e)) {
                    for (n = e.length; r < n; r++)
                        if (!1 === t.call(e[r], r, e[r]))
                            break
                } else
                    for (r in e)
                        if (!1 === t.call(e[r], r, e[r]))
                            break;
                return e
            },
            text: function (e) {
                var t, n = "", r = 0, i = e.nodeType;
                if (!i)
                    while (t = e[r++])
                        n += ce.text(t);
                return 1 === i || 11 === i ? e.textContent : 9 === i ? e.documentElement.textContent : 3 === i || 4 === i ? e.nodeValue : n
            },
            makeArray: function (e, t) {
                var n = t || [];
                return null != e && (c(Object(e)) ? ce.merge(n, "string" == typeof e ? [e] : e) : s.call(n, e)),
                    n
            },
            inArray: function (e, t, n) {
                return null == t ? -1 : se.call(t, e, n)
            },
            isXMLDoc: function (e) {
                var t = e && e.namespaceURI
                    , n = e && (e.ownerDocument || e).documentElement;
                return !l.test(t || n && n.nodeName || "HTML")
            },
            merge: function (e, t) {
                for (var n = +t.length, r = 0, i = e.length; r < n; r++)
                    e[i++] = t[r];
                return e.length = i,
                    e
            },
            grep: function (e, t, n) {
                for (var r = [], i = 0, o = e.length, a = !n; i < o; i++)
                    !t(e[i], i) !== a && r.push(e[i]);
                return r
            },
            map: function (e, t, n) {
                var r, i, o = 0, a = [];
                if (c(e))
                    for (r = e.length; o < r; o++)
                        null != (i = t(e[o], o, n)) && a.push(i);
                else
                    for (o in e)
                        null != (i = t(e[o], o, n)) && a.push(i);
                return g(a)
            },
            guid: 1,
            support: le
        }),
        "function" == typeof Symbol && (ce.fn[Symbol.iterator] = oe[Symbol.iterator]),
        ce.each("Boolean Number String Function Array Date RegExp Object Error Symbol".split(" "), function (e, t) {
            n["[object " + t + "]"] = t.toLowerCase()
        });
    var pe = oe.pop
        , de = oe.sort
        , he = oe.splice
        , ge = "[\\x20\\t\\r\\n\\f]"
        , ve = new RegExp("^" + ge + "+|((?:^|[^\\\\])(?:\\\\.)*)" + ge + "+$", "g");
    ce.contains = function (e, t) {
        var n = t && t.parentNode;
        return e === n || !(!n || 1 !== n.nodeType || !(e.contains ? e.contains(n) : e.compareDocumentPosition && 16 & e.compareDocumentPosition(n)))
    }
        ;
    var f = /([\0-\x1f\x7f]|^-?\d)|^-$|[^\x80-\uFFFF\w-]/g;
    function p(e, t) {
        return t ? "\0" === e ? "\ufffd" : e.slice(0, -1) + "\\" + e.charCodeAt(e.length - 1).toString(16) + " " : "\\" + e
    }
    ce.escapeSelector = function (e) {
        return (e + "").replace(f, p)
    }
        ;
    var ye = C
        , me = s;
    !function () {
        var e, b, w, o, a, T, r, C, d, i, k = me, S = ce.expando, E = 0, n = 0, s = W(), c = W(), u = W(), h = W(), l = function (e, t) {
            return e === t && (a = !0),
                0
        }, f = "checked|selected|async|autofocus|autoplay|controls|defer|disabled|hidden|ismap|loop|multiple|open|readonly|required|scoped", t = "(?:\\\\[\\da-fA-F]{1,6}" + ge + "?|\\\\[^\\r\\n\\f]|[\\w-]|[^\0-\\x7f])+", p = "\\[" + ge + "*(" + t + ")(?:" + ge + "*([*^$|!~]?=)" + ge + "*(?:'((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\"|(" + t + "))|)" + ge + "*\\]", g = ":(" + t + ")(?:\\((('((?:\\\\.|[^\\\\'])*)'|\"((?:\\\\.|[^\\\\\"])*)\")|((?:\\\\.|[^\\\\()[\\]]|" + p + ")*)|.*)\\)|)", v = new RegExp(ge + "+", "g"), y = new RegExp("^" + ge + "*," + ge + "*"), m = new RegExp("^" + ge + "*([>+~]|" + ge + ")" + ge + "*"), x = new RegExp(ge + "|>"), j = new RegExp(g), A = new RegExp("^" + t + "$"), D = {
            ID: new RegExp("^#(" + t + ")"),
            CLASS: new RegExp("^\\.(" + t + ")"),
            TAG: new RegExp("^(" + t + "|[*])"),
            ATTR: new RegExp("^" + p),
            PSEUDO: new RegExp("^" + g),
            CHILD: new RegExp("^:(only|first|last|nth|nth-last)-(child|of-type)(?:\\(" + ge + "*(even|odd|(([+-]|)(\\d*)n|)" + ge + "*(?:([+-]|)" + ge + "*(\\d+)|))" + ge + "*\\)|)", "i"),
            bool: new RegExp("^(?:" + f + ")$", "i"),
            needsContext: new RegExp("^" + ge + "*[>+~]|:(even|odd|eq|gt|lt|nth|first|last)(?:\\(" + ge + "*((?:-\\d)?\\d*)" + ge + "*\\)|)(?=[^-]|$)", "i")
        }, N = /^(?:input|select|textarea|button)$/i, q = /^h\d$/i, L = /^(?:#([\w-]+)|(\w+)|\.([\w-]+))$/, H = /[+~]/, O = new RegExp("\\\\[\\da-fA-F]{1,6}" + ge + "?|\\\\([^\\r\\n\\f])", "g"), P = function (e, t) {
            var n = "0x" + e.slice(1) - 65536;
            return t || (n < 0 ? String.fromCharCode(n + 65536) : String.fromCharCode(n >> 10 | 55296, 1023 & n | 56320))
        }, M = function () {
            V()
        }, R = J(function (e) {
            return !0 === e.disabled && fe(e, "fieldset")
        }, {
            dir: "parentNode",
            next: "legend"
        });
        try {
            k.apply(oe = ae.call(ye.childNodes), ye.childNodes),
                oe[ye.childNodes.length].nodeType
        } catch (e) {
            k = {
                apply: function (e, t) {
                    me.apply(e, ae.call(t))
                },
                call: function (e) {
                    me.apply(e, ae.call(arguments, 1))
                }
            }
        }
        function I(t, e, n, r) {
            var i, o, a, s, u, l, c, f = e && e.ownerDocument, p = e ? e.nodeType : 9;
            if (n = n || [],
                "string" != typeof t || !t || 1 !== p && 9 !== p && 11 !== p)
                return n;
            if (!r && (V(e),
                e = e || T,
                C)) {
                if (11 !== p && (u = L.exec(t)))
                    if (i = u[1]) {
                        if (9 === p) {
                            if (!(a = e.getElementById(i)))
                                return n;
                            if (a.id === i)
                                return k.call(n, a),
                                    n
                        } else if (f && (a = f.getElementById(i)) && I.contains(e, a) && a.id === i)
                            return k.call(n, a),
                                n
                    } else {
                        if (u[2])
                            return k.apply(n, e.getElementsByTagName(t)),
                                n;
                        if ((i = u[3]) && e.getElementsByClassName)
                            return k.apply(n, e.getElementsByClassName(i)),
                                n
                    }
                if (!(h[t + " "] || d && d.test(t))) {
                    if (c = t,
                        f = e,
                        1 === p && (x.test(t) || m.test(t))) {
                        (f = H.test(t) && U(e.parentNode) || e) == e && le.scope || ((s = e.getAttribute("id")) ? s = ce.escapeSelector(s) : e.setAttribute("id", s = S)),
                            o = (l = Y(t)).length;
                        while (o--)
                            l[o] = (s ? "#" + s : ":scope") + " " + Q(l[o]);
                        c = l.join(",")
                    }
                    try {
                        return k.apply(n, f.querySelectorAll(c)),
                            n
                    } catch (e) {
                        h(t, !0)
                    } finally {
                        s === S && e.removeAttribute("id")
                    }
                }
            }
            return re(t.replace(ve, "$1"), e, n, r)
        }
        function W() {
            var r = [];
            return function e(t, n) {
                return r.push(t + " ") > b.cacheLength && delete e[r.shift()],
                    e[t + " "] = n
            }
        }
        function F(e) {
            return e[S] = !0,
                e
        }
        function $(e) {
            var t = T.createElement("fieldset");
            try {
                return !!e(t)
            } catch (e) {
                return !1
            } finally {
                t.parentNode && t.parentNode.removeChild(t),
                    t = null
            }
        }
        function B(t) {
            return function (e) {
                return fe(e, "input") && e.type === t
            }
        }
        function _(t) {
            return function (e) {
                return (fe(e, "input") || fe(e, "button")) && e.type === t
            }
        }
        function z(t) {
            return function (e) {
                return "form" in e ? e.parentNode && !1 === e.disabled ? "label" in e ? "label" in e.parentNode ? e.parentNode.disabled === t : e.disabled === t : e.isDisabled === t || e.isDisabled !== !t && R(e) === t : e.disabled === t : "label" in e && e.disabled === t
            }
        }
        function X(a) {
            return F(function (o) {
                return o = +o,
                    F(function (e, t) {
                        var n, r = a([], e.length, o), i = r.length;
                        while (i--)
                            e[n = r[i]] && (e[n] = !(t[n] = e[n]))
                    })
            })
        }
        function U(e) {
            return e && "undefined" != typeof e.getElementsByTagName && e
        }
        function V(e) {
            var t, n = e ? e.ownerDocument || e : ye;
            return n != T && 9 === n.nodeType && n.documentElement && (r = (T = n).documentElement,
                C = !ce.isXMLDoc(T),
                i = r.matches || r.webkitMatchesSelector || r.msMatchesSelector,
                r.msMatchesSelector && ye != T && (t = T.defaultView) && t.top !== t && t.addEventListener("unload", M),
                le.getById = $(function (e) {
                    return r.appendChild(e).id = ce.expando,
                        !T.getElementsByName || !T.getElementsByName(ce.expando).length
                }),
                le.disconnectedMatch = $(function (e) {
                    return i.call(e, "*")
                }),
                le.scope = $(function () {
                    return T.querySelectorAll(":scope")
                }),
                le.cssHas = $(function () {
                    try {
                        return T.querySelector(":has(*,:jqfake)"),
                            !1
                    } catch (e) {
                        return !0
                    }
                }),
                le.getById ? (b.filter.ID = function (e) {
                    var t = e.replace(O, P);
                    return function (e) {
                        return e.getAttribute("id") === t
                    }
                }
                    ,
                    b.find.ID = function (e, t) {
                        if ("undefined" != typeof t.getElementById && C) {
                            var n = t.getElementById(e);
                            return n ? [n] : []
                        }
                    }
                ) : (b.filter.ID = function (e) {
                    var n = e.replace(O, P);
                    return function (e) {
                        var t = "undefined" != typeof e.getAttributeNode && e.getAttributeNode("id");
                        return t && t.value === n
                    }
                }
                    ,
                    b.find.ID = function (e, t) {
                        if ("undefined" != typeof t.getElementById && C) {
                            var n, r, i, o = t.getElementById(e);
                            if (o) {
                                if ((n = o.getAttributeNode("id")) && n.value === e)
                                    return [o];
                                i = t.getElementsByName(e),
                                    r = 0;
                                while (o = i[r++])
                                    if ((n = o.getAttributeNode("id")) && n.value === e)
                                        return [o]
                            }
                            return []
                        }
                    }
                ),
                b.find.TAG = function (e, t) {
                    return "undefined" != typeof t.getElementsByTagName ? t.getElementsByTagName(e) : t.querySelectorAll(e)
                }
                ,
                b.find.CLASS = function (e, t) {
                    if ("undefined" != typeof t.getElementsByClassName && C)
                        return t.getElementsByClassName(e)
                }
                ,
                d = [],
                $(function (e) {
                    var t;
                    r.appendChild(e).innerHTML = "<a id='" + S + "' href='' disabled='disabled'></a><select id='" + S + "-\r\\' disabled='disabled'><option selected=''></option></select>",
                        e.querySelectorAll("[selected]").length || d.push("\\[" + ge + "*(?:value|" + f + ")"),
                        e.querySelectorAll("[id~=" + S + "-]").length || d.push("~="),
                        e.querySelectorAll("a#" + S + "+*").length || d.push(".#.+[+~]"),
                        e.querySelectorAll(":checked").length || d.push(":checked"),
                        (t = T.createElement("input")).setAttribute("type", "hidden"),
                        e.appendChild(t).setAttribute("name", "D"),
                        r.appendChild(e).disabled = !0,
                        2 !== e.querySelectorAll(":disabled").length && d.push(":enabled", ":disabled"),
                        (t = T.createElement("input")).setAttribute("name", ""),
                        e.appendChild(t),
                        e.querySelectorAll("[name='']").length || d.push("\\[" + ge + "*name" + ge + "*=" + ge + "*(?:''|\"\")")
                }),
                le.cssHas || d.push(":has"),
                d = d.length && new RegExp(d.join("|")),
                l = function (e, t) {
                    if (e === t)
                        return a = !0,
                            0;
                    var n = !e.compareDocumentPosition - !t.compareDocumentPosition;
                    return n || (1 & (n = (e.ownerDocument || e) == (t.ownerDocument || t) ? e.compareDocumentPosition(t) : 1) || !le.sortDetached && t.compareDocumentPosition(e) === n ? e === T || e.ownerDocument == ye && I.contains(ye, e) ? -1 : t === T || t.ownerDocument == ye && I.contains(ye, t) ? 1 : o ? se.call(o, e) - se.call(o, t) : 0 : 4 & n ? -1 : 1)
                }
            ),
                T
        }
        for (e in I.matches = function (e, t) {
            return I(e, null, null, t)
        }
            ,
            I.matchesSelector = function (e, t) {
                if (V(e),
                    C && !h[t + " "] && (!d || !d.test(t)))
                    try {
                        var n = i.call(e, t);
                        if (n || le.disconnectedMatch || e.document && 11 !== e.document.nodeType)
                            return n
                    } catch (e) {
                        h(t, !0)
                    }
                return 0 < I(t, T, null, [e]).length
            }
            ,
            I.contains = function (e, t) {
                return (e.ownerDocument || e) != T && V(e),
                    ce.contains(e, t)
            }
            ,
            I.attr = function (e, t) {
                (e.ownerDocument || e) != T && V(e);
                var n = b.attrHandle[t.toLowerCase()]
                    , r = n && ue.call(b.attrHandle, t.toLowerCase()) ? n(e, t, !C) : void 0;
                return void 0 !== r ? r : e.getAttribute(t)
            }
            ,
            I.error = function (e) {
                throw new Error("Syntax error, unrecognized expression: " + e)
            }
            ,
            ce.uniqueSort = function (e) {
                var t, n = [], r = 0, i = 0;
                if (a = !le.sortStable,
                    o = !le.sortStable && ae.call(e, 0),
                    de.call(e, l),
                    a) {
                    while (t = e[i++])
                        t === e[i] && (r = n.push(i));
                    while (r--)
                        he.call(e, n[r], 1)
                }
                return o = null,
                    e
            }
            ,
            ce.fn.uniqueSort = function () {
                return this.pushStack(ce.uniqueSort(ae.apply(this)))
            }
            ,
            (b = ce.expr = {
                cacheLength: 50,
                createPseudo: F,
                match: D,
                attrHandle: {},
                find: {},
                relative: {
                    ">": {
                        dir: "parentNode",
                        first: !0
                    },
                    " ": {
                        dir: "parentNode"
                    },
                    "+": {
                        dir: "previousSibling",
                        first: !0
                    },
                    "~": {
                        dir: "previousSibling"
                    }
                },
                preFilter: {
                    ATTR: function (e) {
                        return e[1] = e[1].replace(O, P),
                            e[3] = (e[3] || e[4] || e[5] || "").replace(O, P),
                            "~=" === e[2] && (e[3] = " " + e[3] + " "),
                            e.slice(0, 4)
                    },
                    CHILD: function (e) {
                        return e[1] = e[1].toLowerCase(),
                            "nth" === e[1].slice(0, 3) ? (e[3] || I.error(e[0]),
                                e[4] = +(e[4] ? e[5] + (e[6] || 1) : 2 * ("even" === e[3] || "odd" === e[3])),
                                e[5] = +(e[7] + e[8] || "odd" === e[3])) : e[3] && I.error(e[0]),
                            e
                    },
                    PSEUDO: function (e) {
                        var t, n = !e[6] && e[2];
                        return D.CHILD.test(e[0]) ? null : (e[3] ? e[2] = e[4] || e[5] || "" : n && j.test(n) && (t = Y(n, !0)) && (t = n.indexOf(")", n.length - t) - n.length) && (e[0] = e[0].slice(0, t),
                            e[2] = n.slice(0, t)),
                            e.slice(0, 3))
                    }
                },
                filter: {
                    TAG: function (e) {
                        var t = e.replace(O, P).toLowerCase();
                        return "*" === e ? function () {
                            return !0
                        }
                            : function (e) {
                                return fe(e, t)
                            }
                    },
                    CLASS: function (e) {
                        var t = s[e + " "];
                        return t || (t = new RegExp("(^|" + ge + ")" + e + "(" + ge + "|$)")) && s(e, function (e) {
                            return t.test("string" == typeof e.className && e.className || "undefined" != typeof e.getAttribute && e.getAttribute("class") || "")
                        })
                    },
                    ATTR: function (n, r, i) {
                        return function (e) {
                            var t = I.attr(e, n);
                            return null == t ? "!=" === r : !r || (t += "",
                                "=" === r ? t === i : "!=" === r ? t !== i : "^=" === r ? i && 0 === t.indexOf(i) : "*=" === r ? i && -1 < t.indexOf(i) : "$=" === r ? i && t.slice(-i.length) === i : "~=" === r ? -1 < (" " + t.replace(v, " ") + " ").indexOf(i) : "|=" === r && (t === i || t.slice(0, i.length + 1) === i + "-"))
                        }
                    },
                    CHILD: function (d, e, t, h, g) {
                        var v = "nth" !== d.slice(0, 3)
                            , y = "last" !== d.slice(-4)
                            , m = "of-type" === e;
                        return 1 === h && 0 === g ? function (e) {
                            return !!e.parentNode
                        }
                            : function (e, t, n) {
                                var r, i, o, a, s, u = v !== y ? "nextSibling" : "previousSibling", l = e.parentNode, c = m && e.nodeName.toLowerCase(), f = !n && !m, p = !1;
                                if (l) {
                                    if (v) {
                                        while (u) {
                                            o = e;
                                            while (o = o[u])
                                                if (m ? fe(o, c) : 1 === o.nodeType)
                                                    return !1;
                                            s = u = "only" === d && !s && "nextSibling"
                                        }
                                        return !0
                                    }
                                    if (s = [y ? l.firstChild : l.lastChild],
                                        y && f) {
                                        p = (a = (r = (i = l[S] || (l[S] = {}))[d] || [])[0] === E && r[1]) && r[2],
                                            o = a && l.childNodes[a];
                                        while (o = ++a && o && o[u] || (p = a = 0) || s.pop())
                                            if (1 === o.nodeType && ++p && o === e) {
                                                i[d] = [E, a, p];
                                                break
                                            }
                                    } else if (f && (p = a = (r = (i = e[S] || (e[S] = {}))[d] || [])[0] === E && r[1]),
                                        !1 === p)
                                        while (o = ++a && o && o[u] || (p = a = 0) || s.pop())
                                            if ((m ? fe(o, c) : 1 === o.nodeType) && ++p && (f && ((i = o[S] || (o[S] = {}))[d] = [E, p]),
                                                o === e))
                                                break;
                                    return (p -= g) === h || p % h == 0 && 0 <= p / h
                                }
                            }
                    },
                    PSEUDO: function (e, o) {
                        var t, a = b.pseudos[e] || b.setFilters[e.toLowerCase()] || I.error("unsupported pseudo: " + e);
                        return a[S] ? a(o) : 1 < a.length ? (t = [e, e, "", o],
                            b.setFilters.hasOwnProperty(e.toLowerCase()) ? F(function (e, t) {
                                var n, r = a(e, o), i = r.length;
                                while (i--)
                                    e[n = se.call(e, r[i])] = !(t[n] = r[i])
                            }) : function (e) {
                                return a(e, 0, t)
                            }
                        ) : a
                    }
                },
                pseudos: {
                    not: F(function (e) {
                        var r = []
                            , i = []
                            , s = ne(e.replace(ve, "$1"));
                        return s[S] ? F(function (e, t, n, r) {
                            var i, o = s(e, null, r, []), a = e.length;
                            while (a--)
                                (i = o[a]) && (e[a] = !(t[a] = i))
                        }) : function (e, t, n) {
                            return r[0] = e,
                                s(r, null, n, i),
                                r[0] = null,
                                !i.pop()
                        }
                    }),
                    has: F(function (t) {
                        return function (e) {
                            return 0 < I(t, e).length
                        }
                    }),
                    contains: F(function (t) {
                        return t = t.replace(O, P),
                            function (e) {
                                return -1 < (e.textContent || ce.text(e)).indexOf(t)
                            }
                    }),
                    lang: F(function (n) {
                        return A.test(n || "") || I.error("unsupported lang: " + n),
                            n = n.replace(O, P).toLowerCase(),
                            function (e) {
                                var t;
                                do {
                                    if (t = C ? e.lang : e.getAttribute("xml:lang") || e.getAttribute("lang"))
                                        return (t = t.toLowerCase()) === n || 0 === t.indexOf(n + "-")
                                } while ((e = e.parentNode) && 1 === e.nodeType);
                                return !1
                            }
                    }),
                    target: function (e) {
                        var t = ie.location && ie.location.hash;
                        return t && t.slice(1) === e.id
                    },
                    root: function (e) {
                        return e === r
                    },
                    focus: function (e) {
                        return e === function () {
                            try {
                                return T.activeElement
                            } catch (e) { }
                        }() && T.hasFocus() && !!(e.type || e.href || ~e.tabIndex)
                    },
                    enabled: z(!1),
                    disabled: z(!0),
                    checked: function (e) {
                        return fe(e, "input") && !!e.checked || fe(e, "option") && !!e.selected
                    },
                    selected: function (e) {
                        return e.parentNode && e.parentNode.selectedIndex,
                            !0 === e.selected
                    },
                    empty: function (e) {
                        for (e = e.firstChild; e; e = e.nextSibling)
                            if (e.nodeType < 6)
                                return !1;
                        return !0
                    },
                    parent: function (e) {
                        return !b.pseudos.empty(e)
                    },
                    header: function (e) {
                        return q.test(e.nodeName)
                    },
                    input: function (e) {
                        return N.test(e.nodeName)
                    },
                    button: function (e) {
                        return fe(e, "input") && "button" === e.type || fe(e, "button")
                    },
                    text: function (e) {
                        var t;
                        return fe(e, "input") && "text" === e.type && (null == (t = e.getAttribute("type")) || "text" === t.toLowerCase())
                    },
                    first: X(function () {
                        return [0]
                    }),
                    last: X(function (e, t) {
                        return [t - 1]
                    }),
                    eq: X(function (e, t, n) {
                        return [n < 0 ? n + t : n]
                    }),
                    even: X(function (e, t) {
                        for (var n = 0; n < t; n += 2)
                            e.push(n);
                        return e
                    }),
                    odd: X(function (e, t) {
                        for (var n = 1; n < t; n += 2)
                            e.push(n);
                        return e
                    }),
                    lt: X(function (e, t, n) {
                        var r;
                        for (r = n < 0 ? n + t : t < n ? t : n; 0 <= --r;)
                            e.push(r);
                        return e
                    }),
                    gt: X(function (e, t, n) {
                        for (var r = n < 0 ? n + t : n; ++r < t;)
                            e.push(r);
                        return e
                    })
                }
            }).pseudos.nth = b.pseudos.eq,
        {
            radio: !0,
            checkbox: !0,
            file: !0,
            password: !0,
            image: !0
        })
            b.pseudos[e] = B(e);
        for (e in {
            submit: !0,
            reset: !0
        })
            b.pseudos[e] = _(e);
        function G() { }
        function Y(e, t) {
            var n, r, i, o, a, s, u, l = c[e + " "];
            if (l)
                return t ? 0 : l.slice(0);
            a = e,
                s = [],
                u = b.preFilter;
            while (a) {
                for (o in n && !(r = y.exec(a)) || (r && (a = a.slice(r[0].length) || a),
                    s.push(i = [])),
                    n = !1,
                    (r = m.exec(a)) && (n = r.shift(),
                        i.push({
                            value: n,
                            type: r[0].replace(ve, " ")
                        }),
                        a = a.slice(n.length)),
                    b.filter)
                    !(r = D[o].exec(a)) || u[o] && !(r = u[o](r)) || (n = r.shift(),
                        i.push({
                            value: n,
                            type: o,
                            matches: r
                        }),
                        a = a.slice(n.length));
                if (!n)
                    break
            }
            return t ? a.length : a ? I.error(e) : c(e, s).slice(0)
        }
        function Q(e) {
            for (var t = 0, n = e.length, r = ""; t < n; t++)
                r += e[t].value;
            return r
        }
        function J(a, e, t) {
            var s = e.dir
                , u = e.next
                , l = u || s
                , c = t && "parentNode" === l
                , f = n++;
            return e.first ? function (e, t, n) {
                while (e = e[s])
                    if (1 === e.nodeType || c)
                        return a(e, t, n);
                return !1
            }
                : function (e, t, n) {
                    var r, i, o = [E, f];
                    if (n) {
                        while (e = e[s])
                            if ((1 === e.nodeType || c) && a(e, t, n))
                                return !0
                    } else
                        while (e = e[s])
                            if (1 === e.nodeType || c)
                                if (i = e[S] || (e[S] = {}),
                                    u && fe(e, u))
                                    e = e[s] || e;
                                else {
                                    if ((r = i[l]) && r[0] === E && r[1] === f)
                                        return o[2] = r[2];
                                    if ((i[l] = o)[2] = a(e, t, n))
                                        return !0
                                }
                    return !1
                }
        }
        function K(i) {
            return 1 < i.length ? function (e, t, n) {
                var r = i.length;
                while (r--)
                    if (!i[r](e, t, n))
                        return !1;
                return !0
            }
                : i[0]
        }
        function Z(e, t, n, r, i) {
            for (var o, a = [], s = 0, u = e.length, l = null != t; s < u; s++)
                (o = e[s]) && (n && !n(o, r, i) || (a.push(o),
                    l && t.push(s)));
            return a
        }
        function ee(d, h, g, v, y, e) {
            return v && !v[S] && (v = ee(v)),
                y && !y[S] && (y = ee(y, e)),
                F(function (e, t, n, r) {
                    var i, o, a, s, u = [], l = [], c = t.length, f = e || function (e, t, n) {
                        for (var r = 0, i = t.length; r < i; r++)
                            I(e, t[r], n);
                        return n
                    }(h || "*", n.nodeType ? [n] : n, []), p = !d || !e && h ? f : Z(f, u, d, n, r);
                    if (g ? g(p, s = y || (e ? d : c || v) ? [] : t, n, r) : s = p,
                        v) {
                        i = Z(s, l),
                            v(i, [], n, r),
                            o = i.length;
                        while (o--)
                            (a = i[o]) && (s[l[o]] = !(p[l[o]] = a))
                    }
                    if (e) {
                        if (y || d) {
                            if (y) {
                                i = [],
                                    o = s.length;
                                while (o--)
                                    (a = s[o]) && i.push(p[o] = a);
                                y(null, s = [], i, r)
                            }
                            o = s.length;
                            while (o--)
                                (a = s[o]) && -1 < (i = y ? se.call(e, a) : u[o]) && (e[i] = !(t[i] = a))
                        }
                    } else
                        s = Z(s === t ? s.splice(c, s.length) : s),
                            y ? y(null, t, s, r) : k.apply(t, s)
                })
        }
        function te(e) {
            for (var i, t, n, r = e.length, o = b.relative[e[0].type], a = o || b.relative[" "], s = o ? 1 : 0, u = J(function (e) {
                return e === i
            }, a, !0), l = J(function (e) {
                return -1 < se.call(i, e)
            }, a, !0), c = [function (e, t, n) {
                var r = !o && (n || t != w) || ((i = t).nodeType ? u(e, t, n) : l(e, t, n));
                return i = null,
                    r
            }
            ]; s < r; s++)
                if (t = b.relative[e[s].type])
                    c = [J(K(c), t)];
                else {
                    if ((t = b.filter[e[s].type].apply(null, e[s].matches))[S]) {
                        for (n = ++s; n < r; n++)
                            if (b.relative[e[n].type])
                                break;
                        return ee(1 < s && K(c), 1 < s && Q(e.slice(0, s - 1).concat({
                            value: " " === e[s - 2].type ? "*" : ""
                        })).replace(ve, "$1"), t, s < n && te(e.slice(s, n)), n < r && te(e = e.slice(n)), n < r && Q(e))
                    }
                    c.push(t)
                }
            return K(c)
        }
        function ne(e, t) {
            var n, v, y, m, x, r, i = [], o = [], a = u[e + " "];
            if (!a) {
                t || (t = Y(e)),
                    n = t.length;
                while (n--)
                    (a = te(t[n]))[S] ? i.push(a) : o.push(a);
                (a = u(e, (v = o,
                    m = 0 < (y = i).length,
                    x = 0 < v.length,
                    r = function (e, t, n, r, i) {
                        var o, a, s, u = 0, l = "0", c = e && [], f = [], p = w, d = e || x && b.find.TAG("*", i), h = E += null == p ? 1 : Math.random() || .1, g = d.length;
                        for (i && (w = t == T || t || i); l !== g && null != (o = d[l]); l++) {
                            if (x && o) {
                                a = 0,
                                    t || o.ownerDocument == T || (V(o),
                                        n = !C);
                                while (s = v[a++])
                                    if (s(o, t || T, n)) {
                                        k.call(r, o);
                                        break
                                    }
                                i && (E = h)
                            }
                            m && ((o = !s && o) && u--,
                                e && c.push(o))
                        }
                        if (u += l,
                            m && l !== u) {
                            a = 0;
                            while (s = y[a++])
                                s(c, f, t, n);
                            if (e) {
                                if (0 < u)
                                    while (l--)
                                        c[l] || f[l] || (f[l] = pe.call(r));
                                f = Z(f)
                            }
                            k.apply(r, f),
                                i && !e && 0 < f.length && 1 < u + y.length && ce.uniqueSort(r)
                        }
                        return i && (E = h,
                            w = p),
                            c
                    }
                    ,
                    m ? F(r) : r))).selector = e
            }
            return a
        }
        function re(e, t, n, r) {
            var i, o, a, s, u, l = "function" == typeof e && e, c = !r && Y(e = l.selector || e);
            if (n = n || [],
                1 === c.length) {
                if (2 < (o = c[0] = c[0].slice(0)).length && "ID" === (a = o[0]).type && 9 === t.nodeType && C && b.relative[o[1].type]) {
                    if (!(t = (b.find.ID(a.matches[0].replace(O, P), t) || [])[0]))
                        return n;
                    l && (t = t.parentNode),
                        e = e.slice(o.shift().value.length)
                }
                i = D.needsContext.test(e) ? 0 : o.length;
                while (i--) {
                    if (a = o[i],
                        b.relative[s = a.type])
                        break;
                    if ((u = b.find[s]) && (r = u(a.matches[0].replace(O, P), H.test(o[0].type) && U(t.parentNode) || t))) {
                        if (o.splice(i, 1),
                            !(e = r.length && Q(o)))
                            return k.apply(n, r),
                                n;
                        break
                    }
                }
            }
            return (l || ne(e, c))(r, t, !C, n, !t || H.test(e) && U(t.parentNode) || t),
                n
        }
        G.prototype = b.filters = b.pseudos,
            b.setFilters = new G,
            le.sortStable = S.split("").sort(l).join("") === S,
            V(),
            le.sortDetached = $(function (e) {
                return 1 & e.compareDocumentPosition(T.createElement("fieldset"))
            }),
            ce.find = I,
            ce.expr[":"] = ce.expr.pseudos,
            ce.unique = ce.uniqueSort,
            I.compile = ne,
            I.select = re,
            I.setDocument = V,
            I.tokenize = Y,
            I.escape = ce.escapeSelector,
            I.getText = ce.text,
            I.isXML = ce.isXMLDoc,
            I.selectors = ce.expr,
            I.support = ce.support,
            I.uniqueSort = ce.uniqueSort
    }();
    var d = function (e, t, n) {
        var r = []
            , i = void 0 !== n;
        while ((e = e[t]) && 9 !== e.nodeType)
            if (1 === e.nodeType) {
                if (i && ce(e).is(n))
                    break;
                r.push(e)
            }
        return r
    }
        , h = function (e, t) {
            for (var n = []; e; e = e.nextSibling)
                1 === e.nodeType && e !== t && n.push(e);
            return n
        }
        , b = ce.expr.match.needsContext
        , w = /^<([a-z][^\/\0>:\x20\t\r\n\f]*)[\x20\t\r\n\f]*\/?>(?:<\/\1>|)$/i;
    function T(e, n, r) {
        return v(n) ? ce.grep(e, function (e, t) {
            return !!n.call(e, t, e) !== r
        }) : n.nodeType ? ce.grep(e, function (e) {
            return e === n !== r
        }) : "string" != typeof n ? ce.grep(e, function (e) {
            return -1 < se.call(n, e) !== r
        }) : ce.filter(n, e, r)
    }
    ce.filter = function (e, t, n) {
        var r = t[0];
        return n && (e = ":not(" + e + ")"),
            1 === t.length && 1 === r.nodeType ? ce.find.matchesSelector(r, e) ? [r] : [] : ce.find.matches(e, ce.grep(t, function (e) {
                return 1 === e.nodeType
            }))
    }
        ,
        ce.fn.extend({
            find: function (e) {
                var t, n, r = this.length, i = this;
                if ("string" != typeof e)
                    return this.pushStack(ce(e).filter(function () {
                        for (t = 0; t < r; t++)
                            if (ce.contains(i[t], this))
                                return !0
                    }));
                for (n = this.pushStack([]),
                    t = 0; t < r; t++)
                    ce.find(e, i[t], n);
                return 1 < r ? ce.uniqueSort(n) : n
            },
            filter: function (e) {
                return this.pushStack(T(this, e || [], !1))
            },
            not: function (e) {
                return this.pushStack(T(this, e || [], !0))
            },
            is: function (e) {
                return !!T(this, "string" == typeof e && b.test(e) ? ce(e) : e || [], !1).length
            }
        });
    var k, S = /^(?:\s*(<[\w\W]+>)[^>]*|#([\w-]+))$/;
    (ce.fn.init = function (e, t, n) {
        var r, i;
        if (!e)
            return this;
        if (n = n || k,
            "string" == typeof e) {
            if (!(r = "<" === e[0] && ">" === e[e.length - 1] && 3 <= e.length ? [null, e, null] : S.exec(e)) || !r[1] && t)
                return !t || t.jquery ? (t || n).find(e) : this.constructor(t).find(e);
            if (r[1]) {
                if (t = t instanceof ce ? t[0] : t,
                    ce.merge(this, ce.parseHTML(r[1], t && t.nodeType ? t.ownerDocument || t : C, !0)),
                    w.test(r[1]) && ce.isPlainObject(t))
                    for (r in t)
                        v(this[r]) ? this[r](t[r]) : this.attr(r, t[r]);
                return this
            }
            return (i = C.getElementById(r[2])) && (this[0] = i,
                this.length = 1),
                this
        }
        return e.nodeType ? (this[0] = e,
            this.length = 1,
            this) : v(e) ? void 0 !== n.ready ? n.ready(e) : e(ce) : ce.makeArray(e, this)
    }
    ).prototype = ce.fn,
        k = ce(C);
    var E = /^(?:parents|prev(?:Until|All))/
        , j = {
            children: !0,
            contents: !0,
            next: !0,
            prev: !0
        };
    function A(e, t) {
        while ((e = e[t]) && 1 !== e.nodeType)
            ;
        return e
    }
    ce.fn.extend({
        has: function (e) {
            var t = ce(e, this)
                , n = t.length;
            return this.filter(function () {
                for (var e = 0; e < n; e++)
                    if (ce.contains(this, t[e]))
                        return !0
            })
        },
        closest: function (e, t) {
            var n, r = 0, i = this.length, o = [], a = "string" != typeof e && ce(e);
            if (!b.test(e))
                for (; r < i; r++)
                    for (n = this[r]; n && n !== t; n = n.parentNode)
                        if (n.nodeType < 11 && (a ? -1 < a.index(n) : 1 === n.nodeType && ce.find.matchesSelector(n, e))) {
                            o.push(n);
                            break
                        }
            return this.pushStack(1 < o.length ? ce.uniqueSort(o) : o)
        },
        index: function (e) {
            return e ? "string" == typeof e ? se.call(ce(e), this[0]) : se.call(this, e.jquery ? e[0] : e) : this[0] && this[0].parentNode ? this.first().prevAll().length : -1
        },
        add: function (e, t) {
            return this.pushStack(ce.uniqueSort(ce.merge(this.get(), ce(e, t))))
        },
        addBack: function (e) {
            return this.add(null == e ? this.prevObject : this.prevObject.filter(e))
        }
    }),
        ce.each({
            parent: function (e) {
                var t = e.parentNode;
                return t && 11 !== t.nodeType ? t : null
            },
            parents: function (e) {
                return d(e, "parentNode")
            },
            parentsUntil: function (e, t, n) {
                return d(e, "parentNode", n)
            },
            next: function (e) {
                return A(e, "nextSibling")
            },
            prev: function (e) {
                return A(e, "previousSibling")
            },
            nextAll: function (e) {
                return d(e, "nextSibling")
            },
            prevAll: function (e) {
                return d(e, "previousSibling")
            },
            nextUntil: function (e, t, n) {
                return d(e, "nextSibling", n)
            },
            prevUntil: function (e, t, n) {
                return d(e, "previousSibling", n)
            },
            siblings: function (e) {
                return h((e.parentNode || {}).firstChild, e)
            },
            children: function (e) {
                return h(e.firstChild)
            },
            contents: function (e) {
                return null != e.contentDocument && r(e.contentDocument) ? e.contentDocument : (fe(e, "template") && (e = e.content || e),
                    ce.merge([], e.childNodes))
            }
        }, function (r, i) {
            ce.fn[r] = function (e, t) {
                var n = ce.map(this, i, e);
                return "Until" !== r.slice(-5) && (t = e),
                    t && "string" == typeof t && (n = ce.filter(t, n)),
                    1 < this.length && (j[r] || ce.uniqueSort(n),
                        E.test(r) && n.reverse()),
                    this.pushStack(n)
            }
        });
    var D = /[^\x20\t\r\n\f]+/g;
    function N(e) {
        return e
    }
    function q(e) {
        throw e
    }
    function L(e, t, n, r) {
        var i;
        try {
            e && v(i = e.promise) ? i.call(e).done(t).fail(n) : e && v(i = e.then) ? i.call(e, t, n) : t.apply(void 0, [e].slice(r))
        } catch (e) {
            n.apply(void 0, [e])
        }
    }
    ce.Callbacks = function (r) {
        var e, n;
        r = "string" == typeof r ? (e = r,
            n = {},
            ce.each(e.match(D) || [], function (e, t) {
                n[t] = !0
            }),
            n) : ce.extend({}, r);
        var i, t, o, a, s = [], u = [], l = -1, c = function () {
            for (a = a || r.once,
                o = i = !0; u.length; l = -1) {
                t = u.shift();
                while (++l < s.length)
                    !1 === s[l].apply(t[0], t[1]) && r.stopOnFalse && (l = s.length,
                        t = !1)
            }
            r.memory || (t = !1),
                i = !1,
                a && (s = t ? [] : "")
        }, f = {
            add: function () {
                return s && (t && !i && (l = s.length - 1,
                    u.push(t)),
                    function n(e) {
                        ce.each(e, function (e, t) {
                            v(t) ? r.unique && f.has(t) || s.push(t) : t && t.length && "string" !== x(t) && n(t)
                        })
                    }(arguments),
                    t && !i && c()),
                    this
            },
            remove: function () {
                return ce.each(arguments, function (e, t) {
                    var n;
                    while (-1 < (n = ce.inArray(t, s, n)))
                        s.splice(n, 1),
                            n <= l && l--
                }),
                    this
            },
            has: function (e) {
                return e ? -1 < ce.inArray(e, s) : 0 < s.length
            },
            empty: function () {
                return s && (s = []),
                    this
            },
            disable: function () {
                return a = u = [],
                    s = t = "",
                    this
            },
            disabled: function () {
                return !s
            },
            lock: function () {
                return a = u = [],
                    t || i || (s = t = ""),
                    this
            },
            locked: function () {
                return !!a
            },
            fireWith: function (e, t) {
                return a || (t = [e, (t = t || []).slice ? t.slice() : t],
                    u.push(t),
                    i || c()),
                    this
            },
            fire: function () {
                return f.fireWith(this, arguments),
                    this
            },
            fired: function () {
                return !!o
            }
        };
        return f
    }
        ,
        ce.extend({
            Deferred: function (e) {
                var o = [["notify", "progress", ce.Callbacks("memory"), ce.Callbacks("memory"), 2], ["resolve", "done", ce.Callbacks("once memory"), ce.Callbacks("once memory"), 0, "resolved"], ["reject", "fail", ce.Callbacks("once memory"), ce.Callbacks("once memory"), 1, "rejected"]]
                    , i = "pending"
                    , a = {
                        state: function () {
                            return i
                        },
                        always: function () {
                            return s.done(arguments).fail(arguments),
                                this
                        },
                        "catch": function (e) {
                            return a.then(null, e)
                        },
                        pipe: function () {
                            var i = arguments;
                            return ce.Deferred(function (r) {
                                ce.each(o, function (e, t) {
                                    var n = v(i[t[4]]) && i[t[4]];
                                    s[t[1]](function () {
                                        var e = n && n.apply(this, arguments);
                                        e && v(e.promise) ? e.promise().progress(r.notify).done(r.resolve).fail(r.reject) : r[t[0] + "With"](this, n ? [e] : arguments)
                                    })
                                }),
                                    i = null
                            }).promise()
                        },
                        then: function (t, n, r) {
                            var u = 0;
                            function l(i, o, a, s) {
                                return function () {
                                    var n = this
                                        , r = arguments
                                        , e = function () {
                                            var e, t;
                                            if (!(i < u)) {
                                                if ((e = a.apply(n, r)) === o.promise())
                                                    throw new TypeError("Thenable self-resolution");
                                                t = e && ("object" == typeof e || "function" == typeof e) && e.then,
                                                    v(t) ? s ? t.call(e, l(u, o, N, s), l(u, o, q, s)) : (u++,
                                                        t.call(e, l(u, o, N, s), l(u, o, q, s), l(u, o, N, o.notifyWith))) : (a !== N && (n = void 0,
                                                            r = [e]),
                                                            (s || o.resolveWith)(n, r))
                                            }
                                        }
                                        , t = s ? e : function () {
                                            try {
                                                e()
                                            } catch (e) {
                                                ce.Deferred.exceptionHook && ce.Deferred.exceptionHook(e, t.error),
                                                    u <= i + 1 && (a !== q && (n = void 0,
                                                        r = [e]),
                                                        o.rejectWith(n, r))
                                            }
                                        }
                                        ;
                                    i ? t() : (ce.Deferred.getErrorHook ? t.error = ce.Deferred.getErrorHook() : ce.Deferred.getStackHook && (t.error = ce.Deferred.getStackHook()),
                                        ie.setTimeout(t))
                                }
                            }
                            return ce.Deferred(function (e) {
                                o[0][3].add(l(0, e, v(r) ? r : N, e.notifyWith)),
                                    o[1][3].add(l(0, e, v(t) ? t : N)),
                                    o[2][3].add(l(0, e, v(n) ? n : q))
                            }).promise()
                        },
                        promise: function (e) {
                            return null != e ? ce.extend(e, a) : a
                        }
                    }
                    , s = {};
                return ce.each(o, function (e, t) {
                    var n = t[2]
                        , r = t[5];
                    a[t[1]] = n.add,
                        r && n.add(function () {
                            i = r
                        }, o[3 - e][2].disable, o[3 - e][3].disable, o[0][2].lock, o[0][3].lock),
                        n.add(t[3].fire),
                        s[t[0]] = function () {
                            return s[t[0] + "With"](this === s ? void 0 : this, arguments),
                                this
                        }
                        ,
                        s[t[0] + "With"] = n.fireWith
                }),
                    a.promise(s),
                    e && e.call(s, s),
                    s
            },
            when: function (e) {
                var n = arguments.length
                    , t = n
                    , r = Array(t)
                    , i = ae.call(arguments)
                    , o = ce.Deferred()
                    , a = function (t) {
                        return function (e) {
                            r[t] = this,
                                i[t] = 1 < arguments.length ? ae.call(arguments) : e,
                                --n || o.resolveWith(r, i)
                        }
                    };
                if (n <= 1 && (L(e, o.done(a(t)).resolve, o.reject, !n),
                    "pending" === o.state() || v(i[t] && i[t].then)))
                    return o.then();
                while (t--)
                    L(i[t], a(t), o.reject);
                return o.promise()
            }
        });
    var H = /^(Eval|Internal|Range|Reference|Syntax|Type|URI)Error$/;
    ce.Deferred.exceptionHook = function (e, t) {
        ie.console && ie.console.warn && e && H.test(e.name) && ie.console.warn("jQuery.Deferred exception: " + e.message, e.stack, t)
    }
        ,
        ce.readyException = function (e) {
            ie.setTimeout(function () {
                throw e
            })
        }
        ;
    var O = ce.Deferred();
    function P() {
        C.removeEventListener("DOMContentLoaded", P),
            ie.removeEventListener("load", P),
            ce.ready()
    }
    ce.fn.ready = function (e) {
        return O.then(e)["catch"](function (e) {
            ce.readyException(e)
        }),
            this
    }
        ,
        ce.extend({
            isReady: !1,
            readyWait: 1,
            ready: function (e) {
                (!0 === e ? --ce.readyWait : ce.isReady) || (ce.isReady = !0) !== e && 0 < --ce.readyWait || O.resolveWith(C, [ce])
            }
        }),
        ce.ready.then = O.then,
        "complete" === C.readyState || "loading" !== C.readyState && !C.documentElement.doScroll ? ie.setTimeout(ce.ready) : (C.addEventListener("DOMContentLoaded", P),
            ie.addEventListener("load", P));
    var M = function (e, t, n, r, i, o, a) {
        var s = 0
            , u = e.length
            , l = null == n;
        if ("object" === x(n))
            for (s in i = !0,
                n)
                M(e, t, s, n[s], !0, o, a);
        else if (void 0 !== r && (i = !0,
            v(r) || (a = !0),
            l && (a ? (t.call(e, r),
                t = null) : (l = t,
                    t = function (e, t, n) {
                        return l.call(ce(e), n)
                    }
            )),
            t))
            for (; s < u; s++)
                t(e[s], n, a ? r : r.call(e[s], s, t(e[s], n)));
        return i ? e : l ? t.call(e) : u ? t(e[0], n) : o
    }
        , R = /^-ms-/
        , I = /-([a-z])/g;
    function W(e, t) {
        return t.toUpperCase()
    }
    function F(e) {
        return e.replace(R, "ms-").replace(I, W)
    }
    var $ = function (e) {
        return 1 === e.nodeType || 9 === e.nodeType || !+e.nodeType
    };
    function B() {
        this.expando = ce.expando + B.uid++
    }
    B.uid = 1,
        B.prototype = {
            cache: function (e) {
                var t = e[this.expando];
                return t || (t = {},
                    $(e) && (e.nodeType ? e[this.expando] = t : Object.defineProperty(e, this.expando, {
                        value: t,
                        configurable: !0
                    }))),
                    t
            },
            set: function (e, t, n) {
                var r, i = this.cache(e);
                if ("string" == typeof t)
                    i[F(t)] = n;
                else
                    for (r in t)
                        i[F(r)] = t[r];
                return i
            },
            get: function (e, t) {
                return void 0 === t ? this.cache(e) : e[this.expando] && e[this.expando][F(t)]
            },
            access: function (e, t, n) {
                return void 0 === t || t && "string" == typeof t && void 0 === n ? this.get(e, t) : (this.set(e, t, n),
                    void 0 !== n ? n : t)
            },
            remove: function (e, t) {
                var n, r = e[this.expando];
                if (void 0 !== r) {
                    if (void 0 !== t) {
                        n = (t = Array.isArray(t) ? t.map(F) : (t = F(t)) in r ? [t] : t.match(D) || []).length;
                        while (n--)
                            delete r[t[n]]
                    }
                    (void 0 === t || ce.isEmptyObject(r)) && (e.nodeType ? e[this.expando] = void 0 : delete e[this.expando])
                }
            },
            hasData: function (e) {
                var t = e[this.expando];
                return void 0 !== t && !ce.isEmptyObject(t)
            }
        };
    var _ = new B
        , z = new B
        , X = /^(?:\{[\w\W]*\}|\[[\w\W]*\])$/
        , U = /[A-Z]/g;
    function V(e, t, n) {
        var r, i;
        if (void 0 === n && 1 === e.nodeType)
            if (r = "data-" + t.replace(U, "-$&").toLowerCase(),
                "string" == typeof (n = e.getAttribute(r))) {
                try {
                    n = "true" === (i = n) || "false" !== i && ("null" === i ? null : i === +i + "" ? +i : X.test(i) ? JSON.parse(i) : i)
                } catch (e) { }
                z.set(e, t, n)
            } else
                n = void 0;
        return n
    }
    ce.extend({
        hasData: function (e) {
            return z.hasData(e) || _.hasData(e)
        },
        data: function (e, t, n) {
            return z.access(e, t, n)
        },
        removeData: function (e, t) {
            z.remove(e, t)
        },
        _data: function (e, t, n) {
            return _.access(e, t, n)
        },
        _removeData: function (e, t) {
            _.remove(e, t)
        }
    }),
        ce.fn.extend({
            data: function (n, e) {
                var t, r, i, o = this[0], a = o && o.attributes;
                if (void 0 === n) {
                    if (this.length && (i = z.get(o),
                        1 === o.nodeType && !_.get(o, "hasDataAttrs"))) {
                        t = a.length;
                        while (t--)
                            a[t] && 0 === (r = a[t].name).indexOf("data-") && (r = F(r.slice(5)),
                                V(o, r, i[r]));
                        _.set(o, "hasDataAttrs", !0)
                    }
                    return i
                }
                return "object" == typeof n ? this.each(function () {
                    z.set(this, n)
                }) : M(this, function (e) {
                    var t;
                    if (o && void 0 === e)
                        return void 0 !== (t = z.get(o, n)) ? t : void 0 !== (t = V(o, n)) ? t : void 0;
                    this.each(function () {
                        z.set(this, n, e)
                    })
                }, null, e, 1 < arguments.length, null, !0)
            },
            removeData: function (e) {
                return this.each(function () {
                    z.remove(this, e)
                })
            }
        }),
        ce.extend({
            queue: function (e, t, n) {
                var r;
                if (e)
                    return t = (t || "fx") + "queue",
                        r = _.get(e, t),
                        n && (!r || Array.isArray(n) ? r = _.access(e, t, ce.makeArray(n)) : r.push(n)),
                        r || []
            },
            dequeue: function (e, t) {
                t = t || "fx";
                var n = ce.queue(e, t)
                    , r = n.length
                    , i = n.shift()
                    , o = ce._queueHooks(e, t);
                "inprogress" === i && (i = n.shift(),
                    r--),
                    i && ("fx" === t && n.unshift("inprogress"),
                        delete o.stop,
                        i.call(e, function () {
                            ce.dequeue(e, t)
                        }, o)),
                    !r && o && o.empty.fire()
            },
            _queueHooks: function (e, t) {
                var n = t + "queueHooks";
                return _.get(e, n) || _.access(e, n, {
                    empty: ce.Callbacks("once memory").add(function () {
                        _.remove(e, [t + "queue", n])
                    })
                })
            }
        }),
        ce.fn.extend({
            queue: function (t, n) {
                var e = 2;
                return "string" != typeof t && (n = t,
                    t = "fx",
                    e--),
                    arguments.length < e ? ce.queue(this[0], t) : void 0 === n ? this : this.each(function () {
                        var e = ce.queue(this, t, n);
                        ce._queueHooks(this, t),
                            "fx" === t && "inprogress" !== e[0] && ce.dequeue(this, t)
                    })
            },
            dequeue: function (e) {
                return this.each(function () {
                    ce.dequeue(this, e)
                })
            },
            clearQueue: function (e) {
                return this.queue(e || "fx", [])
            },
            promise: function (e, t) {
                var n, r = 1, i = ce.Deferred(), o = this, a = this.length, s = function () {
                    --r || i.resolveWith(o, [o])
                };
                "string" != typeof e && (t = e,
                    e = void 0),
                    e = e || "fx";
                while (a--)
                    (n = _.get(o[a], e + "queueHooks")) && n.empty && (r++,
                        n.empty.add(s));
                return s(),
                    i.promise(t)
            }
        });
    var G = /[+-]?(?:\d*\.|)\d+(?:[eE][+-]?\d+|)/.source
        , Y = new RegExp("^(?:([+-])=|)(" + G + ")([a-z%]*)$", "i")
        , Q = ["Top", "Right", "Bottom", "Left"]
        , J = C.documentElement
        , K = function (e) {
            return ce.contains(e.ownerDocument, e)
        }
        , Z = {
            composed: !0
        };
    J.getRootNode && (K = function (e) {
        return ce.contains(e.ownerDocument, e) || e.getRootNode(Z) === e.ownerDocument
    }
    );
    var ee = function (e, t) {
        return "none" === (e = t || e).style.display || "" === e.style.display && K(e) && "none" === ce.css(e, "display")
    };
    function te(e, t, n, r) {
        var i, o, a = 20, s = r ? function () {
            return r.cur()
        }
            : function () {
                return ce.css(e, t, "")
            }
            , u = s(), l = n && n[3] || (ce.cssNumber[t] ? "" : "px"), c = e.nodeType && (ce.cssNumber[t] || "px" !== l && +u) && Y.exec(ce.css(e, t));
        if (c && c[3] !== l) {
            u /= 2,
                l = l || c[3],
                c = +u || 1;
            while (a--)
                ce.style(e, t, c + l),
                    (1 - o) * (1 - (o = s() / u || .5)) <= 0 && (a = 0),
                    c /= o;
            c *= 2,
                ce.style(e, t, c + l),
                n = n || []
        }
        return n && (c = +c || +u || 0,
            i = n[1] ? c + (n[1] + 1) * n[2] : +n[2],
            r && (r.unit = l,
                r.start = c,
                r.end = i)),
            i
    }
    var ne = {};
    function re(e, t) {
        for (var n, r, i, o, a, s, u, l = [], c = 0, f = e.length; c < f; c++)
            (r = e[c]).style && (n = r.style.display,
                t ? ("none" === n && (l[c] = _.get(r, "display") || null,
                    l[c] || (r.style.display = "")),
                    "" === r.style.display && ee(r) && (l[c] = (u = a = o = void 0,
                        a = (i = r).ownerDocument,
                        s = i.nodeName,
                        (u = ne[s]) || (o = a.body.appendChild(a.createElement(s)),
                            u = ce.css(o, "display"),
                            o.parentNode.removeChild(o),
                            "none" === u && (u = "block"),
                            ne[s] = u)))) : "none" !== n && (l[c] = "none",
                                _.set(r, "display", n)));
        for (c = 0; c < f; c++)
            null != l[c] && (e[c].style.display = l[c]);
        return e
    }
    ce.fn.extend({
        show: function () {
            return re(this, !0)
        },
        hide: function () {
            return re(this)
        },
        toggle: function (e) {
            return "boolean" == typeof e ? e ? this.show() : this.hide() : this.each(function () {
                ee(this) ? ce(this).show() : ce(this).hide()
            })
        }
    });
    var xe, be, we = /^(?:checkbox|radio)$/i, Te = /<([a-z][^\/\0>\x20\t\r\n\f]*)/i, Ce = /^$|^module$|\/(?:java|ecma)script/i;
    xe = C.createDocumentFragment().appendChild(C.createElement("div")),
        (be = C.createElement("input")).setAttribute("type", "radio"),
        be.setAttribute("checked", "checked"),
        be.setAttribute("name", "t"),
        xe.appendChild(be),
        le.checkClone = xe.cloneNode(!0).cloneNode(!0).lastChild.checked,
        xe.innerHTML = "<textarea>x</textarea>",
        le.noCloneChecked = !!xe.cloneNode(!0).lastChild.defaultValue,
        xe.innerHTML = "<option></option>",
        le.option = !!xe.lastChild;
    var ke = {
        thead: [1, "<table>", "</table>"],
        col: [2, "<table><colgroup>", "</colgroup></table>"],
        tr: [2, "<table><tbody>", "</tbody></table>"],
        td: [3, "<table><tbody><tr>", "</tr></tbody></table>"],
        _default: [0, "", ""]
    };
    function Se(e, t) {
        var n;
        return n = "undefined" != typeof e.getElementsByTagName ? e.getElementsByTagName(t || "*") : "undefined" != typeof e.querySelectorAll ? e.querySelectorAll(t || "*") : [],
            void 0 === t || t && fe(e, t) ? ce.merge([e], n) : n
    }
    function Ee(e, t) {
        for (var n = 0, r = e.length; n < r; n++)
            _.set(e[n], "globalEval", !t || _.get(t[n], "globalEval"))
    }
    ke.tbody = ke.tfoot = ke.colgroup = ke.caption = ke.thead,
        ke.th = ke.td,
        le.option || (ke.optgroup = ke.option = [1, "<select multiple='multiple'>", "</select>"]);
    var je = /<|&#?\w+;/;
    function Ae(e, t, n, r, i) {
        for (var o, a, s, u, l, c, f = t.createDocumentFragment(), p = [], d = 0, h = e.length; d < h; d++)
            if ((o = e[d]) || 0 === o)
                if ("object" === x(o))
                    ce.merge(p, o.nodeType ? [o] : o);
                else if (je.test(o)) {
                    a = a || f.appendChild(t.createElement("div")),
                        s = (Te.exec(o) || ["", ""])[1].toLowerCase(),
                        u = ke[s] || ke._default,
                        a.innerHTML = u[1] + ce.htmlPrefilter(o) + u[2],
                        c = u[0];
                    while (c--)
                        a = a.lastChild;
                    ce.merge(p, a.childNodes),
                        (a = f.firstChild).textContent = ""
                } else
                    p.push(t.createTextNode(o));
        f.textContent = "",
            d = 0;
        while (o = p[d++])
            if (r && -1 < ce.inArray(o, r))
                i && i.push(o);
            else if (l = K(o),
                a = Se(f.appendChild(o), "script"),
                l && Ee(a),
                n) {
                c = 0;
                while (o = a[c++])
                    Ce.test(o.type || "") && n.push(o)
            }
        return f
    }
    var De = /^([^.]*)(?:\.(.+)|)/;
    function Ne() {
        return !0
    }
    function qe() {
        return !1
    }
    function Le(e, t, n, r, i, o) {
        var a, s;
        if ("object" == typeof t) {
            for (s in "string" != typeof n && (r = r || n,
                n = void 0),
                t)
                Le(e, s, n, r, t[s], o);
            return e
        }
        if (null == r && null == i ? (i = n,
            r = n = void 0) : null == i && ("string" == typeof n ? (i = r,
                r = void 0) : (i = r,
                    r = n,
                    n = void 0)),
            !1 === i)
            i = qe;
        else if (!i)
            return e;
        return 1 === o && (a = i,
            (i = function (e) {
                return ce().off(e),
                    a.apply(this, arguments)
            }
            ).guid = a.guid || (a.guid = ce.guid++)),
            e.each(function () {
                ce.event.add(this, t, i, r, n)
            })
    }
    function He(e, r, t) {
        t ? (_.set(e, r, !1),
            ce.event.add(e, r, {
                namespace: !1,
                handler: function (e) {
                    var t, n = _.get(this, r);
                    if (1 & e.isTrigger && this[r]) {
                        if (n)
                            (ce.event.special[r] || {}).delegateType && e.stopPropagation();
                        else if (n = ae.call(arguments),
                            _.set(this, r, n),
                            this[r](),
                            t = _.get(this, r),
                            _.set(this, r, !1),
                            n !== t)
                            return e.stopImmediatePropagation(),
                                e.preventDefault(),
                                t
                    } else
                        n && (_.set(this, r, ce.event.trigger(n[0], n.slice(1), this)),
                            e.stopPropagation(),
                            e.isImmediatePropagationStopped = Ne)
                }
            })) : void 0 === _.get(e, r) && ce.event.add(e, r, Ne)
    }
    ce.event = {
        global: {},
        add: function (t, e, n, r, i) {
            var o, a, s, u, l, c, f, p, d, h, g, v = _.get(t);
            if ($(t)) {
                n.handler && (n = (o = n).handler,
                    i = o.selector),
                    i && ce.find.matchesSelector(J, i),
                    n.guid || (n.guid = ce.guid++),
                    (u = v.events) || (u = v.events = Object.create(null)),
                    (a = v.handle) || (a = v.handle = function (e) {
                        return "undefined" != typeof ce && ce.event.triggered !== e.type ? ce.event.dispatch.apply(t, arguments) : void 0
                    }
                    ),
                    l = (e = (e || "").match(D) || [""]).length;
                while (l--)
                    d = g = (s = De.exec(e[l]) || [])[1],
                        h = (s[2] || "").split(".").sort(),
                        d && (f = ce.event.special[d] || {},
                            d = (i ? f.delegateType : f.bindType) || d,
                            f = ce.event.special[d] || {},
                            c = ce.extend({
                                type: d,
                                origType: g,
                                data: r,
                                handler: n,
                                guid: n.guid,
                                selector: i,
                                needsContext: i && ce.expr.match.needsContext.test(i),
                                namespace: h.join(".")
                            }, o),
                            (p = u[d]) || ((p = u[d] = []).delegateCount = 0,
                                f.setup && !1 !== f.setup.call(t, r, h, a) || t.addEventListener && t.addEventListener(d, a)),
                            f.add && (f.add.call(t, c),
                                c.handler.guid || (c.handler.guid = n.guid)),
                            i ? p.splice(p.delegateCount++, 0, c) : p.push(c),
                            ce.event.global[d] = !0)
            }
        },
        remove: function (e, t, n, r, i) {
            var o, a, s, u, l, c, f, p, d, h, g, v = _.hasData(e) && _.get(e);
            if (v && (u = v.events)) {
                l = (t = (t || "").match(D) || [""]).length;
                while (l--)
                    if (d = g = (s = De.exec(t[l]) || [])[1],
                        h = (s[2] || "").split(".").sort(),
                        d) {
                        f = ce.event.special[d] || {},
                            p = u[d = (r ? f.delegateType : f.bindType) || d] || [],
                            s = s[2] && new RegExp("(^|\\.)" + h.join("\\.(?:.*\\.|)") + "(\\.|$)"),
                            a = o = p.length;
                        while (o--)
                            c = p[o],
                                !i && g !== c.origType || n && n.guid !== c.guid || s && !s.test(c.namespace) || r && r !== c.selector && ("**" !== r || !c.selector) || (p.splice(o, 1),
                                    c.selector && p.delegateCount--,
                                    f.remove && f.remove.call(e, c));
                        a && !p.length && (f.teardown && !1 !== f.teardown.call(e, h, v.handle) || ce.removeEvent(e, d, v.handle),
                            delete u[d])
                    } else
                        for (d in u)
                            ce.event.remove(e, d + t[l], n, r, !0);
                ce.isEmptyObject(u) && _.remove(e, "handle events")
            }
        },
        dispatch: function (e) {
            var t, n, r, i, o, a, s = new Array(arguments.length), u = ce.event.fix(e), l = (_.get(this, "events") || Object.create(null))[u.type] || [], c = ce.event.special[u.type] || {};
            for (s[0] = u,
                t = 1; t < arguments.length; t++)
                s[t] = arguments[t];
            if (u.delegateTarget = this,
                !c.preDispatch || !1 !== c.preDispatch.call(this, u)) {
                a = ce.event.handlers.call(this, u, l),
                    t = 0;
                while ((i = a[t++]) && !u.isPropagationStopped()) {
                    u.currentTarget = i.elem,
                        n = 0;
                    while ((o = i.handlers[n++]) && !u.isImmediatePropagationStopped())
                        u.rnamespace && !1 !== o.namespace && !u.rnamespace.test(o.namespace) || (u.handleObj = o,
                            u.data = o.data,
                            void 0 !== (r = ((ce.event.special[o.origType] || {}).handle || o.handler).apply(i.elem, s)) && !1 === (u.result = r) && (u.preventDefault(),
                                u.stopPropagation()))
                }
                return c.postDispatch && c.postDispatch.call(this, u),
                    u.result
            }
        },
        handlers: function (e, t) {
            var n, r, i, o, a, s = [], u = t.delegateCount, l = e.target;
            if (u && l.nodeType && !("click" === e.type && 1 <= e.button))
                for (; l !== this; l = l.parentNode || this)
                    if (1 === l.nodeType && ("click" !== e.type || !0 !== l.disabled)) {
                        for (o = [],
                            a = {},
                            n = 0; n < u; n++)
                            void 0 === a[i = (r = t[n]).selector + " "] && (a[i] = r.needsContext ? -1 < ce(i, this).index(l) : ce.find(i, this, null, [l]).length),
                                a[i] && o.push(r);
                        o.length && s.push({
                            elem: l,
                            handlers: o
                        })
                    }
            return l = this,
                u < t.length && s.push({
                    elem: l,
                    handlers: t.slice(u)
                }),
                s
        },
        addProp: function (t, e) {
            Object.defineProperty(ce.Event.prototype, t, {
                enumerable: !0,
                configurable: !0,
                get: v(e) ? function () {
                    if (this.originalEvent)
                        return e(this.originalEvent)
                }
                    : function () {
                        if (this.originalEvent)
                            return this.originalEvent[t]
                    }
                ,
                set: function (e) {
                    Object.defineProperty(this, t, {
                        enumerable: !0,
                        configurable: !0,
                        writable: !0,
                        value: e
                    })
                }
            })
        },
        fix: function (e) {
            return e[ce.expando] ? e : new ce.Event(e)
        },
        special: {
            load: {
                noBubble: !0
            },
            click: {
                setup: function (e) {
                    var t = this || e;
                    return we.test(t.type) && t.click && fe(t, "input") && He(t, "click", !0),
                        !1
                },
                trigger: function (e) {
                    var t = this || e;
                    return we.test(t.type) && t.click && fe(t, "input") && He(t, "click"),
                        !0
                },
                _default: function (e) {
                    var t = e.target;
                    return we.test(t.type) && t.click && fe(t, "input") && _.get(t, "click") || fe(t, "a")
                }
            },
            beforeunload: {
                postDispatch: function (e) {
                    void 0 !== e.result && e.originalEvent && (e.originalEvent.returnValue = e.result)
                }
            }
        }
    },
        ce.removeEvent = function (e, t, n) {
            e.removeEventListener && e.removeEventListener(t, n)
        }
        ,
        ce.Event = function (e, t) {
            if (!(this instanceof ce.Event))
                return new ce.Event(e, t);
            e && e.type ? (this.originalEvent = e,
                this.type = e.type,
                this.isDefaultPrevented = e.defaultPrevented || void 0 === e.defaultPrevented && !1 === e.returnValue ? Ne : qe,
                this.target = e.target && 3 === e.target.nodeType ? e.target.parentNode : e.target,
                this.currentTarget = e.currentTarget,
                this.relatedTarget = e.relatedTarget) : this.type = e,
                t && ce.extend(this, t),
                this.timeStamp = e && e.timeStamp || Date.now(),
                this[ce.expando] = !0
        }
        ,
        ce.Event.prototype = {
            constructor: ce.Event,
            isDefaultPrevented: qe,
            isPropagationStopped: qe,
            isImmediatePropagationStopped: qe,
            isSimulated: !1,
            preventDefault: function () {
                var e = this.originalEvent;
                this.isDefaultPrevented = Ne,
                    e && !this.isSimulated && e.preventDefault()
            },
            stopPropagation: function () {
                var e = this.originalEvent;
                this.isPropagationStopped = Ne,
                    e && !this.isSimulated && e.stopPropagation()
            },
            stopImmediatePropagation: function () {
                var e = this.originalEvent;
                this.isImmediatePropagationStopped = Ne,
                    e && !this.isSimulated && e.stopImmediatePropagation(),
                    this.stopPropagation()
            }
        },
        ce.each({
            altKey: !0,
            bubbles: !0,
            cancelable: !0,
            changedTouches: !0,
            ctrlKey: !0,
            detail: !0,
            eventPhase: !0,
            metaKey: !0,
            pageX: !0,
            pageY: !0,
            shiftKey: !0,
            view: !0,
            "char": !0,
            code: !0,
            charCode: !0,
            key: !0,
            keyCode: !0,
            button: !0,
            buttons: !0,
            clientX: !0,
            clientY: !0,
            offsetX: !0,
            offsetY: !0,
            pointerId: !0,
            pointerType: !0,
            screenX: !0,
            screenY: !0,
            targetTouches: !0,
            toElement: !0,
            touches: !0,
            which: !0
        }, ce.event.addProp),
        ce.each({
            focus: "focusin",
            blur: "focusout"
        }, function (r, i) {
            function o(e) {
                if (C.documentMode) {
                    var t = _.get(this, "handle")
                        , n = ce.event.fix(e);
                    n.type = "focusin" === e.type ? "focus" : "blur",
                        n.isSimulated = !0,
                        t(e),
                        n.target === n.currentTarget && t(n)
                } else
                    ce.event.simulate(i, e.target, ce.event.fix(e))
            }
            ce.event.special[r] = {
                setup: function () {
                    var e;
                    if (He(this, r, !0),
                        !C.documentMode)
                        return !1;
                    (e = _.get(this, i)) || this.addEventListener(i, o),
                        _.set(this, i, (e || 0) + 1)
                },
                trigger: function () {
                    return He(this, r),
                        !0
                },
                teardown: function () {
                    var e;
                    if (!C.documentMode)
                        return !1;
                    (e = _.get(this, i) - 1) ? _.set(this, i, e) : (this.removeEventListener(i, o),
                        _.remove(this, i))
                },
                _default: function (e) {
                    return _.get(e.target, r)
                },
                delegateType: i
            },
                ce.event.special[i] = {
                    setup: function () {
                        var e = this.ownerDocument || this.document || this
                            , t = C.documentMode ? this : e
                            , n = _.get(t, i);
                        n || (C.documentMode ? this.addEventListener(i, o) : e.addEventListener(r, o, !0)),
                            _.set(t, i, (n || 0) + 1)
                    },
                    teardown: function () {
                        var e = this.ownerDocument || this.document || this
                            , t = C.documentMode ? this : e
                            , n = _.get(t, i) - 1;
                        n ? _.set(t, i, n) : (C.documentMode ? this.removeEventListener(i, o) : e.removeEventListener(r, o, !0),
                            _.remove(t, i))
                    }
                }
        }),
        ce.each({
            mouseenter: "mouseover",
            mouseleave: "mouseout",
            pointerenter: "pointerover",
            pointerleave: "pointerout"
        }, function (e, i) {
            ce.event.special[e] = {
                delegateType: i,
                bindType: i,
                handle: function (e) {
                    var t, n = e.relatedTarget, r = e.handleObj;
                    return n && (n === this || ce.contains(this, n)) || (e.type = r.origType,
                        t = r.handler.apply(this, arguments),
                        e.type = i),
                        t
                }
            }
        }),
        ce.fn.extend({
            on: function (e, t, n, r) {
                return Le(this, e, t, n, r)
            },
            one: function (e, t, n, r) {
                return Le(this, e, t, n, r, 1)
            },
            off: function (e, t, n) {
                var r, i;
                if (e && e.preventDefault && e.handleObj)
                    return r = e.handleObj,
                        ce(e.delegateTarget).off(r.namespace ? r.origType + "." + r.namespace : r.origType, r.selector, r.handler),
                        this;
                if ("object" == typeof e) {
                    for (i in e)
                        this.off(i, t, e[i]);
                    return this
                }
                return !1 !== t && "function" != typeof t || (n = t,
                    t = void 0),
                    !1 === n && (n = qe),
                    this.each(function () {
                        ce.event.remove(this, e, n, t)
                    })
            }
        });
    var Oe = /<script|<style|<link/i
        , Pe = /checked\s*(?:[^=]|=\s*.checked.)/i
        , Me = /^\s*<!\[CDATA\[|\]\]>\s*$/g;
    function Re(e, t) {
        return fe(e, "table") && fe(11 !== t.nodeType ? t : t.firstChild, "tr") && ce(e).children("tbody")[0] || e
    }
    function Ie(e) {
        return e.type = (null !== e.getAttribute("type")) + "/" + e.type,
            e
    }
    function We(e) {
        return "true/" === (e.type || "").slice(0, 5) ? e.type = e.type.slice(5) : e.removeAttribute("type"),
            e
    }
    function Fe(e, t) {
        var n, r, i, o, a, s;
        if (1 === t.nodeType) {
            if (_.hasData(e) && (s = _.get(e).events))
                for (i in _.remove(t, "handle events"),
                    s)
                    for (n = 0,
                        r = s[i].length; n < r; n++)
                        ce.event.add(t, i, s[i][n]);
            z.hasData(e) && (o = z.access(e),
                a = ce.extend({}, o),
                z.set(t, a))
        }
    }
    function $e(n, r, i, o) {
        r = g(r);
        var e, t, a, s, u, l, c = 0, f = n.length, p = f - 1, d = r[0], h = v(d);
        if (h || 1 < f && "string" == typeof d && !le.checkClone && Pe.test(d))
            return n.each(function (e) {
                var t = n.eq(e);
                h && (r[0] = d.call(this, e, t.html())),
                    $e(t, r, i, o)
            });
        if (f && (t = (e = Ae(r, n[0].ownerDocument, !1, n, o)).firstChild,
            1 === e.childNodes.length && (e = t),
            t || o)) {
            for (s = (a = ce.map(Se(e, "script"), Ie)).length; c < f; c++)
                u = e,
                    c !== p && (u = ce.clone(u, !0, !0),
                        s && ce.merge(a, Se(u, "script"))),
                    i.call(n[c], u, c);
            if (s)
                for (l = a[a.length - 1].ownerDocument,
                    ce.map(a, We),
                    c = 0; c < s; c++)
                    u = a[c],
                        Ce.test(u.type || "") && !_.access(u, "globalEval") && ce.contains(l, u) && (u.src && "module" !== (u.type || "").toLowerCase() ? ce._evalUrl && !u.noModule && ce._evalUrl(u.src, {
                            nonce: u.nonce || u.getAttribute("nonce")
                        }, l) : m(u.textContent.replace(Me, ""), u, l))
        }
        return n
    }
    function Be(e, t, n) {
        for (var r, i = t ? ce.filter(t, e) : e, o = 0; null != (r = i[o]); o++)
            n || 1 !== r.nodeType || ce.cleanData(Se(r)),
                r.parentNode && (n && K(r) && Ee(Se(r, "script")),
                    r.parentNode.removeChild(r));
        return e
    }
    ce.extend({
        htmlPrefilter: function (e) {
            return e
        },
        clone: function (e, t, n) {
            var r, i, o, a, s, u, l, c = e.cloneNode(!0), f = K(e);
            if (!(le.noCloneChecked || 1 !== e.nodeType && 11 !== e.nodeType || ce.isXMLDoc(e)))
                for (a = Se(c),
                    r = 0,
                    i = (o = Se(e)).length; r < i; r++)
                    s = o[r],
                        u = a[r],
                        void 0,
                        "input" === (l = u.nodeName.toLowerCase()) && we.test(s.type) ? u.checked = s.checked : "input" !== l && "textarea" !== l || (u.defaultValue = s.defaultValue);
            if (t)
                if (n)
                    for (o = o || Se(e),
                        a = a || Se(c),
                        r = 0,
                        i = o.length; r < i; r++)
                        Fe(o[r], a[r]);
                else
                    Fe(e, c);
            return 0 < (a = Se(c, "script")).length && Ee(a, !f && Se(e, "script")),
                c
        },
        cleanData: function (e) {
            for (var t, n, r, i = ce.event.special, o = 0; void 0 !== (n = e[o]); o++)
                if ($(n)) {
                    if (t = n[_.expando]) {
                        if (t.events)
                            for (r in t.events)
                                i[r] ? ce.event.remove(n, r) : ce.removeEvent(n, r, t.handle);
                        n[_.expando] = void 0
                    }
                    n[z.expando] && (n[z.expando] = void 0)
                }
        }
    }),
        ce.fn.extend({
            detach: function (e) {
                return Be(this, e, !0)
            },
            remove: function (e) {
                return Be(this, e)
            },
            text: function (e) {
                return M(this, function (e) {
                    return void 0 === e ? ce.text(this) : this.empty().each(function () {
                        1 !== this.nodeType && 11 !== this.nodeType && 9 !== this.nodeType || (this.textContent = e)
                    })
                }, null, e, arguments.length)
            },
            append: function () {
                return $e(this, arguments, function (e) {
                    1 !== this.nodeType && 11 !== this.nodeType && 9 !== this.nodeType || Re(this, e).appendChild(e)
                })
            },
            prepend: function () {
                return $e(this, arguments, function (e) {
                    if (1 === this.nodeType || 11 === this.nodeType || 9 === this.nodeType) {
                        var t = Re(this, e);
                        t.insertBefore(e, t.firstChild)
                    }
                })
            },
            before: function () {
                return $e(this, arguments, function (e) {
                    this.parentNode && this.parentNode.insertBefore(e, this)
                })
            },
            after: function () {
                return $e(this, arguments, function (e) {
                    this.parentNode && this.parentNode.insertBefore(e, this.nextSibling)
                })
            },
            empty: function () {
                for (var e, t = 0; null != (e = this[t]); t++)
                    1 === e.nodeType && (ce.cleanData(Se(e, !1)),
                        e.textContent = "");
                return this
            },
            clone: function (e, t) {
                return e = null != e && e,
                    t = null == t ? e : t,
                    this.map(function () {
                        return ce.clone(this, e, t)
                    })
            },
            html: function (e) {
                return M(this, function (e) {
                    var t = this[0] || {}
                        , n = 0
                        , r = this.length;
                    if (void 0 === e && 1 === t.nodeType)
                        return t.innerHTML;
                    if ("string" == typeof e && !Oe.test(e) && !ke[(Te.exec(e) || ["", ""])[1].toLowerCase()]) {
                        e = ce.htmlPrefilter(e);
                        try {
                            for (; n < r; n++)
                                1 === (t = this[n] || {}).nodeType && (ce.cleanData(Se(t, !1)),
                                    t.innerHTML = e);
                            t = 0
                        } catch (e) { }
                    }
                    t && this.empty().append(e)
                }, null, e, arguments.length)
            },
            replaceWith: function () {
                var n = [];
                return $e(this, arguments, function (e) {
                    var t = this.parentNode;
                    ce.inArray(this, n) < 0 && (ce.cleanData(Se(this)),
                        t && t.replaceChild(e, this))
                }, n)
            }
        }),
        ce.each({
            appendTo: "append",
            prependTo: "prepend",
            insertBefore: "before",
            insertAfter: "after",
            replaceAll: "replaceWith"
        }, function (e, a) {
            ce.fn[e] = function (e) {
                for (var t, n = [], r = ce(e), i = r.length - 1, o = 0; o <= i; o++)
                    t = o === i ? this : this.clone(!0),
                        ce(r[o])[a](t),
                        s.apply(n, t.get());
                return this.pushStack(n)
            }
        });
    var _e = new RegExp("^(" + G + ")(?!px)[a-z%]+$", "i")
        , ze = /^--/
        , Xe = function (e) {
            var t = e.ownerDocument.defaultView;
            return t && t.opener || (t = ie),
                t.getComputedStyle(e)
        }
        , Ue = function (e, t, n) {
            var r, i, o = {};
            for (i in t)
                o[i] = e.style[i],
                    e.style[i] = t[i];
            for (i in r = n.call(e),
                t)
                e.style[i] = o[i];
            return r
        }
        , Ve = new RegExp(Q.join("|"), "i");
    function Ge(e, t, n) {
        var r, i, o, a, s = ze.test(t), u = e.style;
        return (n = n || Xe(e)) && (a = n.getPropertyValue(t) || n[t],
            s && a && (a = a.replace(ve, "$1") || void 0),
            "" !== a || K(e) || (a = ce.style(e, t)),
            !le.pixelBoxStyles() && _e.test(a) && Ve.test(t) && (r = u.width,
                i = u.minWidth,
                o = u.maxWidth,
                u.minWidth = u.maxWidth = u.width = a,
                a = n.width,
                u.width = r,
                u.minWidth = i,
                u.maxWidth = o)),
            void 0 !== a ? a + "" : a
    }
    function Ye(e, t) {
        return {
            get: function () {
                if (!e())
                    return (this.get = t).apply(this, arguments);
                delete this.get
            }
        }
    }
    !function () {
        function e() {
            if (l) {
                u.style.cssText = "position:absolute;left:-11111px;width:60px;margin-top:1px;padding:0;border:0",
                    l.style.cssText = "position:relative;display:block;box-sizing:border-box;overflow:scroll;margin:auto;border:1px;padding:1px;width:60%;top:1%",
                    J.appendChild(u).appendChild(l);
                var e = ie.getComputedStyle(l);
                n = "1%" !== e.top,
                    s = 12 === t(e.marginLeft),
                    l.style.right = "60%",
                    o = 36 === t(e.right),
                    r = 36 === t(e.width),
                    l.style.position = "absolute",
                    i = 12 === t(l.offsetWidth / 3),
                    J.removeChild(u),
                    l = null
            }
        }
        function t(e) {
            return Math.round(parseFloat(e))
        }
        var n, r, i, o, a, s, u = C.createElement("div"), l = C.createElement("div");
        l.style && (l.style.backgroundClip = "content-box",
            l.cloneNode(!0).style.backgroundClip = "",
            le.clearCloneStyle = "content-box" === l.style.backgroundClip,
            ce.extend(le, {
                boxSizingReliable: function () {
                    return e(),
                        r
                },
                pixelBoxStyles: function () {
                    return e(),
                        o
                },
                pixelPosition: function () {
                    return e(),
                        n
                },
                reliableMarginLeft: function () {
                    return e(),
                        s
                },
                scrollboxSize: function () {
                    return e(),
                        i
                },
                reliableTrDimensions: function () {
                    var e, t, n, r;
                    return null == a && (e = C.createElement("table"),
                        t = C.createElement("tr"),
                        n = C.createElement("div"),
                        e.style.cssText = "position:absolute;left:-11111px;border-collapse:separate",
                        t.style.cssText = "box-sizing:content-box;border:1px solid",
                        t.style.height = "1px",
                        n.style.height = "9px",
                        n.style.display = "block",
                        J.appendChild(e).appendChild(t).appendChild(n),
                        r = ie.getComputedStyle(t),
                        a = parseInt(r.height, 10) + parseInt(r.borderTopWidth, 10) + parseInt(r.borderBottomWidth, 10) === t.offsetHeight,
                        J.removeChild(e)),
                        a
                }
            }))
    }();
    var Qe = ["Webkit", "Moz", "ms"]
        , Je = C.createElement("div").style
        , Ke = {};
    function Ze(e) {
        var t = ce.cssProps[e] || Ke[e];
        return t || (e in Je ? e : Ke[e] = function (e) {
            var t = e[0].toUpperCase() + e.slice(1)
                , n = Qe.length;
            while (n--)
                if ((e = Qe[n] + t) in Je)
                    return e
        }(e) || e)
    }
    var et = /^(none|table(?!-c[ea]).+)/
        , tt = {
            position: "absolute",
            visibility: "hidden",
            display: "block"
        }
        , nt = {
            letterSpacing: "0",
            fontWeight: "400"
        };
    function rt(e, t, n) {
        var r = Y.exec(t);
        return r ? Math.max(0, r[2] - (n || 0)) + (r[3] || "px") : t
    }
    function it(e, t, n, r, i, o) {
        var a = "width" === t ? 1 : 0
            , s = 0
            , u = 0
            , l = 0;
        if (n === (r ? "border" : "content"))
            return 0;
        for (; a < 4; a += 2)
            "margin" === n && (l += ce.css(e, n + Q[a], !0, i)),
                r ? ("content" === n && (u -= ce.css(e, "padding" + Q[a], !0, i)),
                    "margin" !== n && (u -= ce.css(e, "border" + Q[a] + "Width", !0, i))) : (u += ce.css(e, "padding" + Q[a], !0, i),
                        "padding" !== n ? u += ce.css(e, "border" + Q[a] + "Width", !0, i) : s += ce.css(e, "border" + Q[a] + "Width", !0, i));
        return !r && 0 <= o && (u += Math.max(0, Math.ceil(e["offset" + t[0].toUpperCase() + t.slice(1)] - o - u - s - .5)) || 0),
            u + l
    }
    function ot(e, t, n) {
        var r = Xe(e)
            , i = (!le.boxSizingReliable() || n) && "border-box" === ce.css(e, "boxSizing", !1, r)
            , o = i
            , a = Ge(e, t, r)
            , s = "offset" + t[0].toUpperCase() + t.slice(1);
        if (_e.test(a)) {
            if (!n)
                return a;
            a = "auto"
        }
        return (!le.boxSizingReliable() && i || !le.reliableTrDimensions() && fe(e, "tr") || "auto" === a || !parseFloat(a) && "inline" === ce.css(e, "display", !1, r)) && e.getClientRects().length && (i = "border-box" === ce.css(e, "boxSizing", !1, r),
            (o = s in e) && (a = e[s])),
            (a = parseFloat(a) || 0) + it(e, t, n || (i ? "border" : "content"), o, r, a) + "px"
    }
    function at(e, t, n, r, i) {
        return new at.prototype.init(e, t, n, r, i)
    }
    ce.extend({
        cssHooks: {
            opacity: {
                get: function (e, t) {
                    if (t) {
                        var n = Ge(e, "opacity");
                        return "" === n ? "1" : n
                    }
                }
            }
        },
        cssNumber: {
            animationIterationCount: !0,
            aspectRatio: !0,
            borderImageSlice: !0,
            columnCount: !0,
            flexGrow: !0,
            flexShrink: !0,
            fontWeight: !0,
            gridArea: !0,
            gridColumn: !0,
            gridColumnEnd: !0,
            gridColumnStart: !0,
            gridRow: !0,
            gridRowEnd: !0,
            gridRowStart: !0,
            lineHeight: !0,
            opacity: !0,
            order: !0,
            orphans: !0,
            scale: !0,
            widows: !0,
            zIndex: !0,
            zoom: !0,
            fillOpacity: !0,
            floodOpacity: !0,
            stopOpacity: !0,
            strokeMiterlimit: !0,
            strokeOpacity: !0
        },
        cssProps: {},
        style: function (e, t, n, r) {
            if (e && 3 !== e.nodeType && 8 !== e.nodeType && e.style) {
                var i, o, a, s = F(t), u = ze.test(t), l = e.style;
                if (u || (t = Ze(s)),
                    a = ce.cssHooks[t] || ce.cssHooks[s],
                    void 0 === n)
                    return a && "get" in a && void 0 !== (i = a.get(e, !1, r)) ? i : l[t];
                "string" === (o = typeof n) && (i = Y.exec(n)) && i[1] && (n = te(e, t, i),
                    o = "number"),
                    null != n && n == n && ("number" !== o || u || (n += i && i[3] || (ce.cssNumber[s] ? "" : "px")),
                        le.clearCloneStyle || "" !== n || 0 !== t.indexOf("background") || (l[t] = "inherit"),
                        a && "set" in a && void 0 === (n = a.set(e, n, r)) || (u ? l.setProperty(t, n) : l[t] = n))
            }
        },
        css: function (e, t, n, r) {
            var i, o, a, s = F(t);
            return ze.test(t) || (t = Ze(s)),
                (a = ce.cssHooks[t] || ce.cssHooks[s]) && "get" in a && (i = a.get(e, !0, n)),
                void 0 === i && (i = Ge(e, t, r)),
                "normal" === i && t in nt && (i = nt[t]),
                "" === n || n ? (o = parseFloat(i),
                    !0 === n || isFinite(o) ? o || 0 : i) : i
        }
    }),
        ce.each(["height", "width"], function (e, u) {
            ce.cssHooks[u] = {
                get: function (e, t, n) {
                    if (t)
                        return !et.test(ce.css(e, "display")) || e.getClientRects().length && e.getBoundingClientRect().width ? ot(e, u, n) : Ue(e, tt, function () {
                            return ot(e, u, n)
                        })
                },
                set: function (e, t, n) {
                    var r, i = Xe(e), o = !le.scrollboxSize() && "absolute" === i.position, a = (o || n) && "border-box" === ce.css(e, "boxSizing", !1, i), s = n ? it(e, u, n, a, i) : 0;
                    return a && o && (s -= Math.ceil(e["offset" + u[0].toUpperCase() + u.slice(1)] - parseFloat(i[u]) - it(e, u, "border", !1, i) - .5)),
                        s && (r = Y.exec(t)) && "px" !== (r[3] || "px") && (e.style[u] = t,
                            t = ce.css(e, u)),
                        rt(0, t, s)
                }
            }
        }),
        ce.cssHooks.marginLeft = Ye(le.reliableMarginLeft, function (e, t) {
            if (t)
                return (parseFloat(Ge(e, "marginLeft")) || e.getBoundingClientRect().left - Ue(e, {
                    marginLeft: 0
                }, function () {
                    return e.getBoundingClientRect().left
                })) + "px"
        }),
        ce.each({
            margin: "",
            padding: "",
            border: "Width"
        }, function (i, o) {
            ce.cssHooks[i + o] = {
                expand: function (e) {
                    for (var t = 0, n = {}, r = "string" == typeof e ? e.split(" ") : [e]; t < 4; t++)
                        n[i + Q[t] + o] = r[t] || r[t - 2] || r[0];
                    return n
                }
            },
                "margin" !== i && (ce.cssHooks[i + o].set = rt)
        }),
        ce.fn.extend({
            css: function (e, t) {
                return M(this, function (e, t, n) {
                    var r, i, o = {}, a = 0;
                    if (Array.isArray(t)) {
                        for (r = Xe(e),
                            i = t.length; a < i; a++)
                            o[t[a]] = ce.css(e, t[a], !1, r);
                        return o
                    }
                    return void 0 !== n ? ce.style(e, t, n) : ce.css(e, t)
                }, e, t, 1 < arguments.length)
            }
        }),
        ((ce.Tween = at).prototype = {
            constructor: at,
            init: function (e, t, n, r, i, o) {
                this.elem = e,
                    this.prop = n,
                    this.easing = i || ce.easing._default,
                    this.options = t,
                    this.start = this.now = this.cur(),
                    this.end = r,
                    this.unit = o || (ce.cssNumber[n] ? "" : "px")
            },
            cur: function () {
                var e = at.propHooks[this.prop];
                return e && e.get ? e.get(this) : at.propHooks._default.get(this)
            },
            run: function (e) {
                var t, n = at.propHooks[this.prop];
                return this.options.duration ? this.pos = t = ce.easing[this.easing](e, this.options.duration * e, 0, 1, this.options.duration) : this.pos = t = e,
                    this.now = (this.end - this.start) * t + this.start,
                    this.options.step && this.options.step.call(this.elem, this.now, this),
                    n && n.set ? n.set(this) : at.propHooks._default.set(this),
                    this
            }
        }).init.prototype = at.prototype,
        (at.propHooks = {
            _default: {
                get: function (e) {
                    var t;
                    return 1 !== e.elem.nodeType || null != e.elem[e.prop] && null == e.elem.style[e.prop] ? e.elem[e.prop] : (t = ce.css(e.elem, e.prop, "")) && "auto" !== t ? t : 0
                },
                set: function (e) {
                    ce.fx.step[e.prop] ? ce.fx.step[e.prop](e) : 1 !== e.elem.nodeType || !ce.cssHooks[e.prop] && null == e.elem.style[Ze(e.prop)] ? e.elem[e.prop] = e.now : ce.style(e.elem, e.prop, e.now + e.unit)
                }
            }
        }).scrollTop = at.propHooks.scrollLeft = {
            set: function (e) {
                e.elem.nodeType && e.elem.parentNode && (e.elem[e.prop] = e.now)
            }
        },
        ce.easing = {
            linear: function (e) {
                return e
            },
            swing: function (e) {
                return .5 - Math.cos(e * Math.PI) / 2
            },
            _default: "swing"
        },
        ce.fx = at.prototype.init,
        ce.fx.step = {};
    var st, ut, lt, ct, ft = /^(?:toggle|show|hide)$/, pt = /queueHooks$/;
    function dt() {
        ut && (!1 === C.hidden && ie.requestAnimationFrame ? ie.requestAnimationFrame(dt) : ie.setTimeout(dt, ce.fx.interval),
            ce.fx.tick())
    }
    function ht() {
        return ie.setTimeout(function () {
            st = void 0
        }),
            st = Date.now()
    }
    function gt(e, t) {
        var n, r = 0, i = {
            height: e
        };
        for (t = t ? 1 : 0; r < 4; r += 2 - t)
            i["margin" + (n = Q[r])] = i["padding" + n] = e;
        return t && (i.opacity = i.width = e),
            i
    }
    function vt(e, t, n) {
        for (var r, i = (yt.tweeners[t] || []).concat(yt.tweeners["*"]), o = 0, a = i.length; o < a; o++)
            if (r = i[o].call(n, t, e))
                return r
    }
    function yt(o, e, t) {
        var n, a, r = 0, i = yt.prefilters.length, s = ce.Deferred().always(function () {
            delete u.elem
        }), u = function () {
            if (a)
                return !1;
            for (var e = st || ht(), t = Math.max(0, l.startTime + l.duration - e), n = 1 - (t / l.duration || 0), r = 0, i = l.tweens.length; r < i; r++)
                l.tweens[r].run(n);
            return s.notifyWith(o, [l, n, t]),
                n < 1 && i ? t : (i || s.notifyWith(o, [l, 1, 0]),
                    s.resolveWith(o, [l]),
                    !1)
        }, l = s.promise({
            elem: o,
            props: ce.extend({}, e),
            opts: ce.extend(!0, {
                specialEasing: {},
                easing: ce.easing._default
            }, t),
            originalProperties: e,
            originalOptions: t,
            startTime: st || ht(),
            duration: t.duration,
            tweens: [],
            createTween: function (e, t) {
                var n = ce.Tween(o, l.opts, e, t, l.opts.specialEasing[e] || l.opts.easing);
                return l.tweens.push(n),
                    n
            },
            stop: function (e) {
                var t = 0
                    , n = e ? l.tweens.length : 0;
                if (a)
                    return this;
                for (a = !0; t < n; t++)
                    l.tweens[t].run(1);
                return e ? (s.notifyWith(o, [l, 1, 0]),
                    s.resolveWith(o, [l, e])) : s.rejectWith(o, [l, e]),
                    this
            }
        }), c = l.props;
        for (!function (e, t) {
            var n, r, i, o, a;
            for (n in e)
                if (i = t[r = F(n)],
                    o = e[n],
                    Array.isArray(o) && (i = o[1],
                        o = e[n] = o[0]),
                    n !== r && (e[r] = o,
                        delete e[n]),
                    (a = ce.cssHooks[r]) && "expand" in a)
                    for (n in o = a.expand(o),
                        delete e[r],
                        o)
                        n in e || (e[n] = o[n],
                            t[n] = i);
                else
                    t[r] = i
        }(c, l.opts.specialEasing); r < i; r++)
            if (n = yt.prefilters[r].call(l, o, c, l.opts))
                return v(n.stop) && (ce._queueHooks(l.elem, l.opts.queue).stop = n.stop.bind(n)),
                    n;
        return ce.map(c, vt, l),
            v(l.opts.start) && l.opts.start.call(o, l),
            l.progress(l.opts.progress).done(l.opts.done, l.opts.complete).fail(l.opts.fail).always(l.opts.always),
            ce.fx.timer(ce.extend(u, {
                elem: o,
                anim: l,
                queue: l.opts.queue
            })),
            l
    }
    ce.Animation = ce.extend(yt, {
        tweeners: {
            "*": [function (e, t) {
                var n = this.createTween(e, t);
                return te(n.elem, e, Y.exec(t), n),
                    n
            }
            ]
        },
        tweener: function (e, t) {
            v(e) ? (t = e,
                e = ["*"]) : e = e.match(D);
            for (var n, r = 0, i = e.length; r < i; r++)
                n = e[r],
                    yt.tweeners[n] = yt.tweeners[n] || [],
                    yt.tweeners[n].unshift(t)
        },
        prefilters: [function (e, t, n) {
            var r, i, o, a, s, u, l, c, f = "width" in t || "height" in t, p = this, d = {}, h = e.style, g = e.nodeType && ee(e), v = _.get(e, "fxshow");
            for (r in n.queue || (null == (a = ce._queueHooks(e, "fx")).unqueued && (a.unqueued = 0,
                s = a.empty.fire,
                a.empty.fire = function () {
                    a.unqueued || s()
                }
            ),
                a.unqueued++,
                p.always(function () {
                    p.always(function () {
                        a.unqueued--,
                            ce.queue(e, "fx").length || a.empty.fire()
                    })
                })),
                t)
                if (i = t[r],
                    ft.test(i)) {
                    if (delete t[r],
                        o = o || "toggle" === i,
                        i === (g ? "hide" : "show")) {
                        if ("show" !== i || !v || void 0 === v[r])
                            continue;
                        g = !0
                    }
                    d[r] = v && v[r] || ce.style(e, r)
                }
            if ((u = !ce.isEmptyObject(t)) || !ce.isEmptyObject(d))
                for (r in f && 1 === e.nodeType && (n.overflow = [h.overflow, h.overflowX, h.overflowY],
                    null == (l = v && v.display) && (l = _.get(e, "display")),
                    "none" === (c = ce.css(e, "display")) && (l ? c = l : (re([e], !0),
                        l = e.style.display || l,
                        c = ce.css(e, "display"),
                        re([e]))),
                    ("inline" === c || "inline-block" === c && null != l) && "none" === ce.css(e, "float") && (u || (p.done(function () {
                        h.display = l
                    }),
                        null == l && (c = h.display,
                            l = "none" === c ? "" : c)),
                        h.display = "inline-block")),
                    n.overflow && (h.overflow = "hidden",
                        p.always(function () {
                            h.overflow = n.overflow[0],
                                h.overflowX = n.overflow[1],
                                h.overflowY = n.overflow[2]
                        })),
                    u = !1,
                    d)
                    u || (v ? "hidden" in v && (g = v.hidden) : v = _.access(e, "fxshow", {
                        display: l
                    }),
                        o && (v.hidden = !g),
                        g && re([e], !0),
                        p.done(function () {
                            for (r in g || re([e]),
                                _.remove(e, "fxshow"),
                                d)
                                ce.style(e, r, d[r])
                        })),
                        u = vt(g ? v[r] : 0, r, p),
                        r in v || (v[r] = u.start,
                            g && (u.end = u.start,
                                u.start = 0))
        }
        ],
        prefilter: function (e, t) {
            t ? yt.prefilters.unshift(e) : yt.prefilters.push(e)
        }
    }),
        ce.speed = function (e, t, n) {
            var r = e && "object" == typeof e ? ce.extend({}, e) : {
                complete: n || !n && t || v(e) && e,
                duration: e,
                easing: n && t || t && !v(t) && t
            };
            return ce.fx.off ? r.duration = 0 : "number" != typeof r.duration && (r.duration in ce.fx.speeds ? r.duration = ce.fx.speeds[r.duration] : r.duration = ce.fx.speeds._default),
                null != r.queue && !0 !== r.queue || (r.queue = "fx"),
                r.old = r.complete,
                r.complete = function () {
                    v(r.old) && r.old.call(this),
                        r.queue && ce.dequeue(this, r.queue)
                }
                ,
                r
        }
        ,
        ce.fn.extend({
            fadeTo: function (e, t, n, r) {
                return this.filter(ee).css("opacity", 0).show().end().animate({
                    opacity: t
                }, e, n, r)
            },
            animate: function (t, e, n, r) {
                var i = ce.isEmptyObject(t)
                    , o = ce.speed(e, n, r)
                    , a = function () {
                        var e = yt(this, ce.extend({}, t), o);
                        (i || _.get(this, "finish")) && e.stop(!0)
                    };
                return a.finish = a,
                    i || !1 === o.queue ? this.each(a) : this.queue(o.queue, a)
            },
            stop: function (i, e, o) {
                var a = function (e) {
                    var t = e.stop;
                    delete e.stop,
                        t(o)
                };
                return "string" != typeof i && (o = e,
                    e = i,
                    i = void 0),
                    e && this.queue(i || "fx", []),
                    this.each(function () {
                        var e = !0
                            , t = null != i && i + "queueHooks"
                            , n = ce.timers
                            , r = _.get(this);
                        if (t)
                            r[t] && r[t].stop && a(r[t]);
                        else
                            for (t in r)
                                r[t] && r[t].stop && pt.test(t) && a(r[t]);
                        for (t = n.length; t--;)
                            n[t].elem !== this || null != i && n[t].queue !== i || (n[t].anim.stop(o),
                                e = !1,
                                n.splice(t, 1));
                        !e && o || ce.dequeue(this, i)
                    })
            },
            finish: function (a) {
                return !1 !== a && (a = a || "fx"),
                    this.each(function () {
                        var e, t = _.get(this), n = t[a + "queue"], r = t[a + "queueHooks"], i = ce.timers, o = n ? n.length : 0;
                        for (t.finish = !0,
                            ce.queue(this, a, []),
                            r && r.stop && r.stop.call(this, !0),
                            e = i.length; e--;)
                            i[e].elem === this && i[e].queue === a && (i[e].anim.stop(!0),
                                i.splice(e, 1));
                        for (e = 0; e < o; e++)
                            n[e] && n[e].finish && n[e].finish.call(this);
                        delete t.finish
                    })
            }
        }),
        ce.each(["toggle", "show", "hide"], function (e, r) {
            var i = ce.fn[r];
            ce.fn[r] = function (e, t, n) {
                return null == e || "boolean" == typeof e ? i.apply(this, arguments) : this.animate(gt(r, !0), e, t, n)
            }
        }),
        ce.each({
            slideDown: gt("show"),
            slideUp: gt("hide"),
            slideToggle: gt("toggle"),
            fadeIn: {
                opacity: "show"
            },
            fadeOut: {
                opacity: "hide"
            },
            fadeToggle: {
                opacity: "toggle"
            }
        }, function (e, r) {
            ce.fn[e] = function (e, t, n) {
                return this.animate(r, e, t, n)
            }
        }),
        ce.timers = [],
        ce.fx.tick = function () {
            var e, t = 0, n = ce.timers;
            for (st = Date.now(); t < n.length; t++)
                (e = n[t])() || n[t] !== e || n.splice(t--, 1);
            n.length || ce.fx.stop(),
                st = void 0
        }
        ,
        ce.fx.timer = function (e) {
            ce.timers.push(e),
                ce.fx.start()
        }
        ,
        ce.fx.interval = 13,
        ce.fx.start = function () {
            ut || (ut = !0,
                dt())
        }
        ,
        ce.fx.stop = function () {
            ut = null
        }
        ,
        ce.fx.speeds = {
            slow: 600,
            fast: 200,
            _default: 400
        },
        ce.fn.delay = function (r, e) {
            return r = ce.fx && ce.fx.speeds[r] || r,
                e = e || "fx",
                this.queue(e, function (e, t) {
                    var n = ie.setTimeout(e, r);
                    t.stop = function () {
                        ie.clearTimeout(n)
                    }
                })
        }
        ,
        lt = C.createElement("input"),
        ct = C.createElement("select").appendChild(C.createElement("option")),
        lt.type = "checkbox",
        le.checkOn = "" !== lt.value,
        le.optSelected = ct.selected,
        (lt = C.createElement("input")).value = "t",
        lt.type = "radio",
        le.radioValue = "t" === lt.value;
    var mt, xt = ce.expr.attrHandle;
    ce.fn.extend({
        attr: function (e, t) {
            return M(this, ce.attr, e, t, 1 < arguments.length)
        },
        removeAttr: function (e) {
            return this.each(function () {
                ce.removeAttr(this, e)
            })
        }
    }),
        ce.extend({
            attr: function (e, t, n) {
                var r, i, o = e.nodeType;
                if (3 !== o && 8 !== o && 2 !== o)
                    return "undefined" == typeof e.getAttribute ? ce.prop(e, t, n) : (1 === o && ce.isXMLDoc(e) || (i = ce.attrHooks[t.toLowerCase()] || (ce.expr.match.bool.test(t) ? mt : void 0)),
                        void 0 !== n ? null === n ? void ce.removeAttr(e, t) : i && "set" in i && void 0 !== (r = i.set(e, n, t)) ? r : (e.setAttribute(t, n + ""),
                            n) : i && "get" in i && null !== (r = i.get(e, t)) ? r : null == (r = ce.find.attr(e, t)) ? void 0 : r)
            },
            attrHooks: {
                type: {
                    set: function (e, t) {
                        if (!le.radioValue && "radio" === t && fe(e, "input")) {
                            var n = e.value;
                            return e.setAttribute("type", t),
                                n && (e.value = n),
                                t
                        }
                    }
                }
            },
            removeAttr: function (e, t) {
                var n, r = 0, i = t && t.match(D);
                if (i && 1 === e.nodeType)
                    while (n = i[r++])
                        e.removeAttribute(n)
            }
        }),
        mt = {
            set: function (e, t, n) {
                return !1 === t ? ce.removeAttr(e, n) : e.setAttribute(n, n),
                    n
            }
        },
        ce.each(ce.expr.match.bool.source.match(/\w+/g), function (e, t) {
            var a = xt[t] || ce.find.attr;
            xt[t] = function (e, t, n) {
                var r, i, o = t.toLowerCase();
                return n || (i = xt[o],
                    xt[o] = r,
                    r = null != a(e, t, n) ? o : null,
                    xt[o] = i),
                    r
            }
        });
    var bt = /^(?:input|select|textarea|button)$/i
        , wt = /^(?:a|area)$/i;
    function Tt(e) {
        return (e.match(D) || []).join(" ")
    }
    function Ct(e) {
        return e.getAttribute && e.getAttribute("class") || ""
    }
    function kt(e) {
        return Array.isArray(e) ? e : "string" == typeof e && e.match(D) || []
    }
    ce.fn.extend({
        prop: function (e, t) {
            return M(this, ce.prop, e, t, 1 < arguments.length)
        },
        removeProp: function (e) {
            return this.each(function () {
                delete this[ce.propFix[e] || e]
            })
        }
    }),
        ce.extend({
            prop: function (e, t, n) {
                var r, i, o = e.nodeType;
                if (3 !== o && 8 !== o && 2 !== o)
                    return 1 === o && ce.isXMLDoc(e) || (t = ce.propFix[t] || t,
                        i = ce.propHooks[t]),
                        void 0 !== n ? i && "set" in i && void 0 !== (r = i.set(e, n, t)) ? r : e[t] = n : i && "get" in i && null !== (r = i.get(e, t)) ? r : e[t]
            },
            propHooks: {
                tabIndex: {
                    get: function (e) {
                        var t = ce.find.attr(e, "tabindex");
                        return t ? parseInt(t, 10) : bt.test(e.nodeName) || wt.test(e.nodeName) && e.href ? 0 : -1
                    }
                }
            },
            propFix: {
                "for": "htmlFor",
                "class": "className"
            }
        }),
        le.optSelected || (ce.propHooks.selected = {
            get: function (e) {
                var t = e.parentNode;
                return t && t.parentNode && t.parentNode.selectedIndex,
                    null
            },
            set: function (e) {
                var t = e.parentNode;
                t && (t.selectedIndex,
                    t.parentNode && t.parentNode.selectedIndex)
            }
        }),
        ce.each(["tabIndex", "readOnly", "maxLength", "cellSpacing", "cellPadding", "rowSpan", "colSpan", "useMap", "frameBorder", "contentEditable"], function () {
            ce.propFix[this.toLowerCase()] = this
        }),
        ce.fn.extend({
            addClass: function (t) {
                var e, n, r, i, o, a;
                return v(t) ? this.each(function (e) {
                    ce(this).addClass(t.call(this, e, Ct(this)))
                }) : (e = kt(t)).length ? this.each(function () {
                    if (r = Ct(this),
                        n = 1 === this.nodeType && " " + Tt(r) + " ") {
                        for (o = 0; o < e.length; o++)
                            i = e[o],
                                n.indexOf(" " + i + " ") < 0 && (n += i + " ");
                        a = Tt(n),
                            r !== a && this.setAttribute("class", a)
                    }
                }) : this
            },
            removeClass: function (t) {
                var e, n, r, i, o, a;
                return v(t) ? this.each(function (e) {
                    ce(this).removeClass(t.call(this, e, Ct(this)))
                }) : arguments.length ? (e = kt(t)).length ? this.each(function () {
                    if (r = Ct(this),
                        n = 1 === this.nodeType && " " + Tt(r) + " ") {
                        for (o = 0; o < e.length; o++) {
                            i = e[o];
                            while (-1 < n.indexOf(" " + i + " "))
                                n = n.replace(" " + i + " ", " ")
                        }
                        a = Tt(n),
                            r !== a && this.setAttribute("class", a)
                    }
                }) : this : this.attr("class", "")
            },
            toggleClass: function (t, n) {
                var e, r, i, o, a = typeof t, s = "string" === a || Array.isArray(t);
                return v(t) ? this.each(function (e) {
                    ce(this).toggleClass(t.call(this, e, Ct(this), n), n)
                }) : "boolean" == typeof n && s ? n ? this.addClass(t) : this.removeClass(t) : (e = kt(t),
                    this.each(function () {
                        if (s)
                            for (o = ce(this),
                                i = 0; i < e.length; i++)
                                r = e[i],
                                    o.hasClass(r) ? o.removeClass(r) : o.addClass(r);
                        else
                            void 0 !== t && "boolean" !== a || ((r = Ct(this)) && _.set(this, "__className__", r),
                                this.setAttribute && this.setAttribute("class", r || !1 === t ? "" : _.get(this, "__className__") || ""))
                    }))
            },
            hasClass: function (e) {
                var t, n, r = 0;
                t = " " + e + " ";
                while (n = this[r++])
                    if (1 === n.nodeType && -1 < (" " + Tt(Ct(n)) + " ").indexOf(t))
                        return !0;
                return !1
            }
        });
    var St = /\r/g;
    ce.fn.extend({
        val: function (n) {
            var r, e, i, t = this[0];
            return arguments.length ? (i = v(n),
                this.each(function (e) {
                    var t;
                    1 === this.nodeType && (null == (t = i ? n.call(this, e, ce(this).val()) : n) ? t = "" : "number" == typeof t ? t += "" : Array.isArray(t) && (t = ce.map(t, function (e) {
                        return null == e ? "" : e + ""
                    })),
                        (r = ce.valHooks[this.type] || ce.valHooks[this.nodeName.toLowerCase()]) && "set" in r && void 0 !== r.set(this, t, "value") || (this.value = t))
                })) : t ? (r = ce.valHooks[t.type] || ce.valHooks[t.nodeName.toLowerCase()]) && "get" in r && void 0 !== (e = r.get(t, "value")) ? e : "string" == typeof (e = t.value) ? e.replace(St, "") : null == e ? "" : e : void 0
        }
    }),
        ce.extend({
            valHooks: {
                option: {
                    get: function (e) {
                        var t = ce.find.attr(e, "value");
                        return null != t ? t : Tt(ce.text(e))
                    }
                },
                select: {
                    get: function (e) {
                        var t, n, r, i = e.options, o = e.selectedIndex, a = "select-one" === e.type, s = a ? null : [], u = a ? o + 1 : i.length;
                        for (r = o < 0 ? u : a ? o : 0; r < u; r++)
                            if (((n = i[r]).selected || r === o) && !n.disabled && (!n.parentNode.disabled || !fe(n.parentNode, "optgroup"))) {
                                if (t = ce(n).val(),
                                    a)
                                    return t;
                                s.push(t)
                            }
                        return s
                    },
                    set: function (e, t) {
                        var n, r, i = e.options, o = ce.makeArray(t), a = i.length;
                        while (a--)
                            ((r = i[a]).selected = -1 < ce.inArray(ce.valHooks.option.get(r), o)) && (n = !0);
                        return n || (e.selectedIndex = -1),
                            o
                    }
                }
            }
        }),
        ce.each(["radio", "checkbox"], function () {
            ce.valHooks[this] = {
                set: function (e, t) {
                    if (Array.isArray(t))
                        return e.checked = -1 < ce.inArray(ce(e).val(), t)
                }
            },
                le.checkOn || (ce.valHooks[this].get = function (e) {
                    return null === e.getAttribute("value") ? "on" : e.value
                }
                )
        });
    var Et = ie.location
        , jt = {
            guid: Date.now()
        }
        , At = /\?/;
    ce.parseXML = function (e) {
        var t, n;
        if (!e || "string" != typeof e)
            return null;
        try {
            t = (new ie.DOMParser).parseFromString(e, "text/xml")
        } catch (e) { }
        return n = t && t.getElementsByTagName("parsererror")[0],
            t && !n || ce.error("Invalid XML: " + (n ? ce.map(n.childNodes, function (e) {
                return e.textContent
            }).join("\n") : e)),
            t
    }
        ;
    var Dt = /^(?:focusinfocus|focusoutblur)$/
        , Nt = function (e) {
            e.stopPropagation()
        };
    ce.extend(ce.event, {
        trigger: function (e, t, n, r) {
            var i, o, a, s, u, l, c, f, p = [n || C], d = ue.call(e, "type") ? e.type : e, h = ue.call(e, "namespace") ? e.namespace.split(".") : [];
            if (o = f = a = n = n || C,
                3 !== n.nodeType && 8 !== n.nodeType && !Dt.test(d + ce.event.triggered) && (-1 < d.indexOf(".") && (d = (h = d.split(".")).shift(),
                    h.sort()),
                    u = d.indexOf(":") < 0 && "on" + d,
                    (e = e[ce.expando] ? e : new ce.Event(d, "object" == typeof e && e)).isTrigger = r ? 2 : 3,
                    e.namespace = h.join("."),
                    e.rnamespace = e.namespace ? new RegExp("(^|\\.)" + h.join("\\.(?:.*\\.|)") + "(\\.|$)") : null,
                    e.result = void 0,
                    e.target || (e.target = n),
                    t = null == t ? [e] : ce.makeArray(t, [e]),
                    c = ce.event.special[d] || {},
                    r || !c.trigger || !1 !== c.trigger.apply(n, t))) {
                if (!r && !c.noBubble && !y(n)) {
                    for (s = c.delegateType || d,
                        Dt.test(s + d) || (o = o.parentNode); o; o = o.parentNode)
                        p.push(o),
                            a = o;
                    a === (n.ownerDocument || C) && p.push(a.defaultView || a.parentWindow || ie)
                }
                i = 0;
                while ((o = p[i++]) && !e.isPropagationStopped())
                    f = o,
                        e.type = 1 < i ? s : c.bindType || d,
                        (l = (_.get(o, "events") || Object.create(null))[e.type] && _.get(o, "handle")) && l.apply(o, t),
                        (l = u && o[u]) && l.apply && $(o) && (e.result = l.apply(o, t),
                            !1 === e.result && e.preventDefault());
                return e.type = d,
                    r || e.isDefaultPrevented() || c._default && !1 !== c._default.apply(p.pop(), t) || !$(n) || u && v(n[d]) && !y(n) && ((a = n[u]) && (n[u] = null),
                        ce.event.triggered = d,
                        e.isPropagationStopped() && f.addEventListener(d, Nt),
                        n[d](),
                        e.isPropagationStopped() && f.removeEventListener(d, Nt),
                        ce.event.triggered = void 0,
                        a && (n[u] = a)),
                    e.result
            }
        },
        simulate: function (e, t, n) {
            var r = ce.extend(new ce.Event, n, {
                type: e,
                isSimulated: !0
            });
            ce.event.trigger(r, null, t)
        }
    }),
        ce.fn.extend({
            trigger: function (e, t) {
                return this.each(function () {
                    ce.event.trigger(e, t, this)
                })
            },
            triggerHandler: function (e, t) {
                var n = this[0];
                if (n)
                    return ce.event.trigger(e, t, n, !0)
            }
        });
    var qt = /\[\]$/
        , Lt = /\r?\n/g
        , Ht = /^(?:submit|button|image|reset|file)$/i
        , Ot = /^(?:input|select|textarea|keygen)/i;
    function Pt(n, e, r, i) {
        var t;
        if (Array.isArray(e))
            ce.each(e, function (e, t) {
                r || qt.test(n) ? i(n, t) : Pt(n + "[" + ("object" == typeof t && null != t ? e : "") + "]", t, r, i)
            });
        else if (r || "object" !== x(e))
            i(n, e);
        else
            for (t in e)
                Pt(n + "[" + t + "]", e[t], r, i)
    }
    ce.param = function (e, t) {
        var n, r = [], i = function (e, t) {
            var n = v(t) ? t() : t;
            r[r.length] = encodeURIComponent(e) + "=" + encodeURIComponent(null == n ? "" : n)
        };
        if (null == e)
            return "";
        if (Array.isArray(e) || e.jquery && !ce.isPlainObject(e))
            ce.each(e, function () {
                i(this.name, this.value)
            });
        else
            for (n in e)
                Pt(n, e[n], t, i);
        return r.join("&")
    }
        ,
        ce.fn.extend({
            serialize: function () {
                return ce.param(this.serializeArray())
            },
            serializeArray: function () {
                return this.map(function () {
                    var e = ce.prop(this, "elements");
                    return e ? ce.makeArray(e) : this
                }).filter(function () {
                    var e = this.type;
                    return this.name && !ce(this).is(":disabled") && Ot.test(this.nodeName) && !Ht.test(e) && (this.checked || !we.test(e))
                }).map(function (e, t) {
                    var n = ce(this).val();
                    return null == n ? null : Array.isArray(n) ? ce.map(n, function (e) {
                        return {
                            name: t.name,
                            value: e.replace(Lt, "\r\n")
                        }
                    }) : {
                        name: t.name,
                        value: n.replace(Lt, "\r\n")
                    }
                }).get()
            }
        });
    var Mt = /%20/g
        , Rt = /#.*$/
        , It = /([?&])_=[^&]*/
        , Wt = /^(.*?):[ \t]*([^\r\n]*)$/gm
        , Ft = /^(?:GET|HEAD)$/
        , $t = /^\/\//
        , Bt = {}
        , _t = {}
        , zt = "*/".concat("*")
        , Xt = C.createElement("a");
    function Ut(o) {
        return function (e, t) {
            "string" != typeof e && (t = e,
                e = "*");
            var n, r = 0, i = e.toLowerCase().match(D) || [];
            if (v(t))
                while (n = i[r++])
                    "+" === n[0] ? (n = n.slice(1) || "*",
                        (o[n] = o[n] || []).unshift(t)) : (o[n] = o[n] || []).push(t)
        }
    }
    function Vt(t, i, o, a) {
        var s = {}
            , u = t === _t;
        function l(e) {
            var r;
            return s[e] = !0,
                ce.each(t[e] || [], function (e, t) {
                    var n = t(i, o, a);
                    return "string" != typeof n || u || s[n] ? u ? !(r = n) : void 0 : (i.dataTypes.unshift(n),
                        l(n),
                        !1)
                }),
                r
        }
        return l(i.dataTypes[0]) || !s["*"] && l("*")
    }
    function Gt(e, t) {
        var n, r, i = ce.ajaxSettings.flatOptions || {};
        for (n in t)
            void 0 !== t[n] && ((i[n] ? e : r || (r = {}))[n] = t[n]);
        return r && ce.extend(!0, e, r),
            e
    }
    Xt.href = Et.href,
        ce.extend({
            active: 0,
            lastModified: {},
            etag: {},
            ajaxSettings: {
                url: Et.href,
                type: "GET",
                isLocal: /^(?:about|app|app-storage|.+-extension|file|res|widget):$/.test(Et.protocol),
                global: !0,
                processData: !0,
                async: !0,
                contentType: "application/x-www-form-urlencoded; charset=UTF-8",
                accepts: {
                    "*": zt,
                    text: "text/plain",
                    html: "text/html",
                    xml: "application/xml, text/xml",
                    json: "application/json, text/javascript"
                },
                contents: {
                    xml: /\bxml\b/,
                    html: /\bhtml/,
                    json: /\bjson\b/
                },
                responseFields: {
                    xml: "responseXML",
                    text: "responseText",
                    json: "responseJSON"
                },
                converters: {
                    "* text": String,
                    "text html": !0,
                    "text json": JSON.parse,
                    "text xml": ce.parseXML
                },
                flatOptions: {
                    url: !0,
                    context: !0
                }
            },
            ajaxSetup: function (e, t) {
                return t ? Gt(Gt(e, ce.ajaxSettings), t) : Gt(ce.ajaxSettings, e)
            },
            ajaxPrefilter: Ut(Bt),
            ajaxTransport: Ut(_t),
            ajax: function (e, t) {
                "object" == typeof e && (t = e,
                    e = void 0),
                    t = t || {};
                var c, f, p, n, d, r, h, g, i, o, v = ce.ajaxSetup({}, t), y = v.context || v, m = v.context && (y.nodeType || y.jquery) ? ce(y) : ce.event, x = ce.Deferred(), b = ce.Callbacks("once memory"), w = v.statusCode || {}, a = {}, s = {}, u = "canceled", T = {
                    readyState: 0,
                    getResponseHeader: function (e) {
                        var t;
                        if (h) {
                            if (!n) {
                                n = {};
                                while (t = Wt.exec(p))
                                    n[t[1].toLowerCase() + " "] = (n[t[1].toLowerCase() + " "] || []).concat(t[2])
                            }
                            t = n[e.toLowerCase() + " "]
                        }
                        return null == t ? null : t.join(", ")
                    },
                    getAllResponseHeaders: function () {
                        return h ? p : null
                    },
                    setRequestHeader: function (e, t) {
                        return null == h && (e = s[e.toLowerCase()] = s[e.toLowerCase()] || e,
                            a[e] = t),
                            this
                    },
                    overrideMimeType: function (e) {
                        return null == h && (v.mimeType = e),
                            this
                    },
                    statusCode: function (e) {
                        var t;
                        if (e)
                            if (h)
                                T.always(e[T.status]);
                            else
                                for (t in e)
                                    w[t] = [w[t], e[t]];
                        return this
                    },
                    abort: function (e) {
                        var t = e || u;
                        return c && c.abort(t),
                            l(0, t),
                            this
                    }
                };
                if (x.promise(T),
                    v.url = ((e || v.url || Et.href) + "").replace($t, Et.protocol + "//"),
                    v.type = t.method || t.type || v.method || v.type,
                    v.dataTypes = (v.dataType || "*").toLowerCase().match(D) || [""],
                    null == v.crossDomain) {
                    r = C.createElement("a");
                    try {
                        r.href = v.url,
                            r.href = r.href,
                            v.crossDomain = Xt.protocol + "//" + Xt.host != r.protocol + "//" + r.host
                    } catch (e) {
                        v.crossDomain = !0
                    }
                }
                if (v.data && v.processData && "string" != typeof v.data && (v.data = ce.param(v.data, v.traditional)),
                    Vt(Bt, v, t, T),
                    h)
                    return T;
                for (i in (g = ce.event && v.global) && 0 == ce.active++ && ce.event.trigger("ajaxStart"),
                    v.type = v.type.toUpperCase(),
                    v.hasContent = !Ft.test(v.type),
                    f = v.url.replace(Rt, ""),
                    v.hasContent ? v.data && v.processData && 0 === (v.contentType || "").indexOf("application/x-www-form-urlencoded") && (v.data = v.data.replace(Mt, "+")) : (o = v.url.slice(f.length),
                        v.data && (v.processData || "string" == typeof v.data) && (f += (At.test(f) ? "&" : "?") + v.data,
                            delete v.data),
                        !1 === v.cache && (f = f.replace(It, "$1"),
                            o = (At.test(f) ? "&" : "?") + "_=" + jt.guid++ + o),
                        v.url = f + o),
                    v.ifModified && (ce.lastModified[f] && T.setRequestHeader("If-Modified-Since", ce.lastModified[f]),
                        ce.etag[f] && T.setRequestHeader("If-None-Match", ce.etag[f])),
                    (v.data && v.hasContent && !1 !== v.contentType || t.contentType) && T.setRequestHeader("Content-Type", v.contentType),
                    T.setRequestHeader("Accept", v.dataTypes[0] && v.accepts[v.dataTypes[0]] ? v.accepts[v.dataTypes[0]] + ("*" !== v.dataTypes[0] ? ", " + zt + "; q=0.01" : "") : v.accepts["*"]),
                    v.headers)
                    T.setRequestHeader(i, v.headers[i]);
                if (v.beforeSend && (!1 === v.beforeSend.call(y, T, v) || h))
                    return T.abort();
                if (u = "abort",
                    b.add(v.complete),
                    T.done(v.success),
                    T.fail(v.error),
                    c = Vt(_t, v, t, T)) {
                    if (T.readyState = 1,
                        g && m.trigger("ajaxSend", [T, v]),
                        h)
                        return T;
                    v.async && 0 < v.timeout && (d = ie.setTimeout(function () {
                        T.abort("timeout")
                    }, v.timeout));
                    try {
                        h = !1,
                            c.send(a, l)
                    } catch (e) {
                        if (h)
                            throw e;
                        l(-1, e)
                    }
                } else
                    l(-1, "No Transport");
                function l(e, t, n, r) {
                    var i, o, a, s, u, l = t;
                    h || (h = !0,
                        d && ie.clearTimeout(d),
                        c = void 0,
                        p = r || "",
                        T.readyState = 0 < e ? 4 : 0,
                        i = 200 <= e && e < 300 || 304 === e,
                        n && (s = function (e, t, n) {
                            var r, i, o, a, s = e.contents, u = e.dataTypes;
                            while ("*" === u[0])
                                u.shift(),
                                    void 0 === r && (r = e.mimeType || t.getResponseHeader("Content-Type"));
                            if (r)
                                for (i in s)
                                    if (s[i] && s[i].test(r)) {
                                        u.unshift(i);
                                        break
                                    }
                            if (u[0] in n)
                                o = u[0];
                            else {
                                for (i in n) {
                                    if (!u[0] || e.converters[i + " " + u[0]]) {
                                        o = i;
                                        break
                                    }
                                    a || (a = i)
                                }
                                o = o || a
                            }
                            if (o)
                                return o !== u[0] && u.unshift(o),
                                    n[o]
                        }(v, T, n)),
                        !i && -1 < ce.inArray("script", v.dataTypes) && ce.inArray("json", v.dataTypes) < 0 && (v.converters["text script"] = function () { }
                        ),
                        s = function (e, t, n, r) {
                            var i, o, a, s, u, l = {}, c = e.dataTypes.slice();
                            if (c[1])
                                for (a in e.converters)
                                    l[a.toLowerCase()] = e.converters[a];
                            o = c.shift();
                            while (o)
                                if (e.responseFields[o] && (n[e.responseFields[o]] = t),
                                    !u && r && e.dataFilter && (t = e.dataFilter(t, e.dataType)),
                                    u = o,
                                    o = c.shift())
                                    if ("*" === o)
                                        o = u;
                                    else if ("*" !== u && u !== o) {
                                        if (!(a = l[u + " " + o] || l["* " + o]))
                                            for (i in l)
                                                if ((s = i.split(" "))[1] === o && (a = l[u + " " + s[0]] || l["* " + s[0]])) {
                                                    !0 === a ? a = l[i] : !0 !== l[i] && (o = s[0],
                                                        c.unshift(s[1]));
                                                    break
                                                }
                                        if (!0 !== a)
                                            if (a && e["throws"])
                                                t = a(t);
                                            else
                                                try {
                                                    t = a(t)
                                                } catch (e) {
                                                    return {
                                                        state: "parsererror",
                                                        error: a ? e : "No conversion from " + u + " to " + o
                                                    }
                                                }
                                    }
                            return {
                                state: "success",
                                data: t
                            }
                        }(v, s, T, i),
                        i ? (v.ifModified && ((u = T.getResponseHeader("Last-Modified")) && (ce.lastModified[f] = u),
                            (u = T.getResponseHeader("etag")) && (ce.etag[f] = u)),
                            204 === e || "HEAD" === v.type ? l = "nocontent" : 304 === e ? l = "notmodified" : (l = s.state,
                                o = s.data,
                                i = !(a = s.error))) : (a = l,
                                    !e && l || (l = "error",
                                        e < 0 && (e = 0))),
                        T.status = e,
                        T.statusText = (t || l) + "",
                        i ? x.resolveWith(y, [o, l, T]) : x.rejectWith(y, [T, l, a]),
                        T.statusCode(w),
                        w = void 0,
                        g && m.trigger(i ? "ajaxSuccess" : "ajaxError", [T, v, i ? o : a]),
                        b.fireWith(y, [T, l]),
                        g && (m.trigger("ajaxComplete", [T, v]),
                            --ce.active || ce.event.trigger("ajaxStop")))
                }
                return T
            },
            getJSON: function (e, t, n) {
                return ce.get(e, t, n, "json")
            },
            getScript: function (e, t) {
                return ce.get(e, void 0, t, "script")
            }
        }),
        ce.each(["get", "post"], function (e, i) {
            ce[i] = function (e, t, n, r) {
                return v(t) && (r = r || n,
                    n = t,
                    t = void 0),
                    ce.ajax(ce.extend({
                        url: e,
                        type: i,
                        dataType: r,
                        data: t,
                        success: n
                    }, ce.isPlainObject(e) && e))
            }
        }),
        ce.ajaxPrefilter(function (e) {
            var t;
            for (t in e.headers)
                "content-type" === t.toLowerCase() && (e.contentType = e.headers[t] || "")
        }),
        ce._evalUrl = function (e, t, n) {
            return ce.ajax({
                url: e,
                type: "GET",
                dataType: "script",
                cache: !0,
                async: !1,
                global: !1,
                converters: {
                    "text script": function () { }
                },
                dataFilter: function (e) {
                    ce.globalEval(e, t, n)
                }
            })
        }
        ,
        ce.fn.extend({
            wrapAll: function (e) {
                var t;
                return this[0] && (v(e) && (e = e.call(this[0])),
                    t = ce(e, this[0].ownerDocument).eq(0).clone(!0),
                    this[0].parentNode && t.insertBefore(this[0]),
                    t.map(function () {
                        var e = this;
                        while (e.firstElementChild)
                            e = e.firstElementChild;
                        return e
                    }).append(this)),
                    this
            },
            wrapInner: function (n) {
                return v(n) ? this.each(function (e) {
                    ce(this).wrapInner(n.call(this, e))
                }) : this.each(function () {
                    var e = ce(this)
                        , t = e.contents();
                    t.length ? t.wrapAll(n) : e.append(n)
                })
            },
            wrap: function (t) {
                var n = v(t);
                return this.each(function (e) {
                    ce(this).wrapAll(n ? t.call(this, e) : t)
                })
            },
            unwrap: function (e) {
                return this.parent(e).not("body").each(function () {
                    ce(this).replaceWith(this.childNodes)
                }),
                    this
            }
        }),
        ce.expr.pseudos.hidden = function (e) {
            return !ce.expr.pseudos.visible(e)
        }
        ,
        ce.expr.pseudos.visible = function (e) {
            return !!(e.offsetWidth || e.offsetHeight || e.getClientRects().length)
        }
        ,
        ce.ajaxSettings.xhr = function () {
            try {
                return new ie.XMLHttpRequest
            } catch (e) { }
        }
        ;
    var Yt = {
        0: 200,
        1223: 204
    }
        , Qt = ce.ajaxSettings.xhr();
    le.cors = !!Qt && "withCredentials" in Qt,
        le.ajax = Qt = !!Qt,
        ce.ajaxTransport(function (i) {
            var o, a;
            if (le.cors || Qt && !i.crossDomain)
                return {
                    send: function (e, t) {
                        var n, r = i.xhr();
                        if (r.open(i.type, i.url, i.async, i.username, i.password),
                            i.xhrFields)
                            for (n in i.xhrFields)
                                r[n] = i.xhrFields[n];
                        for (n in i.mimeType && r.overrideMimeType && r.overrideMimeType(i.mimeType),
                            i.crossDomain || e["X-Requested-With"] || (e["X-Requested-With"] = "XMLHttpRequest"),
                            e)
                            r.setRequestHeader(n, e[n]);
                        o = function (e) {
                            return function () {
                                o && (o = a = r.onload = r.onerror = r.onabort = r.ontimeout = r.onreadystatechange = null,
                                    "abort" === e ? r.abort() : "error" === e ? "number" != typeof r.status ? t(0, "error") : t(r.status, r.statusText) : t(Yt[r.status] || r.status, r.statusText, "text" !== (r.responseType || "text") || "string" != typeof r.responseText ? {
                                        binary: r.response
                                    } : {
                                        text: r.responseText
                                    }, r.getAllResponseHeaders()))
                            }
                        }
                            ,
                            r.onload = o(),
                            a = r.onerror = r.ontimeout = o("error"),
                            void 0 !== r.onabort ? r.onabort = a : r.onreadystatechange = function () {
                                4 === r.readyState && ie.setTimeout(function () {
                                    o && a()
                                })
                            }
                            ,
                            o = o("abort");
                        try {
                            r.send(i.hasContent && i.data || null)
                        } catch (e) {
                            if (o)
                                throw e
                        }
                    },
                    abort: function () {
                        o && o()
                    }
                }
        }),
        ce.ajaxPrefilter(function (e) {
            e.crossDomain && (e.contents.script = !1)
        }),
        ce.ajaxSetup({
            accepts: {
                script: "text/javascript, application/javascript, application/ecmascript, application/x-ecmascript"
            },
            contents: {
                script: /\b(?:java|ecma)script\b/
            },
            converters: {
                "text script": function (e) {
                    return ce.globalEval(e),
                        e
                }
            }
        }),
        ce.ajaxPrefilter("script", function (e) {
            void 0 === e.cache && (e.cache = !1),
                e.crossDomain && (e.type = "GET")
        }),
        ce.ajaxTransport("script", function (n) {
            var r, i;
            if (n.crossDomain || n.scriptAttrs)
                return {
                    send: function (e, t) {
                        r = ce("<script>").attr(n.scriptAttrs || {}).prop({
                            charset: n.scriptCharset,
                            src: n.url
                        }).on("load error", i = function (e) {
                            r.remove(),
                                i = null,
                                e && t("error" === e.type ? 404 : 200, e.type)
                        }
                        ),
                            C.head.appendChild(r[0])
                    },
                    abort: function () {
                        i && i()
                    }
                }
        });
    var Jt, Kt = [], Zt = /(=)\?(?=&|$)|\?\?/;
    ce.ajaxSetup({
        jsonp: "callback",
        jsonpCallback: function () {
            var e = Kt.pop() || ce.expando + "_" + jt.guid++;
            return this[e] = !0,
                e
        }
    }),
        ce.ajaxPrefilter("json jsonp", function (e, t, n) {
            var r, i, o, a = !1 !== e.jsonp && (Zt.test(e.url) ? "url" : "string" == typeof e.data && 0 === (e.contentType || "").indexOf("application/x-www-form-urlencoded") && Zt.test(e.data) && "data");
            if (a || "jsonp" === e.dataTypes[0])
                return r = e.jsonpCallback = v(e.jsonpCallback) ? e.jsonpCallback() : e.jsonpCallback,
                    a ? e[a] = e[a].replace(Zt, "$1" + r) : !1 !== e.jsonp && (e.url += (At.test(e.url) ? "&" : "?") + e.jsonp + "=" + r),
                    e.converters["script json"] = function () {
                        return o || ce.error(r + " was not called"),
                            o[0]
                    }
                    ,
                    e.dataTypes[0] = "json",
                    i = ie[r],
                    ie[r] = function () {
                        o = arguments
                    }
                    ,
                    n.always(function () {
                        void 0 === i ? ce(ie).removeProp(r) : ie[r] = i,
                            e[r] && (e.jsonpCallback = t.jsonpCallback,
                                Kt.push(r)),
                            o && v(i) && i(o[0]),
                            o = i = void 0
                    }),
                    "script"
        }),
        le.createHTMLDocument = ((Jt = C.implementation.createHTMLDocument("").body).innerHTML = "<form></form><form></form>",
            2 === Jt.childNodes.length),
        ce.parseHTML = function (e, t, n) {
            return "string" != typeof e ? [] : ("boolean" == typeof t && (n = t,
                t = !1),
                t || (le.createHTMLDocument ? ((r = (t = C.implementation.createHTMLDocument("")).createElement("base")).href = C.location.href,
                    t.head.appendChild(r)) : t = C),
                o = !n && [],
                (i = w.exec(e)) ? [t.createElement(i[1])] : (i = Ae([e], t, o),
                    o && o.length && ce(o).remove(),
                    ce.merge([], i.childNodes)));
            var r, i, o
        }
        ,
        ce.fn.load = function (e, t, n) {
            var r, i, o, a = this, s = e.indexOf(" ");
            return -1 < s && (r = Tt(e.slice(s)),
                e = e.slice(0, s)),
                v(t) ? (n = t,
                    t = void 0) : t && "object" == typeof t && (i = "POST"),
                0 < a.length && ce.ajax({
                    url: e,
                    type: i || "GET",
                    dataType: "html",
                    data: t
                }).done(function (e) {
                    o = arguments,
                        a.html(r ? ce("<div>").append(ce.parseHTML(e)).find(r) : e)
                }).always(n && function (e, t) {
                    a.each(function () {
                        n.apply(this, o || [e.responseText, t, e])
                    })
                }
                ),
                this
        }
        ,
        ce.expr.pseudos.animated = function (t) {
            return ce.grep(ce.timers, function (e) {
                return t === e.elem
            }).length
        }
        ,
        ce.offset = {
            setOffset: function (e, t, n) {
                var r, i, o, a, s, u, l = ce.css(e, "position"), c = ce(e), f = {};
                "static" === l && (e.style.position = "relative"),
                    s = c.offset(),
                    o = ce.css(e, "top"),
                    u = ce.css(e, "left"),
                    ("absolute" === l || "fixed" === l) && -1 < (o + u).indexOf("auto") ? (a = (r = c.position()).top,
                        i = r.left) : (a = parseFloat(o) || 0,
                            i = parseFloat(u) || 0),
                    v(t) && (t = t.call(e, n, ce.extend({}, s))),
                    null != t.top && (f.top = t.top - s.top + a),
                    null != t.left && (f.left = t.left - s.left + i),
                    "using" in t ? t.using.call(e, f) : c.css(f)
            }
        },
        ce.fn.extend({
            offset: function (t) {
                if (arguments.length)
                    return void 0 === t ? this : this.each(function (e) {
                        ce.offset.setOffset(this, t, e)
                    });
                var e, n, r = this[0];
                return r ? r.getClientRects().length ? (e = r.getBoundingClientRect(),
                    n = r.ownerDocument.defaultView,
                {
                    top: e.top + n.pageYOffset,
                    left: e.left + n.pageXOffset
                }) : {
                    top: 0,
                    left: 0
                } : void 0
            },
            position: function () {
                if (this[0]) {
                    var e, t, n, r = this[0], i = {
                        top: 0,
                        left: 0
                    };
                    if ("fixed" === ce.css(r, "position"))
                        t = r.getBoundingClientRect();
                    else {
                        t = this.offset(),
                            n = r.ownerDocument,
                            e = r.offsetParent || n.documentElement;
                        while (e && (e === n.body || e === n.documentElement) && "static" === ce.css(e, "position"))
                            e = e.parentNode;
                        e && e !== r && 1 === e.nodeType && ((i = ce(e).offset()).top += ce.css(e, "borderTopWidth", !0),
                            i.left += ce.css(e, "borderLeftWidth", !0))
                    }
                    return {
                        top: t.top - i.top - ce.css(r, "marginTop", !0),
                        left: t.left - i.left - ce.css(r, "marginLeft", !0)
                    }
                }
            },
            offsetParent: function () {
                return this.map(function () {
                    var e = this.offsetParent;
                    while (e && "static" === ce.css(e, "position"))
                        e = e.offsetParent;
                    return e || J
                })
            }
        }),
        ce.each({
            scrollLeft: "pageXOffset",
            scrollTop: "pageYOffset"
        }, function (t, i) {
            var o = "pageYOffset" === i;
            ce.fn[t] = function (e) {
                return M(this, function (e, t, n) {
                    var r;
                    if (y(e) ? r = e : 9 === e.nodeType && (r = e.defaultView),
                        void 0 === n)
                        return r ? r[i] : e[t];
                    r ? r.scrollTo(o ? r.pageXOffset : n, o ? n : r.pageYOffset) : e[t] = n
                }, t, e, arguments.length)
            }
        }),
        ce.each(["top", "left"], function (e, n) {
            ce.cssHooks[n] = Ye(le.pixelPosition, function (e, t) {
                if (t)
                    return t = Ge(e, n),
                        _e.test(t) ? ce(e).position()[n] + "px" : t
            })
        }),
        ce.each({
            Height: "height",
            Width: "width"
        }, function (a, s) {
            ce.each({
                padding: "inner" + a,
                content: s,
                "": "outer" + a
            }, function (r, o) {
                ce.fn[o] = function (e, t) {
                    var n = arguments.length && (r || "boolean" != typeof e)
                        , i = r || (!0 === e || !0 === t ? "margin" : "border");
                    return M(this, function (e, t, n) {
                        var r;
                        return y(e) ? 0 === o.indexOf("outer") ? e["inner" + a] : e.document.documentElement["client" + a] : 9 === e.nodeType ? (r = e.documentElement,
                            Math.max(e.body["scroll" + a], r["scroll" + a], e.body["offset" + a], r["offset" + a], r["client" + a])) : void 0 === n ? ce.css(e, t, i) : ce.style(e, t, n, i)
                    }, s, n ? e : void 0, n)
                }
            })
        }),
        ce.each(["ajaxStart", "ajaxStop", "ajaxComplete", "ajaxError", "ajaxSuccess", "ajaxSend"], function (e, t) {
            ce.fn[t] = function (e) {
                return this.on(t, e)
            }
        }),
        ce.fn.extend({
            bind: function (e, t, n) {
                return this.on(e, null, t, n)
            },
            unbind: function (e, t) {
                return this.off(e, null, t)
            },
            delegate: function (e, t, n, r) {
                return this.on(t, e, n, r)
            },
            undelegate: function (e, t, n) {
                return 1 === arguments.length ? this.off(e, "**") : this.off(t, e || "**", n)
            },
            hover: function (e, t) {
                return this.on("mouseenter", e).on("mouseleave", t || e)
            }
        }),
        ce.each("blur focus focusin focusout resize scroll click dblclick mousedown mouseup mousemove mouseover mouseout mouseenter mouseleave change select submit keydown keypress keyup contextmenu".split(" "), function (e, n) {
            ce.fn[n] = function (e, t) {
                return 0 < arguments.length ? this.on(n, null, e, t) : this.trigger(n)
            }
        });
    var en = /^[\s\uFEFF\xA0]+|([^\s\uFEFF\xA0])[\s\uFEFF\xA0]+$/g;
    ce.proxy = function (e, t) {
        var n, r, i;
        if ("string" == typeof t && (n = e[t],
            t = e,
            e = n),
            v(e))
            return r = ae.call(arguments, 2),
                (i = function () {
                    return e.apply(t || this, r.concat(ae.call(arguments)))
                }
                ).guid = e.guid = e.guid || ce.guid++,
                i
    }
        ,
        ce.holdReady = function (e) {
            e ? ce.readyWait++ : ce.ready(!0)
        }
        ,
        ce.isArray = Array.isArray,
        ce.parseJSON = JSON.parse,
        ce.nodeName = fe,
        ce.isFunction = v,
        ce.isWindow = y,
        ce.camelCase = F,
        ce.type = x,
        ce.now = Date.now,
        ce.isNumeric = function (e) {
            var t = ce.type(e);
            return ("number" === t || "string" === t) && !isNaN(e - parseFloat(e))
        }
        ,
        ce.trim = function (e) {
            return null == e ? "" : (e + "").replace(en, "$1")
        }
        ,
        "function" == typeof define && define.amd && define("jquery", [], function () {
            return ce
        });
    var tn = ie.jQuery
        , nn = ie.$;
    return ce.noConflict = function (e) {
        return ie.$ === ce && (ie.$ = nn),
            e && ie.jQuery === ce && (ie.jQuery = tn),
            ce
    }
        ,
        "undefined" == typeof e && (ie.jQuery = ie.$ = ce),
        ce
});
if ("undefined" == typeof jQuery)
    throw new Error("Bootstrap's JavaScript requires jQuery");
+function (a) {
    "use strict";
    var b = a.fn.jquery.split(" ")[0].split(".");
    if (b[0] < 2 && b[1] < 9 || 1 == b[0] && 9 == b[1] && b[2] < 1 || b[0] > 3)
        throw new Error("Bootstrap's JavaScript requires jQuery version 1.9.1 or higher, but lower than version 4")
}(jQuery),
    +function (a) {
        "use strict";
        function b() {
            var a = document.createElement("bootstrap")
                , b = {
                    WebkitTransition: "webkitTransitionEnd",
                    MozTransition: "transitionend",
                    OTransition: "oTransitionEnd otransitionend",
                    transition: "transitionend"
                };
            for (var c in b)
                if (void 0 !== a.style[c])
                    return {
                        end: b[c]
                    };
            return !1
        }
        a.fn.emulateTransitionEnd = function (b) {
            var c = !1
                , d = this;
            a(this).one("bsTransitionEnd", function () {
                c = !0
            });
            var e = function () {
                c || a(d).trigger(a.support.transition.end)
            };
            return setTimeout(e, b),
                this
        }
            ,
            a(function () {
                a.support.transition = b(),
                    a.support.transition && (a.event.special.bsTransitionEnd = {
                        bindType: a.support.transition.end,
                        delegateType: a.support.transition.end,
                        handle: function (b) {
                            if (a(b.target).is(this))
                                return b.handleObj.handler.apply(this, arguments)
                        }
                    })
            })
    }(jQuery),
    +function (a) {
        "use strict";
        function b(b) {
            return this.each(function () {
                var c = a(this)
                    , e = c.data("bs.alert");
                e || c.data("bs.alert", e = new d(this)),
                    "string" == typeof b && e[b].call(c)
            })
        }
        var c = '[data-dismiss="alert"]'
            , d = function (b) {
                a(b).on("click", c, this.close)
            };
        d.VERSION = "3.3.7",
            d.TRANSITION_DURATION = 150,
            d.prototype.close = function (b) {
                function c() {
                    g.detach().trigger("closed.bs.alert").remove()
                }
                var e = a(this)
                    , f = e.attr("data-target");
                f || (f = e.attr("href"),
                    f = f && f.replace(/.*(?=#[^\s]*$)/, ""));
                var g = a("#" === f ? [] : f);
                b && b.preventDefault(),
                    g.length || (g = e.closest(".alert")),
                    g.trigger(b = a.Event("close.bs.alert")),
                    b.isDefaultPrevented() || (g.removeClass("in"),
                        a.support.transition && g.hasClass("fade") ? g.one("bsTransitionEnd", c).emulateTransitionEnd(d.TRANSITION_DURATION) : c())
            }
            ;
        var e = a.fn.alert;
        a.fn.alert = b,
            a.fn.alert.Constructor = d,
            a.fn.alert.noConflict = function () {
                return a.fn.alert = e,
                    this
            }
            ,
            a(document).on("click.bs.alert.data-api", c, d.prototype.close)
    }(jQuery),
    +function (a) {
        "use strict";
        function b(b) {
            return this.each(function () {
                var d = a(this)
                    , e = d.data("bs.button")
                    , f = "object" == typeof b && b;
                e || d.data("bs.button", e = new c(this, f)),
                    "toggle" == b ? e.toggle() : b && e.setState(b)
            })
        }
        var c = function (b, d) {
            this.$element = a(b),
                this.options = a.extend({}, c.DEFAULTS, d),
                this.isLoading = !1
        };
        c.VERSION = "3.3.7",
            c.DEFAULTS = {
                loadingText: "loading..."
            },
            c.prototype.setState = function (b) {
                var c = "disabled"
                    , d = this.$element
                    , e = d.is("input") ? "val" : "html"
                    , f = d.data();
                b += "Text",
                    null == f.resetText && d.data("resetText", d[e]()),
                    setTimeout(a.proxy(function () {
                        d[e](null == f[b] ? this.options[b] : f[b]),
                            "loadingText" == b ? (this.isLoading = !0,
                                d.addClass(c).attr(c, c).prop(c, !0)) : this.isLoading && (this.isLoading = !1,
                                    d.removeClass(c).removeAttr(c).prop(c, !1))
                    }, this), 0)
            }
            ,
            c.prototype.toggle = function () {
                var a = !0
                    , b = this.$element.closest('[data-toggle="buttons"]');
                if (b.length) {
                    var c = this.$element.find("input");
                    "radio" == c.prop("type") ? (c.prop("checked") && (a = !1),
                        b.find(".active").removeClass("active"),
                        this.$element.addClass("active")) : "checkbox" == c.prop("type") && (c.prop("checked") !== this.$element.hasClass("active") && (a = !1),
                            this.$element.toggleClass("active")),
                        c.prop("checked", this.$element.hasClass("active")),
                        a && c.trigger("change")
                } else
                    this.$element.attr("aria-pressed", !this.$element.hasClass("active")),
                        this.$element.toggleClass("active")
            }
            ;
        var d = a.fn.button;
        a.fn.button = b,
            a.fn.button.Constructor = c,
            a.fn.button.noConflict = function () {
                return a.fn.button = d,
                    this
            }
            ,
            a(document).on("click.bs.button.data-api", '[data-toggle^="button"]', function (c) {
                var d = a(c.target).closest(".btn");
                b.call(d, "toggle"),
                    a(c.target).is('input[type="radio"], input[type="checkbox"]') || (c.preventDefault(),
                        d.is("input,button") ? d.trigger("focus") : d.find("input:visible,button:visible").first().trigger("focus"))
            }).on("focus.bs.button.data-api blur.bs.button.data-api", '[data-toggle^="button"]', function (b) {
                a(b.target).closest(".btn").toggleClass("focus", /^focus(in)?$/.test(b.type))
            })
    }(jQuery),
    +function (a) {
        "use strict";
        function b(b) {
            return this.each(function () {
                var d = a(this)
                    , e = d.data("bs.carousel")
                    , f = a.extend({}, c.DEFAULTS, d.data(), "object" == typeof b && b)
                    , g = "string" == typeof b ? b : f.slide;
                e || d.data("bs.carousel", e = new c(this, f)),
                    "number" == typeof b ? e.to(b) : g ? e[g]() : f.interval && e.pause().cycle()
            })
        }
        var c = function (b, c) {
            this.$element = a(b),
                this.$indicators = this.$element.find(".carousel-indicators"),
                this.options = c,
                this.paused = null,
                this.sliding = null,
                this.interval = null,
                this.$active = null,
                this.$items = null,
                this.options.keyboard && this.$element.on("keydown.bs.carousel", a.proxy(this.keydown, this)),
                "hover" == this.options.pause && !("ontouchstart" in document.documentElement) && this.$element.on("mouseenter.bs.carousel", a.proxy(this.pause, this)).on("mouseleave.bs.carousel", a.proxy(this.cycle, this))
        };
        c.VERSION = "3.3.7",
            c.TRANSITION_DURATION = 600,
            c.DEFAULTS = {
                interval: 5e3,
                pause: "hover",
                wrap: !0,
                keyboard: !0
            },
            c.prototype.keydown = function (a) {
                if (!/input|textarea/i.test(a.target.tagName)) {
                    switch (a.which) {
                        case 37:
                            this.prev();
                            break;
                        case 39:
                            this.next();
                            break;
                        default:
                            return
                    }
                    a.preventDefault()
                }
            }
            ,
            c.prototype.cycle = function (b) {
                return b || (this.paused = !1),
                    this.interval && clearInterval(this.interval),
                    this.options.interval && !this.paused && (this.interval = setInterval(a.proxy(this.next, this), this.options.interval)),
                    this
            }
            ,
            c.prototype.getItemIndex = function (a) {
                return this.$items = a.parent().children(".item"),
                    this.$items.index(a || this.$active)
            }
            ,
            c.prototype.getItemForDirection = function (a, b) {
                var c = this.getItemIndex(b)
                    , d = "prev" == a && 0 === c || "next" == a && c == this.$items.length - 1;
                if (d && !this.options.wrap)
                    return b;
                var e = "prev" == a ? -1 : 1
                    , f = (c + e) % this.$items.length;
                return this.$items.eq(f)
            }
            ,
            c.prototype.to = function (a) {
                var b = this
                    , c = this.getItemIndex(this.$active = this.$element.find(".item.active"));
                if (!(a > this.$items.length - 1 || a < 0))
                    return this.sliding ? this.$element.one("slid.bs.carousel", function () {
                        b.to(a)
                    }) : c == a ? this.pause().cycle() : this.slide(a > c ? "next" : "prev", this.$items.eq(a))
            }
            ,
            c.prototype.pause = function (b) {
                return b || (this.paused = !0),
                    this.$element.find(".next, .prev").length && a.support.transition && (this.$element.trigger(a.support.transition.end),
                        this.cycle(!0)),
                    this.interval = clearInterval(this.interval),
                    this
            }
            ,
            c.prototype.next = function () {
                if (!this.sliding)
                    return this.slide("next")
            }
            ,
            c.prototype.prev = function () {
                if (!this.sliding)
                    return this.slide("prev")
            }
            ,
            c.prototype.slide = function (b, d) {
                var e = this.$element.find(".item.active")
                    , f = d || this.getItemForDirection(b, e)
                    , g = this.interval
                    , h = "next" == b ? "left" : "right"
                    , i = this;
                if (f.hasClass("active"))
                    return this.sliding = !1;
                var j = f[0]
                    , k = a.Event("slide.bs.carousel", {
                        relatedTarget: j,
                        direction: h
                    });
                if (this.$element.trigger(k),
                    !k.isDefaultPrevented()) {
                    if (this.sliding = !0,
                        g && this.pause(),
                        this.$indicators.length) {
                        this.$indicators.find(".active").removeClass("active");
                        var l = a(this.$indicators.children()[this.getItemIndex(f)]);
                        l && l.addClass("active")
                    }
                    var m = a.Event("slid.bs.carousel", {
                        relatedTarget: j,
                        direction: h
                    });
                    return a.support.transition && this.$element.hasClass("slide") ? (f.addClass(b),
                        f[0].offsetWidth,
                        e.addClass(h),
                        f.addClass(h),
                        e.one("bsTransitionEnd", function () {
                            f.removeClass([b, h].join(" ")).addClass("active"),
                                e.removeClass(["active", h].join(" ")),
                                i.sliding = !1,
                                setTimeout(function () {
                                    i.$element.trigger(m)
                                }, 0)
                        }).emulateTransitionEnd(c.TRANSITION_DURATION)) : (e.removeClass("active"),
                            f.addClass("active"),
                            this.sliding = !1,
                            this.$element.trigger(m)),
                        g && this.cycle(),
                        this
                }
            }
            ;
        var d = a.fn.carousel;
        a.fn.carousel = b,
            a.fn.carousel.Constructor = c,
            a.fn.carousel.noConflict = function () {
                return a.fn.carousel = d,
                    this
            }
            ;
        var e = function (c) {
            var d, e = a(this), f = a(e.attr("data-target") || (d = e.attr("href")) && d.replace(/.*(?=#[^\s]+$)/, ""));
            if (f.hasClass("carousel")) {
                var g = a.extend({}, f.data(), e.data())
                    , h = e.attr("data-slide-to");
                h && (g.interval = !1),
                    b.call(f, g),
                    h && f.data("bs.carousel").to(h),
                    c.preventDefault()
            }
        };
        a(document).on("click.bs.carousel.data-api", "[data-slide]", e).on("click.bs.carousel.data-api", "[data-slide-to]", e),
            a(window).on("load", function () {
                a('[data-ride="carousel"]').each(function () {
                    var c = a(this);
                    b.call(c, c.data())
                })
            })
    }(jQuery),
    +function (a) {
        "use strict";
        function b(b) {
            var c, d = b.attr("data-target") || (c = b.attr("href")) && c.replace(/.*(?=#[^\s]+$)/, "");
            return a(d)
        }
        function c(b) {
            return this.each(function () {
                var c = a(this)
                    , e = c.data("bs.collapse")
                    , f = a.extend({}, d.DEFAULTS, c.data(), "object" == typeof b && b);
                !e && f.toggle && /show|hide/.test(b) && (f.toggle = !1),
                    e || c.data("bs.collapse", e = new d(this, f)),
                    "string" == typeof b && e[b]()
            })
        }
        var d = function (b, c) {
            this.$element = a(b),
                this.options = a.extend({}, d.DEFAULTS, c),
                this.$trigger = a('[data-toggle="collapse"][href="#' + b.id + '"],[data-toggle="collapse"][data-target="#' + b.id + '"]'),
                this.transitioning = null,
                this.options.parent ? this.$parent = this.getParent() : this.addAriaAndCollapsedClass(this.$element, this.$trigger),
                this.options.toggle && this.toggle()
        };
        d.VERSION = "3.3.7",
            d.TRANSITION_DURATION = 350,
            d.DEFAULTS = {
                toggle: !0
            },
            d.prototype.dimension = function () {
                var a = this.$element.hasClass("width");
                return a ? "width" : "height"
            }
            ,
            d.prototype.show = function () {
                if (!this.transitioning && !this.$element.hasClass("in")) {
                    var b, e = this.$parent && this.$parent.children(".panel").children(".in, .collapsing");
                    if (!(e && e.length && (b = e.data("bs.collapse"),
                        b && b.transitioning))) {
                        var f = a.Event("show.bs.collapse");
                        if (this.$element.trigger(f),
                            !f.isDefaultPrevented()) {
                            e && e.length && (c.call(e, "hide"),
                                b || e.data("bs.collapse", null));
                            var g = this.dimension();
                            this.$element.removeClass("collapse").addClass("collapsing")[g](0).attr("aria-expanded", !0),
                                this.$trigger.removeClass("collapsed").attr("aria-expanded", !0),
                                this.transitioning = 1;
                            var h = function () {
                                this.$element.removeClass("collapsing").addClass("collapse in")[g](""),
                                    this.transitioning = 0,
                                    this.$element.trigger("shown.bs.collapse")
                            };
                            if (!a.support.transition)
                                return h.call(this);
                            var i = a.camelCase(["scroll", g].join("-"));
                            this.$element.one("bsTransitionEnd", a.proxy(h, this)).emulateTransitionEnd(d.TRANSITION_DURATION)[g](this.$element[0][i])
                        }
                    }
                }
            }
            ,
            d.prototype.hide = function () {
                if (!this.transitioning && this.$element.hasClass("in")) {
                    var b = a.Event("hide.bs.collapse");
                    if (this.$element.trigger(b),
                        !b.isDefaultPrevented()) {
                        var c = this.dimension();
                        this.$element[c](this.$element[c]())[0].offsetHeight,
                            this.$element.addClass("collapsing").removeClass("collapse in").attr("aria-expanded", !1),
                            this.$trigger.addClass("collapsed").attr("aria-expanded", !1),
                            this.transitioning = 1;
                        var e = function () {
                            this.transitioning = 0,
                                this.$element.removeClass("collapsing").addClass("collapse").trigger("hidden.bs.collapse")
                        };
                        return a.support.transition ? void this.$element[c](0).one("bsTransitionEnd", a.proxy(e, this)).emulateTransitionEnd(d.TRANSITION_DURATION) : e.call(this)
                    }
                }
            }
            ,
            d.prototype.toggle = function () {
                this[this.$element.hasClass("in") ? "hide" : "show"]()
            }
            ,
            d.prototype.getParent = function () {
                return a(this.options.parent).find('[data-toggle="collapse"][data-parent="' + this.options.parent + '"]').each(a.proxy(function (c, d) {
                    var e = a(d);
                    this.addAriaAndCollapsedClass(b(e), e)
                }, this)).end()
            }
            ,
            d.prototype.addAriaAndCollapsedClass = function (a, b) {
                var c = a.hasClass("in");
                a.attr("aria-expanded", c),
                    b.toggleClass("collapsed", !c).attr("aria-expanded", c)
            }
            ;
        var e = a.fn.collapse;
        a.fn.collapse = c,
            a.fn.collapse.Constructor = d,
            a.fn.collapse.noConflict = function () {
                return a.fn.collapse = e,
                    this
            }
            ,
            a(document).on("click.bs.collapse.data-api", '[data-toggle="collapse"]', function (d) {
                var e = a(this);
                e.attr("data-target") || d.preventDefault();
                var f = b(e)
                    , g = f.data("bs.collapse")
                    , h = g ? "toggle" : e.data();
                c.call(f, h)
            })
    }(jQuery),
    +function (a) {
        "use strict";
        function b(b) {
            var c = b.attr("data-target");
            c || (c = b.attr("href"),
                c = c && /#[A-Za-z]/.test(c) && c.replace(/.*(?=#[^\s]*$)/, ""));
            var d = c && a(c);
            return d && d.length ? d : b.parent()
        }
        function c(c) {
            c && 3 === c.which || (a(e).remove(),
                a(f).each(function () {
                    var d = a(this)
                        , e = b(d)
                        , f = {
                            relatedTarget: this
                        };
                    e.hasClass("open") && (c && "click" == c.type && /input|textarea/i.test(c.target.tagName) && a.contains(e[0], c.target) || (e.trigger(c = a.Event("hide.bs.dropdown", f)),
                        c.isDefaultPrevented() || (d.attr("aria-expanded", "false"),
                            e.removeClass("open").trigger(a.Event("hidden.bs.dropdown", f)))))
                }))
        }
        function d(b) {
            return this.each(function () {
                var c = a(this)
                    , d = c.data("bs.dropdown");
                d || c.data("bs.dropdown", d = new g(this)),
                    "string" == typeof b && d[b].call(c)
            })
        }
        var e = ".dropdown-backdrop"
            , f = '[data-toggle="dropdown"]'
            , g = function (b) {
                a(b).on("click.bs.dropdown", this.toggle)
            };
        g.VERSION = "3.3.7",
            g.prototype.toggle = function (d) {
                var e = a(this);
                if (!e.is(".disabled, :disabled")) {
                    var f = b(e)
                        , g = f.hasClass("open");
                    if (c(),
                        !g) {
                        "ontouchstart" in document.documentElement && !f.closest(".navbar-nav").length && a(document.createElement("div")).addClass("dropdown-backdrop").insertAfter(a(this)).on("click", c);
                        var h = {
                            relatedTarget: this
                        };
                        if (f.trigger(d = a.Event("show.bs.dropdown", h)),
                            d.isDefaultPrevented())
                            return;
                        e.trigger("focus").attr("aria-expanded", "true"),
                            f.toggleClass("open").trigger(a.Event("shown.bs.dropdown", h))
                    }
                    return !1
                }
            }
            ,
            g.prototype.keydown = function (c) {
                if (/(38|40|27|32)/.test(c.which) && !/input|textarea/i.test(c.target.tagName)) {
                    var d = a(this);
                    if (c.preventDefault(),
                        c.stopPropagation(),
                        !d.is(".disabled, :disabled")) {
                        var e = b(d)
                            , g = e.hasClass("open");
                        if (!g && 27 != c.which || g && 27 == c.which)
                            return 27 == c.which && e.find(f).trigger("focus"),
                                d.trigger("click");
                        var h = " li:not(.disabled):visible a"
                            , i = e.find(".dropdown-menu" + h);
                        if (i.length) {
                            var j = i.index(c.target);
                            38 == c.which && j > 0 && j--,
                                40 == c.which && j < i.length - 1 && j++,
                                ~j || (j = 0),
                                i.eq(j).trigger("focus")
                        }
                    }
                }
            }
            ;
        var h = a.fn.dropdown;
        a.fn.dropdown = d,
            a.fn.dropdown.Constructor = g,
            a.fn.dropdown.noConflict = function () {
                return a.fn.dropdown = h,
                    this
            }
            ,
            a(document).on("click.bs.dropdown.data-api", c).on("click.bs.dropdown.data-api", ".dropdown form", function (a) {
                a.stopPropagation()
            }).on("click.bs.dropdown.data-api", f, g.prototype.toggle).on("keydown.bs.dropdown.data-api", f, g.prototype.keydown).on("keydown.bs.dropdown.data-api", ".dropdown-menu", g.prototype.keydown)
    }(jQuery),
    +function (a) {
        "use strict";
        function b(b, d) {
            return this.each(function () {
                var e = a(this)
                    , f = e.data("bs.modal")
                    , g = a.extend({}, c.DEFAULTS, e.data(), "object" == typeof b && b);
                f || e.data("bs.modal", f = new c(this, g)),
                    "string" == typeof b ? f[b](d) : g.show && f.show(d)
            })
        }
        var c = function (b, c) {
            this.options = c,
                this.$body = a(document.body),
                this.$element = a(b),
                this.$dialog = this.$element.find(".modal-dialog"),
                this.$backdrop = null,
                this.isShown = null,
                this.originalBodyPad = null,
                this.scrollbarWidth = 0,
                this.ignoreBackdropClick = !1,
                this.options.remote && this.$element.find(".modal-content").load(this.options.remote, a.proxy(function () {
                    this.$element.trigger("loaded.bs.modal")
                }, this))
        };
        c.VERSION = "3.3.7",
            c.TRANSITION_DURATION = 300,
            c.BACKDROP_TRANSITION_DURATION = 150,
            c.DEFAULTS = {
                backdrop: !0,
                keyboard: !0,
                show: !0
            },
            c.prototype.toggle = function (a) {
                return this.isShown ? this.hide() : this.show(a)
            }
            ,
            c.prototype.show = function (b) {
                var d = this
                    , e = a.Event("show.bs.modal", {
                        relatedTarget: b
                    });
                this.$element.trigger(e),
                    this.isShown || e.isDefaultPrevented() || (this.isShown = !0,
                        this.checkScrollbar(),
                        this.setScrollbar(),
                        this.$body.addClass("modal-open"),
                        this.escape(),
                        this.resize(),
                        this.$element.on("click.dismiss.bs.modal", '[data-dismiss="modal"]', a.proxy(this.hide, this)),
                        this.$dialog.on("mousedown.dismiss.bs.modal", function () {
                            d.$element.one("mouseup.dismiss.bs.modal", function (b) {
                                a(b.target).is(d.$element) && (d.ignoreBackdropClick = !0)
                            })
                        }),
                        this.backdrop(function () {
                            var e = a.support.transition && d.$element.hasClass("fade");
                            d.$element.parent().length || d.$element.appendTo(d.$body),
                                d.$element.show().scrollTop(0),
                                d.adjustDialog(),
                                e && d.$element[0].offsetWidth,
                                d.$element.addClass("in"),
                                d.enforceFocus();
                            var f = a.Event("shown.bs.modal", {
                                relatedTarget: b
                            });
                            e ? d.$dialog.one("bsTransitionEnd", function () {
                                d.$element.trigger("focus").trigger(f)
                            }).emulateTransitionEnd(c.TRANSITION_DURATION) : d.$element.trigger("focus").trigger(f)
                        }))
            }
            ,
            c.prototype.hide = function (b) {
                b && b.preventDefault(),
                    b = a.Event("hide.bs.modal"),
                    this.$element.trigger(b),
                    this.isShown && !b.isDefaultPrevented() && (this.isShown = !1,
                        this.escape(),
                        this.resize(),
                        a(document).off("focusin.bs.modal"),
                        this.$element.removeClass("in").off("click.dismiss.bs.modal").off("mouseup.dismiss.bs.modal"),
                        this.$dialog.off("mousedown.dismiss.bs.modal"),
                        a.support.transition && this.$element.hasClass("fade") ? this.$element.one("bsTransitionEnd", a.proxy(this.hideModal, this)).emulateTransitionEnd(c.TRANSITION_DURATION) : this.hideModal())
            }
            ,
            c.prototype.enforceFocus = function () {
                a(document).off("focusin.bs.modal").on("focusin.bs.modal", a.proxy(function (a) {
                    document === a.target || this.$element[0] === a.target || this.$element.has(a.target).length || this.$element.trigger("focus")
                }, this))
            }
            ,
            c.prototype.escape = function () {
                this.isShown && this.options.keyboard ? this.$element.on("keydown.dismiss.bs.modal", a.proxy(function (a) {
                    27 == a.which && this.hide()
                }, this)) : this.isShown || this.$element.off("keydown.dismiss.bs.modal")
            }
            ,
            c.prototype.resize = function () {
                this.isShown ? a(window).on("resize.bs.modal", a.proxy(this.handleUpdate, this)) : a(window).off("resize.bs.modal")
            }
            ,
            c.prototype.hideModal = function () {
                var a = this;
                this.$element.hide(),
                    this.backdrop(function () {
                        a.$body.removeClass("modal-open"),
                            a.resetAdjustments(),
                            a.resetScrollbar(),
                            a.$element.trigger("hidden.bs.modal")
                    })
            }
            ,
            c.prototype.removeBackdrop = function () {
                this.$backdrop && this.$backdrop.remove(),
                    this.$backdrop = null
            }
            ,
            c.prototype.backdrop = function (b) {
                var d = this
                    , e = this.$element.hasClass("fade") ? "fade" : "";
                if (this.isShown && this.options.backdrop) {
                    var f = a.support.transition && e;
                    if (this.$backdrop = a(document.createElement("div")).addClass("modal-backdrop " + e).appendTo(this.$body),
                        this.$element.on("click.dismiss.bs.modal", a.proxy(function (a) {
                            return this.ignoreBackdropClick ? void (this.ignoreBackdropClick = !1) : void (a.target === a.currentTarget && ("static" == this.options.backdrop ? this.$element[0].focus() : this.hide()))
                        }, this)),
                        f && this.$backdrop[0].offsetWidth,
                        this.$backdrop.addClass("in"),
                        !b)
                        return;
                    f ? this.$backdrop.one("bsTransitionEnd", b).emulateTransitionEnd(c.BACKDROP_TRANSITION_DURATION) : b()
                } else if (!this.isShown && this.$backdrop) {
                    this.$backdrop.removeClass("in");
                    var g = function () {
                        d.removeBackdrop(),
                            b && b()
                    };
                    a.support.transition && this.$element.hasClass("fade") ? this.$backdrop.one("bsTransitionEnd", g).emulateTransitionEnd(c.BACKDROP_TRANSITION_DURATION) : g()
                } else
                    b && b()
            }
            ,
            c.prototype.handleUpdate = function () {
                this.adjustDialog()
            }
            ,
            c.prototype.adjustDialog = function () {
                var a = this.$element[0].scrollHeight > document.documentElement.clientHeight;
                this.$element.css({
                    paddingLeft: !this.bodyIsOverflowing && a ? this.scrollbarWidth : "",
                    paddingRight: this.bodyIsOverflowing && !a ? this.scrollbarWidth : ""
                })
            }
            ,
            c.prototype.resetAdjustments = function () {
                this.$element.css({
                    paddingLeft: "",
                    paddingRight: ""
                })
            }
            ,
            c.prototype.checkScrollbar = function () {
                var a = window.innerWidth;
                if (!a) {
                    var b = document.documentElement.getBoundingClientRect();
                    a = b.right - Math.abs(b.left)
                }
                this.bodyIsOverflowing = document.body.clientWidth < a,
                    this.scrollbarWidth = this.measureScrollbar()
            }
            ,
            c.prototype.setScrollbar = function () {
                var a = parseInt(this.$body.css("padding-right") || 0, 10);
                this.originalBodyPad = document.body.style.paddingRight || "",
                    this.bodyIsOverflowing && this.$body.css("padding-right", a + this.scrollbarWidth)
            }
            ,
            c.prototype.resetScrollbar = function () {
                this.$body.css("padding-right", this.originalBodyPad)
            }
            ,
            c.prototype.measureScrollbar = function () {
                var a = document.createElement("div");
                a.className = "modal-scrollbar-measure",
                    this.$body.append(a);
                var b = a.offsetWidth - a.clientWidth;
                return this.$body[0].removeChild(a),
                    b
            }
            ;
        var d = a.fn.modal;
        a.fn.modal = b,
            a.fn.modal.Constructor = c,
            a.fn.modal.noConflict = function () {
                return a.fn.modal = d,
                    this
            }
            ,
            a(document).on("click.bs.modal.data-api", '[data-toggle="modal"]', function (c) {
                var d = a(this)
                    , e = d.attr("href")
                    , f = a(d.attr("data-target") || e && e.replace(/.*(?=#[^\s]+$)/, ""))
                    , g = f.data("bs.modal") ? "toggle" : a.extend({
                        remote: !/#/.test(e) && e
                    }, f.data(), d.data());
                d.is("a") && c.preventDefault(),
                    f.one("show.bs.modal", function (a) {
                        a.isDefaultPrevented() || f.one("hidden.bs.modal", function () {
                            d.is(":visible") && d.trigger("focus")
                        })
                    }),
                    b.call(f, g, this)
            })
    }(jQuery),
    +function (a) {
        "use strict";
        function b(b) {
            return this.each(function () {
                var d = a(this)
                    , e = d.data("bs.tooltip")
                    , f = "object" == typeof b && b;
                !e && /destroy|hide/.test(b) || (e || d.data("bs.tooltip", e = new c(this, f)),
                    "string" == typeof b && e[b]())
            })
        }
        var c = function (a, b) {
            this.type = null,
                this.options = null,
                this.enabled = null,
                this.timeout = null,
                this.hoverState = null,
                this.$element = null,
                this.inState = null,
                this.init("tooltip", a, b)
        };
        c.VERSION = "3.3.7",
            c.TRANSITION_DURATION = 150,
            c.DEFAULTS = {
                animation: !0,
                placement: "top",
                selector: !1,
                template: '<div class="tooltip" role="tooltip"><div class="tooltip-arrow"></div><div class="tooltip-inner"></div></div>',
                trigger: "hover focus",
                title: "",
                delay: 0,
                html: !1,
                container: !1,
                viewport: {
                    selector: "body",
                    padding: 0
                }
            },
            c.prototype.init = function (b, c, d) {
                if (this.enabled = !0,
                    this.type = b,
                    this.$element = a(c),
                    this.options = this.getOptions(d),
                    this.$viewport = this.options.viewport && a(a.isFunction(this.options.viewport) ? this.options.viewport.call(this, this.$element) : this.options.viewport.selector || this.options.viewport),
                    this.inState = {
                        click: !1,
                        hover: !1,
                        focus: !1
                    },
                    this.$element[0] instanceof document.constructor && !this.options.selector)
                    throw new Error("`selector` option must be specified when initializing " + this.type + " on the window.document object!");
                for (var e = this.options.trigger.split(" "), f = e.length; f--;) {
                    var g = e[f];
                    if ("click" == g)
                        this.$element.on("click." + this.type, this.options.selector, a.proxy(this.toggle, this));
                    else if ("manual" != g) {
                        var h = "hover" == g ? "mouseenter" : "focusin"
                            , i = "hover" == g ? "mouseleave" : "focusout";
                        this.$element.on(h + "." + this.type, this.options.selector, a.proxy(this.enter, this)),
                            this.$element.on(i + "." + this.type, this.options.selector, a.proxy(this.leave, this))
                    }
                }
                this.options.selector ? this._options = a.extend({}, this.options, {
                    trigger: "manual",
                    selector: ""
                }) : this.fixTitle()
            }
            ,
            c.prototype.getDefaults = function () {
                return c.DEFAULTS
            }
            ,
            c.prototype.getOptions = function (b) {
                return b = a.extend({}, this.getDefaults(), this.$element.data(), b),
                    b.delay && "number" == typeof b.delay && (b.delay = {
                        show: b.delay,
                        hide: b.delay
                    }),
                    b
            }
            ,
            c.prototype.getDelegateOptions = function () {
                var b = {}
                    , c = this.getDefaults();
                return this._options && a.each(this._options, function (a, d) {
                    c[a] != d && (b[a] = d)
                }),
                    b
            }
            ,
            c.prototype.enter = function (b) {
                var c = b instanceof this.constructor ? b : a(b.currentTarget).data("bs." + this.type);
                return c || (c = new this.constructor(b.currentTarget, this.getDelegateOptions()),
                    a(b.currentTarget).data("bs." + this.type, c)),
                    b instanceof a.Event && (c.inState["focusin" == b.type ? "focus" : "hover"] = !0),
                    c.tip().hasClass("in") || "in" == c.hoverState ? void (c.hoverState = "in") : (clearTimeout(c.timeout),
                        c.hoverState = "in",
                        c.options.delay && c.options.delay.show ? void (c.timeout = setTimeout(function () {
                            "in" == c.hoverState && c.show()
                        }, c.options.delay.show)) : c.show())
            }
            ,
            c.prototype.isInStateTrue = function () {
                for (var a in this.inState)
                    if (this.inState[a])
                        return !0;
                return !1
            }
            ,
            c.prototype.leave = function (b) {
                var c = b instanceof this.constructor ? b : a(b.currentTarget).data("bs." + this.type);
                if (c || (c = new this.constructor(b.currentTarget, this.getDelegateOptions()),
                    a(b.currentTarget).data("bs." + this.type, c)),
                    b instanceof a.Event && (c.inState["focusout" == b.type ? "focus" : "hover"] = !1),
                    !c.isInStateTrue())
                    return clearTimeout(c.timeout),
                        c.hoverState = "out",
                        c.options.delay && c.options.delay.hide ? void (c.timeout = setTimeout(function () {
                            "out" == c.hoverState && c.hide()
                        }, c.options.delay.hide)) : c.hide()
            }
            ,
            c.prototype.show = function () {
                var b = a.Event("show.bs." + this.type);
                if (this.hasContent() && this.enabled) {
                    this.$element.trigger(b);
                    var d = a.contains(this.$element[0].ownerDocument.documentElement, this.$element[0]);
                    if (b.isDefaultPrevented() || !d)
                        return;
                    var e = this
                        , f = this.tip()
                        , g = this.getUID(this.type);
                    this.setContent(),
                        f.attr("id", g),
                        this.$element.attr("aria-describedby", g),
                        this.options.animation && f.addClass("fade");
                    var h = "function" == typeof this.options.placement ? this.options.placement.call(this, f[0], this.$element[0]) : this.options.placement
                        , i = /\s?auto?\s?/i
                        , j = i.test(h);
                    j && (h = h.replace(i, "") || "top"),
                        f.detach().css({
                            top: 0,
                            left: 0,
                            display: "block"
                        }).addClass(h).data("bs." + this.type, this),
                        this.options.container ? f.appendTo(this.options.container) : f.insertAfter(this.$element),
                        this.$element.trigger("inserted.bs." + this.type);
                    var k = this.getPosition()
                        , l = f[0].offsetWidth
                        , m = f[0].offsetHeight;
                    if (j) {
                        var n = h
                            , o = this.getPosition(this.$viewport);
                        h = "bottom" == h && k.bottom + m > o.bottom ? "top" : "top" == h && k.top - m < o.top ? "bottom" : "right" == h && k.right + l > o.width ? "left" : "left" == h && k.left - l < o.left ? "right" : h,
                            f.removeClass(n).addClass(h)
                    }
                    var p = this.getCalculatedOffset(h, k, l, m);
                    this.applyPlacement(p, h);
                    var q = function () {
                        var a = e.hoverState;
                        e.$element.trigger("shown.bs." + e.type),
                            e.hoverState = null,
                            "out" == a && e.leave(e)
                    };
                    a.support.transition && this.$tip.hasClass("fade") ? f.one("bsTransitionEnd", q).emulateTransitionEnd(c.TRANSITION_DURATION) : q()
                }
            }
            ,
            c.prototype.applyPlacement = function (b, c) {
                var d = this.tip()
                    , e = d[0].offsetWidth
                    , f = d[0].offsetHeight
                    , g = parseInt(d.css("margin-top"), 10)
                    , h = parseInt(d.css("margin-left"), 10);
                isNaN(g) && (g = 0),
                    isNaN(h) && (h = 0),
                    b.top += g,
                    b.left += h,
                    a.offset.setOffset(d[0], a.extend({
                        using: function (a) {
                            d.css({
                                top: Math.round(a.top),
                                left: Math.round(a.left)
                            })
                        }
                    }, b), 0),
                    d.addClass("in");
                var i = d[0].offsetWidth
                    , j = d[0].offsetHeight;
                "top" == c && j != f && (b.top = b.top + f - j);
                var k = this.getViewportAdjustedDelta(c, b, i, j);
                k.left ? b.left += k.left : b.top += k.top;
                var l = /top|bottom/.test(c)
                    , m = l ? 2 * k.left - e + i : 2 * k.top - f + j
                    , n = l ? "offsetWidth" : "offsetHeight";
                d.offset(b),
                    this.replaceArrow(m, d[0][n], l)
            }
            ,
            c.prototype.replaceArrow = function (a, b, c) {
                this.arrow().css(c ? "left" : "top", 50 * (1 - a / b) + "%").css(c ? "top" : "left", "")
            }
            ,
            c.prototype.setContent = function () {
                var a = this.tip()
                    , b = this.getTitle();
                a.find(".tooltip-inner")[this.options.html ? "html" : "text"](b),
                    a.removeClass("fade in top bottom left right")
            }
            ,
            c.prototype.hide = function (b) {
                function d() {
                    "in" != e.hoverState && f.detach(),
                        e.$element && e.$element.removeAttr("aria-describedby").trigger("hidden.bs." + e.type),
                        b && b()
                }
                var e = this
                    , f = a(this.$tip)
                    , g = a.Event("hide.bs." + this.type);
                if (this.$element.trigger(g),
                    !g.isDefaultPrevented())
                    return f.removeClass("in"),
                        a.support.transition && f.hasClass("fade") ? f.one("bsTransitionEnd", d).emulateTransitionEnd(c.TRANSITION_DURATION) : d(),
                        this.hoverState = null,
                        this
            }
            ,
            c.prototype.fixTitle = function () {
                var a = this.$element;
                (a.attr("title") || "string" != typeof a.attr("data-original-title")) && a.attr("data-original-title", a.attr("title") || "").attr("title", "")
            }
            ,
            c.prototype.hasContent = function () {
                return this.getTitle()
            }
            ,
            c.prototype.getPosition = function (b) {
                b = b || this.$element;
                var c = b[0]
                    , d = "BODY" == c.tagName
                    , e = c.getBoundingClientRect();
                null == e.width && (e = a.extend({}, e, {
                    width: e.right - e.left,
                    height: e.bottom - e.top
                }));
                var f = window.SVGElement && c instanceof window.SVGElement
                    , g = d ? {
                        top: 0,
                        left: 0
                    } : f ? null : b.offset()
                    , h = {
                        scroll: d ? document.documentElement.scrollTop || document.body.scrollTop : b.scrollTop()
                    }
                    , i = d ? {
                        width: a(window).width(),
                        height: a(window).height()
                    } : null;
                return a.extend({}, e, h, i, g)
            }
            ,
            c.prototype.getCalculatedOffset = function (a, b, c, d) {
                return "bottom" == a ? {
                    top: b.top + b.height,
                    left: b.left + b.width / 2 - c / 2
                } : "top" == a ? {
                    top: b.top - d,
                    left: b.left + b.width / 2 - c / 2
                } : "left" == a ? {
                    top: b.top + b.height / 2 - d / 2,
                    left: b.left - c
                } : {
                    top: b.top + b.height / 2 - d / 2,
                    left: b.left + b.width
                }
            }
            ,
            c.prototype.getViewportAdjustedDelta = function (a, b, c, d) {
                var e = {
                    top: 0,
                    left: 0
                };
                if (!this.$viewport)
                    return e;
                var f = this.options.viewport && this.options.viewport.padding || 0
                    , g = this.getPosition(this.$viewport);
                if (/right|left/.test(a)) {
                    var h = b.top - f - g.scroll
                        , i = b.top + f - g.scroll + d;
                    h < g.top ? e.top = g.top - h : i > g.top + g.height && (e.top = g.top + g.height - i)
                } else {
                    var j = b.left - f
                        , k = b.left + f + c;
                    j < g.left ? e.left = g.left - j : k > g.right && (e.left = g.left + g.width - k)
                }
                return e
            }
            ,
            c.prototype.getTitle = function () {
                var a, b = this.$element, c = this.options;
                return a = b.attr("data-original-title") || ("function" == typeof c.title ? c.title.call(b[0]) : c.title)
            }
            ,
            c.prototype.getUID = function (a) {
                do
                    a += ~~(1e6 * Math.random());
                while (document.getElementById(a));
                return a
            }
            ,
            c.prototype.tip = function () {
                if (!this.$tip && (this.$tip = a(this.options.template),
                    1 != this.$tip.length))
                    throw new Error(this.type + " `template` option must consist of exactly 1 top-level element!");
                return this.$tip
            }
            ,
            c.prototype.arrow = function () {
                return this.$arrow = this.$arrow || this.tip().find(".tooltip-arrow")
            }
            ,
            c.prototype.enable = function () {
                this.enabled = !0
            }
            ,
            c.prototype.disable = function () {
                this.enabled = !1
            }
            ,
            c.prototype.toggleEnabled = function () {
                this.enabled = !this.enabled
            }
            ,
            c.prototype.toggle = function (b) {
                var c = this;
                b && (c = a(b.currentTarget).data("bs." + this.type),
                    c || (c = new this.constructor(b.currentTarget, this.getDelegateOptions()),
                        a(b.currentTarget).data("bs." + this.type, c))),
                    b ? (c.inState.click = !c.inState.click,
                        c.isInStateTrue() ? c.enter(c) : c.leave(c)) : c.tip().hasClass("in") ? c.leave(c) : c.enter(c)
            }
            ,
            c.prototype.destroy = function () {
                var a = this;
                clearTimeout(this.timeout),
                    this.hide(function () {
                        a.$element.off("." + a.type).removeData("bs." + a.type),
                            a.$tip && a.$tip.detach(),
                            a.$tip = null,
                            a.$arrow = null,
                            a.$viewport = null,
                            a.$element = null
                    })
            }
            ;
        var d = a.fn.tooltip;
        a.fn.tooltip = b,
            a.fn.tooltip.Constructor = c,
            a.fn.tooltip.noConflict = function () {
                return a.fn.tooltip = d,
                    this
            }
    }(jQuery),
    +function (a) {
        "use strict";
        function b(b) {
            return this.each(function () {
                var d = a(this)
                    , e = d.data("bs.popover")
                    , f = "object" == typeof b && b;
                !e && /destroy|hide/.test(b) || (e || d.data("bs.popover", e = new c(this, f)),
                    "string" == typeof b && e[b]())
            })
        }
        var c = function (a, b) {
            this.init("popover", a, b)
        };
        if (!a.fn.tooltip)
            throw new Error("Popover requires tooltip.js");
        c.VERSION = "3.3.7",
            c.DEFAULTS = a.extend({}, a.fn.tooltip.Constructor.DEFAULTS, {
                placement: "right",
                trigger: "click",
                content: "",
                template: '<div class="popover" role="tooltip"><div class="arrow"></div><h3 class="popover-title"></h3><div class="popover-content"></div></div>'
            }),
            c.prototype = a.extend({}, a.fn.tooltip.Constructor.prototype),
            c.prototype.constructor = c,
            c.prototype.getDefaults = function () {
                return c.DEFAULTS
            }
            ,
            c.prototype.setContent = function () {
                var a = this.tip()
                    , b = this.getTitle()
                    , c = this.getContent();
                a.find(".popover-title")[this.options.html ? "html" : "text"](b),
                    a.find(".popover-content").children().detach().end()[this.options.html ? "string" == typeof c ? "html" : "append" : "text"](c),
                    a.removeClass("fade top bottom left right in"),
                    a.find(".popover-title").html() || a.find(".popover-title").hide()
            }
            ,
            c.prototype.hasContent = function () {
                return this.getTitle() || this.getContent()
            }
            ,
            c.prototype.getContent = function () {
                var a = this.$element
                    , b = this.options;
                return a.attr("data-content") || ("function" == typeof b.content ? b.content.call(a[0]) : b.content)
            }
            ,
            c.prototype.arrow = function () {
                return this.$arrow = this.$arrow || this.tip().find(".arrow")
            }
            ;
        var d = a.fn.popover;
        a.fn.popover = b,
            a.fn.popover.Constructor = c,
            a.fn.popover.noConflict = function () {
                return a.fn.popover = d,
                    this
            }
    }(jQuery),
    +function (a) {
        "use strict";
        function b(c, d) {
            this.$body = a(document.body),
                this.$scrollElement = a(a(c).is(document.body) ? window : c),
                this.options = a.extend({}, b.DEFAULTS, d),
                this.selector = (this.options.target || "") + " .nav li > a",
                this.offsets = [],
                this.targets = [],
                this.activeTarget = null,
                this.scrollHeight = 0,
                this.$scrollElement.on("scroll.bs.scrollspy", a.proxy(this.process, this)),
                this.refresh(),
                this.process()
        }
        function c(c) {
            return this.each(function () {
                var d = a(this)
                    , e = d.data("bs.scrollspy")
                    , f = "object" == typeof c && c;
                e || d.data("bs.scrollspy", e = new b(this, f)),
                    "string" == typeof c && e[c]()
            })
        }
        b.VERSION = "3.3.7",
            b.DEFAULTS = {
                offset: 10
            },
            b.prototype.getScrollHeight = function () {
                return this.$scrollElement[0].scrollHeight || Math.max(this.$body[0].scrollHeight, document.documentElement.scrollHeight)
            }
            ,
            b.prototype.refresh = function () {
                var b = this
                    , c = "offset"
                    , d = 0;
                this.offsets = [],
                    this.targets = [],
                    this.scrollHeight = this.getScrollHeight(),
                    a.isWindow(this.$scrollElement[0]) || (c = "position",
                        d = this.$scrollElement.scrollTop()),
                    this.$body.find(this.selector).map(function () {
                        var b = a(this)
                            , e = b.data("target") || b.attr("href")
                            , f = /^#./.test(e) && a(e);
                        return f && f.length && f.is(":visible") && [[f[c]().top + d, e]] || null
                    }).sort(function (a, b) {
                        return a[0] - b[0]
                    }).each(function () {
                        b.offsets.push(this[0]),
                            b.targets.push(this[1])
                    })
            }
            ,
            b.prototype.process = function () {
                var a, b = this.$scrollElement.scrollTop() + this.options.offset, c = this.getScrollHeight(), d = this.options.offset + c - this.$scrollElement.height(), e = this.offsets, f = this.targets, g = this.activeTarget;
                if (this.scrollHeight != c && this.refresh(),
                    b >= d)
                    return g != (a = f[f.length - 1]) && this.activate(a);
                if (g && b < e[0])
                    return this.activeTarget = null,
                        this.clear();
                for (a = e.length; a--;)
                    g != f[a] && b >= e[a] && (void 0 === e[a + 1] || b < e[a + 1]) && this.activate(f[a])
            }
            ,
            b.prototype.activate = function (b) {
                this.activeTarget = b,
                    this.clear();
                var c = this.selector + '[data-target="' + b + '"],' + this.selector + '[href="' + b + '"]'
                    , d = a(c).parents("li").addClass("active");
                d.parent(".dropdown-menu").length && (d = d.closest("li.dropdown").addClass("active")),
                    d.trigger("activate.bs.scrollspy")
            }
            ,
            b.prototype.clear = function () {
                a(this.selector).parentsUntil(this.options.target, ".active").removeClass("active")
            }
            ;
        var d = a.fn.scrollspy;
        a.fn.scrollspy = c,
            a.fn.scrollspy.Constructor = b,
            a.fn.scrollspy.noConflict = function () {
                return a.fn.scrollspy = d,
                    this
            }
            ,
            a(window).on("load.bs.scrollspy.data-api", function () {
                a('[data-spy="scroll"]').each(function () {
                    var b = a(this);
                    c.call(b, b.data())
                })
            })
    }(jQuery),
    +function (a) {
        "use strict";
        function b(b) {
            return this.each(function () {
                var d = a(this)
                    , e = d.data("bs.tab");
                e || d.data("bs.tab", e = new c(this)),
                    "string" == typeof b && e[b]()
            })
        }
        var c = function (b) {
            this.element = a(b)
        };
        c.VERSION = "3.3.7",
            c.TRANSITION_DURATION = 150,
            c.prototype.show = function () {
                var b = this.element
                    , c = b.closest("ul:not(.dropdown-menu)")
                    , d = b.data("target");
                if (d || (d = b.attr("href"),
                    d = d && d.replace(/.*(?=#[^\s]*$)/, "")),
                    !b.parent("li").hasClass("active")) {
                    var e = c.find(".active:last a")
                        , f = a.Event("hide.bs.tab", {
                            relatedTarget: b[0]
                        })
                        , g = a.Event("show.bs.tab", {
                            relatedTarget: e[0]
                        });
                    if (e.trigger(f),
                        b.trigger(g),
                        !g.isDefaultPrevented() && !f.isDefaultPrevented()) {
                        var h = a(d);
                        this.activate(b.closest("li"), c),
                            this.activate(h, h.parent(), function () {
                                e.trigger({
                                    type: "hidden.bs.tab",
                                    relatedTarget: b[0]
                                }),
                                    b.trigger({
                                        type: "shown.bs.tab",
                                        relatedTarget: e[0]
                                    })
                            })
                    }
                }
            }
            ,
            c.prototype.activate = function (b, d, e) {
                function f() {
                    g.removeClass("active").find("> .dropdown-menu > .active").removeClass("active").end().find('[data-toggle="tab"]').attr("aria-expanded", !1),
                        b.addClass("active").find('[data-toggle="tab"]').attr("aria-expanded", !0),
                        h ? (b[0].offsetWidth,
                            b.addClass("in")) : b.removeClass("fade"),
                        b.parent(".dropdown-menu").length && b.closest("li.dropdown").addClass("active").end().find('[data-toggle="tab"]').attr("aria-expanded", !0),
                        e && e()
                }
                var g = d.find("> .active")
                    , h = e && a.support.transition && (g.length && g.hasClass("fade") || !!d.find("> .fade").length);
                g.length && h ? g.one("bsTransitionEnd", f).emulateTransitionEnd(c.TRANSITION_DURATION) : f(),
                    g.removeClass("in")
            }
            ;
        var d = a.fn.tab;
        a.fn.tab = b,
            a.fn.tab.Constructor = c,
            a.fn.tab.noConflict = function () {
                return a.fn.tab = d,
                    this
            }
            ;
        var e = function (c) {
            c.preventDefault(),
                b.call(a(this), "show")
        };
        a(document).on("click.bs.tab.data-api", '[data-toggle="tab"]', e).on("click.bs.tab.data-api", '[data-toggle="pill"]', e)
    }(jQuery),
    +function (a) {
        "use strict";
        function b(b) {
            return this.each(function () {
                var d = a(this)
                    , e = d.data("bs.affix")
                    , f = "object" == typeof b && b;
                e || d.data("bs.affix", e = new c(this, f)),
                    "string" == typeof b && e[b]()
            })
        }
        var c = function (b, d) {
            this.options = a.extend({}, c.DEFAULTS, d),
                this.$target = a(this.options.target).on("scroll.bs.affix.data-api", a.proxy(this.checkPosition, this)).on("click.bs.affix.data-api", a.proxy(this.checkPositionWithEventLoop, this)),
                this.$element = a(b),
                this.affixed = null,
                this.unpin = null,
                this.pinnedOffset = null,
                this.checkPosition()
        };
        c.VERSION = "3.3.7",
            c.RESET = "affix affix-top affix-bottom",
            c.DEFAULTS = {
                offset: 0,
                target: window
            },
            c.prototype.getState = function (a, b, c, d) {
                var e = this.$target.scrollTop()
                    , f = this.$element.offset()
                    , g = this.$target.height();
                if (null != c && "top" == this.affixed)
                    return e < c && "top";
                if ("bottom" == this.affixed)
                    return null != c ? !(e + this.unpin <= f.top) && "bottom" : !(e + g <= a - d) && "bottom";
                var h = null == this.affixed
                    , i = h ? e : f.top
                    , j = h ? g : b;
                return null != c && e <= c ? "top" : null != d && i + j >= a - d && "bottom"
            }
            ,
            c.prototype.getPinnedOffset = function () {
                if (this.pinnedOffset)
                    return this.pinnedOffset;
                this.$element.removeClass(c.RESET).addClass("affix");
                var a = this.$target.scrollTop()
                    , b = this.$element.offset();
                return this.pinnedOffset = b.top - a
            }
            ,
            c.prototype.checkPositionWithEventLoop = function () {
                setTimeout(a.proxy(this.checkPosition, this), 1)
            }
            ,
            c.prototype.checkPosition = function () {
                if (this.$element.is(":visible")) {
                    var b = this.$element.height()
                        , d = this.options.offset
                        , e = d.top
                        , f = d.bottom
                        , g = Math.max(a(document).height(), a(document.body).height());
                    "object" != typeof d && (f = e = d),
                        "function" == typeof e && (e = d.top(this.$element)),
                        "function" == typeof f && (f = d.bottom(this.$element));
                    var h = this.getState(g, b, e, f);
                    if (this.affixed != h) {
                        null != this.unpin && this.$element.css("top", "");
                        var i = "affix" + (h ? "-" + h : "")
                            , j = a.Event(i + ".bs.affix");
                        if (this.$element.trigger(j),
                            j.isDefaultPrevented())
                            return;
                        this.affixed = h,
                            this.unpin = "bottom" == h ? this.getPinnedOffset() : null,
                            this.$element.removeClass(c.RESET).addClass(i).trigger(i.replace("affix", "affixed") + ".bs.affix")
                    }
                    "bottom" == h && this.$element.offset({
                        top: g - b - f
                    })
                }
            }
            ;
        var d = a.fn.affix;
        a.fn.affix = b,
            a.fn.affix.Constructor = c,
            a.fn.affix.noConflict = function () {
                return a.fn.affix = d,
                    this
            }
            ,
            a(window).on("load", function () {
                a('[data-spy="affix"]').each(function () {
                    var c = a(this)
                        , d = c.data();
                    d.offset = d.offset || {},
                        null != d.offsetBottom && (d.offset.bottom = d.offsetBottom),
                        null != d.offsetTop && (d.offset.top = d.offsetTop),
                        b.call(c, d)
                })
            })
    }(jQuery);
!function (b) {
    "use strict";
    function t(t, s) {
        this.elmt = t,
            this.settings = b.extend({}, e, b.vegas.defaults, s),
            this.slide = this.settings.slide,
            this.total = this.settings.slides.length,
            this.noshow = this.total < 2,
            this.paused = !this.settings.autoplay || this.noshow,
            this.ended = !1,
            this.$elmt = b(t),
            this.$timer = null,
            this.$overlay = null,
            this.$slide = null,
            this.timeout = null,
            this.first = !0,
            this.transitions = ["fade", "fade2", "blur", "blur2", "flash", "flash2", "negative", "negative2", "burn", "burn2", "slideLeft", "slideLeft2", "slideRight", "slideRight2", "slideUp", "slideUp2", "slideDown", "slideDown2", "zoomIn", "zoomIn2", "zoomOut", "zoomOut2", "swirlLeft", "swirlLeft2", "swirlRight", "swirlRight2"],
            this.animations = ["kenburns", "kenburnsLeft", "kenburnsRight", "kenburnsUp", "kenburnsUpLeft", "kenburnsUpRight", "kenburnsDown", "kenburnsDownLeft", "kenburnsDownRight"],
            this.settings.transitionRegister instanceof Array || (this.settings.transitionRegister = [this.settings.transitionRegister]),
            this.settings.animationRegister instanceof Array || (this.settings.animationRegister = [this.settings.animationRegister]),
            this.transitions = this.transitions.concat(this.settings.transitionRegister),
            this.animations = this.animations.concat(this.settings.animationRegister),
            this.support = {
                objectFit: "objectFit" in document.body.style,
                transition: "transition" in document.body.style || "WebkitTransition" in document.body.style,
                video: b.vegas.isVideoCompatible()
            },
            !0 === this.settings.shuffle && this.shuffle(),
            this._init()
    }
    var e = {
        slide: 0,
        delay: 5e3,
        loop: !0,
        preload: !1,
        preloadImage: !1,
        preloadVideo: !1,
        timer: !0,
        overlay: !1,
        autoplay: !0,
        shuffle: !1,
        cover: !0,
        color: null,
        align: "center",
        valign: "center",
        firstTransition: null,
        firstTransitionDuration: null,
        transition: "fade",
        transitionDuration: 1e3,
        transitionRegister: [],
        animation: null,
        animationDuration: "auto",
        animationRegister: [],
        slidesToKeep: 1,
        init: function () { },
        play: function () { },
        pause: function () { },
        walk: function () { },
        slides: []
    }
        , n = {};
    t.prototype = {
        _init: function () {
            var t, s, i, e, n = "BODY" === this.elmt.tagName, o = this.settings.timer, a = this.settings.overlay, r = this;
            this._preload(),
                n || (s = b('<div class="vegas-content-scrollable">'),
                    t = b('<div class="vegas-content">').css("overflow", this.$elmt.css("overflow")).css("padding", this.$elmt.css("padding")),
                    this.$elmt.css("padding", 0),
                    this.$elmt.css("padding") || t.css("padding-top", this.$elmt.css("padding-top")).css("padding-bottom", this.$elmt.css("padding-bottom")).css("padding-left", this.$elmt.css("padding-left")).css("padding-right", this.$elmt.css("padding-right")),
                    this.$elmt.clone(!0).children().appendTo(t),
                    this.elmt.innerHTML = ""),
                o && this.support.transition && (e = b('<div class="vegas-timer"><div class="vegas-timer-progress">'),
                    this.$timer = e,
                    this.$elmt.prepend(e)),
                a && (i = b('<div class="vegas-overlay">'),
                    "string" == typeof a && i.css("background-image", "url(" + a + ")"),
                    this.$overlay = i,
                    this.$elmt.prepend(i)),
                this.$elmt.addClass("vegas-container"),
                n || (this.$elmt.append(s),
                    s.append(t)),
                setTimeout(function () {
                    r.trigger("init"),
                        r._goto(r.slide),
                        r.settings.autoplay && r.trigger("play")
                }, 1)
        },
        _preload: function () {
            var t;
            for (t = 0; t < this.settings.slides.length; t++)
                (this.settings.preload || this.settings.preloadImages) && this.settings.slides[t].src && ((new Image).src = this.settings.slides[t].src),
                    (this.settings.preload || this.settings.preloadVideos) && this.support.video && this.settings.slides[t].video && (this.settings.slides[t].video instanceof Array ? this._video(this.settings.slides[t].video) : this._video(this.settings.slides[t].video.src))
        },
        _random: function (t) {
            return t[Math.floor(Math.random() * t.length)]
        },
        _slideShow: function () {
            var t = this;
            1 < this.total && !this.ended && !this.paused && !this.noshow && (this.timeout = setTimeout(function () {
                t.next()
            }, this._options("delay")))
        },
        _timer: function (t) {
            var s = this;
            clearTimeout(this.timeout),
                this.$timer && (this.$timer.removeClass("vegas-timer-running").find("div").css("transition-duration", "0ms"),
                    this.ended || this.paused || this.noshow || t && setTimeout(function () {
                        s.$timer.addClass("vegas-timer-running").find("div").css("transition-duration", s._options("delay") - 100 + "ms")
                    }, 100))
        },
        _video: function (t) {
            var s, i, e = t.toString();
            return n[e] ? n[e] : (t instanceof Array || (t = [t]),
                (s = document.createElement("video")).preload = !0,
                t.forEach(function (t) {
                    (i = document.createElement("source")).src = t,
                        s.appendChild(i)
                }),
                n[e] = s)
        },
        _fadeOutSound: function (t, s) {
            var i = this
                , e = s / 10
                , n = t.volume - .09;
            0 < n ? (t.volume = n,
                setTimeout(function () {
                    i._fadeOutSound(t, s)
                }, e)) : t.pause()
        },
        _fadeInSound: function (t, s) {
            var i = this
                , e = s / 10
                , n = t.volume + .09;
            n < 1 && (t.volume = n,
                setTimeout(function () {
                    i._fadeInSound(t, s)
                }, e))
        },
        _options: function (t, s) {
            return void 0 === s && (s = this.slide),
                void 0 !== this.settings.slides[s][t] ? this.settings.slides[s][t] : this.settings[t]
        },
        _goto: function (t) {
            void 0 === this.settings.slides[t] && (t = 0),
                this.slide = t;
            var s, i, e, n, o, a = this.$elmt.children(".vegas-slide"), r = this.settings.slides[t].src, h = this.settings.slides[t].video, d = this._options("delay"), l = this._options("align"), g = this._options("valign"), u = this._options("cover"), c = this._options("color") || this.$elmt.css("background-color"), p = this, m = a.length, f = this._options("transition"), v = this._options("transitionDuration"), y = this._options("animation"), _ = this._options("animationDuration");
            function w() {
                p._timer(!0),
                    setTimeout(function () {
                        f && (p.support.transition ? (a.css("transition", "all " + v + "ms").addClass("vegas-transition-" + f + "-out"),
                            a.each(function () {
                                var t = a.find("video").get(0);
                                t && (t.volume = 1,
                                    p._fadeOutSound(t, v))
                            }),
                            s.css("transition", "all " + v + "ms").addClass("vegas-transition-" + f + "-in")) : s.fadeIn(v));
                        for (var t = 0; t < a.length - p.settings.slidesToKeep; t++)
                            a.eq(t).remove();
                        p.trigger("walk"),
                            p._slideShow()
                    }, 100)
            }
            this.settings.firstTransition && this.first && (f = this.settings.firstTransition || f),
                this.settings.firstTransitionDuration && this.first && (v = this.settings.firstTransitionDuration || v),
                this.first && (this.first = !1),
                "repeat" !== u && (!0 === u ? u = "cover" : !1 === u && (u = "contain")),
                ("random" === f || f instanceof Array) && (f = f instanceof Array ? this._random(f) : this._random(this.transitions)),
                ("random" === y || y instanceof Array) && (y = y instanceof Array ? this._random(y) : this._random(this.animations)),
                ("auto" === v || d < v) && (v = d),
                "auto" === _ && (_ = d),
                s = b('<div class="vegas-slide"></div>'),
                this.support.transition && f && s.addClass("vegas-transition-" + f),
                this.support.video && h ? ((n = h instanceof Array ? this._video(h) : this._video(h.src)).loop = void 0 === h.loop || h.loop,
                    n.muted = void 0 === h.mute || h.mute,
                    !1 === n.muted ? (n.volume = 0,
                        this._fadeInSound(n, v)) : n.pause(),
                    e = b(n).addClass("vegas-video").css("background-color", c),
                    this.support.objectFit ? e.css("object-position", l + " " + g).css("object-fit", u).css("width", "100%").css("height", "100%") : "contain" === u && e.css("width", "100%").css("height", "100%"),
                    s.append(e)) : (o = new Image,
                        i = b('<div class="vegas-slide-inner"></div>').css("background-image", 'url("' + r + '")').css("background-color", c).css("background-position", l + " " + g),
                        "repeat" === u ? i.css("background-repeat", "repeat") : i.css("background-size", u),
                        this.support.transition && y && i.addClass("vegas-animation-" + y).css("animation-duration", _ + "ms"),
                        s.append(i)),
                this.support.transition || s.css("display", "none"),
                m ? a.eq(m - 1).after(s) : this.$elmt.prepend(s),
                a.css("transition", "all 0ms").each(function () {
                    this.className = "vegas-slide",
                        "VIDEO" === this.tagName && (this.className += " vegas-video"),
                        f && (this.className += " vegas-transition-" + f,
                            this.className += " vegas-transition-" + f + "-in")
                }),
                p._timer(!1),
                n ? (4 === n.readyState && (n.currentTime = 0),
                    n.play(),
                    w()) : (o.src = r,
                        o.complete ? w() : o.onload = w)
        },
        _end: function () {
            this.ended = !this.settings.autoplay,
                this._timer(!1),
                this.trigger("end")
        },
        shuffle: function () {
            for (var t, s, i = this.total - 1; 0 < i; i--)
                s = Math.floor(Math.random() * (i + 1)),
                    t = this.settings.slides[i],
                    this.settings.slides[i] = this.settings.slides[s],
                    this.settings.slides[s] = t
        },
        play: function () {
            this.paused && (this.paused = !1,
                this.next(),
                this.trigger("play"))
        },
        pause: function () {
            this._timer(!1),
                this.paused = !0,
                this.trigger("pause")
        },
        toggle: function () {
            this.paused ? this.play() : this.pause()
        },
        playing: function () {
            return !this.paused && !this.noshow
        },
        current: function (t) {
            return t ? {
                slide: this.slide,
                data: this.settings.slides[this.slide]
            } : this.slide
        },
        jump: function (t) {
            t < 0 || t > this.total - 1 || t === this.slide || (this.slide = t,
                this._goto(this.slide))
        },
        next: function () {
            if (this.slide++,
                this.slide >= this.total) {
                if (!this.settings.loop)
                    return this._end();
                this.slide = 0
            }
            this._goto(this.slide)
        },
        previous: function () {
            if (this.slide--,
                this.slide < 0) {
                if (!this.settings.loop)
                    return void this.slide++;
                this.slide = this.total - 1
            }
            this._goto(this.slide)
        },
        trigger: function (t) {
            var s = [];
            s = "init" === t ? [this.settings] : [this.slide, this.settings.slides[this.slide]],
                this.$elmt.trigger("vegas" + t, s),
                "function" == typeof this.settings[t] && this.settings[t].apply(this.$elmt, s)
        },
        options: function (t, s) {
            var i = this.settings.slides.slice();
            if ("object" == typeof t)
                this.settings = b.extend({}, e, b.vegas.defaults, t);
            else {
                if ("string" != typeof t)
                    return this.settings;
                if (void 0 === s)
                    return this.settings[t];
                this.settings[t] = s
            }
            this.settings.slides !== i && (this.total = this.settings.slides.length,
                this.noshow = this.total < 2,
                this._preload())
        },
        destroy: function () {
            clearTimeout(this.timeout),
                this.$elmt.removeClass("vegas-container"),
                this.$elmt.find("> .vegas-slide").remove(),
                this.$elmt.find("> .vegas-wrapper").clone(!0).children().appendTo(this.$elmt),
                this.$elmt.find("> .vegas-wrapper").remove(),
                this.settings.timer && this.$timer.remove(),
                this.settings.overlay && this.$overlay.remove(),
                this.elmt._vegas = null
        }
    },
        b.fn.vegas = function (s) {
            var i, e = arguments, n = !1;
            if (void 0 === s || "object" == typeof s)
                return this.each(function () {
                    this._vegas || (this._vegas = new t(this, s))
                });
            if ("string" == typeof s) {
                if (this.each(function () {
                    var t = this._vegas;
                    if (!t)
                        throw new Error("No Vegas applied to this element.");
                    "function" == typeof t[s] && "_" !== s[0] ? i = t[s].apply(t, [].slice.call(e, 1)) : n = !0
                }),
                    n)
                    throw new Error('No method "' + s + '" in Vegas.');
                return void 0 !== i ? i : this
            }
        }
        ,
        b.vegas = {},
        b.vegas.defaults = e,
        b.vegas.isVideoCompatible = function () {
            return !/(Android|webOS|Phone|iPad|iPod|BlackBerry|Windows Phone)/i.test(navigator.userAgent)
        }
}(window.jQuery || window.Zepto || window.m4q);
!function (t, i, e, s) {
    "use strict";
    function o(i, e) {
        this.element = i,
            this.$context = t(i).data("api", this),
            this.$layers = this.$context.find(".layer");
        var s = {
            calibrateX: this.$context.data("calibrate-x") || null,
            calibrateY: this.$context.data("calibrate-y") || null,
            invertX: this.$context.data("invert-x") || null,
            invertY: this.$context.data("invert-y") || null,
            limitX: parseFloat(this.$context.data("limit-x")) || null,
            limitY: parseFloat(this.$context.data("limit-y")) || null,
            scalarX: parseFloat(this.$context.data("scalar-x")) || null,
            scalarY: parseFloat(this.$context.data("scalar-y")) || null,
            frictionX: parseFloat(this.$context.data("friction-x")) || null,
            frictionY: parseFloat(this.$context.data("friction-y")) || null,
            originX: parseFloat(this.$context.data("origin-x")) || null,
            originY: parseFloat(this.$context.data("origin-y")) || null
        };
        for (var o in s)
            null === s[o] && delete s[o];
        t.extend(this, r, e, s),
            this.calibrationTimer = null,
            this.calibrationFlag = !0,
            this.enabled = !1,
            this.depths = [],
            this.raf = null,
            this.bounds = null,
            this.ex = 0,
            this.ey = 0,
            this.ew = 0,
            this.eh = 0,
            this.ecx = 0,
            this.ecy = 0,
            this.erx = 0,
            this.ery = 0,
            this.cx = 0,
            this.cy = 0,
            this.ix = 0,
            this.iy = 0,
            this.mx = 0,
            this.my = 0,
            this.vx = 0,
            this.vy = 0,
            this.onMouseMove = this.onMouseMove.bind(this),
            this.onDeviceOrientation = this.onDeviceOrientation.bind(this),
            this.onOrientationTimer = this.onOrientationTimer.bind(this),
            this.onCalibrationTimer = this.onCalibrationTimer.bind(this),
            this.onAnimationFrame = this.onAnimationFrame.bind(this),
            this.onWindowResize = this.onWindowResize.bind(this),
            this.initialise()
    }
    var n = "parallax"
        , a = 30
        , r = {
            relativeInput: !1,
            clipRelativeInput: !1,
            calibrationThreshold: 100,
            calibrationDelay: 500,
            supportDelay: 500,
            calibrateX: !1,
            calibrateY: !0,
            invertX: !0,
            invertY: !0,
            limitX: !1,
            limitY: !1,
            scalarX: 10,
            scalarY: 10,
            frictionX: .1,
            frictionY: .1,
            originX: .5,
            originY: .5
        };
    o.prototype.transformSupport = function (t) {
        for (var o = e.createElement("div"), n = !1, a = null, r = !1, h = null, l = null, p = 0, c = this.vendors.length; c > p; p++)
            if (null !== this.vendors[p] ? (h = this.vendors[p][0] + "transform",
                l = this.vendors[p][1] + "Transform") : (h = "transform",
                    l = "transform"),
                o.style[l] !== s) {
                n = !0;
                break
            }
        switch (t) {
            case "2D":
                r = n;
                break;
            case "3D":
                if (n) {
                    var m = e.body || e.createElement("body")
                        , u = e.documentElement
                        , y = u.style.overflow;
                    e.body || (u.style.overflow = "hidden",
                        u.appendChild(m),
                        m.style.overflow = "hidden",
                        m.style.background = ""),
                        m.appendChild(o),
                        o.style[l] = "translate3d(1px,1px,1px)",
                        a = i.getComputedStyle(o).getPropertyValue(h),
                        r = a !== s && a.length > 0 && "none" !== a,
                        u.style.overflow = y,
                        m.removeChild(o)
                }
        }
        return r
    }
        ,
        o.prototype.ww = null,
        o.prototype.wh = null,
        o.prototype.wcx = null,
        o.prototype.wcy = null,
        o.prototype.wrx = null,
        o.prototype.wry = null,
        o.prototype.portrait = null,
        o.prototype.desktop = !navigator.userAgent.match(/(iPhone|iPod|iPad|Android|BlackBerry|BB10|mobi|tablet|opera mini|nexus 7)/i),
        o.prototype.vendors = [null, ["-webkit-", "webkit"], ["-moz-", "Moz"], ["-o-", "O"], ["-ms-", "ms"]],
        o.prototype.motionSupport = !!i.DeviceMotionEvent,
        o.prototype.orientationSupport = !!i.DeviceOrientationEvent,
        o.prototype.orientationStatus = 0,
        o.prototype.transform2DSupport = o.prototype.transformSupport("2D"),
        o.prototype.transform3DSupport = o.prototype.transformSupport("3D"),
        o.prototype.propertyCache = {},
        o.prototype.initialise = function () {
            "static" === this.$context.css("position") && this.$context.css({
                position: "relative"
            }),
                this.accelerate(this.$context),
                this.updateLayers(),
                this.updateDimensions(),
                this.enable(),
                this.queueCalibration(this.calibrationDelay)
        }
        ,
        o.prototype.updateLayers = function () {
            this.$layers = this.$context.find(".layer"),
                this.depths = [],
                this.$layers.css({
                    position: "absolute",
                    display: "block",
                    left: 0,
                    top: 0
                }),
                this.$layers.first().css({
                    position: "relative"
                }),
                this.accelerate(this.$layers),
                this.$layers.each(t.proxy(function (i, e) {
                    this.depths.push(t(e).data("depth") || 0)
                }, this))
        }
        ,
        o.prototype.updateDimensions = function () {
            this.ww = i.innerWidth,
                this.wh = i.innerHeight,
                this.wcx = this.ww * this.originX,
                this.wcy = this.wh * this.originY,
                this.wrx = Math.max(this.wcx, this.ww - this.wcx),
                this.wry = Math.max(this.wcy, this.wh - this.wcy)
        }
        ,
        o.prototype.updateBounds = function () {
            this.bounds = this.element.getBoundingClientRect(),
                this.ex = this.bounds.left,
                this.ey = this.bounds.top,
                this.ew = this.bounds.width,
                this.eh = this.bounds.height,
                this.ecx = this.ew * this.originX,
                this.ecy = this.eh * this.originY,
                this.erx = Math.max(this.ecx, this.ew - this.ecx),
                this.ery = Math.max(this.ecy, this.eh - this.ecy)
        }
        ,
        o.prototype.queueCalibration = function (t) {
            clearTimeout(this.calibrationTimer),
                this.calibrationTimer = setTimeout(this.onCalibrationTimer, t)
        }
        ,
        o.prototype.enable = function () {
            this.enabled || (this.enabled = !0,
                this.orientationSupport ? (this.portrait = null,
                    i.addEventListener("deviceorientation", this.onDeviceOrientation),
                    setTimeout(this.onOrientationTimer, this.supportDelay)) : (this.cx = 0,
                        this.cy = 0,
                        this.portrait = !1,
                        i.addEventListener("mousemove", this.onMouseMove)),
                i.addEventListener("resize", this.onWindowResize),
                this.raf = requestAnimationFrame(this.onAnimationFrame))
        }
        ,
        o.prototype.disable = function () {
            this.enabled && (this.enabled = !1,
                this.orientationSupport ? i.removeEventListener("deviceorientation", this.onDeviceOrientation) : i.removeEventListener("mousemove", this.onMouseMove),
                i.removeEventListener("resize", this.onWindowResize),
                cancelAnimationFrame(this.raf))
        }
        ,
        o.prototype.calibrate = function (t, i) {
            this.calibrateX = t === s ? this.calibrateX : t,
                this.calibrateY = i === s ? this.calibrateY : i
        }
        ,
        o.prototype.invert = function (t, i) {
            this.invertX = t === s ? this.invertX : t,
                this.invertY = i === s ? this.invertY : i
        }
        ,
        o.prototype.friction = function (t, i) {
            this.frictionX = t === s ? this.frictionX : t,
                this.frictionY = i === s ? this.frictionY : i
        }
        ,
        o.prototype.scalar = function (t, i) {
            this.scalarX = t === s ? this.scalarX : t,
                this.scalarY = i === s ? this.scalarY : i
        }
        ,
        o.prototype.limit = function (t, i) {
            this.limitX = t === s ? this.limitX : t,
                this.limitY = i === s ? this.limitY : i
        }
        ,
        o.prototype.origin = function (t, i) {
            this.originX = t === s ? this.originX : t,
                this.originY = i === s ? this.originY : i
        }
        ,
        o.prototype.clamp = function (t, i, e) {
            return t = Math.max(t, i),
                t = Math.min(t, e)
        }
        ,
        o.prototype.css = function (i, e, o) {
            var n = this.propertyCache[e];
            if (!n)
                for (var a = 0, r = this.vendors.length; r > a; a++)
                    if (n = null !== this.vendors[a] ? t.camelCase(this.vendors[a][1] + "-" + e) : e,
                        i.style[n] !== s) {
                        this.propertyCache[e] = n;
                        break
                    }
            i.style[n] = o
        }
        ,
        o.prototype.accelerate = function (t) {
            for (var i = 0, e = t.length; e > i; i++) {
                var s = t[i];
                this.css(s, "transform", "translate3d(0,0,0)"),
                    this.css(s, "transform-style", "preserve-3d"),
                    this.css(s, "backface-visibility", "hidden")
            }
        }
        ,
        o.prototype.setPosition = function (t, i, e) {
            i += "px",
                e += "px",
                this.transform3DSupport ? this.css(t, "transform", "translate3d(" + i + "," + e + ",0)") : this.transform2DSupport ? this.css(t, "transform", "translate(" + i + "," + e + ")") : (t.style.left = i,
                    t.style.top = e)
        }
        ,
        o.prototype.onOrientationTimer = function (t) {
            this.orientationSupport && 0 === this.orientationStatus && (this.disable(),
                this.orientationSupport = !1,
                this.enable())
        }
        ,
        o.prototype.onCalibrationTimer = function (t) {
            this.calibrationFlag = !0
        }
        ,
        o.prototype.onWindowResize = function (t) {
            this.updateDimensions()
        }
        ,
        o.prototype.onAnimationFrame = function () {
            this.updateBounds();
            var t = this.ix - this.cx
                , i = this.iy - this.cy;
            (Math.abs(t) > this.calibrationThreshold || Math.abs(i) > this.calibrationThreshold) && this.queueCalibration(0),
                this.portrait ? (this.mx = this.calibrateX ? i : this.iy,
                    this.my = this.calibrateY ? t : this.ix) : (this.mx = this.calibrateX ? t : this.ix,
                        this.my = this.calibrateY ? i : this.iy),
                this.mx *= this.ew * (this.scalarX / 100),
                this.my *= this.eh * (this.scalarY / 100),
                isNaN(parseFloat(this.limitX)) || (this.mx = this.clamp(this.mx, -this.limitX, this.limitX)),
                isNaN(parseFloat(this.limitY)) || (this.my = this.clamp(this.my, -this.limitY, this.limitY)),
                this.vx += (this.mx - this.vx) * this.frictionX,
                this.vy += (this.my - this.vy) * this.frictionY;
            for (var e = 0, s = this.$layers.length; s > e; e++) {
                var o = this.depths[e]
                    , n = this.$layers[e]
                    , a = this.vx * o * (this.invertX ? -1 : 1)
                    , r = this.vy * o * (this.invertY ? -1 : 1);
                this.setPosition(n, a, r)
            }
            this.raf = requestAnimationFrame(this.onAnimationFrame)
        }
        ,
        o.prototype.onDeviceOrientation = function (t) {
            if (!this.desktop && null !== t.beta && null !== t.gamma) {
                this.orientationStatus = 1;
                var e = (t.beta || 0) / a
                    , s = (t.gamma || 0) / a
                    , o = i.innerHeight > i.innerWidth;
                this.portrait !== o && (this.portrait = o,
                    this.calibrationFlag = !0),
                    this.calibrationFlag && (this.calibrationFlag = !1,
                        this.cx = e,
                        this.cy = s),
                    this.ix = e,
                    this.iy = s
            }
        }
        ,
        o.prototype.onMouseMove = function (t) {
            var i = t.clientX
                , e = t.clientY;
            !this.orientationSupport && this.relativeInput ? (this.clipRelativeInput && (i = Math.max(i, this.ex),
                i = Math.min(i, this.ex + this.ew),
                e = Math.max(e, this.ey),
                e = Math.min(e, this.ey + this.eh)),
                this.ix = (i - this.ex - this.ecx) / this.erx,
                this.iy = (e - this.ey - this.ecy) / this.ery) : (this.ix = (i - this.wcx) / this.wrx,
                    this.iy = (e - this.wcy) / this.wry)
        }
        ;
    var h = {
        enable: o.prototype.enable,
        disable: o.prototype.disable,
        updateLayers: o.prototype.updateLayers,
        calibrate: o.prototype.calibrate,
        friction: o.prototype.friction,
        invert: o.prototype.invert,
        scalar: o.prototype.scalar,
        limit: o.prototype.limit,
        origin: o.prototype.origin
    };
    t.fn[n] = function (i) {
        var e = arguments;
        return this.each(function () {
            var s = t(this)
                , a = s.data(n);
            a || (a = new o(this, i),
                s.data(n, a)),
                h[i] && a[i].apply(a, Array.prototype.slice.call(e, 1))
        })
    }
}(window.jQuery || window.Zepto, window, document),
    function () {
        for (var t = 0, i = ["ms", "moz", "webkit", "o"], e = 0; e < i.length && !window.requestAnimationFrame; ++e)
            window.requestAnimationFrame = window[i[e] + "RequestAnimationFrame"],
                window.cancelAnimationFrame = window[i[e] + "CancelAnimationFrame"] || window[i[e] + "CancelRequestAnimationFrame"];
        window.requestAnimationFrame || (window.requestAnimationFrame = function (i, e) {
            var s = (new Date).getTime()
                , o = Math.max(0, 16 - (s - t))
                , n = window.setTimeout(function () {
                    i(s + o)
                }, o);
            return t = s + o,
                n
        }
        ),
            window.cancelAnimationFrame || (window.cancelAnimationFrame = function (t) {
                clearTimeout(t)
            }
            )
    }();
!function (e) {
    "use strict";
    function t(e) {
        return (e || "").toLowerCase()
    }
    var i = "2.1.6";
    e.fn.cycle = function (i) {
        var n;
        return 0 !== this.length || e.isReady ? this.each(function () {
            var n, s, o, c, l = e(this), r = e.fn.cycle.log;
            if (!l.data("cycle.opts")) {
                (l.data("cycle-log") === !1 || i && i.log === !1 || s && s.log === !1) && (r = e.noop),
                    r("--c2 init--"),
                    n = l.data();
                for (var a in n)
                    n.hasOwnProperty(a) && /^cycle[A-Z]+/.test(a) && (c = n[a],
                        o = a.match(/^cycle(.*)/)[1].replace(/^[A-Z]/, t),
                        r(o + ":", c, "(" + typeof c + ")"),
                        n[o] = c);
                s = e.extend({}, e.fn.cycle.defaults, n, i || {}),
                    s.timeoutId = 0,
                    s.paused = s.paused || !1,
                    s.container = l,
                    s._maxZ = s.maxZ,
                    s.API = e.extend({
                        _container: l
                    }, e.fn.cycle.API),
                    s.API.log = r,
                    s.API.trigger = function (e, t) {
                        return s.container.trigger(e, t),
                            s.API
                    }
                    ,
                    l.data("cycle.opts", s),
                    l.data("cycle.API", s.API),
                    s.API.trigger("cycle-bootstrap", [s, s.API]),
                    s.API.addInitialSlides(),
                    s.API.preInitSlideshow(),
                    s.slides.length && s.API.initSlideshow()
            }
        }) : (n = {
            s: this.selector,
            c: this.context
        },
            e.fn.cycle.log("requeuing slideshow (dom not ready)"),
            e(function () {
                e(n.s, n.c).cycle(i)
            }),
            this)
    }
        ,
        e.fn.cycle.API = {
            opts: function () {
                return this._container.data("cycle.opts")
            },
            addInitialSlides: function () {
                var t = this.opts()
                    , i = t.slides;
                t.slideCount = 0,
                    t.slides = e(),
                    i = i.jquery ? i : t.container.find(i),
                    t.random && i.sort(function () {
                        return Math.random() - .5
                    }),
                    t.API.add(i)
            },
            preInitSlideshow: function () {
                var t = this.opts();
                t.API.trigger("cycle-pre-initialize", [t]);
                var i = e.fn.cycle.transitions[t.fx];
                i && e.isFunction(i.preInit) && i.preInit(t),
                    t._preInitialized = !0
            },
            postInitSlideshow: function () {
                var t = this.opts();
                t.API.trigger("cycle-post-initialize", [t]);
                var i = e.fn.cycle.transitions[t.fx];
                i && e.isFunction(i.postInit) && i.postInit(t)
            },
            initSlideshow: function () {
                var t, i = this.opts(), n = i.container;
                i.API.calcFirstSlide(),
                    "static" == i.container.css("position") && i.container.css("position", "relative"),
                    e(i.slides[i.currSlide]).css({
                        opacity: 1,
                        display: "block",
                        visibility: "visible"
                    }),
                    i.API.stackSlides(i.slides[i.currSlide], i.slides[i.nextSlide], !i.reverse),
                    i.pauseOnHover && (i.pauseOnHover !== !0 && (n = e(i.pauseOnHover)),
                        n.hover(function () {
                            i.API.pause(!0)
                        }, function () {
                            i.API.resume(!0)
                        })),
                    i.timeout && (t = i.API.getSlideOpts(i.currSlide),
                        i.API.queueTransition(t, t.timeout + i.delay)),
                    i._initialized = !0,
                    i.API.updateView(!0),
                    i.API.trigger("cycle-initialized", [i]),
                    i.API.postInitSlideshow()
            },
            pause: function (t) {
                var i = this.opts()
                    , n = i.API.getSlideOpts()
                    , s = i.hoverPaused || i.paused;
                t ? i.hoverPaused = !0 : i.paused = !0,
                    s || (i.container.addClass("cycle-paused"),
                        i.API.trigger("cycle-paused", [i]).log("cycle-paused"),
                        n.timeout && (clearTimeout(i.timeoutId),
                            i.timeoutId = 0,
                            i._remainingTimeout -= e.now() - i._lastQueue,
                            (i._remainingTimeout < 0 || isNaN(i._remainingTimeout)) && (i._remainingTimeout = void 0)))
            },
            resume: function (e) {
                var t = this.opts()
                    , i = !t.hoverPaused && !t.paused;
                e ? t.hoverPaused = !1 : t.paused = !1,
                    i || (t.container.removeClass("cycle-paused"),
                        0 === t.slides.filter(":animated").length && t.API.queueTransition(t.API.getSlideOpts(), t._remainingTimeout),
                        t.API.trigger("cycle-resumed", [t, t._remainingTimeout]).log("cycle-resumed"))
            },
            add: function (t, i) {
                var n, s = this.opts(), o = s.slideCount, c = !1;
                "string" == e.type(t) && (t = e.trim(t)),
                    e(t).each(function (t) {
                        var n, o = e(this);
                        i ? s.container.prepend(o) : s.container.append(o),
                            s.slideCount++,
                            n = s.API.buildSlideOpts(o),
                            i ? s.slides = e(o).add(s.slides) : s.slides = s.slides.add(o),
                            s.API.initSlide(n, o, --s._maxZ),
                            o.data("cycle.opts", n),
                            s.API.trigger("cycle-slide-added", [s, n, o])
                    }),
                    s.API.updateView(!0),
                    c = s._preInitialized && 2 > o && s.slideCount >= 1,
                    c && (s._initialized ? s.timeout && (n = s.slides.length,
                        s.nextSlide = s.reverse ? n - 1 : 1,
                        s.timeoutId || s.API.queueTransition(s)) : s.API.initSlideshow())
            },
            calcFirstSlide: function () {
                var e, t = this.opts();
                e = parseInt(t.startingSlide || 0, 10),
                    (e >= t.slides.length || 0 > e) && (e = 0),
                    t.currSlide = e,
                    t.reverse ? (t.nextSlide = e - 1,
                        t.nextSlide < 0 && (t.nextSlide = t.slides.length - 1)) : (t.nextSlide = e + 1,
                            t.nextSlide == t.slides.length && (t.nextSlide = 0))
            },
            calcNextSlide: function () {
                var e, t = this.opts();
                t.reverse ? (e = t.nextSlide - 1 < 0,
                    t.nextSlide = e ? t.slideCount - 1 : t.nextSlide - 1,
                    t.currSlide = e ? 0 : t.nextSlide + 1) : (e = t.nextSlide + 1 == t.slides.length,
                        t.nextSlide = e ? 0 : t.nextSlide + 1,
                        t.currSlide = e ? t.slides.length - 1 : t.nextSlide - 1)
            },
            calcTx: function (t, i) {
                var n, s = t;
                return s._tempFx ? n = e.fn.cycle.transitions[s._tempFx] : i && s.manualFx && (n = e.fn.cycle.transitions[s.manualFx]),
                    n || (n = e.fn.cycle.transitions[s.fx]),
                    s._tempFx = null,
                    this.opts()._tempFx = null,
                    n || (n = e.fn.cycle.transitions.fade,
                        s.API.log('Transition "' + s.fx + '" not found.  Using fade.')),
                    n
            },
            prepareTx: function (e, t) {
                var i, n, s, o, c, l = this.opts();
                return l.slideCount < 2 ? void (l.timeoutId = 0) : (!e || l.busy && !l.manualTrump || (l.API.stopTransition(),
                    l.busy = !1,
                    clearTimeout(l.timeoutId),
                    l.timeoutId = 0),
                    void (l.busy || (0 !== l.timeoutId || e) && (n = l.slides[l.currSlide],
                        s = l.slides[l.nextSlide],
                        o = l.API.getSlideOpts(l.nextSlide),
                        c = l.API.calcTx(o, e),
                        l._tx = c,
                        e && void 0 !== o.manualSpeed && (o.speed = o.manualSpeed),
                        l.nextSlide != l.currSlide && (e || !l.paused && !l.hoverPaused && l.timeout) ? (l.API.trigger("cycle-before", [o, n, s, t]),
                            c.before && c.before(o, n, s, t),
                            i = function () {
                                l.busy = !1,
                                    l.container.data("cycle.opts") && (c.after && c.after(o, n, s, t),
                                        l.API.trigger("cycle-after", [o, n, s, t]),
                                        l.API.queueTransition(o),
                                        l.API.updateView(!0))
                            }
                            ,
                            l.busy = !0,
                            c.transition ? c.transition(o, n, s, t, i) : l.API.doTransition(o, n, s, t, i),
                            l.API.calcNextSlide(),
                            l.API.updateView()) : l.API.queueTransition(o))))
            },
            doTransition: function (t, i, n, s, o) {
                var c = t
                    , l = e(i)
                    , r = e(n)
                    , a = function () {
                        r.animate(c.animIn || {
                            opacity: 1
                        }, c.speed, c.easeIn || c.easing, o)
                    };
                r.css(c.cssBefore || {}),
                    l.animate(c.animOut || {}, c.speed, c.easeOut || c.easing, function () {
                        l.css(c.cssAfter || {}),
                            c.sync || a()
                    }),
                    c.sync && a()
            },
            queueTransition: function (t, i) {
                var n = this.opts()
                    , s = void 0 !== i ? i : t.timeout;
                return 0 === n.nextSlide && 0 === --n.loop ? (n.API.log("terminating; loop=0"),
                    n.timeout = 0,
                    s ? setTimeout(function () {
                        n.API.trigger("cycle-finished", [n])
                    }, s) : n.API.trigger("cycle-finished", [n]),
                    void (n.nextSlide = n.currSlide)) : void 0 !== n.continueAuto && (n.continueAuto === !1 || e.isFunction(n.continueAuto) && n.continueAuto() === !1) ? (n.API.log("terminating automatic transitions"),
                        n.timeout = 0,
                        void (n.timeoutId && clearTimeout(n.timeoutId))) : void (s && (n._lastQueue = e.now(),
                            void 0 === i && (n._remainingTimeout = t.timeout),
                            n.paused || n.hoverPaused || (n.timeoutId = setTimeout(function () {
                                n.API.prepareTx(!1, !n.reverse)
                            }, s))))
            },
            stopTransition: function () {
                var e = this.opts();
                e.slides.filter(":animated").length && (e.slides.stop(!1, !0),
                    e.API.trigger("cycle-transition-stopped", [e])),
                    e._tx && e._tx.stopTransition && e._tx.stopTransition(e)
            },
            advanceSlide: function (e) {
                var t = this.opts();
                return clearTimeout(t.timeoutId),
                    t.timeoutId = 0,
                    t.nextSlide = t.currSlide + e,
                    t.nextSlide < 0 ? t.nextSlide = t.slides.length - 1 : t.nextSlide >= t.slides.length && (t.nextSlide = 0),
                    t.API.prepareTx(!0, e >= 0),
                    !1
            },
            buildSlideOpts: function (i) {
                var n, s, o = this.opts(), c = i.data() || {};
                for (var l in c)
                    c.hasOwnProperty(l) && /^cycle[A-Z]+/.test(l) && (n = c[l],
                        s = l.match(/^cycle(.*)/)[1].replace(/^[A-Z]/, t),
                        o.API.log("[" + (o.slideCount - 1) + "]", s + ":", n, "(" + typeof n + ")"),
                        c[s] = n);
                c = e.extend({}, e.fn.cycle.defaults, o, c),
                    c.slideNum = o.slideCount;
                try {
                    delete c.API,
                        delete c.slideCount,
                        delete c.currSlide,
                        delete c.nextSlide,
                        delete c.slides
                } catch (r) { }
                return c
            },
            getSlideOpts: function (t) {
                var i = this.opts();
                void 0 === t && (t = i.currSlide);
                var n = i.slides[t]
                    , s = e(n).data("cycle.opts");
                return e.extend({}, i, s)
            },
            initSlide: function (t, i, n) {
                var s = this.opts();
                i.css(t.slideCss || {}),
                    n > 0 && i.css("zIndex", n),
                    isNaN(t.speed) && (t.speed = e.fx.speeds[t.speed] || e.fx.speeds._default),
                    t.sync || (t.speed = t.speed / 2),
                    i.addClass(s.slideClass)
            },
            updateView: function (e, t, i) {
                var n = this.opts();
                if (n._initialized) {
                    var s = n.API.getSlideOpts()
                        , o = n.slides[n.currSlide];
                    !e && t !== !0 && (n.API.trigger("cycle-update-view-before", [n, s, o]),
                        n.updateView < 0) || (n.slideActiveClass && n.slides.removeClass(n.slideActiveClass).eq(n.currSlide).addClass(n.slideActiveClass),
                            e && n.hideNonActive && n.slides.filter(":not(." + n.slideActiveClass + ")").css("visibility", "hidden"),
                            0 === n.updateView && setTimeout(function () {
                                n.API.trigger("cycle-update-view", [n, s, o, e])
                            }, s.speed / (n.sync ? 2 : 1)),
                            0 !== n.updateView && n.API.trigger("cycle-update-view", [n, s, o, e]),
                            e && n.API.trigger("cycle-update-view-after", [n, s, o]))
                }
            },
            getComponent: function (t) {
                var i = this.opts()
                    , n = i[t];
                return "string" == typeof n ? /^\s*[\>|\+|~]/.test(n) ? i.container.find(n) : e(n) : n.jquery ? n : e(n)
            },
            stackSlides: function (t, i, n) {
                var s = this.opts();
                t || (t = s.slides[s.currSlide],
                    i = s.slides[s.nextSlide],
                    n = !s.reverse),
                    e(t).css("zIndex", s.maxZ);
                var o, c = s.maxZ - 2, l = s.slideCount;
                if (n) {
                    for (o = s.currSlide + 1; l > o; o++)
                        e(s.slides[o]).css("zIndex", c--);
                    for (o = 0; o < s.currSlide; o++)
                        e(s.slides[o]).css("zIndex", c--)
                } else {
                    for (o = s.currSlide - 1; o >= 0; o--)
                        e(s.slides[o]).css("zIndex", c--);
                    for (o = l - 1; o > s.currSlide; o--)
                        e(s.slides[o]).css("zIndex", c--)
                }
                e(i).css("zIndex", s.maxZ - 1)
            },
            getSlideIndex: function (e) {
                return this.opts().slides.index(e)
            }
        },
        e.fn.cycle.log = function () {
            window.console && console.log && console.log("[cycle2] " + Array.prototype.join.call(arguments, " "))
        }
        ,
        e.fn.cycle.version = function () {
            return "Cycle2: " + i
        }
        ,
        e.fn.cycle.transitions = {
            custom: {},
            none: {
                before: function (e, t, i, n) {
                    e.API.stackSlides(i, t, n),
                        e.cssBefore = {
                            opacity: 1,
                            visibility: "visible",
                            display: "block"
                        }
                }
            },
            fade: {
                before: function (t, i, n, s) {
                    var o = t.API.getSlideOpts(t.nextSlide).slideCss || {};
                    t.API.stackSlides(i, n, s),
                        t.cssBefore = e.extend(o, {
                            opacity: 0,
                            visibility: "visible",
                            display: "block"
                        }),
                        t.animIn = {
                            opacity: 1
                        },
                        t.animOut = {
                            opacity: 0
                        }
                }
            },
            fadeout: {
                before: function (t, i, n, s) {
                    var o = t.API.getSlideOpts(t.nextSlide).slideCss || {};
                    t.API.stackSlides(i, n, s),
                        t.cssBefore = e.extend(o, {
                            opacity: 1,
                            visibility: "visible",
                            display: "block"
                        }),
                        t.animOut = {
                            opacity: 0
                        }
                }
            },
            scrollHorz: {
                before: function (e, t, i, n) {
                    e.API.stackSlides(t, i, n);
                    var s = e.container.css("overflow", "hidden").width();
                    e.cssBefore = {
                        left: n ? s : -s,
                        top: 0,
                        opacity: 1,
                        visibility: "visible",
                        display: "block"
                    },
                        e.cssAfter = {
                            zIndex: e._maxZ - 2,
                            left: 0
                        },
                        e.animIn = {
                            left: 0
                        },
                        e.animOut = {
                            left: n ? -s : s
                        }
                }
            },
            scrollVert: {
                before: function (e, t, i, n) {
                    e.API.stackSlides(t, i, n);
                    var s = e.container.css("overflow", "hidden").height();
                    e.cssBefore = {
                        top: n ? -s : s,
                        left: 0,
                        opacity: 1,
                        visibility: "visible",
                        display: "block"
                    },
                        e.cssAfter = {
                            zIndex: e - 1,
                            top: 0
                        },
                        e.animIn = {
                            top: 0
                        },
                        e.animOut = {
                            top: n ? s : -s
                        }
                }
            }
        },
        e.fn.cycle.defaults = {
            allowWrap: !0,
            autoSelector: ".cycle-slideshow[data-cycle-auto-init!=false]",
            delay: 0,
            easing: null,
            fx: "fade",
            hideNonActive: !0,
            loop: 0,
            manualFx: void 0,
            manualSpeed: void 0,
            manualTrump: !0,
            maxZ: 100,
            pauseOnHover: !1,
            reverse: !1,
            slideActiveClass: "cycle-slide-active",
            slideClass: "cycle-slide",
            slideCss: {
                position: "absolute",
                top: 0,
                left: 0
            },
            slides: "> img",
            speed: 500,
            startingSlide: 0,
            sync: !0,
            timeout: 4e3,
            updateView: 0
        },
        e(document).ready(function () {
            e(e.fn.cycle.defaults.autoSelector).cycle()
        })
}(jQuery),
    function (e) {
        "use strict";
        function t(t, n) {
            var s, o, c, l = n.autoHeight;
            if ("container" == l)
                o = e(n.slides[n.currSlide]).outerHeight(),
                    n.container.height(o);
            else if (n._autoHeightRatio)
                n.container.height(n.container.width() / n._autoHeightRatio);
            else if ("calc" === l || "number" == e.type(l) && l >= 0) {
                if (c = "calc" === l ? i(t, n) : l >= n.slides.length ? 0 : l,
                    c == n._sentinelIndex)
                    return;
                n._sentinelIndex = c,
                    n._sentinel && n._sentinel.remove(),
                    s = e(n.slides[c].cloneNode(!0)),
                    s.removeAttr("id name rel").find("[id],[name],[rel]").removeAttr("id name rel"),
                    s.css({
                        position: "static",
                        visibility: "hidden",
                        display: "block"
                    }).prependTo(n.container).addClass("cycle-sentinel cycle-slide").removeClass("cycle-slide-active"),
                    s.find("*").css("visibility", "hidden"),
                    n._sentinel = s
            }
        }
        function i(t, i) {
            var n = 0
                , s = -1;
            return i.slides.each(function (t) {
                var i = e(this).height();
                i > s && (s = i,
                    n = t)
            }),
                n
        }
        function n(t, i, n, s, o) {
            var c = e(s).outerHeight();
            i.container.animate({
                height: c
            }, i.autoHeightSpeed, i.autoHeightEasing)
        }
        function s(i, o) {
            o._autoHeightOnResize && (e(window).off("resize orientationchange", o._autoHeightOnResize),
                o._autoHeightOnResize = null),
                o.container.off("cycle-slide-added cycle-slide-removed", t),
                o.container.off("cycle-destroyed", s),
                o.container.off("cycle-before", n),
                o._sentinel && (o._sentinel.remove(),
                    o._sentinel = null)
        }
        e.extend(e.fn.cycle.defaults, {
            autoHeight: 0,
            autoHeightSpeed: 250,
            autoHeightEasing: null
        }),
            e(document).on("cycle-initialized", function (i, o) {
                function c() {
                    t(i, o)
                }
                var l, r = o.autoHeight, a = e.type(r), d = null;
                ("string" === a || "number" === a) && (o.container.on("cycle-slide-added cycle-slide-removed", t),
                    o.container.on("cycle-destroyed", s),
                    "container" == r ? o.container.on("cycle-before", n) : "string" === a && /\d+\:\d+/.test(r) && (l = r.match(/(\d+)\:(\d+)/),
                        l = l[1] / l[2],
                        o._autoHeightRatio = l),
                    "number" !== a && (o._autoHeightOnResize = function () {
                        clearTimeout(d),
                            d = setTimeout(c, 50)
                    }
                        ,
                        e(window).on("resize orientationchange", o._autoHeightOnResize)),
                    setTimeout(c, 30))
            })
    }(jQuery),
    function (e) {
        "use strict";
        e.extend(e.fn.cycle.defaults, {
            caption: "> .cycle-caption",
            captionTemplate: "{{slideNum}} / {{slideCount}}",
            overlay: "> .cycle-overlay",
            overlayTemplate: "<div>{{title}}</div><div>{{desc}}</div>",
            captionModule: "caption"
        }),
            e(document).on("cycle-update-view", function (t, i, n, s) {
                if ("caption" === i.captionModule) {
                    e.each(["caption", "overlay"], function () {
                        var e = this
                            , t = n[e + "Template"]
                            , o = i.API.getComponent(e);
                        o.length && t ? (o.html(i.API.tmpl(t, n, i, s)),
                            o.show()) : o.hide()
                    })
                }
            }),
            e(document).on("cycle-destroyed", function (t, i) {
                var n;
                e.each(["caption", "overlay"], function () {
                    var e = this
                        , t = i[e + "Template"];
                    i[e] && t && (n = i.API.getComponent("caption"),
                        n.empty())
                })
            })
    }(jQuery),
    function (e) {
        "use strict";
        var t = e.fn.cycle;
        e.fn.cycle = function (i) {
            var n, s, o, c = e.makeArray(arguments);
            return "number" == e.type(i) ? this.cycle("goto", i) : "string" == e.type(i) ? this.each(function () {
                var l;
                return n = i,
                    o = e(this).data("cycle.opts"),
                    void 0 === o ? void t.log('slideshow must be initialized before sending commands; "' + n + '" ignored') : (n = "goto" == n ? "jump" : n,
                        s = o.API[n],
                        e.isFunction(s) ? (l = e.makeArray(c),
                            l.shift(),
                            s.apply(o.API, l)) : void t.log("unknown command: ", n))
            }) : t.apply(this, arguments)
        }
            ,
            e.extend(e.fn.cycle, t),
            e.extend(t.API, {
                next: function () {
                    var e = this.opts();
                    if (!e.busy || e.manualTrump) {
                        var t = e.reverse ? -1 : 1;
                        e.allowWrap === !1 && e.currSlide + t >= e.slideCount || (e.API.advanceSlide(t),
                            e.API.trigger("cycle-next", [e]).log("cycle-next"))
                    }
                },
                prev: function () {
                    var e = this.opts();
                    if (!e.busy || e.manualTrump) {
                        var t = e.reverse ? 1 : -1;
                        e.allowWrap === !1 && e.currSlide + t < 0 || (e.API.advanceSlide(t),
                            e.API.trigger("cycle-prev", [e]).log("cycle-prev"))
                    }
                },
                destroy: function () {
                    this.stop();
                    var t = this.opts()
                        , i = e.isFunction(e._data) ? e._data : e.noop;
                    clearTimeout(t.timeoutId),
                        t.timeoutId = 0,
                        t.API.stop(),
                        t.API.trigger("cycle-destroyed", [t]).log("cycle-destroyed"),
                        t.container.removeData(),
                        i(t.container[0], "parsedAttrs", !1),
                        t.retainStylesOnDestroy || (t.container.removeAttr("style"),
                            t.slides.removeAttr("style"),
                            t.slides.removeClass(t.slideActiveClass)),
                        t.slides.each(function () {
                            var n = e(this);
                            n.removeData(),
                                n.removeClass(t.slideClass),
                                i(this, "parsedAttrs", !1)
                        })
                },
                jump: function (e, t) {
                    var i, n = this.opts();
                    if (!n.busy || n.manualTrump) {
                        var s = parseInt(e, 10);
                        if (isNaN(s) || 0 > s || s >= n.slides.length)
                            return void n.API.log("goto: invalid slide index: " + s);
                        if (s == n.currSlide)
                            return void n.API.log("goto: skipping, already on slide", s);
                        n.nextSlide = s,
                            clearTimeout(n.timeoutId),
                            n.timeoutId = 0,
                            n.API.log("goto: ", s, " (zero-index)"),
                            i = n.currSlide < n.nextSlide,
                            n._tempFx = t,
                            n.API.prepareTx(!0, i)
                    }
                },
                stop: function () {
                    var t = this.opts()
                        , i = t.container;
                    clearTimeout(t.timeoutId),
                        t.timeoutId = 0,
                        t.API.stopTransition(),
                        t.pauseOnHover && (t.pauseOnHover !== !0 && (i = e(t.pauseOnHover)),
                            i.off("mouseenter mouseleave")),
                        t.API.trigger("cycle-stopped", [t]).log("cycle-stopped")
                },
                reinit: function () {
                    var e = this.opts();
                    e.API.destroy(),
                        e.container.cycle()
                },
                remove: function (t) {
                    for (var i, n, s = this.opts(), o = [], c = 1, l = 0; l < s.slides.length; l++)
                        i = s.slides[l],
                            l == t ? n = i : (o.push(i),
                                e(i).data("cycle.opts").slideNum = c,
                                c++);
                    n && (s.slides = e(o),
                        s.slideCount--,
                        e(n).remove(),
                        t == s.currSlide ? s.API.advanceSlide(1) : t < s.currSlide ? s.currSlide-- : s.currSlide++,
                        s.API.trigger("cycle-slide-removed", [s, t, n]).log("cycle-slide-removed"),
                        s.API.updateView())
                }
            }),
            e(document).on("click.cycle", "[data-cycle-cmd]", function (t) {
                t.preventDefault();
                var i = e(this)
                    , n = i.data("cycle-cmd")
                    , s = i.data("cycle-context") || ".cycle-slideshow";
                e(s).cycle(n, i.data("cycle-arg"))
            })
    }(jQuery),
    function (e) {
        "use strict";
        function t(t, i) {
            var n;
            return t._hashFence ? void (t._hashFence = !1) : (n = window.location.hash.substring(1),
                void t.slides.each(function (s) {
                    if (e(this).data("cycle-hash") == n) {
                        if (i === !0)
                            t.startingSlide = s;
                        else {
                            var o = t.currSlide < s;
                            t.nextSlide = s,
                                t.API.prepareTx(!0, o)
                        }
                        return !1
                    }
                }))
        }
        e(document).on("cycle-pre-initialize", function (i, n) {
            t(n, !0),
                n._onHashChange = function () {
                    t(n, !1)
                }
                ,
                e(window).on("hashchange", n._onHashChange)
        }),
            e(document).on("cycle-update-view", function (e, t, i) {
                i.hash && "#" + i.hash != window.location.hash && (t._hashFence = !0,
                    window.location.hash = i.hash)
            }),
            e(document).on("cycle-destroyed", function (t, i) {
                i._onHashChange && e(window).off("hashchange", i._onHashChange)
            })
    }(jQuery),
    function (e) {
        "use strict";
        e.extend(e.fn.cycle.defaults, {
            loader: !1
        }),
            e(document).on("cycle-bootstrap", function (t, i) {
                function n(t, n) {
                    function o(t) {
                        var o;
                        "wait" == i.loader ? (l.push(t),
                            0 === a && (l.sort(c),
                                s.apply(i.API, [l, n]),
                                i.container.removeClass("cycle-loading"))) : (o = e(i.slides[i.currSlide]),
                                    s.apply(i.API, [t, n]),
                                    o.show(),
                                    i.container.removeClass("cycle-loading"))
                    }
                    function c(e, t) {
                        return e.data("index") - t.data("index")
                    }
                    var l = [];
                    if ("string" == e.type(t))
                        t = e.trim(t);
                    else if ("array" === e.type(t))
                        for (var r = 0; r < t.length; r++)
                            t[r] = e(t[r])[0];
                    t = e(t);
                    var a = t.length;
                    a && (t.css("visibility", "hidden").appendTo("body").each(function (t) {
                        function c() {
                            0 === --r && (--a,
                                o(d))
                        }
                        var r = 0
                            , d = e(this)
                            , u = d.is("img") ? d : d.find("img");
                        return d.data("index", t),
                            u = u.filter(":not(.cycle-loader-ignore)").filter(':not([src=""])'),
                            u.length ? (r = u.length,
                                void u.each(function () {
                                    this.complete ? c() : e(this).load(function () {
                                        c()
                                    }).on("error", function () {
                                        0 === --r && (i.API.log("slide skipped; img not loaded:", this.src),
                                            0 === --a && "wait" == i.loader && s.apply(i.API, [l, n]))
                                    })
                                })) : (--a,
                                    void l.push(d))
                    }),
                        a && i.container.addClass("cycle-loading"))
                }
                var s;
                i.loader && (s = i.API.add,
                    i.API.add = n)
            })
    }(jQuery),
    function (e) {
        "use strict";
        function t(t, i, n) {
            var s, o = t.API.getComponent("pager");
            o.each(function () {
                var o = e(this);
                if (i.pagerTemplate) {
                    var c = t.API.tmpl(i.pagerTemplate, i, t, n[0]);
                    s = e(c).appendTo(o)
                } else
                    s = o.children().eq(t.slideCount - 1);
                s.on(t.pagerEvent, function (e) {
                    t.pagerEventBubble || e.preventDefault(),
                        t.API.page(o, e.currentTarget)
                })
            })
        }
        function i(e, t) {
            var i = this.opts();
            if (!i.busy || i.manualTrump) {
                var n = e.children().index(t)
                    , s = n
                    , o = i.currSlide < s;
                i.currSlide != s && (i.nextSlide = s,
                    i._tempFx = i.pagerFx,
                    i.API.prepareTx(!0, o),
                    i.API.trigger("cycle-pager-activated", [i, e, t]))
            }
        }
        e.extend(e.fn.cycle.defaults, {
            pager: "> .cycle-pager",
            pagerActiveClass: "cycle-pager-active",
            pagerEvent: "click.cycle",
            pagerEventBubble: void 0,
            pagerTemplate: "<span>•</span>"
        }),
            e(document).on("cycle-bootstrap", function (e, i, n) {
                n.buildPagerLink = t
            }),
            e(document).on("cycle-slide-added", function (e, t, n, s) {
                t.pager && (t.API.buildPagerLink(t, n, s),
                    t.API.page = i)
            }),
            e(document).on("cycle-slide-removed", function (t, i, n, s) {
                if (i.pager) {
                    var o = i.API.getComponent("pager");
                    o.each(function () {
                        var t = e(this);
                        e(t.children()[n]).remove()
                    })
                }
            }),
            e(document).on("cycle-update-view", function (t, i, n) {
                var s;
                i.pager && (s = i.API.getComponent("pager"),
                    s.each(function () {
                        e(this).children().removeClass(i.pagerActiveClass).eq(i.currSlide).addClass(i.pagerActiveClass)
                    }))
            }),
            e(document).on("cycle-destroyed", function (e, t) {
                var i = t.API.getComponent("pager");
                i && (i.children().off(t.pagerEvent),
                    t.pagerTemplate && i.empty())
            })
    }(jQuery),
    function (e) {
        "use strict";
        e.extend(e.fn.cycle.defaults, {
            next: "> .cycle-next",
            nextEvent: "click.cycle",
            disabledClass: "disabled",
            prev: "> .cycle-prev",
            prevEvent: "click.cycle",
            swipe: !1
        }),
            e(document).on("cycle-initialized", function (e, t) {
                if (t.API.getComponent("next").on(t.nextEvent, function (e) {
                    e.preventDefault(),
                        t.API.next()
                }),
                    t.API.getComponent("prev").on(t.prevEvent, function (e) {
                        e.preventDefault(),
                            t.API.prev()
                    }),
                    t.swipe) {
                    var i = t.swipeVert ? "swipeUp.cycle" : "swipeLeft.cycle swipeleft.cycle"
                        , n = t.swipeVert ? "swipeDown.cycle" : "swipeRight.cycle swiperight.cycle";
                    t.container.on(i, function (e) {
                        t._tempFx = t.swipeFx,
                            t.API.next()
                    }),
                        t.container.on(n, function () {
                            t._tempFx = t.swipeFx,
                                t.API.prev()
                        })
                }
            }),
            e(document).on("cycle-update-view", function (e, t, i, n) {
                if (!t.allowWrap) {
                    var s = t.disabledClass
                        , o = t.API.getComponent("next")
                        , c = t.API.getComponent("prev")
                        , l = t._prevBoundry || 0
                        , r = void 0 !== t._nextBoundry ? t._nextBoundry : t.slideCount - 1;
                    t.currSlide == r ? o.addClass(s).prop("disabled", !0) : o.removeClass(s).prop("disabled", !1),
                        t.currSlide === l ? c.addClass(s).prop("disabled", !0) : c.removeClass(s).prop("disabled", !1)
                }
            }),
            e(document).on("cycle-destroyed", function (e, t) {
                t.API.getComponent("prev").off(t.nextEvent),
                    t.API.getComponent("next").off(t.prevEvent),
                    t.container.off("swipeleft.cycle swiperight.cycle swipeLeft.cycle swipeRight.cycle swipeUp.cycle swipeDown.cycle")
            })
    }(jQuery),
    function (e) {
        "use strict";
        e.extend(e.fn.cycle.defaults, {
            progressive: !1
        }),
            e(document).on("cycle-pre-initialize", function (t, i) {
                if (i.progressive) {
                    var n, s, o = i.API, c = o.next, l = o.prev, r = o.prepareTx, a = e.type(i.progressive);
                    if ("array" == a)
                        n = i.progressive;
                    else if (e.isFunction(i.progressive))
                        n = i.progressive(i);
                    else if ("string" == a) {
                        if (s = e(i.progressive),
                            n = e.trim(s.html()),
                            !n)
                            return;
                        if (/^(\[)/.test(n))
                            try {
                                n = e.parseJSON(n)
                            } catch (d) {
                                return void o.log("error parsing progressive slides", d)
                            }
                        else
                            n = n.split(new RegExp(s.data("cycle-split") || "\n")),
                                n[n.length - 1] || n.pop()
                    }
                    r && (o.prepareTx = function (e, t) {
                        var s, o;
                        return e || 0 === n.length ? void r.apply(i.API, [e, t]) : void (t && i.currSlide == i.slideCount - 1 ? (o = n[0],
                            n = n.slice(1),
                            i.container.one("cycle-slide-added", function (e, t) {
                                setTimeout(function () {
                                    t.API.advanceSlide(1)
                                }, 50)
                            }),
                            i.API.add(o)) : t || 0 !== i.currSlide ? r.apply(i.API, [e, t]) : (s = n.length - 1,
                                o = n[s],
                                n = n.slice(0, s),
                                i.container.one("cycle-slide-added", function (e, t) {
                                    setTimeout(function () {
                                        t.currSlide = 1,
                                            t.API.advanceSlide(-1)
                                    }, 50)
                                }),
                                i.API.add(o, !0)))
                    }
                    ),
                        c && (o.next = function () {
                            var e = this.opts();
                            if (n.length && e.currSlide == e.slideCount - 1) {
                                var t = n[0];
                                n = n.slice(1),
                                    e.container.one("cycle-slide-added", function (e, t) {
                                        c.apply(t.API),
                                            t.container.removeClass("cycle-loading")
                                    }),
                                    e.container.addClass("cycle-loading"),
                                    e.API.add(t)
                            } else
                                c.apply(e.API)
                        }
                        ),
                        l && (o.prev = function () {
                            var e = this.opts();
                            if (n.length && 0 === e.currSlide) {
                                var t = n.length - 1
                                    , i = n[t];
                                n = n.slice(0, t),
                                    e.container.one("cycle-slide-added", function (e, t) {
                                        t.currSlide = 1,
                                            t.API.advanceSlide(-1),
                                            t.container.removeClass("cycle-loading")
                                    }),
                                    e.container.addClass("cycle-loading"),
                                    e.API.add(i, !0)
                            } else
                                l.apply(e.API)
                        }
                        )
                }
            })
    }(jQuery),
    function (e) {
        "use strict";
        e.extend(e.fn.cycle.defaults, {
            tmplRegex: "{{((.)?.*?)}}"
        }),
            e.extend(e.fn.cycle.API, {
                tmpl: function (t, i) {
                    var n = new RegExp(i.tmplRegex || e.fn.cycle.defaults.tmplRegex, "g")
                        , s = e.makeArray(arguments);
                    return s.shift(),
                        t.replace(n, function (t, i) {
                            var n, o, c, l, r = i.split(".");
                            for (n = 0; n < s.length; n++)
                                if (c = s[n]) {
                                    if (r.length > 1)
                                        for (l = c,
                                            o = 0; o < r.length; o++)
                                            c = l,
                                                l = l[r[o]] || i;
                                    else
                                        l = c[i];
                                    if (e.isFunction(l))
                                        return l.apply(c, s);
                                    if (void 0 !== l && null !== l && l != i)
                                        return l
                                }
                            return i
                        })
                }
            })
    }(jQuery);
!function (i) {
    "use strict";
    i.fn.cycle.transitions.scrollVert = {
        before: function (i, t, e, s) {
            var o = jQuery(e).height();
            i.API.stackSlides(i, t, e, s),
                i.cssBefore = {
                    top: s ? -o : o,
                    left: 0,
                    opacity: 1,
                    display: "block",
                    visibility: "visible"
                },
                i.animIn = {
                    top: 0
                },
                i.animOut = {
                    top: s ? o : -o
                }
        }
    }
}(jQuery);
!function (t, e, s, i) {
    "use strict";
    function n(e, s) {
        this.element = e,
            this.settings = t.extend({}, a, s),
            this._defaults = a,
            this._name = r,
            this.init()
    }
    var r = "mgGlitch"
        , a = {
            destroy: !1,
            glitch: !0,
            scale: !0,
            blend: !0,
            blendModeType: "hue",
            glitch1TimeMin: 600,
            glitch1TimeMax: 900,
            glitch2TimeMin: 10,
            glitch2TimeMax: 115,
            zIndexStart: 5
        };
    t.extend(n.prototype, {
        init: function () {
            this.glitch()
        },
        glitch: function () {
            function e(t, e) {
                return Math.floor(Math.random() * (e - t + 1)) + t
            }
            function s() {
                var i = e(10, 1900)
                    , n = 9999
                    , a = e(10, 1300)
                    , o = 0
                    , h = e(0, 16)
                    , f = e(0, 16)
                    , d = e(c, l);
                t(r).css({
                    clip: "rect(" + i + "px, " + n + "px, " + a + "px," + o + "px)",
                    right: f,
                    left: h
                }),
                    setTimeout(s, d)
            }
            function i() {
                var s = e(10, 1900)
                    , n = 9999
                    , c = e(10, 1300)
                    , l = 0
                    , f = e(0, 40)
                    , d = e(0, 40)
                    , m = e(o, h);
                if (a === !0)
                    var x = (Math.random() * (1.1 - .9) + .9).toFixed(2);
                else if (a === !1)
                    var x = 1;
                t(r).next().css({
                    clip: "rect(" + s + "px, " + n + "px, " + c + "px," + l + "px)",
                    left: f,
                    right: d,
                    "-webkit-transform": "scale(" + x + ")",
                    "-ms-transform": "scale(" + x + ")",
                    transform: "scale(" + x + ")"
                }),
                    setTimeout(i, m)
            }
            function n() {
                var s = e(10, 1900)
                    , i = 9999
                    , c = e(10, 1300)
                    , l = 0
                    , f = e(0, 40)
                    , d = e(0, 40)
                    , m = e(o, h);
                if (a === !0)
                    var x = (Math.random() * (1.1 - .9) + .9).toFixed(2);
                else if (a === !1)
                    var x = 1;
                t(r).next().next().css({
                    clip: "rect(" + s + "px, " + i + "px, " + c + "px," + l + "px)",
                    left: f,
                    right: d,
                    "-webkit-transform": "scale(" + x + ")",
                    "-ms-transform": "scale(" + x + ")",
                    transform: "scale(" + x + ")"
                }),
                    setTimeout(n, m)
            }
            var r = this.element
                , a = this.settings.scale
                , c = this.settings.glitch1TimeMin
                , l = this.settings.glitch1TimeMax
                , o = this.settings.glitch2TimeMin
                , h = this.settings.glitch2TimeMax
                , f = this.settings.zIndexStart;
            if (this.settings.destroy === !0)
                (t(r).hasClass("el-front-1") || t(r).hasClass("front-3") || t(r).hasClass("front-2")) && t(".front-1, .front-2, .front-3").remove(),
                    t(".back").removeClass("back");
            else if (this.settings.destroy === !1) {
                var d = t(r).clone();
                if (d.insertBefore(r).addClass("back").css({
                    "z-index": f
                }),
                    this.settings.blend === !0) {
                    var d = t(r).clone();
                    d.insertAfter(r).addClass("front-3").css({
                        "z-index": f + 3,
                        "mix-blend-mode": this.settings.blendModeType
                    }),
                        n()
                }
                if (this.settings.glitch === !0) {
                    var d = t(r).clone();
                    d.insertAfter(r).addClass("front-2").css({
                        "z-index": f + 2
                    }),
                        t(".back").next().addClass("front-1").css({
                            "z-index": f + 1
                        }),
                        s(),
                        i()
                }
            }
        }
    }),
        t.fn[r] = function (t) {
            return this.each(function () {
                new n(this, t)
            })
        }
}(jQuery, window, document);
var option_overlay_skin = "black"
    , option_overlay_animation = "fade"
    , option_overlay_content_animation = "slide"
    , option_overlay_bullet_navigation = "on"
    , option_overlay_merge_sections_on_mobile = "on"
    , option_hero_parallax_hover_effect = "on"
    , option_hero_gravity_effect = "on"
    , option_hero_background_mode = "image"
    , option_hero_background_image_path = [{
        src: "assets/images/1.jpg"
    }]
    , option_hero_background_slider_path = [{
        src: "assets/images/1.jpg"
    }, {
        src: "assets/images/2.jpg"
    }, {
        src: "assets/images/3.jpg"
    }]
    , option_hero_background_slider_delay = 6e3
    , option_hero_background_slider_transition = "slideDown"
    , option_hero_background_slider_transitionDuration = 800
    , option_hero_background_kenburns_path = [{
        src: "assets/images/1.jpg"
    }, {
        src: "assets/images/2.jpg"
    }, {
        src: "assets/images/3.jpg"
    }]
    , option_hero_background_kenburns_delay = 6e3
    , option_hero_background_kenburns_transition = "slideDown"
    , option_hero_background_kenburns_transitionDuration = 800
    , option_hero_background_youtube_url = "https://www.youtube.com/watch?v=npoFNsmk2RY"
    , option_hero_background_youtube_startPoint = 2
    , option_hero_background_youtube_endPoint = 62
    , option_hero_background_youtube_mute = "on"
    , option_hero_background_youtube_loop = "on"
    , option_hero_background_youtube_controls = "on"
    , option_hero_background_color_custom_color = "#6e00ff"
    , option_hero_background_gradient_colorArray = new Array([62, 35, 255], [60, 255, 60], [255, 35, 98], [45, 175, 230], [255, 0, 255], [255, 128, 0])
    , option_hero_background_gradient_stransitionSpeed = 8
    , option_hero_background_sphere_distance = 300
    , option_hero_background_sphere_rotation_speed = .2
    , option_hero_background_sphere_line_color = "#ffffff"
    , option_hero_background_sphere_dot_color = "#ffffff"
    , option_hero_background_sphere_background_color = "#000000"
    , option_hero_background_waves_distance = 1500
    , option_hero_background_waves_dotSpacing = 120
    , option_hero_background_waves_dotAmountX = 20
    , option_hero_background_waves_dotAmountY = 60
    , option_hero_background_waves_dot_color = "#ffffff"
    , option_hero_background_waves_background_color = "#000000"
    , option_hero_background_mesh_color = "#ffffff"
    , option_hero_background_mesh_background_color = "#111111"
    , option_hero_background_mesh_spotlight_size = 600
    , option_hero_background_space_star_amount = 512
    , option_hero_background_space_star_speed = 2.5
    , option_hero_background_star_star_color = "#ffffff"
    , option_hero_background_star_background_color = "#000000"
    , option_hero_background_abstract_bg_color = "#d1c395"
    , option_hero_background_move_speed = 10
    , option_hero_background_width = 75
    , option_hero_background_width_expansion = .8
    , option_hero_background_glitch_image = "assets/images/4.jpg";
function customBackground() {
    $("#canvas").css("background", "#00AB39")
}
var option_analytics_tracking = "off"
    , option_analytics_tracking_id = "UA-XXXXXXXX-X";
var blockProcess = !0;
prevent_class_removal = !0,
    $(".hero .container-mid").addClass("block-overflow"),
    jQuery(window).on("load", (function () {
        "use strict";
        setTimeout((function () {
            $("#page-loader").addClass("hide-this"),
                $("#cycle").cycle("goto", "0"),
                setTimeout((function () {
                    $(".hero .background-content.page-enter-animated").addClass("show"),
                        setTimeout((function () {
                            $(".hero .front-content.page-enter-animated").addClass("show"),
                                setTimeout((function () {
                                    blockProcess = !1,
                                        $(".grcs_bullet_nav").addClass("init"),
                                        setTimeout((function () {
                                            1 == prevent_class_removal && $(".hero .container-mid").removeClass("block-overflow")
                                        }
                                        ), 1e3)
                                }
                                ), 1e3)
                        }
                        ), 600),
                        $(".social-icons li a").tooltip({
                            container: "body",
                            delay: {
                                show: 150,
                                hide: 0
                            }
                        })
                }
                ), 200)
        }
        ), 600)
    }
    ));
var isMobile = {
    Android: function () {
        return navigator.userAgent.match(/Android/i)
    },
    BlackBerry: function () {
        return navigator.userAgent.match(/BlackBerry/i)
    },
    iOS: function () {
        return navigator.userAgent.match(/iPhone|iPad|iPod/i)
    },
    Opera: function () {
        return navigator.userAgent.match(/Opera Mini/i)
    },
    Windows: function () {
        return navigator.userAgent.match(/IEMobile/i)
    },
    any: function () {
        return isMobile.Android() || isMobile.BlackBerry() || isMobile.iOS() || isMobile.Opera() || isMobile.Windows()
    }
};
function getUrlParameter(e) {
    var o, a, t = decodeURIComponent(window.location.search.substring(1)).split("&");
    for (a = 0; a < t.length; a++)
        if ((o = t[a].split("="))[0] === e)
            return void 0 === o[1] || o[1]
}
if (isMobile.any() && jQuery("body").addClass("is-mobile"),
    jQuery(window).on("load", (function () {
        setTimeout((function () {
            $(".options-panel .panel-button").css("margin-right", "-43px")
        }
        ), 3600)
    }
    )),
    $(document).ready((function () {
        "use strict";
        $(".options-panel .panel-button").click((function () {
            $(".options-panel").toggleClass("active")
        }
        )),
            $("#hero, #overlay").click((function () {
                $(".options-panel").removeClass("active")
            }
            )),
            $("#overlay-skin p").click((function () {
                $("#overlay-skin p").removeClass("active"),
                    $(this).addClass("active"),
                    $(this).hasClass("overlay-skin-white") ? $("body").addClass("white") : $("body").removeClass("white")
            }
            )),
            $("#bullet-navigation p").click((function () {
                $("#bullet-navigation p").removeClass("active"),
                    $(this).addClass("active"),
                    $(this).hasClass("bullet-navigation-on") ? $(".grcs_bullet_nav").show() : $(".grcs_bullet_nav").hide()
            }
            )),
            $("#overlay-animation p").click((function () {
                $("#overlay-animation p").removeClass("active"),
                    $(this).addClass("active"),
                    $(this).hasClass("overlay-animation-fade") ? ($("#overlay").addClass("edit"),
                        $("#overlay").addClass("fade-In"),
                        $("#overlay").removeClass("slide-from-bottom"),
                        setTimeout((function () {
                            $("#overlay").removeClass("edit")
                        }
                        ), 10)) : ($("#overlay").addClass("edit"),
                            $("#overlay").removeClass("fade-In"),
                            $("#overlay").addClass("slide-from-bottom"),
                            setTimeout((function () {
                                $("#overlay").removeClass("edit")
                            }
                            ), 10))
            }
            )),
            $("#overlay-content-animation p").click((function () {
                $("#overlay-content-animation p").removeClass("active"),
                    $(this).addClass("active"),
                    $(this).hasClass("overlay-content-animation-fade") ? ($("#overlay > .overlay").addClass("edit"),
                        $("#overlay > .overlay").addClass("fade-In"),
                        $("#overlay > .overlay").removeClass("slide-from-bottom"),
                        setTimeout((function () {
                            $("#overlay > .overlay").removeClass("edit")
                        }
                        ), 10)) : ($("#overlay > .overlay").addClass("edit"),
                            $("#overlay > .overlay").removeClass("fade-In"),
                            $("#overlay > .overlay").addClass("slide-from-bottom"),
                            setTimeout((function () {
                                $("#overlay > .overlay").removeClass("edit")
                            }
                            ), 10))
            }
            )),
            $(".options-panel .gravity-remove-button").click((function () {
                $("#canvas canvas").length && ($("html, body").animate({
                    scrollTop: "0"
                }),
                    $("#canvas canvas").remove(),
                    $(".options-panel .gravity-remove-button,.options-panel .pei").remove())
            }
            )),
            ("waves" === option_hero_background_mode || "sphere" === option_hero_background_mode || "mesh" === option_hero_background_mode || "space" === option_hero_background_mode || "abstract" === option_hero_background_mode || $("#hero").hasClass("half-height")) && $(".options-panel .gravity-remove-button,.options-panel .pei").remove()
    }
    )),
    void 0 !== getUrlParameter("bg"))
    var option_hero_background_mode = getUrlParameter("bg");
if ($(document).ready((function () {
    "use strict";
    !function (e, o, a, t) {
        var s, n = $(e), r = $(e + ">" + o), i = 0, l = !1, c = $(".go-up"), d = $(".go-down"), v = $(a), m = $(t), u = r.length, f = 0;
        function p() {
            if (f == u || !0 === blockProcess)
                return !1;
            blockProcess = !0,
                n.addClass("movement-in-progress"),
                0 === f && (prevent_class_removal = !1,
                    $(".hero .container-mid").addClass("block-overflow"),
                    m.children().css("transition", "all 1000ms 500ms"),
                    v.addClass("overlay-active"),
                    v.removeClass("show"),
                    v.find("div.controls").removeClass("show"),
                    $("#cycle").cycle("pause"),
                    setTimeout((function () {
                        n.addClass("open")
                    }
                    ), 200)),
                0 == l ? f += 1 : (f = i,
                    l = !1),
                r.removeClass("active"),
                s = r.eq(f - 1),
                $(".social-icons li a").tooltip("hide"),
                setTimeout((function () {
                    s.addClass("active"),
                        h(),
                        setTimeout((function () {
                            c.addClass("active"),
                                setTimeout((function () {
                                    blockProcess = !1,
                                        n.removeClass("movement-in-progress")
                                }
                                ), 800)
                        }
                        ), 400)
                }
                ), 1e3)
        }
        function b() {
            if (0 === f || !0 === blockProcess)
                return !1;
            blockProcess = !0,
                n.addClass("movement-in-progress"),
                0 == l ? f -= 1 : (f = i,
                    l = !1),
                r.removeClass("active"),
                s = r.eq(f - 1),
                setTimeout((function () {
                    s.addClass("active"),
                        h(),
                        setTimeout((function () {
                            blockProcess = !1,
                                n.removeClass("movement-in-progress")
                        }
                        ), 800)
                }
                ), 800),
                0 === f && (c.removeClass("active"),
                    setTimeout((function () {
                        prevent_class_removal = !0,
                            m.children().css("transition", "all 800ms 200ms"),
                            v.removeClass("overlay-active"),
                            v.addClass("show"),
                            "youtube" === option_hero_background_mode && setTimeout((function () {
                                v.find("div.controls").addClass("show")
                            }
                            ), 200),
                            setTimeout((function () {
                                1 == prevent_class_removal && $(".hero .container-mid").removeClass("block-overflow")
                            }
                            ), 1300),
                            setTimeout((function () {
                                $("#cycle").cycle("resume")
                            }
                            ), 1400),
                            n.removeClass("open")
                    }
                    ), 800))
        }
        function h() {
            "on" !== option_overlay_bullet_navigation || $(".hero").hasClass("error-404") || ($(".grcs_bullet_nav .nav_dots").removeClass("active"),
                $(".grcs_bullet_nav .nav_dots").eq(f).addClass("active"))
        }
        switch (isMobile.any() && "on" == option_overlay_merge_sections_on_mobile && (jQuery("body").addClass("merge-true"),
            u = 1,
            $(".social_icons li .go-down").parent().remove()),
        "on" !== option_overlay_bullet_navigation || $(".hero").hasClass("error-404") || function () {
            $("body").append('<div class="grcs_bullet_nav"></div>');
            for (var e = 0; e < u + 1; e++)
                $(".grcs_bullet_nav").append('<div class="nav_dots"></div>');
            h(),
                $(".grcs_bullet_nav .nav_dots").click((function () {
                    (i = $(".grcs_bullet_nav .nav_dots").index(this)) != f && (i < f ? (l = !0,
                        b()) : (l = !0,
                            p()))
                }
                ))
        }(),
        d.click((function () {
            p()
        }
        )),
        c.click((function () {
            b()
        }
        )),
        $("html").on("DOMMouseScroll mousewheel", (function (e) {
            (e.originalEvent.wheelDelta || -1 * e.originalEvent.detail) / 120 < 0 && p()
        }
        )),
        $("html").on("DOMMouseScroll mousewheel", (function (e) {
            (e.originalEvent.wheelDelta || -1 * e.originalEvent.detail) / 120 > 0 && b()
        }
        )),
        $(document).keydown((function (e) {
            switch (e.which) {
                case 37:
                case 39:
                    break;
                case 38:
                    b();
                    break;
                case 40:
                    p();
                    break;
                default:
                    return
            }
            e.preventDefault()
        }
        )),
        "white" == option_overlay_skin && $("body").addClass("white"),
        option_overlay_animation) {
            case "fade":
            default:
                n.addClass("fade-In");
                break;
            case "slide":
                n.addClass("slide-from-bottom")
        }
        if ("fade" === option_overlay_content_animation)
            r.addClass("fade-In");
        else
            r.addClass("slide-from-bottom")
    }("#overlay", "section.overlay", "#hero .front-content", "#hero .front-content .container-mid"),
        $(".subscribe-form").submit((function () {
            var e = $(".subscribe-form").serialize();
            return $.ajax({
                type: "POST",
                url: "assets/php/subscribe.php",
                data: e,
                dataType: "json",
                success: function (e) {
                    $(".subscribe-form").removeClass("error").removeClass("error-final"),
                        0 === e.valid ? ($(".subscribe-form").addClass("error"),
                            $(".subscribe-form input").attr("placeholder", e.message),
                            $(".subscribe-form input").val(""),
                            setTimeout((function () {
                                $(".subscribe-form").addClass("error-final")
                            }
                            ), 1500)) : ($(".subscribe-form input,.subscribe-form button").val("").prop("disabled", !0),
                                $(".subscribe-form input").attr("placeholder", e.message),
                                $(".subscribe-form").addClass("success"))
                }
            }),
                !1
        }
        )),
        $("#contact-form").submit((function (e) {
            e.preventDefault();
            var o = $(this).serialize();
            $.ajax({
                type: "POST",
                url: "assets/php/contact.php",
                data: o,
                dataType: "json",
                success: function (e) {
                    $("#contact-form.error input, #contact-form.error textarea").removeClass("active"),
                        setTimeout((function () {
                            "" !== e.nameMessage && ($("#contact-form-name").addClass("active").attr("placeholder", e.nameMessage),
                                $("#contact-form").addClass("error")),
                                "" !== e.emailMessage && ($("#contact-form-email").addClass("active").val("").attr("placeholder", e.emailMessage),
                                    $("#contact-form").addClass("error")),
                                "" !== e.messageMessage && ($("#contact-form-message").addClass("active").attr("placeholder", e.messageMessage),
                                    $("#contact-form").addClass("error"))
                        }
                        ), 50),
                        "" === e.nameMessage && "" === e.emailMessage && "" === e.messageMessage && ($("#contact-form").removeClass("error").addClass("success"),
                            $("#contact-form textarea, #contact-form input").attr("placeholder", ""),
                            $("#contact-form textarea").attr("placeholder", e.succesMessage),
                            $("#contact-form input, #contact-form button, #contact-form textarea").val("").prop("disabled", !0))
                }
            })
        }
        ))
}
)),
    "on" == option_analytics_tracking) {
    var _gaq = _gaq || [];
    function loadtracking() {
        window._gaq.push(["_setAccount", option_analytics_tracking_id]),
            window._gaq.push(["_trackPageview"]),
            function () {
                var e = document.createElement("script");
                e.type = "text/javascript",
                    e.async = !0,
                    e.src = ("https:" == document.location.protocol ? "https://ssl" : "http://www") + ".google-analytics.com/ga.js";
                var o = document.getElementsByTagName("script")[0];
                o.parentNode.insertBefore(e, o)
            }()
    }
    loadtracking()
}
$(document).ready((function () {
    "use strict";
    function t() {
        $(".hero .background-content .bg-overlay").css("z-index", "2");
        var t, e, o, i = $(".hero .level-1").width(), n = $(".hero .level-1").height(), a = 0, r = 0, s = window.innerWidth / 2, h = window.innerHeight / 2;
        function c() {
            var e = $(".hero .level-1").width()
                , i = $(".hero .level-1").height();
            s = e / 2,
                h = i / 2,
                t.aspect = e / i,
                t.updateProjectionMatrix(),
                o.setSize(e, i)
        }
        function l(t) {
            a = t.clientX - s,
                r = t.clientY - h
        }
        function d(t) {
            t.touches.length > 1 && (t.preventDefault(),
                a = t.touches[0].pageX - s,
                r = t.touches[0].pageY - h)
        }
        function u(t) {
            1 === t.touches.length && (t.preventDefault(),
                a = t.touches[0].pageX - s,
                r = t.touches[0].pageY - h)
        }
        !function () {
            var a, r;
            a = document.createElement("div"),
                document.getElementById("canvas").appendChild(a),
                (t = new THREE.PerspectiveCamera(75, i / n, 1, 1e4)).position.z = option_hero_background_sphere_distance,
                e = new THREE.Scene,
                (o = new THREE.CanvasRenderer).setPixelRatio(window.devicePixelRatio),
                o.setSize(i, n),
                a.appendChild(o.domElement),
                o.setClearColor(option_hero_background_sphere_background_color);
            for (var s = 2 * Math.PI, h = new THREE.SpriteCanvasMaterial({
                color: option_hero_background_sphere_dot_color,
                program: function (t) {
                    t.beginPath(),
                        t.arc(0, 0, .5, 0, s, !0),
                        t.fill()
                }
            }), g = 0; g < 1e3; g++)
                (r = new THREE.Sprite(h)).position.x = 2 * Math.random() - 1,
                    r.position.y = 2 * Math.random() - 1,
                    r.position.z = 2 * Math.random() - 1,
                    r.position.normalize(),
                    r.position.multiplyScalar(10 * Math.random() + 450),
                    r.scale.multiplyScalar(2),
                    e.add(r);
            for (g = 0; g < 300; g++) {
                var m = new THREE.Geometry
                    , p = new THREE.Vector3(2 * Math.random() - 1, 2 * Math.random() - 1, 2 * Math.random() - 1);
                p.normalize(),
                    p.multiplyScalar(450),
                    m.vertices.push(p);
                var _ = p.clone();
                _.multiplyScalar(.3 * Math.random() + 1),
                    m.vertices.push(_);
                var v = new THREE.Line(m, new THREE.LineBasicMaterial({
                    color: option_hero_background_sphere_line_color,
                    opacity: Math.random()
                }));
                e.add(v)
            }
            document.addEventListener("mousemove", l, !1),
                document.addEventListener("touchstart", d, !1),
                document.addEventListener("touchmove", u, !1),
                window.addEventListener("resize", c, !1)
        }(),
            function i() {
                requestAnimationFrame(i),
                    g && (t.position.x += .05 * (a - t.position.x),
                        t.position.y += .05 * (200 - r - t.position.y),
                        t.lookAt(e.position),
                        e.rotation.y += option_hero_background_sphere_rotation_speed / 100,
                        o.render(e, t))
            }();
        var g = !0;
        $(document).scroll((function () {
            g = !($(this).scrollTop() > $(window).height())
        }
        ))
    }
    function e() {
        $(".hero .background-content .bg-overlay").css("z-index", "2");
        var t, e, o, i, n, a, r = option_hero_background_waves_dotSpacing, s = option_hero_background_waves_dotAmountX, h = option_hero_background_waves_dotAmountY, c = $(".hero .level-1").width(), l = $(".hero .level-1").height(), d = 0, u = 0, g = 0, m = c / 2, p = l / 2;
        function _() {
            var t = $(".hero .level-1").width()
                , o = $(".hero .level-1").height();
            m = t / 2,
                p = o / 2,
                e.aspect = t / o,
                e.updateProjectionMatrix(),
                i.setSize(t, o)
        }
        function v(t) {
            u = t.clientX - m,
                g = t.clientY - p
        }
        function f(t) {
            t.touches.length > 1 && (t.preventDefault(),
                u = t.touches[0].pageX - m,
                g = t.touches[0].pageY - p)
        }
        function y(t) {
            1 === t.touches.length && (t.preventDefault(),
                u = t.touches[0].pageX - m,
                g = t.touches[0].pageY - p)
        }
        !function () {
            t = document.createElement("div"),
                document.getElementById("canvas").appendChild(t),
                (e = new THREE.PerspectiveCamera(75, c / l, 1, 1e4)).position.z = option_hero_background_waves_distance,
                o = new THREE.Scene,
                n = new Array;
            for (var d = 2 * Math.PI, u = new THREE.SpriteCanvasMaterial({
                color: option_hero_background_waves_dot_color,
                program: function (t) {
                    t.beginPath(),
                        t.arc(0, 0, .5, 0, d, !0),
                        t.fill()
                }
            }), g = 0, m = 0; m < s; m++)
                for (var p = 0; p < h; p++)
                    (a = n[g++] = new THREE.Sprite(u)).position.x = m * r - s * r / 2,
                        a.position.z = p * r - h * r / 2,
                        o.add(a);
            (i = new THREE.CanvasRenderer).setPixelRatio(window.devicePixelRatio),
                i.setSize(c, l),
                t.appendChild(i.domElement),
                i.setClearColor(option_hero_background_waves_background_color),
                document.addEventListener("mousemove", v, !1),
                document.addEventListener("touchstart", f, !1),
                document.addEventListener("touchmove", y, !1),
                window.addEventListener("resize", _, !1)
        }(),
            function t() {
                requestAnimationFrame(t),
                    function () {
                        if (b) {
                            e.position.x += .05 * (u - e.position.x),
                                e.position.y += .05 * (-g - e.position.y),
                                e.lookAt(o.position);
                            for (var t = 0, r = 0; r < s; r++)
                                for (var c = 0; c < h; c++)
                                    (a = n[t++]).position.y = 50 * Math.sin(.3 * (r + d)) + 50 * Math.sin(.5 * (c + d)),
                                        a.scale.x = a.scale.y = 4 * (Math.sin(.3 * (r + d)) + 1) + 4 * (Math.sin(.5 * (c + d)) + 1);
                            i.render(o, e),
                                d += .1
                        }
                    }()
            }();
        var b = !0;
        $(document).scroll((function () {
            b = !($(this).scrollTop() > $(window).height())
        }
        ))
    }
    function o() {
        $(".hero .bg-pattern").remove(),
            $(".hero .bg-overlay").remove();
        var t, e, o, i, n, a, r, s = setInterval((function () {
            $(".hero .level-1 #canvas").offset().top <= 0 && ($(".hero .level-1 #canvas").css({
                WebkitTransition: "all .4s",
                transition: "all .4s"
            }),
                $(".hero .level-1 #canvas").css("background", option_hero_background_abstract_bg_color),
                clearInterval(s))
        }
        ), 50), h = {
            width: option_hero_background_width / 100,
            height: 1.8,
            depth: 60,
            segments: 9,
            slices: 8,
            xRange: option_hero_background_width_expansion,
            yRange: .1,
            zRange: 1,
            ambient: "#666666",
            diffuse: "#fff",
            speed: option_hero_background_move_speed / 1e4
        }, c = {
            count: 2,
            xyScalar: 1,
            zOffset: 100,
            ambient: "#fff",
            diffuse: "#b3b3b3",
            speed: 2e-4,
            gravity: 500,
            dampening: .95,
            minLimit: 10,
            maxLimit: null,
            minDistance: 20,
            maxDistance: 400,
            autopilot: !0,
            draw: !1,
            bounds: FSS.Vector3.create(),
            step: FSS.Vector3.create(Math.randomInRange(.2, 1), Math.randomInRange(.2, 1), Math.randomInRange(.2, 1))
        }, l = {
            renderer: "canvas"
        }, d = Date.now(), u = FSS.Vector3.create(), g = FSS.Vector3.create(), m = document.getElementById("canvas"), p = document.getElementById("canvas");
        function _() {
            var t, r;
            for (o.remove(i),
                e.clear(),
                n = new FSS.Plane(h.width * e.width, h.height * e.height, h.segments, h.slices),
                a = new FSS.Material(h.ambient, h.diffuse),
                i = new FSS.Mesh(n, a),
                o.add(i),
                t = n.vertices.length - 1; t >= 0; t--)
                (r = n.vertices[t]).anchor = FSS.Vector3.clone(r.position),
                    r.step = FSS.Vector3.create(Math.randomInRange(.2, 1), Math.randomInRange(.2, 1), Math.randomInRange(.2, 1)),
                    r.time = Math.randomInRange(0, Math.PIM2)
        }
        function v(t, o) {
            e.setSize(t, o),
                FSS.Vector3.set(u, e.halfWidth, e.halfHeight),
                _()
        }
        function f() {
            t = Date.now() - d,
                function () {
                    var e, i, a, r, s, l, d, m = h.depth / 2;
                    FSS.Vector3.copy(c.bounds, u),
                        FSS.Vector3.multiplyScalar(c.bounds, c.xyScalar),
                        FSS.Vector3.setZ(g, c.zOffset),
                        c.autopilot && (e = Math.sin(c.step[0] * t * c.speed),
                            i = Math.cos(c.step[1] * t * c.speed),
                            FSS.Vector3.set(g, c.bounds[0] * e, c.bounds[1] * i, c.zOffset));
                    for (r = o.lights.length - 1; r >= 0; r--) {
                        s = o.lights[r],
                            FSS.Vector3.setZ(s.position, c.zOffset);
                        var p = Math.clamp(FSS.Vector3.distanceSquared(s.position, g), c.minDistance, c.maxDistance)
                            , _ = c.gravity * s.mass / p;
                        FSS.Vector3.subtractVectors(s.force, g, s.position),
                            FSS.Vector3.normalise(s.force),
                            FSS.Vector3.multiplyScalar(s.force, _),
                            FSS.Vector3.set(s.acceleration),
                            FSS.Vector3.add(s.acceleration, s.force),
                            FSS.Vector3.add(s.velocity, s.acceleration),
                            FSS.Vector3.multiplyScalar(s.velocity, c.dampening),
                            FSS.Vector3.limit(s.velocity, c.minLimit, c.maxLimit),
                            FSS.Vector3.add(s.position, s.velocity)
                    }
                    for (l = n.vertices.length - 1; l >= 0; l--)
                        d = n.vertices[l],
                            e = Math.sin(d.time + d.step[0] * t * h.speed),
                            i = Math.cos(d.time + d.step[1] * t * h.speed),
                            a = Math.sin(d.time + d.step[2] * t * h.speed),
                            FSS.Vector3.set(d.position, h.xRange * n.segmentWidth * e, h.yRange * n.sliceHeight * i, h.zRange * m * a - m),
                            FSS.Vector3.add(d.position, d.anchor);
                    n.dirty = !0
                }(),
                y(),
                requestAnimationFrame(f)
        }
        function y() {
            var t, i, n, a;
            if (e.render(o),
                c.draw)
                for (t = o.lights.length - 1; t >= 0; t--)
                    i = (a = o.lights[t]).position[0],
                        n = a.position[1],
                        e.context.lineWidth = .5,
                        e.context.beginPath(),
                        e.context.arc(i, n, 10, 0, Math.PIM2),
                        e.context.strokeStyle = a.ambientHex,
                        e.context.stroke(),
                        e.context.beginPath(),
                        e.context.arc(i, n, 4, 0, Math.PIM2),
                        e.context.fillStyle = a.diffuseHex,
                        e.context.fill()
        }
        function b(t) {
            v(m.offsetWidth, m.offsetHeight),
                y()
        }
        if (r = new FSS.CanvasRenderer,
            l.renderer,
            e && p.removeChild(e.element),
            (e = r).setSize(m.offsetWidth, m.offsetHeight),
            p.appendChild(e.element),
            o = new FSS.Scene,
            _(),
            function () {
                var t, i;
                for (t = o.lights.length - 1; t >= 0; t--)
                    i = o.lights[t],
                        o.remove(i);
                for (e.clear(),
                    t = 0; t < c.count; t++)
                    (i = new FSS.Light(c.ambient, c.diffuse)).ambientHex = i.ambient.format(),
                        i.diffuseHex = i.diffuse.format(),
                        o.add(i),
                        i.mass = Math.randomInRange(.5, 1),
                        i.velocity = FSS.Vector3.create(),
                        i.acceleration = FSS.Vector3.create(),
                        i.force = FSS.Vector3.create(),
                        i.ring = document.createElementNS(FSS.SVGNS, "circle"),
                        i.ring.setAttributeNS(null, "stroke", i.ambientHex),
                        i.ring.setAttributeNS(null, "stroke-width", "0.5"),
                        i.ring.setAttributeNS(null, "fill", "none"),
                        i.ring.setAttributeNS(null, "r", "10"),
                        i.core = document.createElementNS(FSS.SVGNS, "circle"),
                        i.core.setAttributeNS(null, "fill", i.diffuseHex),
                        i.core.setAttributeNS(null, "r", "4")
            }(),
            window.addEventListener("resize", b),
            v(m.offsetWidth, m.offsetHeight),
            f(),
            canvas.getContext) {
            var x = canvas.getContext("2d")
                , w = !0;
            canvas.height = screen.height - 60,
                canvas.width = screen.width + 20,
                initialize(),
                initialize();
            setInterval((function () {
                for (var t = 1; t <= 1e3; t++)
                    x.beginPath(),
                        w ? (x.moveTo(0, randomize(canvas.height + 10)),
                            w = !1) : (x.moveTo(randomize(canvas.width + 10), 0),
                                w = !0),
                        x.lineTo(randomize(canvas.width + 50), randomize(canvas.height + 50)),
                        x.lineTo(randomize(canvas.width + 50), randomize(canvas.height + 50)),
                        x.fillStyle = getRndColor(),
                        x.fill()
            }
            ), 5e3)
        }
    }
    function i() {
        "on" === option_hero_gravity_effect && function () {
            function t(t, e) {
                var o = 14e3
                    , i = .2
                    , n = $(".hero .level-1").width()
                    , a = $(".hero .level-1").height()
                    , r = Math.round(a * n / o)
                    , s = $(t)
                    , h = t.getContext("2d")
                    , c = {
                        star: {
                            color: "rgba(255, 255, 255, .65)",
                            width: 1
                        },
                        line: {
                            color: "rgba(255, 255, 255, .65)",
                            width: .2
                        },
                        position: {
                            x: 0,
                            y: 0
                        },
                        width: n,
                        height: a,
                        velocity: i,
                        length: r,
                        distance: 120,
                        radius: 200,
                        stars: []
                    }
                    , l = $.extend(!0, {}, c, e);
                function d() {
                    this.x = Math.random() * t.width,
                        this.y = Math.random() * t.height,
                        this.vx = l.velocity - .5 * Math.random(),
                        this.vy = l.velocity - .5 * Math.random(),
                        this.radius = Math.random() * l.star.width
                }
                d.prototype = {
                    create: function () {
                        h.beginPath(),
                            h.arc(this.x, this.y, this.radius, 0, 2 * Math.PI, !1),
                            h.fill()
                    },
                    animate: function () {
                        var e;
                        for (e = 0; e < l.length; e++) {
                            var o = l.stars[e];
                            o.y < 0 || o.y > t.height ? (o.vx = o.vx,
                                o.vy = -o.vy) : (o.x < 0 || o.x > t.width) && (o.vx = -o.vx,
                                    o.vy = o.vy),
                                o.x += o.vx,
                                o.y += o.vy
                        }
                    },
                    line: function () {
                        var t, e, o, i, n = l.length;
                        for (o = 0; o < n; o++)
                            for (i = 0; i < n; i++)
                                t = l.stars[o],
                                    e = l.stars[i],
                                    t.x - e.x < l.distance && t.y - e.y < l.distance && t.x - e.x > -l.distance && t.y - e.y > -l.distance && t.x - l.position.x < l.radius && t.y - l.position.y < l.radius && t.x - l.position.x > -l.radius && t.y - l.position.y > -l.radius && (h.beginPath(),
                                        h.moveTo(t.x, t.y),
                                        h.lineTo(e.x, e.y),
                                        h.stroke(),
                                        h.closePath())
                    }
                },
                    this.createStars = function () {
                        var e, o, i = l.length;
                        for (h.clearRect(0, 0, t.width, t.height),
                            o = 0; o < i; o++)
                            l.stars.push(new d),
                                (e = l.stars[o]).create();
                        e.line(),
                            e.animate(),
                            l.stars.splice(i, i)
                    }
                    ,
                    this.setCanvas = function () {
                        t.width = l.width,
                            t.height = l.height,
                            h.fillStyle = l.star.color,
                            h.strokeStyle = l.line.color,
                            h.lineWidth = l.line.width,
                            e && e.hasOwnProperty("position") || (l.position = {
                                x: .5 * t.width,
                                y: .5 * t.height
                            })
                    }
                    ,
                    this.loop = function (t) {
                        t(),
                            window.requestAnimationFrame(function () {
                                this.loop(t)
                            }
                                .bind(this))
                    }
                    ,
                    this.bind = function () {
                        $(window).on("mousemove", (function (t) {
                            l.position.x = t.pageX - s.offset().left,
                                l.position.y = t.pageY - s.offset().top
                        }
                        ))
                    }
                    ,
                    this.init = function () {
                        this.setCanvas(),
                            this.loop(this.createStars),
                            this.bind()
                    }
            }
            $.fn.constellation = function (e) {
                return this.each((function () {
                    new t(this, e).init()
                }
                ))
            }
                ,
                $("#canvas canvas").constellation({});
            var e = (o = {},
                function (t, e, i) {
                    i || (i = "Don't call this twice without a uniqueId"),
                        o[i] && clearTimeout(o[i]),
                        o[i] = setTimeout(t, e)
                }
            );
            var o;
            $(window).resize((function () {
                e((function () {
                    $("#canvas canvas").constellation({})
                }
                ), 500, "some unique string")
            }
            ))
        }()
    }
    function n(t, e) {
        var o = document.getElementsByTagName("head")[0]
            , i = document.createElement("script");
        i.type = "text/javascript",
            i.src = t,
            i.onreadystatechange = e,
            i.onload = e,
            o.appendChild(i)
    }
    switch (option_hero_background_mode) {
        case "image":
            $(".bg-image").vegas({
                slides: option_hero_background_image_path,
                delay: 6e3,
                transitionDuration: 800,
                timer: !1
            }),
                i();
            break;
        case "slider":
            $(".bg-image").vegas({
                slides: option_hero_background_slider_path,
                transition: option_hero_background_slider_transition,
                delay: option_hero_background_slider_delay,
                transitionDuration: option_hero_background_slider_transitionDuration,
                firstTransitionDuration: 1,
                timer: !1,
                walk: function (t, e) {
                    $("#cycle").cycle("next")
                }
            }),
                i();
            break;
        case "kenburns":
            $(".bg-image").vegas({
                slides: option_hero_background_kenburns_path,
                transition: option_hero_background_kenburns_transition,
                delay: option_hero_background_kenburns_delay,
                transitionDuration: option_hero_background_kenburns_transitionDuration,
                firstTransitionDuration: 1,
                timer: !1,
                animation: "kenburns",
                walk: function (t, e) {
                    $("#cycle").cycle("next")
                }
            }),
                i();
            break;
        case "youtube":
            !function () {
                "on" === option_hero_background_youtube_controls && $(".hero .front-content").append('<div class="controls"><i class="volume-button fa-solid fa-volume-high"></i></div>');
                let t = "on" === option_hero_background_youtube_mute
                    , e = "off" !== option_hero_background_youtube_loop
                    , o = Number(option_hero_background_youtube_startPoint || 0)
                    , i = Number(option_hero_background_youtube_endPoint || 0)
                    , n = option_hero_background_youtube_url.replace(/.*v=/, "").trim();
                t && $(".volume-button").removeClass("fa-volume-high").addClass("fa-volume-xmark"),
                    $(".hero .bg-video").append('<div id="bg-youtube"></div>');
                let a, r = document.createElement("script");
                function s() {
                    const t = document.querySelector(".hero .bg-video iframe");
                    if (!t)
                        return;
                    const e = window.innerWidth
                        , o = window.innerHeight
                        , i = 16 / 9;
                    e / o > i ? (t.style.width = 1.2 * e + "px",
                        t.style.height = 1.2 * e / i + "px") : (t.style.height = 1.2 * o + "px",
                            t.style.width = 1.2 * o * i + "px")
                }
                r.src = "https://www.youtube.com/iframe_api",
                    document.head.appendChild(r),
                    window.onYouTubeIframeAPIReady = function () {
                        a = new YT.Player("bg-youtube", {
                            videoId: n,
                            playerVars: {
                                autoplay: 1,
                                controls: 0,
                                disablekb: 1,
                                fs: 0,
                                modestbranding: 1,
                                rel: 0,
                                iv_load_policy: 3,
                                playsinline: 1,
                                start: o,
                                end: i > o ? i : void 0,
                                mute: t ? 1 : 0
                            },
                            events: {
                                onReady: function (t) {
                                    t.target.playVideo(),
                                        $(".hero .controls").addClass("show")
                                },
                                onStateChange: function (t) {
                                    e && i > 0 && t.data === YT.PlayerState.ENDED && (a.seekTo(o),
                                        a.playVideo())
                                }
                            }
                        })
                    }
                    ,
                    $(".volume-button").click((function () {
                        a.isMuted() ? (a.unMute(),
                            $(".volume-button").removeClass("fa-volume-xmark").addClass("fa-volume-high")) : (a.mute(),
                                $(".volume-button").removeClass("fa-volume-high").addClass("fa-volume-xmark"))
                    }
                    )),
                    window.addEventListener("resize", s),
                    window.addEventListener("load", s)
            }(),
                i();
            break;
        case "color":
            $(".hero .level-2").css("background", option_hero_background_color_custom_color),
                $(".hero .level-2").children().remove(),
                $(".hero .bg-color").css("opacity", "1"),
                $(".hero .bg-pattern").remove(),
                $(".hero .bg-overlay").remove(),
                i();
            break;
        case "gradient":
            r = option_hero_background_gradient_colorArray,
                s = 0,
                h = $(".bg-color"),
                c = [0, 1, 2, 3],
                l = option_hero_background_gradient_stransitionSpeed / 1e4,
                setInterval((function () {
                    var t = r[c[0]]
                        , e = r[c[1]]
                        , o = r[c[2]]
                        , i = r[c[3]]
                        , n = 1 - s
                        , a = "rgb(" + Math.round(n * t[0] + s * e[0]) + "," + Math.round(n * t[1] + s * e[1]) + "," + Math.round(n * t[2] + s * e[2]) + ")"
                        , d = "rgb(" + Math.round(n * o[0] + s * i[0]) + "," + Math.round(n * o[1] + s * i[1]) + "," + Math.round(n * o[2] + s * i[2]) + ")";
                    h.css({
                        background: "-webkit-gradient(linear, left top, right top, from(" + a + "), to(" + d + "))"
                    }).css({
                        background: "-moz-linear-gradient(left, " + a + " 0%, " + d + " 100%)"
                    }),
                        (s += l) >= 1 && (s %= 1,
                            c[0] = c[1],
                            c[2] = c[3],
                            c[1] = (c[1] + Math.floor(1 + Math.random() * (r.length - 1))) % r.length,
                            c[3] = (c[3] + Math.floor(1 + Math.random() * (r.length - 1))) % r.length)
                }
                ), 1),
                $(".hero .bg-color").css("opacity", "1"),
                $(".hero .bg-pattern").remove(),
                $(".hero .bg-overlay").remove(),
                i();
            break;
        case "sphere":
            n("assets/js/plugins/three.min.js", (function () {
                t()
            }
            ));
            break;
        case "waves":
            n("assets/js/plugins/three.min.js", (function () {
                e()
            }
            ));
            break;
        case "mesh":
            !function () {
                var t, e, o, i, n, a, r, s, h, c, l, d, u, g, m;
                function p(t) {
                    this.x = t.x,
                        this.y = t.y,
                        this.xBase = this.x,
                        this.yBase = this.y,
                        this.offset = _(0, 1e3),
                        this.duration = _(20, 60),
                        this.range = _(5, 5),
                        this.dir = _(0, 1) > .5 ? 1 : -1,
                        this.rad = _(2, 4)
                }
                function _(t, e) {
                    return Math.random() * (e - t) + t
                }
                function v() {
                    o = $(".hero .level-1").width(),
                        i = $(".hero .level-1").height(),
                        t.width = o,
                        t.height = i,
                        c.x = o / 2,
                        c.y = i / 2,
                        l = !1,
                        d = 0,
                        u = 0,
                        g.length = 0,
                        m = 0,
                        function () {
                            for (var t = -n / 2; t < o + n; t += n) {
                                d++;
                                for (var e = -n / 2; e < i + n; e += n)
                                    t == -n / 2 && u++,
                                        g.push(new p({
                                            x: ~~(t + _(-a, a)),
                                            y: ~~(e + _(-a, a))
                                        }))
                            }
                        }(),
                        e.strokeStyle = option_hero_background_mesh_color,
                        e.lineWidth = 2
                }
                function f() {
                    requestAnimationFrame(f),
                        l || (c.x = o / 2 + 90 * Math.cos(m / 40),
                            c.y = i / 2 + 90 * Math.sin(m / 40)),
                        g.forEach((function (t) {
                            t.step()
                        }
                        )),
                        m++,
                        function () {
                            e.clearRect(0, 0, o, i),
                                e.beginPath();
                            for (var t = 0; t < d; t++)
                                for (var n = 0; n < u; n++)
                                    r = g[t * u + n],
                                        s = t === d - 1 ? null : g[(t + 1) * u + n],
                                        h = n === u - 1 ? null : g[t * u + n + 1],
                                        s && (e.moveTo(r.x, r.y),
                                            e.lineTo(s.x, s.y)),
                                        h && (e.moveTo(r.x, r.y),
                                            e.lineTo(h.x, h.y));
                            e.stroke(),
                                e.fillStyle = "#000",
                                g.forEach((function (t) {
                                    e.save(),
                                        e.beginPath(),
                                        e.translate(t.x, t.y),
                                        e.rotate(Math.PI / 4),
                                        e.rect(0, 0, 0, 0),
                                        e.fill(),
                                        e.stroke(),
                                        e.restore()
                                }
                                ));
                            var a = e.createRadialGradient(c.x, c.y, 0, c.x, c.y, option_hero_background_mesh_spotlight_size);
                            a.addColorStop(0, "hsla(0, 0%, 0%, 0)"),
                                a.addColorStop(1, "hsla(0, 0%, 0%, 0.93)"),
                                e.fillStyle = a,
                                e.fillRect(0, 0, o, i)
                        }()
                }
                p.prototype.step = function () {
                    this.x = this.xBase + this.dir * Math.sin((m + this.offset) / this.duration) * this.range,
                        this.y = this.yBase + this.dir * Math.cos((m + this.offset) / this.duration) * this.range;
                    var t, e, o, i, n = (e = c,
                        o = (t = this).x - e.x,
                        i = t.y - e.y,
                        Math.atan2(i, o));
                    this.x = this.x + 100 * Math.cos(n),
                        this.y = this.y + 100 * Math.sin(n)
                }
                    ,
                    window.addEventListener("resize", v),
                    window.addEventListener("mousemove", (function (t) {
                        l = !0,
                            c.x = t.pageX,
                            c.y = t.pageY
                    }
                    )),
                    t = document.createElement("canvas"),
                    e = t.getContext("2d"),
                    c = {
                        x: 0,
                        y: 0
                    },
                    g = [],
                    a = .25 * (n = 180),
                    document.getElementById("canvas").appendChild(t),
                    v(),
                    f(),
                    $(".hero .background-content #canvas canvas").css("background-color", option_hero_background_mesh_background_color)
            }();
            break;
        case "space":
            !function (t, e, o, i) {
                var n, a, r, s = function (e, o) {
                    this.el = e,
                        this.$el = t(e),
                        this.options = o,
                        r = this
                }, h = !1, c = !1;
                !function () {
                    for (var t = 0, o = ["ms", "moz", "webkit", "o"], i = 0; i < o.length && !e.requestAnimationFrame; ++i)
                        e.requestAnimationFrame = e[o[i] + "RequestAnimationFrame"],
                            e.cancelAnimationFrame = e[o[i] + "CancelAnimationFrame"] || e[o[i] + "CancelRequestAnimationFrame"];
                    e.requestAnimationFrame || (e.requestAnimationFrame = function (o, i) {
                        var n = (new Date).getTime()
                            , a = Math.max(0, 16 - (n - t))
                            , r = e.setTimeout((function () {
                                o(n + a)
                            }
                            ), a);
                        return t = n + a,
                            r
                    }
                    ),
                        e.cancelAnimationFrame || (e.cancelAnimationFrame = function (t) {
                            clearTimeout(t)
                        }
                        )
                }(),
                    s.prototype = {
                        defaults: {
                            starColor: option_hero_background_star_star_color,
                            bgColor: option_hero_background_star_background_color,
                            mouseMove: !0,
                            mouseColor: "rgba(0,0,0,0.2)",
                            mouseSpeed: 15,
                            speed: option_hero_background_space_star_speed,
                            quantity: option_hero_background_space_star_amount,
                            ratio: option_hero_background_space_star_amount / 2,
                            divclass: "starfield"
                        },
                        resizer: function () {
                            var t = this.star
                                , e = this.context.canvas.width
                                , o = this.context.canvas.height;
                            this.w = this.$el.width(),
                                this.h = this.$el.height(),
                                this.x = Math.round(this.w / 2),
                                this.y = Math.round(this.h / 2);
                            var i = this.w / e
                                , n = this.h / o;
                            this.context.canvas.width = this.w,
                                this.context.canvas.height = this.h;
                            for (var a = 0; a < this.n; a++)
                                this.star[a][0] = t[a][0] * i,
                                    this.star[a][1] = t[a][1] * n,
                                    this.star[a][3] = this.x + this.star[a][0] / this.star[a][2] * this.star_ratio,
                                    this.star[a][4] = this.y + this.star[a][1] / this.star[a][2] * this.star_ratio;
                            r.context.fillStyle = r.settings.bgColor,
                                this.context.strokeStyle = this.settings.starColor
                        },
                        init: function () {
                            this.settings = t.extend({}, this.defaults, this.options);
                            var i = o.location.href;
                            this.n = parseInt(-1 != i.indexOf("n=") ? i.substring(i.indexOf("n=") + 2, -1 != i.substring(i.indexOf("n=") + 2, i.length).indexOf("&") ? i.indexOf("n=") + 2 + i.substring(i.indexOf("n=") + 2, i.length).indexOf("&") : i.length) : this.settings.quantity),
                                this.flag = !0,
                                this.test = !0,
                                this.w = 0,
                                this.h = 0,
                                this.x = 0,
                                this.y = 0,
                                this.z = 0,
                                this.star_color_ratio = 0,
                                this.star_x_save = 0,
                                this.star_y_save = 0,
                                this.star_ratio = this.settings.ratio,
                                this.star_speed = this.settings.speed,
                                this.star_speed_save = 0,
                                this.star = new Array(this.n),
                                this.color = this.settings.starColor,
                                this.opacity = .1,
                                this.cursor_x = 0,
                                this.cursor_y = 0,
                                this.mouse_x = 0,
                                this.mouse_y = 0,
                                this.canvas_x = 0,
                                this.canvas_y = 0,
                                this.canvas_w = 0,
                                this.canvas_h = 0,
                                this.fps = this.settings.fps,
                                this.desktop = !navigator.userAgent.match(/(iPhone|iPod|iPad|Android|BlackBerry|BB10|IEMobile)/),
                                this.orientationSupport = void 0 !== e.DeviceOrientationEvent,
                                this.portrait = null,
                                r.w = r.$el.width(),
                                r.h = r.$el.height(),
                                r.initW = r.w,
                                r.initH = r.h,
                                r.portrait = r.w < r.h,
                                r.wrapper = t("<canvas />").addClass(r.settings.divclass),
                                r.wrapper.appendTo(r.el),
                                r.starz = t("canvas", r.el),
                                r.starz[0].getContext && (r.context = r.starz[0].getContext("2d"),
                                    c = !0),
                                r.context.canvas.width = r.w,
                                r.context.canvas.height = r.h,
                                function () {
                                    if (c) {
                                        r.x = Math.round(r.w / 2),
                                            r.y = Math.round(r.h / 2),
                                            r.z = (r.w + r.h) / 2,
                                            r.star_color_ratio = 1 / r.z,
                                            r.cursor_x = r.x,
                                            r.cursor_y = r.y;
                                        for (var t = 0; t < r.n; t++)
                                            r.star[t] = new Array(5),
                                                r.star[t][0] = Math.random() * r.w * 2 - 2 * r.x,
                                                r.star[t][1] = Math.random() * r.h * 2 - 2 * r.y,
                                                r.star[t][2] = Math.round(Math.random() * r.z),
                                                r.star[t][3] = 0,
                                                r.star[t][4] = 0;
                                        r.context.fillStyle = r.settings.bgColor,
                                            r.context.strokeStyle = r.settings.starColor
                                    }
                                }(),
                                h = !0
                        },
                        anim: function () {
                            this.mouse_x = this.cursor_x - this.x,
                                this.mouse_y = this.cursor_y - this.y,
                                this.context.fillRect(0, 0, this.w, this.h);
                            for (var t = 0; t < this.n; t++)
                                this.test = !0,
                                    this.star_x_save = this.star[t][3],
                                    this.star_y_save = this.star[t][4],
                                    this.star[t][0] += this.mouse_x >> 4,
                                    this.star[t][0] > this.x << 1 && (this.star[t][0] -= this.w << 1,
                                        this.test = !1),
                                    this.star[t][0] < -this.x << 1 && (this.star[t][0] += this.w << 1,
                                        this.test = !1),
                                    this.star[t][1] += this.mouse_y >> 4,
                                    this.star[t][1] > this.y << 1 && (this.star[t][1] -= this.h << 1,
                                        this.test = !1),
                                    this.star[t][1] < -this.y << 1 && (this.star[t][1] += this.h << 1,
                                        this.test = !1),
                                    this.star[t][2] -= this.star_speed,
                                    this.star[t][2] > this.z && (this.star[t][2] -= this.z,
                                        this.test = !1),
                                    this.star[t][2] < 0 && (this.star[t][2] += this.z,
                                        this.test = !1),
                                    this.star[t][3] = this.x + this.star[t][0] / this.star[t][2] * this.star_ratio,
                                    this.star[t][4] = this.y + this.star[t][1] / this.star[t][2] * this.star_ratio,
                                    this.star_x_save > 0 && this.star_x_save < this.w && this.star_y_save > 0 && this.star_y_save < this.h && this.test && (this.context.lineWidth = 2 * (1 - this.star_color_ratio * this.star[t][2]),
                                        this.context.beginPath(),
                                        this.context.moveTo(this.star_x_save, this.star_y_save),
                                        this.context.lineTo(this.star[t][3], this.star[t][4]),
                                        this.context.stroke(),
                                        this.context.closePath())
                        },
                        loop: function () {
                            this.anim(),
                                a = e.requestAnimationFrame((function () {
                                    r.loop()
                                }
                                ))
                        },
                        move: function () {
                            var t = o.documentElement;
                            this.orientationSupport && !this.desktop ? e.addEventListener("deviceorientation", (function (t) {
                                if (null !== t.beta && null !== t.gamma) {
                                    var e = t.gamma
                                        , o = t.beta;
                                    r.portrait || (e = -1 * t.beta,
                                        o = t.gamma),
                                        r.cursor_x = r.w / 2 + 5 * e,
                                        r.cursor_y = r.h / 2 + 5 * o
                                }
                            }
                            ), !1) : e.addEventListener("mousemove", (function (e) {
                                r.cursor_x = e.pageX || e.clientX + t.scrollLeft - t.clientLeft,
                                    r.cursor_y = e.pageY || e.clientY + t.scrollTop - t.clientTop
                            }
                            ), !1)
                        },
                        stop: function () {
                            e.cancelAnimationFrame(a),
                                n = !1
                        },
                        start: function () {
                            return h || (h = !0,
                                this.init()),
                                n || (n = !0,
                                    this.loop()),
                                e.addEventListener("resize", (function () {
                                    r.resizer()
                                }
                                ), !1),
                                e.addEventListener("orientationchange", (function () {
                                    r.resizer()
                                }
                                ), !1),
                                this.settings.mouseMove && this.move(),
                                this
                        }
                    },
                    s.defaults = s.prototype.defaults,
                    t.fn.starfield = function (t) {
                        return this.each((function () {
                            new s(this, t).start()
                        }
                        ))
                    }
                    ,
                    e.Starfield = s
            }(jQuery, window, document),
                $("#canvas").starfield();
            break;
        case "abstract":
            n("assets/js/plugins/fss.min.js", (function () {
                o()
            }
            ));
            break;
        case "glitch":
            a = "background-image: url('" + option_hero_background_glitch_image + "')",
                $(".hero .level-2 .bg-image").append('<div class="glitch-img" style="' + a + '"></div>'),
                $(".glitch-img").mgGlitch({
                    destroy: !1,
                    glitch: !0,
                    scale: !0,
                    blend: !0,
                    blendModeType: "hue",
                    glitch1TimeMin: 600,
                    glitch1TimeMax: 900,
                    glitch2TimeMin: 10,
                    glitch2TimeMax: 115,
                    zIndexStart: 8
                }),
                i();
            break;
        case "custom":
            customBackground(),
                i();
            break;
        default:
            alert("Error! No background is set or something went wrong"),
                console.log("Error! No background is set or something went wrong")
    }
    var a, r, s, h, c, l;
    if ("on" == option_hero_parallax_hover_effect) {
        var d = $(".hero").parallax({
            scalarX: 24,
            scalarY: 15,
            frictionX: .1,
            frictionY: .1
        });
        $(".hero").hover((function () {
            d.parallax("enable")
        }
        ), (function () {
            d.parallax("disable")
        }
        ))
    }
    var u = 800
        , g = 6e3;
    "slider" === option_hero_background_mode && (u = option_hero_background_slider_transitionDuration,
        g = option_hero_background_slider_delay),
        "kenburns" === option_hero_background_mode && (u = option_hero_background_kenburns_transitionDuration,
            g = option_hero_background_kenburns_delay),
        $("#cycle").cycle({
            fx: "scrollVert",
            timeout: g,
            delay: 0,
            autoHeight: "container",
            speed: u,
            slides: ".slide",
            log: !1
        })
}
));

