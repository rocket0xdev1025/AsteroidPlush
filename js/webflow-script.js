(() => {
  var e = {
      7199: function (e) {
        "use strict";
        var t = window.jQuery,
          n = {},
          i = [],
          a = ".w-ix",
          r = {
            reset: function (e, t) {
              t.__wf_intro = null;
            },
            intro: function (e, i) {
              i.__wf_intro ||
                ((i.__wf_intro = !0), t(i).triggerHandler(n.types.INTRO));
            },
            outro: function (e, i) {
              i.__wf_intro &&
                ((i.__wf_intro = null), t(i).triggerHandler(n.types.OUTRO));
            },
          };
        (n.triggers = {}),
          (n.types = { INTRO: "w-ix-intro" + a, OUTRO: "w-ix-outro" + a }),
          (n.init = function () {
            for (var e = i.length, a = 0; a < e; a++) {
              var o = i[a];
              o[0](0, o[1]);
            }
            (i = []), t.extend(n.triggers, r);
          }),
          (n.async = function () {
            for (var e in r) {
              var t = r[e];
              r.hasOwnProperty(e) &&
                (n.triggers[e] = function (e, n) {
                  i.push([t, n]);
                });
            }
          }),
          n.async(),
          (e.exports = n);
      },
      5134: function (e, t, n) {
        "use strict";
        var i = n(7199);
        function a(e, t, n) {
          var i = document.createEvent("CustomEvent");
          i.initCustomEvent(t, !0, !0, n || null), e.dispatchEvent(i);
        }
        var r = window.jQuery,
          o = {},
          u = ".w-ix";
        (o.triggers = {}),
          (o.types = { INTRO: "w-ix-intro" + u, OUTRO: "w-ix-outro" + u }),
          r.extend(o.triggers, {
            reset: function (e, t) {
              i.triggers.reset(e, t);
            },
            intro: function (e, t) {
              i.triggers.intro(e, t), a(t, "COMPONENT_ACTIVE");
            },
            outro: function (e, t) {
              i.triggers.outro(e, t), a(t, "COMPONENT_INACTIVE");
            },
          }),
          (o.dispatchCustomEvent = a),
          (e.exports = o);
      },
      941: function (e, t, n) {
        "use strict";
        var i = n(3949),
          a = n(6011);
        a.setEnv(i.env),
          i.define(
            "ix2",
            (e.exports = function () {
              return a;
            })
          );
      },
      3946: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i = {
          actionListPlaybackChanged: function () {
            return Y;
          },
          animationFrameChanged: function () {
            return x;
          },
          clearRequested: function () {
            return D;
          },
          elementStateChanged: function () {
            return W;
          },
          eventListenerAdded: function () {
            return U;
          },
          eventStateChanged: function () {
            return w;
          },
          instanceAdded: function () {
            return k;
          },
          instanceRemoved: function () {
            return B;
          },
          instanceStarted: function () {
            return j;
          },
          mediaQueriesDefined: function () {
            return z;
          },
          parameterChanged: function () {
            return X;
          },
          playbackRequested: function () {
            return F;
          },
          previewRequested: function () {
            return P;
          },
          rawDataImported: function () {
            return h;
          },
          sessionInitialized: function () {
            return L;
          },
          sessionStarted: function () {
            return v;
          },
          sessionStopped: function () {
            return M;
          },
          stopRequested: function () {
            return V;
          },
          testFrameRendered: function () {
            return G;
          },
          viewportWidthChanged: function () {
            return H;
          },
        };
        for (var a in i)
          Object.defineProperty(t, a, { enumerable: !0, get: i[a] });
        let r = n(7087),
          o = n(9468),
          {
            IX2_RAW_DATA_IMPORTED: u,
            IX2_SESSION_INITIALIZED: c,
            IX2_SESSION_STARTED: l,
            IX2_SESSION_STOPPED: s,
            IX2_PREVIEW_REQUESTED: d,
            IX2_PLAYBACK_REQUESTED: f,
            IX2_STOP_REQUESTED: E,
            IX2_CLEAR_REQUESTED: p,
            IX2_EVENT_LISTENER_ADDED: g,
            IX2_TEST_FRAME_RENDERED: I,
            IX2_EVENT_STATE_CHANGED: T,
            IX2_ANIMATION_FRAME_CHANGED: y,
            IX2_PARAMETER_CHANGED: O,
            IX2_INSTANCE_ADDED: _,
            IX2_INSTANCE_STARTED: b,
            IX2_INSTANCE_REMOVED: m,
            IX2_ELEMENT_STATE_CHANGED: R,
            IX2_ACTION_LIST_PLAYBACK_CHANGED: A,
            IX2_VIEWPORT_WIDTH_CHANGED: N,
            IX2_MEDIA_QUERIES_DEFINED: S,
          } = r.IX2EngineActionTypes,
          { reifyState: C } = o.IX2VanillaUtils,
          h = (e) => ({ type: u, payload: { ...C(e) } }),
          L = ({ hasBoundaryNodes: e, reducedMotion: t }) => ({
            type: c,
            payload: { hasBoundaryNodes: e, reducedMotion: t },
          }),
          v = () => ({ type: l }),
          M = () => ({ type: s }),
          P = ({ rawData: e, defer: t }) => ({
            type: d,
            payload: { defer: t, rawData: e },
          }),
          F = ({
            actionTypeId: e = r.ActionTypeConsts.GENERAL_START_ACTION,
            actionListId: t,
            actionItemId: n,
            eventId: i,
            allowEvents: a,
            immediate: o,
            testManual: u,
            verbose: c,
            rawData: l,
          }) => ({
            type: f,
            payload: {
              actionTypeId: e,
              actionListId: t,
              actionItemId: n,
              testManual: u,
              eventId: i,
              allowEvents: a,
              immediate: o,
              verbose: c,
              rawData: l,
            },
          }),
          V = (e) => ({ type: E, payload: { actionListId: e } }),
          D = () => ({ type: p }),
          U = (e, t) => ({
            type: g,
            payload: { target: e, listenerParams: t },
          }),
          G = (e = 1) => ({ type: I, payload: { step: e } }),
          w = (e, t) => ({ type: T, payload: { stateKey: e, newState: t } }),
          x = (e, t) => ({ type: y, payload: { now: e, parameters: t } }),
          X = (e, t) => ({ type: O, payload: { key: e, value: t } }),
          k = (e) => ({ type: _, payload: { ...e } }),
          j = (e, t) => ({ type: b, payload: { instanceId: e, time: t } }),
          B = (e) => ({ type: m, payload: { instanceId: e } }),
          W = (e, t, n, i) => ({
            type: R,
            payload: {
              elementId: e,
              actionTypeId: t,
              current: n,
              actionItem: i,
            },
          }),
          Y = ({ actionListId: e, isPlaying: t }) => ({
            type: A,
            payload: { actionListId: e, isPlaying: t },
          }),
          H = ({ width: e, mediaQueries: t }) => ({
            type: N,
            payload: { width: e, mediaQueries: t },
          }),
          z = () => ({ type: S });
      },
      6011: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i,
          a = {
            actions: function () {
              return l;
            },
            destroy: function () {
              return p;
            },
            init: function () {
              return E;
            },
            setEnv: function () {
              return f;
            },
            store: function () {
              return d;
            },
          };
        for (var r in a)
          Object.defineProperty(t, r, { enumerable: !0, get: a[r] });
        let o = n(9516),
          u = (i = n(7243)) && i.__esModule ? i : { default: i },
          c = n(1970),
          l = (function (e, t) {
            if (e && e.__esModule) return e;
            if (null === e || ("object" != typeof e && "function" != typeof e))
              return { default: e };
            var n = s(t);
            if (n && n.has(e)) return n.get(e);
            var i = { __proto__: null },
              a = Object.defineProperty && Object.getOwnPropertyDescriptor;
            for (var r in e)
              if (
                "default" !== r &&
                Object.prototype.hasOwnProperty.call(e, r)
              ) {
                var o = a ? Object.getOwnPropertyDescriptor(e, r) : null;
                o && (o.get || o.set)
                  ? Object.defineProperty(i, r, o)
                  : (i[r] = e[r]);
              }
            return (i.default = e), n && n.set(e, i), i;
          })(n(3946));
        function s(e) {
          if ("function" != typeof WeakMap) return null;
          var t = new WeakMap(),
            n = new WeakMap();
          return (s = function (e) {
            return e ? n : t;
          })(e);
        }
        let d = (0, o.createStore)(u.default);
        function f(e) {
          e() && (0, c.observeRequests)(d);
        }
        function E(e) {
          p(), (0, c.startEngine)({ store: d, rawData: e, allowEvents: !0 });
        }
        function p() {
          (0, c.stopEngine)(d);
        }
      },
      5012: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i = {
          elementContains: function () {
            return O;
          },
          getChildElements: function () {
            return b;
          },
          getClosestElement: function () {
            return R;
          },
          getProperty: function () {
            return p;
          },
          getQuerySelector: function () {
            return I;
          },
          getRefType: function () {
            return A;
          },
          getSiblingElements: function () {
            return m;
          },
          getStyle: function () {
            return E;
          },
          getValidDocument: function () {
            return T;
          },
          isSiblingNode: function () {
            return _;
          },
          matchSelector: function () {
            return g;
          },
          queryDocument: function () {
            return y;
          },
          setStyle: function () {
            return f;
          },
        };
        for (var a in i)
          Object.defineProperty(t, a, { enumerable: !0, get: i[a] });
        let r = n(9468),
          o = n(7087),
          { ELEMENT_MATCHES: u } = r.IX2BrowserSupport,
          {
            IX2_ID_DELIMITER: c,
            HTML_ELEMENT: l,
            PLAIN_OBJECT: s,
            WF_PAGE: d,
          } = o.IX2EngineConstants;
        function f(e, t, n) {
          e.style[t] = n;
        }
        function E(e, t) {
          return t.startsWith("--")
            ? window
                .getComputedStyle(document.documentElement)
                .getPropertyValue(t)
            : e.style instanceof CSSStyleDeclaration
            ? e.style[t]
            : void 0;
        }
        function p(e, t) {
          return e[t];
        }
        function g(e) {
          return (t) => t[u](e);
        }
        function I({ id: e, selector: t }) {
          if (e) {
            let t = e;
            if (-1 !== e.indexOf(c)) {
              let n = e.split(c),
                i = n[0];
              if (((t = n[1]), i !== document.documentElement.getAttribute(d)))
                return null;
            }
            return `[data-w-id="${t}"], [data-w-id^="${t}_instance"]`;
          }
          return t;
        }
        function T(e) {
          return null == e || e === document.documentElement.getAttribute(d)
            ? document
            : null;
        }
        function y(e, t) {
          return Array.prototype.slice.call(
            document.querySelectorAll(t ? e + " " + t : e)
          );
        }
        function O(e, t) {
          return e.contains(t);
        }
        function _(e, t) {
          return e !== t && e.parentNode === t.parentNode;
        }
        function b(e) {
          let t = [];
          for (let n = 0, { length: i } = e || []; n < i; n++) {
            let { children: i } = e[n],
              { length: a } = i;
            if (a) for (let e = 0; e < a; e++) t.push(i[e]);
          }
          return t;
        }
        function m(e = []) {
          let t = [],
            n = [];
          for (let i = 0, { length: a } = e; i < a; i++) {
            let { parentNode: a } = e[i];
            if (!a || !a.children || !a.children.length || -1 !== n.indexOf(a))
              continue;
            n.push(a);
            let r = a.firstElementChild;
            for (; null != r; )
              -1 === e.indexOf(r) && t.push(r), (r = r.nextElementSibling);
          }
          return t;
        }
        let R = Element.prototype.closest
          ? (e, t) =>
              document.documentElement.contains(e) ? e.closest(t) : null
          : (e, t) => {
              if (!document.documentElement.contains(e)) return null;
              let n = e;
              do {
                if (n[u] && n[u](t)) return n;
                n = n.parentNode;
              } while (null != n);
              return null;
            };
        function A(e) {
          return null != e && "object" == typeof e
            ? e instanceof Element
              ? l
              : s
            : null;
        }
      },
      1970: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i = {
          observeRequests: function () {
            return q;
          },
          startActionGroup: function () {
            return ep;
          },
          startEngine: function () {
            return ei;
          },
          stopActionGroup: function () {
            return eE;
          },
          stopAllActionGroups: function () {
            return ef;
          },
          stopEngine: function () {
            return ea;
          },
        };
        for (var a in i)
          Object.defineProperty(t, a, { enumerable: !0, get: i[a] });
        let r = y(n(9777)),
          o = y(n(4738)),
          u = y(n(4659)),
          c = y(n(3452)),
          l = y(n(6633)),
          s = y(n(3729)),
          d = y(n(2397)),
          f = y(n(5082)),
          E = n(7087),
          p = n(9468),
          g = n(3946),
          I = (function (e, t) {
            if (e && e.__esModule) return e;
            if (null === e || ("object" != typeof e && "function" != typeof e))
              return { default: e };
            var n = O(t);
            if (n && n.has(e)) return n.get(e);
            var i = { __proto__: null },
              a = Object.defineProperty && Object.getOwnPropertyDescriptor;
            for (var r in e)
              if (
                "default" !== r &&
                Object.prototype.hasOwnProperty.call(e, r)
              ) {
                var o = a ? Object.getOwnPropertyDescriptor(e, r) : null;
                o && (o.get || o.set)
                  ? Object.defineProperty(i, r, o)
                  : (i[r] = e[r]);
              }
            return (i.default = e), n && n.set(e, i), i;
          })(n(5012)),
          T = y(n(8955));
        function y(e) {
          return e && e.__esModule ? e : { default: e };
        }
        function O(e) {
          if ("function" != typeof WeakMap) return null;
          var t = new WeakMap(),
            n = new WeakMap();
          return (O = function (e) {
            return e ? n : t;
          })(e);
        }
        let _ = Object.keys(E.QuickEffectIds),
          b = (e) => _.includes(e),
          {
            COLON_DELIMITER: m,
            BOUNDARY_SELECTOR: R,
            HTML_ELEMENT: A,
            RENDER_GENERAL: N,
            W_MOD_IX: S,
          } = E.IX2EngineConstants,
          {
            getAffectedElements: C,
            getElementId: h,
            getDestinationValues: L,
            observeStore: v,
            getInstanceId: M,
            renderHTMLElement: P,
            clearAllStyles: F,
            getMaxDurationItemIndex: V,
            getComputedStyle: D,
            getInstanceOrigin: U,
            reduceListToGroup: G,
            shouldNamespaceEventParameter: w,
            getNamespacedParameterId: x,
            shouldAllowMediaQuery: X,
            cleanupHTMLElement: k,
            clearObjectCache: j,
            stringifyTarget: B,
            mediaQueriesEqual: W,
            shallowEqual: Y,
          } = p.IX2VanillaUtils,
          {
            isPluginType: H,
            createPluginInstance: z,
            getPluginDuration: Q,
          } = p.IX2VanillaPlugins,
          $ = navigator.userAgent,
          K = $.match(/iPad/i) || $.match(/iPhone/);
        function q(e) {
          v({ store: e, select: ({ ixRequest: e }) => e.preview, onChange: Z }),
            v({
              store: e,
              select: ({ ixRequest: e }) => e.playback,
              onChange: ee,
            }),
            v({ store: e, select: ({ ixRequest: e }) => e.stop, onChange: et }),
            v({
              store: e,
              select: ({ ixRequest: e }) => e.clear,
              onChange: en,
            });
        }
        function Z({ rawData: e, defer: t }, n) {
          let i = () => {
            ei({ store: n, rawData: e, allowEvents: !0 }), J();
          };
          t ? setTimeout(i, 0) : i();
        }
        function J() {
          document.dispatchEvent(new CustomEvent("IX2_PAGE_UPDATE"));
        }
        function ee(e, t) {
          let {
              actionTypeId: n,
              actionListId: i,
              actionItemId: a,
              eventId: r,
              allowEvents: o,
              immediate: u,
              testManual: c,
              verbose: l = !0,
            } = e,
            { rawData: s } = e;
          if (i && a && s && u) {
            let e = s.actionLists[i];
            e && (s = G({ actionList: e, actionItemId: a, rawData: s }));
          }
          if (
            (ei({ store: t, rawData: s, allowEvents: o, testManual: c }),
            (i && n === E.ActionTypeConsts.GENERAL_START_ACTION) || b(n))
          ) {
            eE({ store: t, actionListId: i }),
              ed({ store: t, actionListId: i, eventId: r });
            let e = ep({
              store: t,
              eventId: r,
              actionListId: i,
              immediate: u,
              verbose: l,
            });
            l &&
              e &&
              t.dispatch(
                (0, g.actionListPlaybackChanged)({
                  actionListId: i,
                  isPlaying: !u,
                })
              );
          }
        }
        function et({ actionListId: e }, t) {
          e ? eE({ store: t, actionListId: e }) : ef({ store: t }), ea(t);
        }
        function en(e, t) {
          ea(t), F({ store: t, elementApi: I });
        }
        function ei({ store: e, rawData: t, allowEvents: n, testManual: i }) {
          let { ixSession: a } = e.getState();
          if ((t && e.dispatch((0, g.rawDataImported)(t)), !a.active)) {
            (e.dispatch(
              (0, g.sessionInitialized)({
                hasBoundaryNodes: !!document.querySelector(R),
                reducedMotion:
                  document.body.hasAttribute("data-wf-ix-vacation") &&
                  window.matchMedia("(prefers-reduced-motion)").matches,
              })
            ),
            n) &&
              ((function (e) {
                let { ixData: t } = e.getState(),
                  { eventTypeMap: n } = t;
                eu(e),
                  (0, d.default)(n, (t, n) => {
                    let i = T.default[n];
                    if (!i)
                      return void console.warn(
                        `IX2 event type not configured: ${n}`
                      );
                    !(function ({ logic: e, store: t, events: n }) {
                      !(function (e) {
                        if (!K) return;
                        let t = {},
                          n = "";
                        for (let i in e) {
                          let { eventTypeId: a, target: r } = e[i],
                            o = I.getQuerySelector(r);
                          t[o] ||
                            ((a === E.EventTypeConsts.MOUSE_CLICK ||
                              a === E.EventTypeConsts.MOUSE_SECOND_CLICK) &&
                              ((t[o] = !0),
                              (n +=
                                o +
                                "{cursor: pointer;touch-action: manipulation;}")));
                        }
                        if (n) {
                          let e = document.createElement("style");
                          (e.textContent = n), document.body.appendChild(e);
                        }
                      })(n);
                      let { types: i, handler: a } = e,
                        { ixData: c } = t.getState(),
                        { actionLists: l } = c,
                        s = ec(n, es);
                      if (!(0, u.default)(s)) return;
                      (0, d.default)(s, (e, i) => {
                        let a = n[i],
                          {
                            action: u,
                            id: s,
                            mediaQueries: d = c.mediaQueryKeys,
                          } = a,
                          { actionListId: f } = u.config;
                        W(d, c.mediaQueryKeys) ||
                          t.dispatch((0, g.mediaQueriesDefined)()),
                          u.actionTypeId ===
                            E.ActionTypeConsts.GENERAL_CONTINUOUS_ACTION &&
                            (Array.isArray(a.config)
                              ? a.config
                              : [a.config]
                            ).forEach((n) => {
                              let { continuousParameterGroupId: i } = n,
                                a = (0, o.default)(
                                  l,
                                  `${f}.continuousParameterGroups`,
                                  []
                                ),
                                u = (0, r.default)(a, ({ id: e }) => e === i),
                                c = (n.smoothing || 0) / 100,
                                d = (n.restingState || 0) / 100;
                              u &&
                                e.forEach((e, i) => {
                                  !(function ({
                                    store: e,
                                    eventStateKey: t,
                                    eventTarget: n,
                                    eventId: i,
                                    eventConfig: a,
                                    actionListId: r,
                                    parameterGroup: u,
                                    smoothing: c,
                                    restingValue: l,
                                  }) {
                                    let { ixData: s, ixSession: d } =
                                        e.getState(),
                                      { events: f } = s,
                                      p = f[i],
                                      { eventTypeId: g } = p,
                                      T = {},
                                      y = {},
                                      O = [],
                                      { continuousActionGroups: _ } = u,
                                      { id: b } = u;
                                    w(g, a) && (b = x(t, b));
                                    let A =
                                      d.hasBoundaryNodes && n
                                        ? I.getClosestElement(n, R)
                                        : null;
                                    _.forEach((e) => {
                                      let { keyframe: t, actionItems: i } = e;
                                      i.forEach((e) => {
                                        let { actionTypeId: i } = e,
                                          { target: a } = e.config;
                                        if (!a) return;
                                        let r = a.boundaryMode ? A : null,
                                          o = B(a) + m + i;
                                        if (
                                          ((y[o] = (function (e = [], t, n) {
                                            let i,
                                              a = [...e];
                                            return (
                                              a.some(
                                                (e, n) =>
                                                  e.keyframe === t &&
                                                  ((i = n), !0)
                                              ),
                                              null == i &&
                                                ((i = a.length),
                                                a.push({
                                                  keyframe: t,
                                                  actionItems: [],
                                                })),
                                              a[i].actionItems.push(n),
                                              a
                                            );
                                          })(y[o], t, e)),
                                          !T[o])
                                        ) {
                                          T[o] = !0;
                                          let { config: t } = e;
                                          C({
                                            config: t,
                                            event: p,
                                            eventTarget: n,
                                            elementRoot: r,
                                            elementApi: I,
                                          }).forEach((e) => {
                                            O.push({ element: e, key: o });
                                          });
                                        }
                                      });
                                    }),
                                      O.forEach(({ element: t, key: n }) => {
                                        let a = y[n],
                                          u = (0, o.default)(
                                            a,
                                            "[0].actionItems[0]",
                                            {}
                                          ),
                                          { actionTypeId: s } = u,
                                          d = (
                                            s === E.ActionTypeConsts.PLUGIN_RIVE
                                              ? 0 ===
                                                (
                                                  u.config?.target
                                                    ?.selectorGuids || []
                                                ).length
                                              : H(s)
                                          )
                                            ? z(s)?.(t, u)
                                            : null,
                                          f = L(
                                            {
                                              element: t,
                                              actionItem: u,
                                              elementApi: I,
                                            },
                                            d
                                          );
                                        eg({
                                          store: e,
                                          element: t,
                                          eventId: i,
                                          actionListId: r,
                                          actionItem: u,
                                          destination: f,
                                          continuous: !0,
                                          parameterId: b,
                                          actionGroups: a,
                                          smoothing: c,
                                          restingValue: l,
                                          pluginInstance: d,
                                        });
                                      });
                                  })({
                                    store: t,
                                    eventStateKey: s + m + i,
                                    eventTarget: e,
                                    eventId: s,
                                    eventConfig: n,
                                    actionListId: f,
                                    parameterGroup: u,
                                    smoothing: c,
                                    restingValue: d,
                                  });
                                });
                            }),
                          (u.actionTypeId ===
                            E.ActionTypeConsts.GENERAL_START_ACTION ||
                            b(u.actionTypeId)) &&
                            ed({ store: t, actionListId: f, eventId: s });
                      });
                      let p = (e) => {
                          let { ixSession: i } = t.getState();
                          el(s, (r, o, u) => {
                            let l = n[o],
                              s = i.eventState[u],
                              {
                                action: d,
                                mediaQueries: f = c.mediaQueryKeys,
                              } = l;
                            if (!X(f, i.mediaQueryKey)) return;
                            let p = (n = {}) => {
                              let i = a(
                                {
                                  store: t,
                                  element: r,
                                  event: l,
                                  eventConfig: n,
                                  nativeEvent: e,
                                  eventStateKey: u,
                                },
                                s
                              );
                              Y(i, s) ||
                                t.dispatch((0, g.eventStateChanged)(u, i));
                            };
                            d.actionTypeId ===
                            E.ActionTypeConsts.GENERAL_CONTINUOUS_ACTION
                              ? (Array.isArray(l.config)
                                  ? l.config
                                  : [l.config]
                                ).forEach(p)
                              : p();
                          });
                        },
                        T = (0, f.default)(p, 12),
                        y = ({
                          target: e = document,
                          types: n,
                          throttle: i,
                        }) => {
                          n.split(" ")
                            .filter(Boolean)
                            .forEach((n) => {
                              let a = i ? T : p;
                              e.addEventListener(n, a),
                                t.dispatch(
                                  (0, g.eventListenerAdded)(e, [n, a])
                                );
                            });
                        };
                      Array.isArray(i)
                        ? i.forEach(y)
                        : "string" == typeof i && y(e);
                    })({ logic: i, store: e, events: t });
                  });
                let { ixSession: i } = e.getState();
                i.eventListeners.length &&
                  (function (e) {
                    let t = () => {
                      eu(e);
                    };
                    eo.forEach((n) => {
                      window.addEventListener(n, t),
                        e.dispatch((0, g.eventListenerAdded)(window, [n, t]));
                    }),
                      t();
                  })(e);
              })(e),
              (function () {
                let { documentElement: e } = document;
                -1 === e.className.indexOf(S) && (e.className += ` ${S}`);
              })(),
              e.getState().ixSession.hasDefinedMediaQueries &&
                v({
                  store: e,
                  select: ({ ixSession: e }) => e.mediaQueryKey,
                  onChange: () => {
                    ea(e),
                      F({ store: e, elementApi: I }),
                      ei({ store: e, allowEvents: !0 }),
                      J();
                  },
                }));
            e.dispatch((0, g.sessionStarted)()),
              (function (e, t) {
                let n = (i) => {
                  let { ixSession: a, ixParameters: r } = e.getState();
                  if (a.active)
                    if ((e.dispatch((0, g.animationFrameChanged)(i, r)), t)) {
                      let t = v({
                        store: e,
                        select: ({ ixSession: e }) => e.tick,
                        onChange: (e) => {
                          n(e), t();
                        },
                      });
                    } else requestAnimationFrame(n);
                };
                n(window.performance.now());
              })(e, i);
          }
        }
        function ea(e) {
          let { ixSession: t } = e.getState();
          if (t.active) {
            let { eventListeners: n } = t;
            n.forEach(er), j(), e.dispatch((0, g.sessionStopped)());
          }
        }
        function er({ target: e, listenerParams: t }) {
          e.removeEventListener.apply(e, t);
        }
        let eo = ["resize", "orientationchange"];
        function eu(e) {
          let { ixSession: t, ixData: n } = e.getState(),
            i = window.innerWidth;
          if (i !== t.viewportWidth) {
            let { mediaQueries: t } = n;
            e.dispatch(
              (0, g.viewportWidthChanged)({ width: i, mediaQueries: t })
            );
          }
        }
        let ec = (e, t) => (0, c.default)((0, s.default)(e, t), l.default),
          el = (e, t) => {
            (0, d.default)(e, (e, n) => {
              e.forEach((e, i) => {
                t(e, n, n + m + i);
              });
            });
          },
          es = (e) =>
            C({
              config: { target: e.target, targets: e.targets },
              elementApi: I,
            });
        function ed({ store: e, actionListId: t, eventId: n }) {
          let { ixData: i, ixSession: a } = e.getState(),
            { actionLists: r, events: u } = i,
            c = u[n],
            l = r[t];
          if (l && l.useFirstGroupAsInitialState) {
            let r = (0, o.default)(l, "actionItemGroups[0].actionItems", []);
            if (
              !X(
                (0, o.default)(c, "mediaQueries", i.mediaQueryKeys),
                a.mediaQueryKey
              )
            )
              return;
            r.forEach((i) => {
              let { config: a, actionTypeId: r } = i,
                o = C({
                  config:
                    a?.target?.useEventTarget === !0 &&
                    a?.target?.objectId == null
                      ? { target: c.target, targets: c.targets }
                      : a,
                  event: c,
                  elementApi: I,
                }),
                u = H(r);
              o.forEach((a) => {
                let o = u ? z(r)?.(a, i) : null;
                eg({
                  destination: L(
                    { element: a, actionItem: i, elementApi: I },
                    o
                  ),
                  immediate: !0,
                  store: e,
                  element: a,
                  eventId: n,
                  actionItem: i,
                  actionListId: t,
                  pluginInstance: o,
                });
              });
            });
          }
        }
        function ef({ store: e }) {
          let { ixInstances: t } = e.getState();
          (0, d.default)(t, (t) => {
            if (!t.continuous) {
              let { actionListId: n, verbose: i } = t;
              eI(t, e),
                i &&
                  e.dispatch(
                    (0, g.actionListPlaybackChanged)({
                      actionListId: n,
                      isPlaying: !1,
                    })
                  );
            }
          });
        }
        function eE({
          store: e,
          eventId: t,
          eventTarget: n,
          eventStateKey: i,
          actionListId: a,
        }) {
          let { ixInstances: r, ixSession: u } = e.getState(),
            c = u.hasBoundaryNodes && n ? I.getClosestElement(n, R) : null;
          (0, d.default)(r, (n) => {
            let r = (0, o.default)(n, "actionItem.config.target.boundaryMode"),
              u = !i || n.eventStateKey === i;
            if (n.actionListId === a && n.eventId === t && u) {
              if (c && r && !I.elementContains(c, n.element)) return;
              eI(n, e),
                n.verbose &&
                  e.dispatch(
                    (0, g.actionListPlaybackChanged)({
                      actionListId: a,
                      isPlaying: !1,
                    })
                  );
            }
          });
        }
        function ep({
          store: e,
          eventId: t,
          eventTarget: n,
          eventStateKey: i,
          actionListId: a,
          groupIndex: r = 0,
          immediate: u,
          verbose: c,
        }) {
          let { ixData: l, ixSession: s } = e.getState(),
            { events: d } = l,
            f = d[t] || {},
            { mediaQueries: E = l.mediaQueryKeys } = f,
            { actionItemGroups: p, useFirstGroupAsInitialState: g } = (0,
            o.default)(l, `actionLists.${a}`, {});
          if (!p || !p.length) return !1;
          r >= p.length && (0, o.default)(f, "config.loop") && (r = 0),
            0 === r && g && r++;
          let T =
              (0 === r || (1 === r && g)) && b(f.action?.actionTypeId)
                ? f.config.delay
                : void 0,
            y = (0, o.default)(p, [r, "actionItems"], []);
          if (!y.length || !X(E, s.mediaQueryKey)) return !1;
          let O = s.hasBoundaryNodes && n ? I.getClosestElement(n, R) : null,
            _ = V(y),
            m = !1;
          return (
            y.forEach((o, l) => {
              let { config: s, actionTypeId: d } = o,
                E = H(d),
                { target: p } = s;
              p &&
                C({
                  config: s,
                  event: f,
                  eventTarget: n,
                  elementRoot: p.boundaryMode ? O : null,
                  elementApi: I,
                }).forEach((s, f) => {
                  let p = E ? z(d)?.(s, o) : null,
                    g = E ? Q(d)(s, o) : null;
                  m = !0;
                  let y = D({ element: s, actionItem: o }),
                    O = L({ element: s, actionItem: o, elementApi: I }, p);
                  eg({
                    store: e,
                    element: s,
                    actionItem: o,
                    eventId: t,
                    eventTarget: n,
                    eventStateKey: i,
                    actionListId: a,
                    groupIndex: r,
                    isCarrier: _ === l && 0 === f,
                    computedStyle: y,
                    destination: O,
                    immediate: u,
                    verbose: c,
                    pluginInstance: p,
                    pluginDuration: g,
                    instanceDelay: T,
                  });
                });
            }),
            m
          );
        }
        function eg(e) {
          let t,
            { store: n, computedStyle: i, ...a } = e,
            {
              element: r,
              actionItem: o,
              immediate: u,
              pluginInstance: c,
              continuous: l,
              restingValue: s,
              eventId: d,
            } = a,
            f = M(),
            { ixElements: p, ixSession: T, ixData: y } = n.getState(),
            O = h(p, r),
            { refState: _ } = p[O] || {},
            b = I.getRefType(r),
            m = T.reducedMotion && E.ReducedMotionTypes[o.actionTypeId];
          if (m && l)
            switch (y.events[d]?.eventTypeId) {
              case E.EventTypeConsts.MOUSE_MOVE:
              case E.EventTypeConsts.MOUSE_MOVE_IN_VIEWPORT:
                t = s;
                break;
              default:
                t = 0.5;
            }
          let R = U(r, _, i, o, I, c);
          if (
            (n.dispatch(
              (0, g.instanceAdded)({
                instanceId: f,
                elementId: O,
                origin: R,
                refType: b,
                skipMotion: m,
                skipToValue: t,
                ...a,
              })
            ),
            eT(document.body, "ix2-animation-started", f),
            u)
          )
            return void (function (e, t) {
              let { ixParameters: n } = e.getState();
              e.dispatch((0, g.instanceStarted)(t, 0)),
                e.dispatch((0, g.animationFrameChanged)(performance.now(), n));
              let { ixInstances: i } = e.getState();
              ey(i[t], e);
            })(n, f);
          v({ store: n, select: ({ ixInstances: e }) => e[f], onChange: ey }),
            l || n.dispatch((0, g.instanceStarted)(f, T.tick));
        }
        function eI(e, t) {
          eT(document.body, "ix2-animation-stopping", {
            instanceId: e.id,
            state: t.getState(),
          });
          let { elementId: n, actionItem: i } = e,
            { ixElements: a } = t.getState(),
            { ref: r, refType: o } = a[n] || {};
          o === A && k(r, i, I), t.dispatch((0, g.instanceRemoved)(e.id));
        }
        function eT(e, t, n) {
          let i = document.createEvent("CustomEvent");
          i.initCustomEvent(t, !0, !0, n), e.dispatchEvent(i);
        }
        function ey(e, t) {
          let {
              active: n,
              continuous: i,
              complete: a,
              elementId: r,
              actionItem: o,
              actionTypeId: u,
              renderType: c,
              current: l,
              groupIndex: s,
              eventId: d,
              eventTarget: f,
              eventStateKey: E,
              actionListId: p,
              isCarrier: T,
              styleProp: y,
              verbose: O,
              pluginInstance: _,
            } = e,
            { ixData: b, ixSession: m } = t.getState(),
            { events: R } = b,
            { mediaQueries: S = b.mediaQueryKeys } = R && R[d] ? R[d] : {};
          if (X(S, m.mediaQueryKey) && (i || n || a)) {
            if (l || (c === N && a)) {
              t.dispatch((0, g.elementStateChanged)(r, u, l, o));
              let { ixElements: e } = t.getState(),
                { ref: n, refType: i, refState: a } = e[r] || {},
                s = a && a[u];
              (i === A || H(u)) && P(n, a, s, d, o, y, I, c, _);
            }
            if (a) {
              if (T) {
                let e = ep({
                  store: t,
                  eventId: d,
                  eventTarget: f,
                  eventStateKey: E,
                  actionListId: p,
                  groupIndex: s + 1,
                  verbose: O,
                });
                O &&
                  !e &&
                  t.dispatch(
                    (0, g.actionListPlaybackChanged)({
                      actionListId: p,
                      isPlaying: !1,
                    })
                  );
              }
              eI(e, t);
            }
          }
        }
      },
      8955: function (e, t, n) {
        "use strict";
        let i;
        Object.defineProperty(t, "__esModule", { value: !0 }),
          Object.defineProperty(t, "default", {
            enumerable: !0,
            get: function () {
              return eE;
            },
          });
        let a = d(n(5801)),
          r = d(n(4738)),
          o = d(n(3789)),
          u = n(7087),
          c = n(1970),
          l = n(3946),
          s = n(9468);
        function d(e) {
          return e && e.__esModule ? e : { default: e };
        }
        let {
            MOUSE_CLICK: f,
            MOUSE_SECOND_CLICK: E,
            MOUSE_DOWN: p,
            MOUSE_UP: g,
            MOUSE_OVER: I,
            MOUSE_OUT: T,
            DROPDOWN_CLOSE: y,
            DROPDOWN_OPEN: O,
            SLIDER_ACTIVE: _,
            SLIDER_INACTIVE: b,
            TAB_ACTIVE: m,
            TAB_INACTIVE: R,
            NAVBAR_CLOSE: A,
            NAVBAR_OPEN: N,
            MOUSE_MOVE: S,
            PAGE_SCROLL_DOWN: C,
            SCROLL_INTO_VIEW: h,
            SCROLL_OUT_OF_VIEW: L,
            PAGE_SCROLL_UP: v,
            SCROLLING_IN_VIEW: M,
            PAGE_FINISH: P,
            ECOMMERCE_CART_CLOSE: F,
            ECOMMERCE_CART_OPEN: V,
            PAGE_START: D,
            PAGE_SCROLL: U,
          } = u.EventTypeConsts,
          G = "COMPONENT_ACTIVE",
          w = "COMPONENT_INACTIVE",
          { COLON_DELIMITER: x } = u.IX2EngineConstants,
          { getNamespacedParameterId: X } = s.IX2VanillaUtils,
          k = (e) => (t) => !!("object" == typeof t && e(t)) || t,
          j = k(({ element: e, nativeEvent: t }) => e === t.target),
          B = k(({ element: e, nativeEvent: t }) => e.contains(t.target)),
          W = (0, a.default)([j, B]),
          Y = (e, t) => {
            if (t) {
              let { ixData: n } = e.getState(),
                { events: i } = n,
                a = i[t];
              if (a && !ee[a.eventTypeId]) return a;
            }
            return null;
          },
          H = ({ store: e, event: t }) => {
            let { action: n } = t,
              { autoStopEventId: i } = n.config;
            return !!Y(e, i);
          },
          z = ({ store: e, event: t, element: n, eventStateKey: i }, a) => {
            let { action: o, id: u } = t,
              { actionListId: l, autoStopEventId: s } = o.config,
              d = Y(e, s);
            return (
              d &&
                (0, c.stopActionGroup)({
                  store: e,
                  eventId: s,
                  eventTarget: n,
                  eventStateKey: s + x + i.split(x)[1],
                  actionListId: (0, r.default)(d, "action.config.actionListId"),
                }),
              (0, c.stopActionGroup)({
                store: e,
                eventId: u,
                eventTarget: n,
                eventStateKey: i,
                actionListId: l,
              }),
              (0, c.startActionGroup)({
                store: e,
                eventId: u,
                eventTarget: n,
                eventStateKey: i,
                actionListId: l,
              }),
              a
            );
          },
          Q = (e, t) => (n, i) => !0 === e(n, i) ? t(n, i) : i,
          $ = { handler: Q(W, z) },
          K = { ...$, types: [G, w].join(" ") },
          q = [
            { target: window, types: "resize orientationchange", throttle: !0 },
            {
              target: document,
              types: "scroll wheel readystatechange IX2_PAGE_UPDATE",
              throttle: !0,
            },
          ],
          Z = "mouseover mouseout",
          J = { types: q },
          ee = { PAGE_START: D, PAGE_FINISH: P },
          et = (() => {
            let e = void 0 !== window.pageXOffset,
              t =
                "CSS1Compat" === document.compatMode
                  ? document.documentElement
                  : document.body;
            return () => ({
              scrollLeft: e ? window.pageXOffset : t.scrollLeft,
              scrollTop: e ? window.pageYOffset : t.scrollTop,
              stiffScrollTop: (0, o.default)(
                e ? window.pageYOffset : t.scrollTop,
                0,
                t.scrollHeight - window.innerHeight
              ),
              scrollWidth: t.scrollWidth,
              scrollHeight: t.scrollHeight,
              clientWidth: t.clientWidth,
              clientHeight: t.clientHeight,
              innerWidth: window.innerWidth,
              innerHeight: window.innerHeight,
            });
          })(),
          en = (e, t) =>
            !(
              e.left > t.right ||
              e.right < t.left ||
              e.top > t.bottom ||
              e.bottom < t.top
            ),
          ei = ({ element: e, nativeEvent: t }) => {
            let { type: n, target: i, relatedTarget: a } = t,
              r = e.contains(i);
            if ("mouseover" === n && r) return !0;
            let o = e.contains(a);
            return "mouseout" === n && !!r && !!o;
          },
          ea = (e) => {
            let {
                element: t,
                event: { config: n },
              } = e,
              { clientWidth: i, clientHeight: a } = et(),
              r = n.scrollOffsetValue,
              o = "PX" === n.scrollOffsetUnit ? r : (a * (r || 0)) / 100;
            return en(t.getBoundingClientRect(), {
              left: 0,
              top: o,
              right: i,
              bottom: a - o,
            });
          },
          er = (e) => (t, n) => {
            let { type: i } = t.nativeEvent,
              a = -1 !== [G, w].indexOf(i) ? i === G : n.isActive,
              r = { ...n, isActive: a };
            return ((!n || r.isActive !== n.isActive) && e(t, r)) || r;
          },
          eo = (e) => (t, n) => {
            let i = { elementHovered: ei(t) };
            return (
              ((n ? i.elementHovered !== n.elementHovered : i.elementHovered) &&
                e(t, i)) ||
              i
            );
          },
          eu =
            (e) =>
            (t, n = {}) => {
              let i,
                a,
                { stiffScrollTop: r, scrollHeight: o, innerHeight: u } = et(),
                {
                  event: { config: c, eventTypeId: l },
                } = t,
                { scrollOffsetValue: s, scrollOffsetUnit: d } = c,
                f = o - u,
                E = Number((r / f).toFixed(2));
              if (n && n.percentTop === E) return n;
              let p = ("PX" === d ? s : (u * (s || 0)) / 100) / f,
                g = 0;
              n &&
                ((i = E > n.percentTop),
                (g = (a = n.scrollingDown !== i) ? E : n.anchorTop));
              let I = l === C ? E >= g + p : E <= g - p,
                T = {
                  ...n,
                  percentTop: E,
                  inBounds: I,
                  anchorTop: g,
                  scrollingDown: i,
                };
              return (
                (n && I && (a || T.inBounds !== n.inBounds) && e(t, T)) || T
              );
            },
          ec = (e, t) =>
            e.left > t.left &&
            e.left < t.right &&
            e.top > t.top &&
            e.top < t.bottom,
          el =
            (e) =>
            (t, n = { clickCount: 0 }) => {
              let i = { clickCount: (n.clickCount % 2) + 1 };
              return (i.clickCount !== n.clickCount && e(t, i)) || i;
            },
          es = (e = !0) => ({
            ...K,
            handler: Q(
              e ? W : j,
              er((e, t) => (t.isActive ? $.handler(e, t) : t))
            ),
          }),
          ed = (e = !0) => ({
            ...K,
            handler: Q(
              e ? W : j,
              er((e, t) => (t.isActive ? t : $.handler(e, t)))
            ),
          }),
          ef = {
            ...J,
            handler:
              ((i = (e, t) => {
                let { elementVisible: n } = t,
                  { event: i, store: a } = e,
                  { ixData: r } = a.getState(),
                  { events: o } = r;
                return !o[i.action.config.autoStopEventId] && t.triggered
                  ? t
                  : (i.eventTypeId === h) === n
                  ? (z(e), { ...t, triggered: !0 })
                  : t;
              }),
              (e, t) => {
                let n = { ...t, elementVisible: ea(e) };
                return (
                  ((t
                    ? n.elementVisible !== t.elementVisible
                    : n.elementVisible) &&
                    i(e, n)) ||
                  n
                );
              }),
          },
          eE = {
            [_]: es(),
            [b]: ed(),
            [O]: es(),
            [y]: ed(),
            [N]: es(!1),
            [A]: ed(!1),
            [m]: es(),
            [R]: ed(),
            [V]: { types: "ecommerce-cart-open", handler: Q(W, z) },
            [F]: { types: "ecommerce-cart-close", handler: Q(W, z) },
            [f]: {
              types: "click",
              handler: Q(
                W,
                el((e, { clickCount: t }) => {
                  H(e) ? 1 === t && z(e) : z(e);
                })
              ),
            },
            [E]: {
              types: "click",
              handler: Q(
                W,
                el((e, { clickCount: t }) => {
                  2 === t && z(e);
                })
              ),
            },
            [p]: { ...$, types: "mousedown" },
            [g]: { ...$, types: "mouseup" },
            [I]: {
              types: Z,
              handler: Q(
                W,
                eo((e, t) => {
                  t.elementHovered && z(e);
                })
              ),
            },
            [T]: {
              types: Z,
              handler: Q(
                W,
                eo((e, t) => {
                  t.elementHovered || z(e);
                })
              ),
            },
            [S]: {
              types: "mousemove mouseout scroll",
              handler: (
                {
                  store: e,
                  element: t,
                  eventConfig: n,
                  nativeEvent: i,
                  eventStateKey: a,
                },
                r = { clientX: 0, clientY: 0, pageX: 0, pageY: 0 }
              ) => {
                let {
                    basedOn: o,
                    selectedAxis: c,
                    continuousParameterGroupId: s,
                    reverse: d,
                    restingState: f = 0,
                  } = n,
                  {
                    clientX: E = r.clientX,
                    clientY: p = r.clientY,
                    pageX: g = r.pageX,
                    pageY: I = r.pageY,
                  } = i,
                  T = "X_AXIS" === c,
                  y = "mouseout" === i.type,
                  O = f / 100,
                  _ = s,
                  b = !1;
                switch (o) {
                  case u.EventBasedOn.VIEWPORT:
                    O = T
                      ? Math.min(E, window.innerWidth) / window.innerWidth
                      : Math.min(p, window.innerHeight) / window.innerHeight;
                    break;
                  case u.EventBasedOn.PAGE: {
                    let {
                      scrollLeft: e,
                      scrollTop: t,
                      scrollWidth: n,
                      scrollHeight: i,
                    } = et();
                    O = T ? Math.min(e + g, n) / n : Math.min(t + I, i) / i;
                    break;
                  }
                  case u.EventBasedOn.ELEMENT:
                  default: {
                    _ = X(a, s);
                    let e = 0 === i.type.indexOf("mouse");
                    if (e && !0 !== W({ element: t, nativeEvent: i })) break;
                    let n = t.getBoundingClientRect(),
                      { left: r, top: o, width: u, height: c } = n;
                    if (!e && !ec({ left: E, top: p }, n)) break;
                    (b = !0), (O = T ? (E - r) / u : (p - o) / c);
                  }
                }
                return (
                  y && (O > 0.95 || O < 0.05) && (O = Math.round(O)),
                  (o !== u.EventBasedOn.ELEMENT ||
                    b ||
                    b !== r.elementHovered) &&
                    ((O = d ? 1 - O : O),
                    e.dispatch((0, l.parameterChanged)(_, O))),
                  {
                    elementHovered: b,
                    clientX: E,
                    clientY: p,
                    pageX: g,
                    pageY: I,
                  }
                );
              },
            },
            [U]: {
              types: q,
              handler: ({ store: e, eventConfig: t }) => {
                let { continuousParameterGroupId: n, reverse: i } = t,
                  { scrollTop: a, scrollHeight: r, clientHeight: o } = et(),
                  u = a / (r - o);
                (u = i ? 1 - u : u), e.dispatch((0, l.parameterChanged)(n, u));
              },
            },
            [M]: {
              types: q,
              handler: (
                { element: e, store: t, eventConfig: n, eventStateKey: i },
                a = { scrollPercent: 0 }
              ) => {
                let {
                    scrollLeft: r,
                    scrollTop: o,
                    scrollWidth: c,
                    scrollHeight: s,
                    clientHeight: d,
                  } = et(),
                  {
                    basedOn: f,
                    selectedAxis: E,
                    continuousParameterGroupId: p,
                    startsEntering: g,
                    startsExiting: I,
                    addEndOffset: T,
                    addStartOffset: y,
                    addOffsetValue: O = 0,
                    endOffsetValue: _ = 0,
                  } = n;
                if (f === u.EventBasedOn.VIEWPORT) {
                  let e = "X_AXIS" === E ? r / c : o / s;
                  return (
                    e !== a.scrollPercent &&
                      t.dispatch((0, l.parameterChanged)(p, e)),
                    { scrollPercent: e }
                  );
                }
                {
                  let n = X(i, p),
                    r = e.getBoundingClientRect(),
                    o = (y ? O : 0) / 100,
                    u = (T ? _ : 0) / 100;
                  (o = g ? o : 1 - o), (u = I ? u : 1 - u);
                  let c = r.top + Math.min(r.height * o, d),
                    f = Math.min(d + (r.top + r.height * u - c), s),
                    E = Math.min(Math.max(0, d - c), f) / f;
                  return (
                    E !== a.scrollPercent &&
                      t.dispatch((0, l.parameterChanged)(n, E)),
                    { scrollPercent: E }
                  );
                }
              },
            },
            [h]: ef,
            [L]: ef,
            [C]: {
              ...J,
              handler: eu((e, t) => {
                t.scrollingDown && z(e);
              }),
            },
            [v]: {
              ...J,
              handler: eu((e, t) => {
                t.scrollingDown || z(e);
              }),
            },
            [P]: {
              types: "readystatechange IX2_PAGE_UPDATE",
              handler: Q(j, (e, t) => {
                let n = { finished: "complete" === document.readyState };
                return n.finished && !(t && t.finshed) && z(e), n;
              }),
            },
            [D]: {
              types: "readystatechange IX2_PAGE_UPDATE",
              handler: Q(j, (e, t) => (t || z(e), { started: !0 })),
            },
          };
      },
      4609: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 }),
          Object.defineProperty(t, "ixData", {
            enumerable: !0,
            get: function () {
              return a;
            },
          });
        let { IX2_RAW_DATA_IMPORTED: i } = n(7087).IX2EngineActionTypes,
          a = (e = Object.freeze({}), t) =>
            t.type === i ? t.payload.ixData || Object.freeze({}) : e;
      },
      7718: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 }),
          Object.defineProperty(t, "ixInstances", {
            enumerable: !0,
            get: function () {
              return b;
            },
          });
        let i = n(7087),
          a = n(9468),
          r = n(1185),
          {
            IX2_RAW_DATA_IMPORTED: o,
            IX2_SESSION_STOPPED: u,
            IX2_INSTANCE_ADDED: c,
            IX2_INSTANCE_STARTED: l,
            IX2_INSTANCE_REMOVED: s,
            IX2_ANIMATION_FRAME_CHANGED: d,
          } = i.IX2EngineActionTypes,
          {
            optimizeFloat: f,
            applyEasing: E,
            createBezierEasing: p,
          } = a.IX2EasingUtils,
          { RENDER_GENERAL: g } = i.IX2EngineConstants,
          {
            getItemConfigByKey: I,
            getRenderType: T,
            getStyleProp: y,
          } = a.IX2VanillaUtils,
          O = (e, t) => {
            let n,
              i,
              a,
              o,
              {
                position: u,
                parameterId: c,
                actionGroups: l,
                destinationKeys: s,
                smoothing: d,
                restingValue: p,
                actionTypeId: g,
                customEasingFn: T,
                skipMotion: y,
                skipToValue: O,
              } = e,
              { parameters: _ } = t.payload,
              b = Math.max(1 - d, 0.01),
              m = _[c];
            null == m && ((b = 1), (m = p));
            let R = f((Math.max(m, 0) || 0) - u),
              A = y ? O : f(u + R * b),
              N = 100 * A;
            if (A === u && e.current) return e;
            for (let e = 0, { length: t } = l; e < t; e++) {
              let { keyframe: t, actionItems: r } = l[e];
              if ((0 === e && (n = r[0]), N >= t)) {
                n = r[0];
                let u = l[e + 1],
                  c = u && N !== t;
                (i = c ? u.actionItems[0] : null),
                  c && ((a = t / 100), (o = (u.keyframe - t) / 100));
              }
            }
            let S = {};
            if (n && !i)
              for (let e = 0, { length: t } = s; e < t; e++) {
                let t = s[e];
                S[t] = I(g, t, n.config);
              }
            else if (n && i && void 0 !== a && void 0 !== o) {
              let e = (A - a) / o,
                t = E(n.config.easing, e, T);
              for (let e = 0, { length: a } = s; e < a; e++) {
                let a = s[e],
                  r = I(g, a, n.config),
                  o = (I(g, a, i.config) - r) * t + r;
                S[a] = o;
              }
            }
            return (0, r.merge)(e, { position: A, current: S });
          },
          _ = (e, t) => {
            let {
                active: n,
                origin: i,
                start: a,
                immediate: o,
                renderType: u,
                verbose: c,
                actionItem: l,
                destination: s,
                destinationKeys: d,
                pluginDuration: p,
                instanceDelay: I,
                customEasingFn: T,
                skipMotion: y,
              } = e,
              O = l.config.easing,
              { duration: _, delay: b } = l.config;
            null != p && (_ = p),
              (b = null != I ? I : b),
              u === g ? (_ = 0) : (o || y) && (_ = b = 0);
            let { now: m } = t.payload;
            if (n && i) {
              let t = m - (a + b);
              if (c) {
                let t = _ + b,
                  n = f(Math.min(Math.max(0, (m - a) / t), 1));
                e = (0, r.set)(e, "verboseTimeElapsed", t * n);
              }
              if (t < 0) return e;
              let n = f(Math.min(Math.max(0, t / _), 1)),
                o = E(O, n, T),
                u = {},
                l = null;
              return (
                d.length &&
                  (l = d.reduce((e, t) => {
                    let n = s[t],
                      a = parseFloat(i[t]) || 0,
                      r = parseFloat(n) - a;
                    return (e[t] = r * o + a), e;
                  }, {})),
                (u.current = l),
                (u.position = n),
                1 === n && ((u.active = !1), (u.complete = !0)),
                (0, r.merge)(e, u)
              );
            }
            return e;
          },
          b = (e = Object.freeze({}), t) => {
            switch (t.type) {
              case o:
                return t.payload.ixInstances || Object.freeze({});
              case u:
                return Object.freeze({});
              case c: {
                let {
                    instanceId: n,
                    elementId: i,
                    actionItem: a,
                    eventId: o,
                    eventTarget: u,
                    eventStateKey: c,
                    actionListId: l,
                    groupIndex: s,
                    isCarrier: d,
                    origin: f,
                    destination: E,
                    immediate: g,
                    verbose: I,
                    continuous: O,
                    parameterId: _,
                    actionGroups: b,
                    smoothing: m,
                    restingValue: R,
                    pluginInstance: A,
                    pluginDuration: N,
                    instanceDelay: S,
                    skipMotion: C,
                    skipToValue: h,
                  } = t.payload,
                  { actionTypeId: L } = a,
                  v = T(L),
                  M = y(v, L),
                  P = Object.keys(E).filter(
                    (e) => null != E[e] && "string" != typeof E[e]
                  ),
                  { easing: F } = a.config;
                return (0, r.set)(e, n, {
                  id: n,
                  elementId: i,
                  active: !1,
                  position: 0,
                  start: 0,
                  origin: f,
                  destination: E,
                  destinationKeys: P,
                  immediate: g,
                  verbose: I,
                  current: null,
                  actionItem: a,
                  actionTypeId: L,
                  eventId: o,
                  eventTarget: u,
                  eventStateKey: c,
                  actionListId: l,
                  groupIndex: s,
                  renderType: v,
                  isCarrier: d,
                  styleProp: M,
                  continuous: O,
                  parameterId: _,
                  actionGroups: b,
                  smoothing: m,
                  restingValue: R,
                  pluginInstance: A,
                  pluginDuration: N,
                  instanceDelay: S,
                  skipMotion: C,
                  skipToValue: h,
                  customEasingFn:
                    Array.isArray(F) && 4 === F.length ? p(F) : void 0,
                });
              }
              case l: {
                let { instanceId: n, time: i } = t.payload;
                return (0, r.mergeIn)(e, [n], {
                  active: !0,
                  complete: !1,
                  start: i,
                });
              }
              case s: {
                let { instanceId: n } = t.payload;
                if (!e[n]) return e;
                let i = {},
                  a = Object.keys(e),
                  { length: r } = a;
                for (let t = 0; t < r; t++) {
                  let r = a[t];
                  r !== n && (i[r] = e[r]);
                }
                return i;
              }
              case d: {
                let n = e,
                  i = Object.keys(e),
                  { length: a } = i;
                for (let o = 0; o < a; o++) {
                  let a = i[o],
                    u = e[a],
                    c = u.continuous ? O : _;
                  n = (0, r.set)(n, a, c(u, t));
                }
                return n;
              }
              default:
                return e;
            }
          };
      },
      1540: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 }),
          Object.defineProperty(t, "ixParameters", {
            enumerable: !0,
            get: function () {
              return o;
            },
          });
        let {
            IX2_RAW_DATA_IMPORTED: i,
            IX2_SESSION_STOPPED: a,
            IX2_PARAMETER_CHANGED: r,
          } = n(7087).IX2EngineActionTypes,
          o = (e = {}, t) => {
            switch (t.type) {
              case i:
                return t.payload.ixParameters || {};
              case a:
                return {};
              case r: {
                let { key: n, value: i } = t.payload;
                return (e[n] = i), e;
              }
              default:
                return e;
            }
          };
      },
      7243: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 }),
          Object.defineProperty(t, "default", {
            enumerable: !0,
            get: function () {
              return d;
            },
          });
        let i = n(9516),
          a = n(4609),
          r = n(628),
          o = n(5862),
          u = n(9468),
          c = n(7718),
          l = n(1540),
          { ixElements: s } = u.IX2ElementsReducer,
          d = (0, i.combineReducers)({
            ixData: a.ixData,
            ixRequest: r.ixRequest,
            ixSession: o.ixSession,
            ixElements: s,
            ixInstances: c.ixInstances,
            ixParameters: l.ixParameters,
          });
      },
      628: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 }),
          Object.defineProperty(t, "ixRequest", {
            enumerable: !0,
            get: function () {
              return d;
            },
          });
        let i = n(7087),
          a = n(1185),
          {
            IX2_PREVIEW_REQUESTED: r,
            IX2_PLAYBACK_REQUESTED: o,
            IX2_STOP_REQUESTED: u,
            IX2_CLEAR_REQUESTED: c,
          } = i.IX2EngineActionTypes,
          l = { preview: {}, playback: {}, stop: {}, clear: {} },
          s = Object.create(null, {
            [r]: { value: "preview" },
            [o]: { value: "playback" },
            [u]: { value: "stop" },
            [c]: { value: "clear" },
          }),
          d = (e = l, t) => {
            if (t.type in s) {
              let n = [s[t.type]];
              return (0, a.setIn)(e, [n], { ...t.payload });
            }
            return e;
          };
      },
      5862: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 }),
          Object.defineProperty(t, "ixSession", {
            enumerable: !0,
            get: function () {
              return I;
            },
          });
        let i = n(7087),
          a = n(1185),
          {
            IX2_SESSION_INITIALIZED: r,
            IX2_SESSION_STARTED: o,
            IX2_TEST_FRAME_RENDERED: u,
            IX2_SESSION_STOPPED: c,
            IX2_EVENT_LISTENER_ADDED: l,
            IX2_EVENT_STATE_CHANGED: s,
            IX2_ANIMATION_FRAME_CHANGED: d,
            IX2_ACTION_LIST_PLAYBACK_CHANGED: f,
            IX2_VIEWPORT_WIDTH_CHANGED: E,
            IX2_MEDIA_QUERIES_DEFINED: p,
          } = i.IX2EngineActionTypes,
          g = {
            active: !1,
            tick: 0,
            eventListeners: [],
            eventState: {},
            playbackState: {},
            viewportWidth: 0,
            mediaQueryKey: null,
            hasBoundaryNodes: !1,
            hasDefinedMediaQueries: !1,
            reducedMotion: !1,
          },
          I = (e = g, t) => {
            switch (t.type) {
              case r: {
                let { hasBoundaryNodes: n, reducedMotion: i } = t.payload;
                return (0, a.merge)(e, {
                  hasBoundaryNodes: n,
                  reducedMotion: i,
                });
              }
              case o:
                return (0, a.set)(e, "active", !0);
              case u: {
                let {
                  payload: { step: n = 20 },
                } = t;
                return (0, a.set)(e, "tick", e.tick + n);
              }
              case c:
                return g;
              case d: {
                let {
                  payload: { now: n },
                } = t;
                return (0, a.set)(e, "tick", n);
              }
              case l: {
                let n = (0, a.addLast)(e.eventListeners, t.payload);
                return (0, a.set)(e, "eventListeners", n);
              }
              case s: {
                let { stateKey: n, newState: i } = t.payload;
                return (0, a.setIn)(e, ["eventState", n], i);
              }
              case f: {
                let { actionListId: n, isPlaying: i } = t.payload;
                return (0, a.setIn)(e, ["playbackState", n], i);
              }
              case E: {
                let { width: n, mediaQueries: i } = t.payload,
                  r = i.length,
                  o = null;
                for (let e = 0; e < r; e++) {
                  let { key: t, min: a, max: r } = i[e];
                  if (n >= a && n <= r) {
                    o = t;
                    break;
                  }
                }
                return (0, a.merge)(e, { viewportWidth: n, mediaQueryKey: o });
              }
              case p:
                return (0, a.set)(e, "hasDefinedMediaQueries", !0);
              default:
                return e;
            }
          };
      },
      7377: function (e, t) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var n = {
          clearPlugin: function () {
            return s;
          },
          createPluginInstance: function () {
            return c;
          },
          getPluginConfig: function () {
            return a;
          },
          getPluginDestination: function () {
            return u;
          },
          getPluginDuration: function () {
            return r;
          },
          getPluginOrigin: function () {
            return o;
          },
          renderPlugin: function () {
            return l;
          },
        };
        for (var i in n)
          Object.defineProperty(t, i, { enumerable: !0, get: n[i] });
        let a = (e) => e.value,
          r = (e, t) => {
            if ("auto" !== t.config.duration) return null;
            let n = parseFloat(e.getAttribute("data-duration"));
            return n > 0
              ? 1e3 * n
              : 1e3 * parseFloat(e.getAttribute("data-default-duration"));
          },
          o = (e) => e || { value: 0 },
          u = (e) => ({ value: e.value }),
          c = (e) => {
            let t = window.Webflow.require("lottie");
            if (!t) return null;
            let n = t.createInstance(e);
            return n.stop(), n.setSubframe(!0), n;
          },
          l = (e, t, n) => {
            if (!e) return;
            let i = t[n.actionTypeId].value / 100;
            e.goToFrame(e.frames * i);
          },
          s = (e) => {
            let t = window.Webflow.require("lottie");
            t && t.createInstance(e).stop();
          };
      },
      2570: function (e, t) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var n = {
          clearPlugin: function () {
            return p;
          },
          createPluginInstance: function () {
            return f;
          },
          getPluginConfig: function () {
            return c;
          },
          getPluginDestination: function () {
            return d;
          },
          getPluginDuration: function () {
            return l;
          },
          getPluginOrigin: function () {
            return s;
          },
          renderPlugin: function () {
            return E;
          },
        };
        for (var i in n)
          Object.defineProperty(t, i, { enumerable: !0, get: n[i] });
        let a = "--wf-rive-fit",
          r = "--wf-rive-alignment",
          o = (e) => document.querySelector(`[data-w-id="${e}"]`),
          u = () => window.Webflow.require("rive"),
          c = (e, t) => e.value.inputs[t],
          l = () => null,
          s = (e, t) => {
            if (e) return e;
            let n = {},
              { inputs: i = {} } = t.config.value;
            for (let e in i) null == i[e] && (n[e] = 0);
            return n;
          },
          d = (e) => e.value.inputs ?? {},
          f = (e, t) => {
            if ((t.config?.target?.selectorGuids || []).length > 0) return e;
            let n = t?.config?.target?.pluginElement;
            return n ? o(n) : null;
          },
          E = (e, { PLUGIN_RIVE: t }, n) => {
            let i = u();
            if (!i) return;
            let o = i.getInstance(e),
              c = i.rive.StateMachineInputType,
              { name: l, inputs: s = {} } = n.config.value || {};
            function d(e) {
              if (e.loaded) n();
              else {
                let t = () => {
                  n(), e?.off("load", t);
                };
                e?.on("load", t);
              }
              function n() {
                let n = e.stateMachineInputs(l);
                if (null != n) {
                  if ((e.isPlaying || e.play(l, !1), a in s || r in s)) {
                    let t = e.layout,
                      n = s[a] ?? t.fit,
                      i = s[r] ?? t.alignment;
                    (n !== t.fit || i !== t.alignment) &&
                      (e.layout = t.copyWith({ fit: n, alignment: i }));
                  }
                  for (let e in s) {
                    if (e === a || e === r) continue;
                    let i = n.find((t) => t.name === e);
                    if (null != i)
                      switch (i.type) {
                        case c.Boolean:
                          null != s[e] && (i.value = !!s[e]);
                          break;
                        case c.Number: {
                          let n = t[e];
                          null != n && (i.value = n);
                          break;
                        }
                        case c.Trigger:
                          s[e] && i.fire();
                      }
                  }
                }
              }
            }
            o?.rive ? d(o.rive) : i.setLoadHandler(e, d);
          },
          p = (e, t) => null;
      },
      2866: function (e, t) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var n = {
          clearPlugin: function () {
            return p;
          },
          createPluginInstance: function () {
            return f;
          },
          getPluginConfig: function () {
            return u;
          },
          getPluginDestination: function () {
            return d;
          },
          getPluginDuration: function () {
            return c;
          },
          getPluginOrigin: function () {
            return s;
          },
          renderPlugin: function () {
            return E;
          },
        };
        for (var i in n)
          Object.defineProperty(t, i, { enumerable: !0, get: n[i] });
        let a = (e) => document.querySelector(`[data-w-id="${e}"]`),
          r = () => window.Webflow.require("spline"),
          o = (e, t) => e.filter((e) => !t.includes(e)),
          u = (e, t) => e.value[t],
          c = () => null,
          l = Object.freeze({
            positionX: 0,
            positionY: 0,
            positionZ: 0,
            rotationX: 0,
            rotationY: 0,
            rotationZ: 0,
            scaleX: 1,
            scaleY: 1,
            scaleZ: 1,
          }),
          s = (e, t) => {
            let n = Object.keys(t.config.value);
            if (e) {
              let t = o(n, Object.keys(e));
              return t.length ? t.reduce((e, t) => ((e[t] = l[t]), e), e) : e;
            }
            return n.reduce((e, t) => ((e[t] = l[t]), e), {});
          },
          d = (e) => e.value,
          f = (e, t) => {
            let n = t?.config?.target?.pluginElement;
            return n ? a(n) : null;
          },
          E = (e, t, n) => {
            let i = r();
            if (!i) return;
            let a = i.getInstance(e),
              o = n.config.target.objectId,
              u = (e) => {
                if (!e)
                  throw Error("Invalid spline app passed to renderSpline");
                let n = o && e.findObjectById(o);
                if (!n) return;
                let { PLUGIN_SPLINE: i } = t;
                null != i.positionX && (n.position.x = i.positionX),
                  null != i.positionY && (n.position.y = i.positionY),
                  null != i.positionZ && (n.position.z = i.positionZ),
                  null != i.rotationX && (n.rotation.x = i.rotationX),
                  null != i.rotationY && (n.rotation.y = i.rotationY),
                  null != i.rotationZ && (n.rotation.z = i.rotationZ),
                  null != i.scaleX && (n.scale.x = i.scaleX),
                  null != i.scaleY && (n.scale.y = i.scaleY),
                  null != i.scaleZ && (n.scale.z = i.scaleZ);
              };
            a ? u(a.spline) : i.setLoadHandler(e, u);
          },
          p = () => null;
      },
      1407: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i = {
          clearPlugin: function () {
            return E;
          },
          createPluginInstance: function () {
            return s;
          },
          getPluginConfig: function () {
            return o;
          },
          getPluginDestination: function () {
            return l;
          },
          getPluginDuration: function () {
            return u;
          },
          getPluginOrigin: function () {
            return c;
          },
          renderPlugin: function () {
            return f;
          },
        };
        for (var a in i)
          Object.defineProperty(t, a, { enumerable: !0, get: i[a] });
        let r = n(380),
          o = (e, t) => e.value[t],
          u = () => null,
          c = (e, t) => {
            if (e) return e;
            let n = t.config.value,
              i = t.config.target.objectId,
              a = getComputedStyle(document.documentElement).getPropertyValue(
                i
              );
            return null != n.size
              ? { size: parseInt(a, 10) }
              : "%" === n.unit || "-" === n.unit
              ? { size: parseFloat(a) }
              : null != n.red && null != n.green && null != n.blue
              ? (0, r.normalizeColor)(a)
              : void 0;
          },
          l = (e) => e.value,
          s = () => null,
          d = {
            color: {
              match: ({ red: e, green: t, blue: n, alpha: i }) =>
                [e, t, n, i].every((e) => null != e),
              getValue: ({ red: e, green: t, blue: n, alpha: i }) =>
                `rgba(${e}, ${t}, ${n}, ${i})`,
            },
            size: {
              match: ({ size: e }) => null != e,
              getValue: ({ size: e }, t) => ("-" === t ? e : `${e}${t}`),
            },
          },
          f = (e, t, n) => {
            let {
                target: { objectId: i },
                value: { unit: a },
              } = n.config,
              r = t.PLUGIN_VARIABLE,
              o = Object.values(d).find((e) => e.match(r, a));
            o &&
              document.documentElement.style.setProperty(i, o.getValue(r, a));
          },
          E = (e, t) => {
            let n = t.config.target.objectId;
            document.documentElement.style.removeProperty(n);
          };
      },
      3690: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 }),
          Object.defineProperty(t, "pluginMethodMap", {
            enumerable: !0,
            get: function () {
              return s;
            },
          });
        let i = n(7087),
          a = l(n(7377)),
          r = l(n(2866)),
          o = l(n(2570)),
          u = l(n(1407));
        function c(e) {
          if ("function" != typeof WeakMap) return null;
          var t = new WeakMap(),
            n = new WeakMap();
          return (c = function (e) {
            return e ? n : t;
          })(e);
        }
        function l(e, t) {
          if (!t && e && e.__esModule) return e;
          if (null === e || ("object" != typeof e && "function" != typeof e))
            return { default: e };
          var n = c(t);
          if (n && n.has(e)) return n.get(e);
          var i = { __proto__: null },
            a = Object.defineProperty && Object.getOwnPropertyDescriptor;
          for (var r in e)
            if ("default" !== r && Object.prototype.hasOwnProperty.call(e, r)) {
              var o = a ? Object.getOwnPropertyDescriptor(e, r) : null;
              o && (o.get || o.set)
                ? Object.defineProperty(i, r, o)
                : (i[r] = e[r]);
            }
          return (i.default = e), n && n.set(e, i), i;
        }
        let s = new Map([
          [i.ActionTypeConsts.PLUGIN_LOTTIE, { ...a }],
          [i.ActionTypeConsts.PLUGIN_SPLINE, { ...r }],
          [i.ActionTypeConsts.PLUGIN_RIVE, { ...o }],
          [i.ActionTypeConsts.PLUGIN_VARIABLE, { ...u }],
        ]);
      },
      8023: function (e, t) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var n = {
          IX2_ACTION_LIST_PLAYBACK_CHANGED: function () {
            return _;
          },
          IX2_ANIMATION_FRAME_CHANGED: function () {
            return p;
          },
          IX2_CLEAR_REQUESTED: function () {
            return d;
          },
          IX2_ELEMENT_STATE_CHANGED: function () {
            return O;
          },
          IX2_EVENT_LISTENER_ADDED: function () {
            return f;
          },
          IX2_EVENT_STATE_CHANGED: function () {
            return E;
          },
          IX2_INSTANCE_ADDED: function () {
            return I;
          },
          IX2_INSTANCE_REMOVED: function () {
            return y;
          },
          IX2_INSTANCE_STARTED: function () {
            return T;
          },
          IX2_MEDIA_QUERIES_DEFINED: function () {
            return m;
          },
          IX2_PARAMETER_CHANGED: function () {
            return g;
          },
          IX2_PLAYBACK_REQUESTED: function () {
            return l;
          },
          IX2_PREVIEW_REQUESTED: function () {
            return c;
          },
          IX2_RAW_DATA_IMPORTED: function () {
            return a;
          },
          IX2_SESSION_INITIALIZED: function () {
            return r;
          },
          IX2_SESSION_STARTED: function () {
            return o;
          },
          IX2_SESSION_STOPPED: function () {
            return u;
          },
          IX2_STOP_REQUESTED: function () {
            return s;
          },
          IX2_TEST_FRAME_RENDERED: function () {
            return R;
          },
          IX2_VIEWPORT_WIDTH_CHANGED: function () {
            return b;
          },
        };
        for (var i in n)
          Object.defineProperty(t, i, { enumerable: !0, get: n[i] });
        let a = "IX2_RAW_DATA_IMPORTED",
          r = "IX2_SESSION_INITIALIZED",
          o = "IX2_SESSION_STARTED",
          u = "IX2_SESSION_STOPPED",
          c = "IX2_PREVIEW_REQUESTED",
          l = "IX2_PLAYBACK_REQUESTED",
          s = "IX2_STOP_REQUESTED",
          d = "IX2_CLEAR_REQUESTED",
          f = "IX2_EVENT_LISTENER_ADDED",
          E = "IX2_EVENT_STATE_CHANGED",
          p = "IX2_ANIMATION_FRAME_CHANGED",
          g = "IX2_PARAMETER_CHANGED",
          I = "IX2_INSTANCE_ADDED",
          T = "IX2_INSTANCE_STARTED",
          y = "IX2_INSTANCE_REMOVED",
          O = "IX2_ELEMENT_STATE_CHANGED",
          _ = "IX2_ACTION_LIST_PLAYBACK_CHANGED",
          b = "IX2_VIEWPORT_WIDTH_CHANGED",
          m = "IX2_MEDIA_QUERIES_DEFINED",
          R = "IX2_TEST_FRAME_RENDERED";
      },
      2686: function (e, t) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var n = {
          ABSTRACT_NODE: function () {
            return et;
          },
          AUTO: function () {
            return W;
          },
          BACKGROUND: function () {
            return w;
          },
          BACKGROUND_COLOR: function () {
            return G;
          },
          BAR_DELIMITER: function () {
            return z;
          },
          BORDER_COLOR: function () {
            return x;
          },
          BOUNDARY_SELECTOR: function () {
            return c;
          },
          CHILDREN: function () {
            return Q;
          },
          COLON_DELIMITER: function () {
            return H;
          },
          COLOR: function () {
            return X;
          },
          COMMA_DELIMITER: function () {
            return Y;
          },
          CONFIG_UNIT: function () {
            return I;
          },
          CONFIG_VALUE: function () {
            return f;
          },
          CONFIG_X_UNIT: function () {
            return E;
          },
          CONFIG_X_VALUE: function () {
            return l;
          },
          CONFIG_Y_UNIT: function () {
            return p;
          },
          CONFIG_Y_VALUE: function () {
            return s;
          },
          CONFIG_Z_UNIT: function () {
            return g;
          },
          CONFIG_Z_VALUE: function () {
            return d;
          },
          DISPLAY: function () {
            return k;
          },
          FILTER: function () {
            return F;
          },
          FLEX: function () {
            return j;
          },
          FONT_VARIATION_SETTINGS: function () {
            return V;
          },
          HEIGHT: function () {
            return U;
          },
          HTML_ELEMENT: function () {
            return J;
          },
          IMMEDIATE_CHILDREN: function () {
            return $;
          },
          IX2_ID_DELIMITER: function () {
            return a;
          },
          OPACITY: function () {
            return P;
          },
          PARENT: function () {
            return q;
          },
          PLAIN_OBJECT: function () {
            return ee;
          },
          PRESERVE_3D: function () {
            return Z;
          },
          RENDER_GENERAL: function () {
            return ei;
          },
          RENDER_PLUGIN: function () {
            return er;
          },
          RENDER_STYLE: function () {
            return ea;
          },
          RENDER_TRANSFORM: function () {
            return en;
          },
          ROTATE_X: function () {
            return S;
          },
          ROTATE_Y: function () {
            return C;
          },
          ROTATE_Z: function () {
            return h;
          },
          SCALE_3D: function () {
            return N;
          },
          SCALE_X: function () {
            return m;
          },
          SCALE_Y: function () {
            return R;
          },
          SCALE_Z: function () {
            return A;
          },
          SIBLINGS: function () {
            return K;
          },
          SKEW: function () {
            return L;
          },
          SKEW_X: function () {
            return v;
          },
          SKEW_Y: function () {
            return M;
          },
          TRANSFORM: function () {
            return T;
          },
          TRANSLATE_3D: function () {
            return b;
          },
          TRANSLATE_X: function () {
            return y;
          },
          TRANSLATE_Y: function () {
            return O;
          },
          TRANSLATE_Z: function () {
            return _;
          },
          WF_PAGE: function () {
            return r;
          },
          WIDTH: function () {
            return D;
          },
          WILL_CHANGE: function () {
            return B;
          },
          W_MOD_IX: function () {
            return u;
          },
          W_MOD_JS: function () {
            return o;
          },
        };
        for (var i in n)
          Object.defineProperty(t, i, { enumerable: !0, get: n[i] });
        let a = "|",
          r = "data-wf-page",
          o = "w-mod-js",
          u = "w-mod-ix",
          c = ".w-dyn-item",
          l = "xValue",
          s = "yValue",
          d = "zValue",
          f = "value",
          E = "xUnit",
          p = "yUnit",
          g = "zUnit",
          I = "unit",
          T = "transform",
          y = "translateX",
          O = "translateY",
          _ = "translateZ",
          b = "translate3d",
          m = "scaleX",
          R = "scaleY",
          A = "scaleZ",
          N = "scale3d",
          S = "rotateX",
          C = "rotateY",
          h = "rotateZ",
          L = "skew",
          v = "skewX",
          M = "skewY",
          P = "opacity",
          F = "filter",
          V = "font-variation-settings",
          D = "width",
          U = "height",
          G = "backgroundColor",
          w = "background",
          x = "borderColor",
          X = "color",
          k = "display",
          j = "flex",
          B = "willChange",
          W = "AUTO",
          Y = ",",
          H = ":",
          z = "|",
          Q = "CHILDREN",
          $ = "IMMEDIATE_CHILDREN",
          K = "SIBLINGS",
          q = "PARENT",
          Z = "preserve-3d",
          J = "HTML_ELEMENT",
          ee = "PLAIN_OBJECT",
          et = "ABSTRACT_NODE",
          en = "RENDER_TRANSFORM",
          ei = "RENDER_GENERAL",
          ea = "RENDER_STYLE",
          er = "RENDER_PLUGIN";
      },
      262: function (e, t) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var n = {
          ActionAppliesTo: function () {
            return r;
          },
          ActionTypeConsts: function () {
            return a;
          },
        };
        for (var i in n)
          Object.defineProperty(t, i, { enumerable: !0, get: n[i] });
        let a = {
            TRANSFORM_MOVE: "TRANSFORM_MOVE",
            TRANSFORM_SCALE: "TRANSFORM_SCALE",
            TRANSFORM_ROTATE: "TRANSFORM_ROTATE",
            TRANSFORM_SKEW: "TRANSFORM_SKEW",
            STYLE_OPACITY: "STYLE_OPACITY",
            STYLE_SIZE: "STYLE_SIZE",
            STYLE_FILTER: "STYLE_FILTER",
            STYLE_FONT_VARIATION: "STYLE_FONT_VARIATION",
            STYLE_BACKGROUND_COLOR: "STYLE_BACKGROUND_COLOR",
            STYLE_BORDER: "STYLE_BORDER",
            STYLE_TEXT_COLOR: "STYLE_TEXT_COLOR",
            OBJECT_VALUE: "OBJECT_VALUE",
            PLUGIN_LOTTIE: "PLUGIN_LOTTIE",
            PLUGIN_SPLINE: "PLUGIN_SPLINE",
            PLUGIN_RIVE: "PLUGIN_RIVE",
            PLUGIN_VARIABLE: "PLUGIN_VARIABLE",
            GENERAL_DISPLAY: "GENERAL_DISPLAY",
            GENERAL_START_ACTION: "GENERAL_START_ACTION",
            GENERAL_CONTINUOUS_ACTION: "GENERAL_CONTINUOUS_ACTION",
            GENERAL_COMBO_CLASS: "GENERAL_COMBO_CLASS",
            GENERAL_STOP_ACTION: "GENERAL_STOP_ACTION",
            GENERAL_LOOP: "GENERAL_LOOP",
            STYLE_BOX_SHADOW: "STYLE_BOX_SHADOW",
          },
          r = {
            ELEMENT: "ELEMENT",
            ELEMENT_CLASS: "ELEMENT_CLASS",
            TRIGGER_ELEMENT: "TRIGGER_ELEMENT",
          };
      },
      7087: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i = {
          ActionTypeConsts: function () {
            return o.ActionTypeConsts;
          },
          IX2EngineActionTypes: function () {
            return u;
          },
          IX2EngineConstants: function () {
            return c;
          },
          QuickEffectIds: function () {
            return r.QuickEffectIds;
          },
        };
        for (var a in i)
          Object.defineProperty(t, a, { enumerable: !0, get: i[a] });
        let r = l(n(1833), t),
          o = l(n(262), t);
        l(n(8704), t), l(n(3213), t);
        let u = d(n(8023)),
          c = d(n(2686));
        function l(e, t) {
          return (
            Object.keys(e).forEach(function (n) {
              "default" === n ||
                Object.prototype.hasOwnProperty.call(t, n) ||
                Object.defineProperty(t, n, {
                  enumerable: !0,
                  get: function () {
                    return e[n];
                  },
                });
            }),
            e
          );
        }
        function s(e) {
          if ("function" != typeof WeakMap) return null;
          var t = new WeakMap(),
            n = new WeakMap();
          return (s = function (e) {
            return e ? n : t;
          })(e);
        }
        function d(e, t) {
          if (!t && e && e.__esModule) return e;
          if (null === e || ("object" != typeof e && "function" != typeof e))
            return { default: e };
          var n = s(t);
          if (n && n.has(e)) return n.get(e);
          var i = { __proto__: null },
            a = Object.defineProperty && Object.getOwnPropertyDescriptor;
          for (var r in e)
            if ("default" !== r && Object.prototype.hasOwnProperty.call(e, r)) {
              var o = a ? Object.getOwnPropertyDescriptor(e, r) : null;
              o && (o.get || o.set)
                ? Object.defineProperty(i, r, o)
                : (i[r] = e[r]);
            }
          return (i.default = e), n && n.set(e, i), i;
        }
      },
      3213: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 }),
          Object.defineProperty(t, "ReducedMotionTypes", {
            enumerable: !0,
            get: function () {
              return s;
            },
          });
        let {
            TRANSFORM_MOVE: i,
            TRANSFORM_SCALE: a,
            TRANSFORM_ROTATE: r,
            TRANSFORM_SKEW: o,
            STYLE_SIZE: u,
            STYLE_FILTER: c,
            STYLE_FONT_VARIATION: l,
          } = n(262).ActionTypeConsts,
          s = { [i]: !0, [a]: !0, [r]: !0, [o]: !0, [u]: !0, [c]: !0, [l]: !0 };
      },
      1833: function (e, t) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var n = {
          EventAppliesTo: function () {
            return r;
          },
          EventBasedOn: function () {
            return o;
          },
          EventContinuousMouseAxes: function () {
            return u;
          },
          EventLimitAffectedElements: function () {
            return c;
          },
          EventTypeConsts: function () {
            return a;
          },
          QuickEffectDirectionConsts: function () {
            return s;
          },
          QuickEffectIds: function () {
            return l;
          },
        };
        for (var i in n)
          Object.defineProperty(t, i, { enumerable: !0, get: n[i] });
        let a = {
            NAVBAR_OPEN: "NAVBAR_OPEN",
            NAVBAR_CLOSE: "NAVBAR_CLOSE",
            TAB_ACTIVE: "TAB_ACTIVE",
            TAB_INACTIVE: "TAB_INACTIVE",
            SLIDER_ACTIVE: "SLIDER_ACTIVE",
            SLIDER_INACTIVE: "SLIDER_INACTIVE",
            DROPDOWN_OPEN: "DROPDOWN_OPEN",
            DROPDOWN_CLOSE: "DROPDOWN_CLOSE",
            MOUSE_CLICK: "MOUSE_CLICK",
            MOUSE_SECOND_CLICK: "MOUSE_SECOND_CLICK",
            MOUSE_DOWN: "MOUSE_DOWN",
            MOUSE_UP: "MOUSE_UP",
            MOUSE_OVER: "MOUSE_OVER",
            MOUSE_OUT: "MOUSE_OUT",
            MOUSE_MOVE: "MOUSE_MOVE",
            MOUSE_MOVE_IN_VIEWPORT: "MOUSE_MOVE_IN_VIEWPORT",
            SCROLL_INTO_VIEW: "SCROLL_INTO_VIEW",
            SCROLL_OUT_OF_VIEW: "SCROLL_OUT_OF_VIEW",
            SCROLLING_IN_VIEW: "SCROLLING_IN_VIEW",
            ECOMMERCE_CART_OPEN: "ECOMMERCE_CART_OPEN",
            ECOMMERCE_CART_CLOSE: "ECOMMERCE_CART_CLOSE",
            PAGE_START: "PAGE_START",
            PAGE_FINISH: "PAGE_FINISH",
            PAGE_SCROLL_UP: "PAGE_SCROLL_UP",
            PAGE_SCROLL_DOWN: "PAGE_SCROLL_DOWN",
            PAGE_SCROLL: "PAGE_SCROLL",
          },
          r = { ELEMENT: "ELEMENT", CLASS: "CLASS", PAGE: "PAGE" },
          o = { ELEMENT: "ELEMENT", VIEWPORT: "VIEWPORT" },
          u = { X_AXIS: "X_AXIS", Y_AXIS: "Y_AXIS" },
          c = {
            CHILDREN: "CHILDREN",
            SIBLINGS: "SIBLINGS",
            IMMEDIATE_CHILDREN: "IMMEDIATE_CHILDREN",
          },
          l = {
            FADE_EFFECT: "FADE_EFFECT",
            SLIDE_EFFECT: "SLIDE_EFFECT",
            GROW_EFFECT: "GROW_EFFECT",
            SHRINK_EFFECT: "SHRINK_EFFECT",
            SPIN_EFFECT: "SPIN_EFFECT",
            FLY_EFFECT: "FLY_EFFECT",
            POP_EFFECT: "POP_EFFECT",
            FLIP_EFFECT: "FLIP_EFFECT",
            JIGGLE_EFFECT: "JIGGLE_EFFECT",
            PULSE_EFFECT: "PULSE_EFFECT",
            DROP_EFFECT: "DROP_EFFECT",
            BLINK_EFFECT: "BLINK_EFFECT",
            BOUNCE_EFFECT: "BOUNCE_EFFECT",
            FLIP_LEFT_TO_RIGHT_EFFECT: "FLIP_LEFT_TO_RIGHT_EFFECT",
            FLIP_RIGHT_TO_LEFT_EFFECT: "FLIP_RIGHT_TO_LEFT_EFFECT",
            RUBBER_BAND_EFFECT: "RUBBER_BAND_EFFECT",
            JELLO_EFFECT: "JELLO_EFFECT",
            GROW_BIG_EFFECT: "GROW_BIG_EFFECT",
            SHRINK_BIG_EFFECT: "SHRINK_BIG_EFFECT",
            PLUGIN_LOTTIE_EFFECT: "PLUGIN_LOTTIE_EFFECT",
          },
          s = {
            LEFT: "LEFT",
            RIGHT: "RIGHT",
            BOTTOM: "BOTTOM",
            TOP: "TOP",
            BOTTOM_LEFT: "BOTTOM_LEFT",
            BOTTOM_RIGHT: "BOTTOM_RIGHT",
            TOP_RIGHT: "TOP_RIGHT",
            TOP_LEFT: "TOP_LEFT",
            CLOCKWISE: "CLOCKWISE",
            COUNTER_CLOCKWISE: "COUNTER_CLOCKWISE",
          };
      },
      8704: function (e, t) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 }),
          Object.defineProperty(t, "InteractionTypeConsts", {
            enumerable: !0,
            get: function () {
              return n;
            },
          });
        let n = {
          MOUSE_CLICK_INTERACTION: "MOUSE_CLICK_INTERACTION",
          MOUSE_HOVER_INTERACTION: "MOUSE_HOVER_INTERACTION",
          MOUSE_MOVE_INTERACTION: "MOUSE_MOVE_INTERACTION",
          SCROLL_INTO_VIEW_INTERACTION: "SCROLL_INTO_VIEW_INTERACTION",
          SCROLLING_IN_VIEW_INTERACTION: "SCROLLING_IN_VIEW_INTERACTION",
          MOUSE_MOVE_IN_VIEWPORT_INTERACTION:
            "MOUSE_MOVE_IN_VIEWPORT_INTERACTION",
          PAGE_IS_SCROLLING_INTERACTION: "PAGE_IS_SCROLLING_INTERACTION",
          PAGE_LOAD_INTERACTION: "PAGE_LOAD_INTERACTION",
          PAGE_SCROLLED_INTERACTION: "PAGE_SCROLLED_INTERACTION",
          NAVBAR_INTERACTION: "NAVBAR_INTERACTION",
          DROPDOWN_INTERACTION: "DROPDOWN_INTERACTION",
          ECOMMERCE_CART_INTERACTION: "ECOMMERCE_CART_INTERACTION",
          TAB_INTERACTION: "TAB_INTERACTION",
          SLIDER_INTERACTION: "SLIDER_INTERACTION",
        };
      },
      380: function (e, t) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 }),
          Object.defineProperty(t, "normalizeColor", {
            enumerable: !0,
            get: function () {
              return i;
            },
          });
        let n = {
          aliceblue: "#F0F8FF",
          antiquewhite: "#FAEBD7",
          aqua: "#00FFFF",
          aquamarine: "#7FFFD4",
          azure: "#F0FFFF",
          beige: "#F5F5DC",
          bisque: "#FFE4C4",
          black: "#000000",
          blanchedalmond: "#FFEBCD",
          blue: "#0000FF",
          blueviolet: "#8A2BE2",
          brown: "#A52A2A",
          burlywood: "#DEB887",
          cadetblue: "#5F9EA0",
          chartreuse: "#7FFF00",
          chocolate: "#D2691E",
          coral: "#FF7F50",
          cornflowerblue: "#6495ED",
          cornsilk: "#FFF8DC",
          crimson: "#DC143C",
          cyan: "#00FFFF",
          darkblue: "#00008B",
          darkcyan: "#008B8B",
          darkgoldenrod: "#B8860B",
          darkgray: "#A9A9A9",
          darkgreen: "#006400",
          darkgrey: "#A9A9A9",
          darkkhaki: "#BDB76B",
          darkmagenta: "#8B008B",
          darkolivegreen: "#556B2F",
          darkorange: "#FF8C00",
          darkorchid: "#9932CC",
          darkred: "#8B0000",
          darksalmon: "#E9967A",
          darkseagreen: "#8FBC8F",
          darkslateblue: "#483D8B",
          darkslategray: "#2F4F4F",
          darkslategrey: "#2F4F4F",
          darkturquoise: "#00CED1",
          darkviolet: "#9400D3",
          deeppink: "#FF1493",
          deepskyblue: "#00BFFF",
          dimgray: "#696969",
          dimgrey: "#696969",
          dodgerblue: "#1E90FF",
          firebrick: "#B22222",
          floralwhite: "#FFFAF0",
          forestgreen: "#228B22",
          fuchsia: "#FF00FF",
          gainsboro: "#DCDCDC",
          ghostwhite: "#F8F8FF",
          gold: "#FFD700",
          goldenrod: "#DAA520",
          gray: "#808080",
          green: "#008000",
          greenyellow: "#ADFF2F",
          grey: "#808080",
          honeydew: "#F0FFF0",
          hotpink: "#FF69B4",
          indianred: "#CD5C5C",
          indigo: "#4B0082",
          ivory: "#FFFFF0",
          khaki: "#F0E68C",
          lavender: "#E6E6FA",
          lavenderblush: "#FFF0F5",
          lawngreen: "#7CFC00",
          lemonchiffon: "#FFFACD",
          lightblue: "#ADD8E6",
          lightcoral: "#F08080",
          lightcyan: "#E0FFFF",
          lightgoldenrodyellow: "#FAFAD2",
          lightgray: "#D3D3D3",
          lightgreen: "#90EE90",
          lightgrey: "#D3D3D3",
          lightpink: "#FFB6C1",
          lightsalmon: "#FFA07A",
          lightseagreen: "#20B2AA",
          lightskyblue: "#87CEFA",
          lightslategray: "#778899",
          lightslategrey: "#778899",
          lightsteelblue: "#B0C4DE",
          lightyellow: "#FFFFE0",
          lime: "#00FF00",
          limegreen: "#32CD32",
          linen: "#FAF0E6",
          magenta: "#FF00FF",
          maroon: "#800000",
          mediumaquamarine: "#66CDAA",
          mediumblue: "#0000CD",
          mediumorchid: "#BA55D3",
          mediumpurple: "#9370DB",
          mediumseagreen: "#3CB371",
          mediumslateblue: "#7B68EE",
          mediumspringgreen: "#00FA9A",
          mediumturquoise: "#48D1CC",
          mediumvioletred: "#C71585",
          midnightblue: "#191970",
          mintcream: "#F5FFFA",
          mistyrose: "#FFE4E1",
          moccasin: "#FFE4B5",
          navajowhite: "#FFDEAD",
          navy: "#000080",
          oldlace: "#FDF5E6",
          olive: "#808000",
          olivedrab: "#6B8E23",
          orange: "#FFA500",
          orangered: "#FF4500",
          orchid: "#DA70D6",
          palegoldenrod: "#EEE8AA",
          palegreen: "#98FB98",
          paleturquoise: "#AFEEEE",
          palevioletred: "#DB7093",
          papayawhip: "#FFEFD5",
          peachpuff: "#FFDAB9",
          peru: "#CD853F",
          pink: "#FFC0CB",
          plum: "#DDA0DD",
          powderblue: "#B0E0E6",
          purple: "#800080",
          rebeccapurple: "#663399",
          red: "#FF0000",
          rosybrown: "#BC8F8F",
          royalblue: "#4169E1",
          saddlebrown: "#8B4513",
          salmon: "#FA8072",
          sandybrown: "#F4A460",
          seagreen: "#2E8B57",
          seashell: "#FFF5EE",
          sienna: "#A0522D",
          silver: "#C0C0C0",
          skyblue: "#87CEEB",
          slateblue: "#6A5ACD",
          slategray: "#708090",
          slategrey: "#708090",
          snow: "#FFFAFA",
          springgreen: "#00FF7F",
          steelblue: "#4682B4",
          tan: "#D2B48C",
          teal: "#008080",
          thistle: "#D8BFD8",
          tomato: "#FF6347",
          turquoise: "#40E0D0",
          violet: "#EE82EE",
          wheat: "#F5DEB3",
          white: "#FFFFFF",
          whitesmoke: "#F5F5F5",
          yellow: "#FFFF00",
          yellowgreen: "#9ACD32",
        };
        function i(e) {
          let t,
            i,
            a,
            r = 1,
            o = e.replace(/\s/g, "").toLowerCase(),
            u = ("string" == typeof n[o] ? n[o].toLowerCase() : null) || o;
          if (u.startsWith("#")) {
            let e = u.substring(1);
            3 === e.length || 4 === e.length
              ? ((t = parseInt(e[0] + e[0], 16)),
                (i = parseInt(e[1] + e[1], 16)),
                (a = parseInt(e[2] + e[2], 16)),
                4 === e.length && (r = parseInt(e[3] + e[3], 16) / 255))
              : (6 === e.length || 8 === e.length) &&
                ((t = parseInt(e.substring(0, 2), 16)),
                (i = parseInt(e.substring(2, 4), 16)),
                (a = parseInt(e.substring(4, 6), 16)),
                8 === e.length && (r = parseInt(e.substring(6, 8), 16) / 255));
          } else if (u.startsWith("rgba")) {
            let e = u.match(/rgba\(([^)]+)\)/)[1].split(",");
            (t = parseInt(e[0], 10)),
              (i = parseInt(e[1], 10)),
              (a = parseInt(e[2], 10)),
              (r = parseFloat(e[3]));
          } else if (u.startsWith("rgb")) {
            let e = u.match(/rgb\(([^)]+)\)/)[1].split(",");
            (t = parseInt(e[0], 10)),
              (i = parseInt(e[1], 10)),
              (a = parseInt(e[2], 10));
          } else if (u.startsWith("hsla")) {
            let e,
              n,
              o,
              c = u.match(/hsla\(([^)]+)\)/)[1].split(","),
              l = parseFloat(c[0]),
              s = parseFloat(c[1].replace("%", "")) / 100,
              d = parseFloat(c[2].replace("%", "")) / 100;
            r = parseFloat(c[3]);
            let f = (1 - Math.abs(2 * d - 1)) * s,
              E = f * (1 - Math.abs(((l / 60) % 2) - 1)),
              p = d - f / 2;
            l >= 0 && l < 60
              ? ((e = f), (n = E), (o = 0))
              : l >= 60 && l < 120
              ? ((e = E), (n = f), (o = 0))
              : l >= 120 && l < 180
              ? ((e = 0), (n = f), (o = E))
              : l >= 180 && l < 240
              ? ((e = 0), (n = E), (o = f))
              : l >= 240 && l < 300
              ? ((e = E), (n = 0), (o = f))
              : ((e = f), (n = 0), (o = E)),
              (t = Math.round((e + p) * 255)),
              (i = Math.round((n + p) * 255)),
              (a = Math.round((o + p) * 255));
          } else if (u.startsWith("hsl")) {
            let e,
              n,
              r,
              o = u.match(/hsl\(([^)]+)\)/)[1].split(","),
              c = parseFloat(o[0]),
              l = parseFloat(o[1].replace("%", "")) / 100,
              s = parseFloat(o[2].replace("%", "")) / 100,
              d = (1 - Math.abs(2 * s - 1)) * l,
              f = d * (1 - Math.abs(((c / 60) % 2) - 1)),
              E = s - d / 2;
            c >= 0 && c < 60
              ? ((e = d), (n = f), (r = 0))
              : c >= 60 && c < 120
              ? ((e = f), (n = d), (r = 0))
              : c >= 120 && c < 180
              ? ((e = 0), (n = d), (r = f))
              : c >= 180 && c < 240
              ? ((e = 0), (n = f), (r = d))
              : c >= 240 && c < 300
              ? ((e = f), (n = 0), (r = d))
              : ((e = d), (n = 0), (r = f)),
              (t = Math.round((e + E) * 255)),
              (i = Math.round((n + E) * 255)),
              (a = Math.round((r + E) * 255));
          }
          if (Number.isNaN(t) || Number.isNaN(i) || Number.isNaN(a))
            throw Error(
              `Invalid color in [ix2/shared/utils/normalizeColor.js] '${e}'`
            );
          return { red: t, green: i, blue: a, alpha: r };
        }
      },
      9468: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i = {
          IX2BrowserSupport: function () {
            return r;
          },
          IX2EasingUtils: function () {
            return u;
          },
          IX2Easings: function () {
            return o;
          },
          IX2ElementsReducer: function () {
            return c;
          },
          IX2VanillaPlugins: function () {
            return l;
          },
          IX2VanillaUtils: function () {
            return s;
          },
        };
        for (var a in i)
          Object.defineProperty(t, a, { enumerable: !0, get: i[a] });
        let r = f(n(2662)),
          o = f(n(8686)),
          u = f(n(3767)),
          c = f(n(5861)),
          l = f(n(1799)),
          s = f(n(4124));
        function d(e) {
          if ("function" != typeof WeakMap) return null;
          var t = new WeakMap(),
            n = new WeakMap();
          return (d = function (e) {
            return e ? n : t;
          })(e);
        }
        function f(e, t) {
          if (!t && e && e.__esModule) return e;
          if (null === e || ("object" != typeof e && "function" != typeof e))
            return { default: e };
          var n = d(t);
          if (n && n.has(e)) return n.get(e);
          var i = { __proto__: null },
            a = Object.defineProperty && Object.getOwnPropertyDescriptor;
          for (var r in e)
            if ("default" !== r && Object.prototype.hasOwnProperty.call(e, r)) {
              var o = a ? Object.getOwnPropertyDescriptor(e, r) : null;
              o && (o.get || o.set)
                ? Object.defineProperty(i, r, o)
                : (i[r] = e[r]);
            }
          return (i.default = e), n && n.set(e, i), i;
        }
      },
      2662: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i,
          a = {
            ELEMENT_MATCHES: function () {
              return l;
            },
            FLEX_PREFIXED: function () {
              return s;
            },
            IS_BROWSER_ENV: function () {
              return u;
            },
            TRANSFORM_PREFIXED: function () {
              return d;
            },
            TRANSFORM_STYLE_PREFIXED: function () {
              return E;
            },
            withBrowser: function () {
              return c;
            },
          };
        for (var r in a)
          Object.defineProperty(t, r, { enumerable: !0, get: a[r] });
        let o = (i = n(9777)) && i.__esModule ? i : { default: i },
          u = "undefined" != typeof window,
          c = (e, t) => (u ? e() : t),
          l = c(() =>
            (0, o.default)(
              [
                "matches",
                "matchesSelector",
                "mozMatchesSelector",
                "msMatchesSelector",
                "oMatchesSelector",
                "webkitMatchesSelector",
              ],
              (e) => e in Element.prototype
            )
          ),
          s = c(() => {
            let e = document.createElement("i"),
              t = [
                "flex",
                "-webkit-flex",
                "-ms-flexbox",
                "-moz-box",
                "-webkit-box",
              ];
            try {
              let { length: n } = t;
              for (let i = 0; i < n; i++) {
                let n = t[i];
                if (((e.style.display = n), e.style.display === n)) return n;
              }
              return "";
            } catch (e) {
              return "";
            }
          }, "flex"),
          d = c(() => {
            let e = document.createElement("i");
            if (null == e.style.transform) {
              let t = ["Webkit", "Moz", "ms"],
                { length: n } = t;
              for (let i = 0; i < n; i++) {
                let n = t[i] + "Transform";
                if (void 0 !== e.style[n]) return n;
              }
            }
            return "transform";
          }, "transform"),
          f = d.split("transform")[0],
          E = f ? f + "TransformStyle" : "transformStyle";
      },
      3767: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i,
          a = {
            applyEasing: function () {
              return d;
            },
            createBezierEasing: function () {
              return s;
            },
            optimizeFloat: function () {
              return l;
            },
          };
        for (var r in a)
          Object.defineProperty(t, r, { enumerable: !0, get: a[r] });
        let o = (function (e, t) {
            if (e && e.__esModule) return e;
            if (null === e || ("object" != typeof e && "function" != typeof e))
              return { default: e };
            var n = c(t);
            if (n && n.has(e)) return n.get(e);
            var i = { __proto__: null },
              a = Object.defineProperty && Object.getOwnPropertyDescriptor;
            for (var r in e)
              if (
                "default" !== r &&
                Object.prototype.hasOwnProperty.call(e, r)
              ) {
                var o = a ? Object.getOwnPropertyDescriptor(e, r) : null;
                o && (o.get || o.set)
                  ? Object.defineProperty(i, r, o)
                  : (i[r] = e[r]);
              }
            return (i.default = e), n && n.set(e, i), i;
          })(n(8686)),
          u = (i = n(1361)) && i.__esModule ? i : { default: i };
        function c(e) {
          if ("function" != typeof WeakMap) return null;
          var t = new WeakMap(),
            n = new WeakMap();
          return (c = function (e) {
            return e ? n : t;
          })(e);
        }
        function l(e, t = 5, n = 10) {
          let i = Math.pow(n, t),
            a = Number(Math.round(e * i) / i);
          return Math.abs(a) > 1e-4 ? a : 0;
        }
        function s(e) {
          return (0, u.default)(...e);
        }
        function d(e, t, n) {
          return 0 === t
            ? 0
            : 1 === t
            ? 1
            : n
            ? l(t > 0 ? n(t) : t)
            : l(t > 0 && e && o[e] ? o[e](t) : t);
        }
      },
      8686: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i,
          a = {
            bounce: function () {
              return j;
            },
            bouncePast: function () {
              return B;
            },
            ease: function () {
              return u;
            },
            easeIn: function () {
              return c;
            },
            easeInOut: function () {
              return s;
            },
            easeOut: function () {
              return l;
            },
            inBack: function () {
              return F;
            },
            inCirc: function () {
              return L;
            },
            inCubic: function () {
              return p;
            },
            inElastic: function () {
              return U;
            },
            inExpo: function () {
              return S;
            },
            inOutBack: function () {
              return D;
            },
            inOutCirc: function () {
              return M;
            },
            inOutCubic: function () {
              return I;
            },
            inOutElastic: function () {
              return w;
            },
            inOutExpo: function () {
              return h;
            },
            inOutQuad: function () {
              return E;
            },
            inOutQuart: function () {
              return O;
            },
            inOutQuint: function () {
              return m;
            },
            inOutSine: function () {
              return N;
            },
            inQuad: function () {
              return d;
            },
            inQuart: function () {
              return T;
            },
            inQuint: function () {
              return _;
            },
            inSine: function () {
              return R;
            },
            outBack: function () {
              return V;
            },
            outBounce: function () {
              return P;
            },
            outCirc: function () {
              return v;
            },
            outCubic: function () {
              return g;
            },
            outElastic: function () {
              return G;
            },
            outExpo: function () {
              return C;
            },
            outQuad: function () {
              return f;
            },
            outQuart: function () {
              return y;
            },
            outQuint: function () {
              return b;
            },
            outSine: function () {
              return A;
            },
            swingFrom: function () {
              return X;
            },
            swingFromTo: function () {
              return x;
            },
            swingTo: function () {
              return k;
            },
          };
        for (var r in a)
          Object.defineProperty(t, r, { enumerable: !0, get: a[r] });
        let o = (i = n(1361)) && i.__esModule ? i : { default: i },
          u = (0, o.default)(0.25, 0.1, 0.25, 1),
          c = (0, o.default)(0.42, 0, 1, 1),
          l = (0, o.default)(0, 0, 0.58, 1),
          s = (0, o.default)(0.42, 0, 0.58, 1);
        function d(e) {
          return Math.pow(e, 2);
        }
        function f(e) {
          return -(Math.pow(e - 1, 2) - 1);
        }
        function E(e) {
          return (e /= 0.5) < 1
            ? 0.5 * Math.pow(e, 2)
            : -0.5 * ((e -= 2) * e - 2);
        }
        function p(e) {
          return Math.pow(e, 3);
        }
        function g(e) {
          return Math.pow(e - 1, 3) + 1;
        }
        function I(e) {
          return (e /= 0.5) < 1
            ? 0.5 * Math.pow(e, 3)
            : 0.5 * (Math.pow(e - 2, 3) + 2);
        }
        function T(e) {
          return Math.pow(e, 4);
        }
        function y(e) {
          return -(Math.pow(e - 1, 4) - 1);
        }
        function O(e) {
          return (e /= 0.5) < 1
            ? 0.5 * Math.pow(e, 4)
            : -0.5 * ((e -= 2) * Math.pow(e, 3) - 2);
        }
        function _(e) {
          return Math.pow(e, 5);
        }
        function b(e) {
          return Math.pow(e - 1, 5) + 1;
        }
        function m(e) {
          return (e /= 0.5) < 1
            ? 0.5 * Math.pow(e, 5)
            : 0.5 * (Math.pow(e - 2, 5) + 2);
        }
        function R(e) {
          return -Math.cos((Math.PI / 2) * e) + 1;
        }
        function A(e) {
          return Math.sin((Math.PI / 2) * e);
        }
        function N(e) {
          return -0.5 * (Math.cos(Math.PI * e) - 1);
        }
        function S(e) {
          return 0 === e ? 0 : Math.pow(2, 10 * (e - 1));
        }
        function C(e) {
          return 1 === e ? 1 : -Math.pow(2, -10 * e) + 1;
        }
        function h(e) {
          return 0 === e
            ? 0
            : 1 === e
            ? 1
            : (e /= 0.5) < 1
            ? 0.5 * Math.pow(2, 10 * (e - 1))
            : 0.5 * (-Math.pow(2, -10 * --e) + 2);
        }
        function L(e) {
          return -(Math.sqrt(1 - e * e) - 1);
        }
        function v(e) {
          return Math.sqrt(1 - Math.pow(e - 1, 2));
        }
        function M(e) {
          return (e /= 0.5) < 1
            ? -0.5 * (Math.sqrt(1 - e * e) - 1)
            : 0.5 * (Math.sqrt(1 - (e -= 2) * e) + 1);
        }
        function P(e) {
          return e < 1 / 2.75
            ? 7.5625 * e * e
            : e < 2 / 2.75
            ? 7.5625 * (e -= 1.5 / 2.75) * e + 0.75
            : e < 2.5 / 2.75
            ? 7.5625 * (e -= 2.25 / 2.75) * e + 0.9375
            : 7.5625 * (e -= 2.625 / 2.75) * e + 0.984375;
        }
        function F(e) {
          return e * e * (2.70158 * e - 1.70158);
        }
        function V(e) {
          return (e -= 1) * e * (2.70158 * e + 1.70158) + 1;
        }
        function D(e) {
          let t = 1.70158;
          return (e /= 0.5) < 1
            ? 0.5 * (e * e * (((t *= 1.525) + 1) * e - t))
            : 0.5 * ((e -= 2) * e * (((t *= 1.525) + 1) * e + t) + 2);
        }
        function U(e) {
          let t = 1.70158,
            n = 0,
            i = 1;
          return 0 === e
            ? 0
            : 1 === e
            ? 1
            : (n || (n = 0.3),
              i < 1
                ? ((i = 1), (t = n / 4))
                : (t = (n / (2 * Math.PI)) * Math.asin(1 / i)),
              -(
                i *
                Math.pow(2, 10 * (e -= 1)) *
                Math.sin((2 * Math.PI * (e - t)) / n)
              ));
        }
        function G(e) {
          let t = 1.70158,
            n = 0,
            i = 1;
          return 0 === e
            ? 0
            : 1 === e
            ? 1
            : (n || (n = 0.3),
              i < 1
                ? ((i = 1), (t = n / 4))
                : (t = (n / (2 * Math.PI)) * Math.asin(1 / i)),
              i * Math.pow(2, -10 * e) * Math.sin((2 * Math.PI * (e - t)) / n) +
                1);
        }
        function w(e) {
          let t = 1.70158,
            n = 0,
            i = 1;
          return 0 === e
            ? 0
            : 2 == (e /= 0.5)
            ? 1
            : (n || (n = 0.3 * 1.5),
              i < 1
                ? ((i = 1), (t = n / 4))
                : (t = (n / (2 * Math.PI)) * Math.asin(1 / i)),
              e < 1)
            ? -0.5 *
              (i *
                Math.pow(2, 10 * (e -= 1)) *
                Math.sin((2 * Math.PI * (e - t)) / n))
            : i *
                Math.pow(2, -10 * (e -= 1)) *
                Math.sin((2 * Math.PI * (e - t)) / n) *
                0.5 +
              1;
        }
        function x(e) {
          let t = 1.70158;
          return (e /= 0.5) < 1
            ? 0.5 * (e * e * (((t *= 1.525) + 1) * e - t))
            : 0.5 * ((e -= 2) * e * (((t *= 1.525) + 1) * e + t) + 2);
        }
        function X(e) {
          return e * e * (2.70158 * e - 1.70158);
        }
        function k(e) {
          return (e -= 1) * e * (2.70158 * e + 1.70158) + 1;
        }
        function j(e) {
          return e < 1 / 2.75
            ? 7.5625 * e * e
            : e < 2 / 2.75
            ? 7.5625 * (e -= 1.5 / 2.75) * e + 0.75
            : e < 2.5 / 2.75
            ? 7.5625 * (e -= 2.25 / 2.75) * e + 0.9375
            : 7.5625 * (e -= 2.625 / 2.75) * e + 0.984375;
        }
        function B(e) {
          return e < 1 / 2.75
            ? 7.5625 * e * e
            : e < 2 / 2.75
            ? 2 - (7.5625 * (e -= 1.5 / 2.75) * e + 0.75)
            : e < 2.5 / 2.75
            ? 2 - (7.5625 * (e -= 2.25 / 2.75) * e + 0.9375)
            : 2 - (7.5625 * (e -= 2.625 / 2.75) * e + 0.984375);
        }
      },
      1799: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i = {
          clearPlugin: function () {
            return g;
          },
          createPluginInstance: function () {
            return E;
          },
          getPluginConfig: function () {
            return l;
          },
          getPluginDestination: function () {
            return f;
          },
          getPluginDuration: function () {
            return d;
          },
          getPluginOrigin: function () {
            return s;
          },
          isPluginType: function () {
            return u;
          },
          renderPlugin: function () {
            return p;
          },
        };
        for (var a in i)
          Object.defineProperty(t, a, { enumerable: !0, get: i[a] });
        let r = n(2662),
          o = n(3690);
        function u(e) {
          return o.pluginMethodMap.has(e);
        }
        let c = (e) => (t) => {
            if (!r.IS_BROWSER_ENV) return () => null;
            let n = o.pluginMethodMap.get(t);
            if (!n) throw Error(`IX2 no plugin configured for: ${t}`);
            let i = n[e];
            if (!i) throw Error(`IX2 invalid plugin method: ${e}`);
            return i;
          },
          l = c("getPluginConfig"),
          s = c("getPluginOrigin"),
          d = c("getPluginDuration"),
          f = c("getPluginDestination"),
          E = c("createPluginInstance"),
          p = c("renderPlugin"),
          g = c("clearPlugin");
      },
      4124: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i = {
          cleanupHTMLElement: function () {
            return eY;
          },
          clearAllStyles: function () {
            return ej;
          },
          clearObjectCache: function () {
            return ed;
          },
          getActionListProgress: function () {
            return e$;
          },
          getAffectedElements: function () {
            return e_;
          },
          getComputedStyle: function () {
            return eb;
          },
          getDestinationValues: function () {
            return eL;
          },
          getElementId: function () {
            return eg;
          },
          getInstanceId: function () {
            return eE;
          },
          getInstanceOrigin: function () {
            return eN;
          },
          getItemConfigByKey: function () {
            return eh;
          },
          getMaxDurationItemIndex: function () {
            return eQ;
          },
          getNamespacedParameterId: function () {
            return eZ;
          },
          getRenderType: function () {
            return ev;
          },
          getStyleProp: function () {
            return eM;
          },
          mediaQueriesEqual: function () {
            return e0;
          },
          observeStore: function () {
            return ey;
          },
          reduceListToGroup: function () {
            return eK;
          },
          reifyState: function () {
            return eI;
          },
          renderHTMLElement: function () {
            return eP;
          },
          shallowEqual: function () {
            return s.default;
          },
          shouldAllowMediaQuery: function () {
            return eJ;
          },
          shouldNamespaceEventParameter: function () {
            return eq;
          },
          stringifyTarget: function () {
            return e1;
          },
        };
        for (var a in i)
          Object.defineProperty(t, a, { enumerable: !0, get: i[a] });
        let r = g(n(4075)),
          o = g(n(1455)),
          u = g(n(5720)),
          c = n(1185),
          l = n(7087),
          s = g(n(7164)),
          d = n(3767),
          f = n(380),
          E = n(1799),
          p = n(2662);
        function g(e) {
          return e && e.__esModule ? e : { default: e };
        }
        let {
            BACKGROUND: I,
            TRANSFORM: T,
            TRANSLATE_3D: y,
            SCALE_3D: O,
            ROTATE_X: _,
            ROTATE_Y: b,
            ROTATE_Z: m,
            SKEW: R,
            PRESERVE_3D: A,
            FLEX: N,
            OPACITY: S,
            FILTER: C,
            FONT_VARIATION_SETTINGS: h,
            WIDTH: L,
            HEIGHT: v,
            BACKGROUND_COLOR: M,
            BORDER_COLOR: P,
            COLOR: F,
            CHILDREN: V,
            IMMEDIATE_CHILDREN: D,
            SIBLINGS: U,
            PARENT: G,
            DISPLAY: w,
            WILL_CHANGE: x,
            AUTO: X,
            COMMA_DELIMITER: k,
            COLON_DELIMITER: j,
            BAR_DELIMITER: B,
            RENDER_TRANSFORM: W,
            RENDER_GENERAL: Y,
            RENDER_STYLE: H,
            RENDER_PLUGIN: z,
          } = l.IX2EngineConstants,
          {
            TRANSFORM_MOVE: Q,
            TRANSFORM_SCALE: $,
            TRANSFORM_ROTATE: K,
            TRANSFORM_SKEW: q,
            STYLE_OPACITY: Z,
            STYLE_FILTER: J,
            STYLE_FONT_VARIATION: ee,
            STYLE_SIZE: et,
            STYLE_BACKGROUND_COLOR: en,
            STYLE_BORDER: ei,
            STYLE_TEXT_COLOR: ea,
            GENERAL_DISPLAY: er,
            OBJECT_VALUE: eo,
          } = l.ActionTypeConsts,
          eu = (e) => e.trim(),
          ec = Object.freeze({ [en]: M, [ei]: P, [ea]: F }),
          el = Object.freeze({
            [p.TRANSFORM_PREFIXED]: T,
            [M]: I,
            [S]: S,
            [C]: C,
            [L]: L,
            [v]: v,
            [h]: h,
          }),
          es = new Map();
        function ed() {
          es.clear();
        }
        let ef = 1;
        function eE() {
          return "i" + ef++;
        }
        let ep = 1;
        function eg(e, t) {
          for (let n in e) {
            let i = e[n];
            if (i && i.ref === t) return i.id;
          }
          return "e" + ep++;
        }
        function eI({ events: e, actionLists: t, site: n } = {}) {
          let i = (0, o.default)(
              e,
              (e, t) => {
                let { eventTypeId: n } = t;
                return e[n] || (e[n] = {}), (e[n][t.id] = t), e;
              },
              {}
            ),
            a = n && n.mediaQueries,
            r = [];
          return (
            a
              ? (r = a.map((e) => e.key))
              : ((a = []),
                console.warn("IX2 missing mediaQueries in site data")),
            {
              ixData: {
                events: e,
                actionLists: t,
                eventTypeMap: i,
                mediaQueries: a,
                mediaQueryKeys: r,
              },
            }
          );
        }
        let eT = (e, t) => e === t;
        function ey({ store: e, select: t, onChange: n, comparator: i = eT }) {
          let { getState: a, subscribe: r } = e,
            o = r(function () {
              let r = t(a());
              if (null == r) return void o();
              i(r, u) || n((u = r), e);
            }),
            u = t(a());
          return o;
        }
        function eO(e) {
          let t = typeof e;
          if ("string" === t) return { id: e };
          if (null != e && "object" === t) {
            let {
              id: t,
              objectId: n,
              selector: i,
              selectorGuids: a,
              appliesTo: r,
              useEventTarget: o,
            } = e;
            return {
              id: t,
              objectId: n,
              selector: i,
              selectorGuids: a,
              appliesTo: r,
              useEventTarget: o,
            };
          }
          return {};
        }
        function e_({
          config: e,
          event: t,
          eventTarget: n,
          elementRoot: i,
          elementApi: a,
        }) {
          let r, o, u;
          if (!a) throw Error("IX2 missing elementApi");
          let { targets: c } = e;
          if (Array.isArray(c) && c.length > 0)
            return c.reduce(
              (e, r) =>
                e.concat(
                  e_({
                    config: { target: r },
                    event: t,
                    eventTarget: n,
                    elementRoot: i,
                    elementApi: a,
                  })
                ),
              []
            );
          let {
              getValidDocument: s,
              getQuerySelector: d,
              queryDocument: f,
              getChildElements: E,
              getSiblingElements: g,
              matchSelector: I,
              elementContains: T,
              isSiblingNode: y,
            } = a,
            { target: O } = e;
          if (!O) return [];
          let {
            id: _,
            objectId: b,
            selector: m,
            selectorGuids: R,
            appliesTo: A,
            useEventTarget: N,
          } = eO(O);
          if (b) return [es.has(b) ? es.get(b) : es.set(b, {}).get(b)];
          if (A === l.EventAppliesTo.PAGE) {
            let e = s(_);
            return e ? [e] : [];
          }
          let S = (t?.action?.config?.affectedElements ?? {})[_ || m] || {},
            C = !!(S.id || S.selector),
            h = t && d(eO(t.target));
          if (
            (C
              ? ((r = S.limitAffectedElements), (o = h), (u = d(S)))
              : (o = u = d({ id: _, selector: m, selectorGuids: R })),
            t && N)
          ) {
            let e = n && (u || !0 === N) ? [n] : f(h);
            if (u) {
              if (N === G) return f(u).filter((t) => e.some((e) => T(t, e)));
              if (N === V) return f(u).filter((t) => e.some((e) => T(e, t)));
              if (N === U) return f(u).filter((t) => e.some((e) => y(e, t)));
            }
            return e;
          }
          return null == o || null == u
            ? []
            : p.IS_BROWSER_ENV && i
            ? f(u).filter((e) => i.contains(e))
            : r === V
            ? f(o, u)
            : r === D
            ? E(f(o)).filter(I(u))
            : r === U
            ? g(f(o)).filter(I(u))
            : f(u);
        }
        function eb({ element: e, actionItem: t }) {
          if (!p.IS_BROWSER_ENV) return {};
          let { actionTypeId: n } = t;
          switch (n) {
            case et:
            case en:
            case ei:
            case ea:
            case er:
              return window.getComputedStyle(e);
            default:
              return {};
          }
        }
        let em = /px/,
          eR = (e, t) =>
            t.reduce(
              (e, t) => (null == e[t.type] && (e[t.type] = eV[t.type]), e),
              e || {}
            ),
          eA = (e, t) =>
            t.reduce(
              (e, t) => (
                null == e[t.type] &&
                  (e[t.type] = eD[t.type] || t.defaultValue || 0),
                e
              ),
              e || {}
            );
        function eN(e, t = {}, n = {}, i, a) {
          let { getStyle: o } = a,
            { actionTypeId: u } = i;
          if ((0, E.isPluginType)(u)) return (0, E.getPluginOrigin)(u)(t[u], i);
          switch (i.actionTypeId) {
            case Q:
            case $:
            case K:
            case q:
              return t[i.actionTypeId] || eF[i.actionTypeId];
            case J:
              return eR(t[i.actionTypeId], i.config.filters);
            case ee:
              return eA(t[i.actionTypeId], i.config.fontVariations);
            case Z:
              return { value: (0, r.default)(parseFloat(o(e, S)), 1) };
            case et: {
              let t,
                a = o(e, L),
                u = o(e, v);
              return {
                widthValue:
                  i.config.widthUnit === X
                    ? em.test(a)
                      ? parseFloat(a)
                      : parseFloat(n.width)
                    : (0, r.default)(parseFloat(a), parseFloat(n.width)),
                heightValue:
                  i.config.heightUnit === X
                    ? em.test(u)
                      ? parseFloat(u)
                      : parseFloat(n.height)
                    : (0, r.default)(parseFloat(u), parseFloat(n.height)),
              };
            }
            case en:
            case ei:
            case ea:
              return (function ({
                element: e,
                actionTypeId: t,
                computedStyle: n,
                getStyle: i,
              }) {
                let a = ec[t],
                  o = i(e, a),
                  u = (function (e, t) {
                    let n = e.exec(t);
                    return n ? n[1] : "";
                  })(ex, ew.test(o) ? o : n[a]).split(k);
                return {
                  rValue: (0, r.default)(parseInt(u[0], 10), 255),
                  gValue: (0, r.default)(parseInt(u[1], 10), 255),
                  bValue: (0, r.default)(parseInt(u[2], 10), 255),
                  aValue: (0, r.default)(parseFloat(u[3]), 1),
                };
              })({
                element: e,
                actionTypeId: i.actionTypeId,
                computedStyle: n,
                getStyle: o,
              });
            case er:
              return { value: (0, r.default)(o(e, w), n.display) };
            case eo:
              return t[i.actionTypeId] || { value: 0 };
            default:
              return;
          }
        }
        let eS = (e, t) => (t && (e[t.type] = t.value || 0), e),
          eC = (e, t) => (t && (e[t.type] = t.value || 0), e),
          eh = (e, t, n) => {
            if ((0, E.isPluginType)(e)) return (0, E.getPluginConfig)(e)(n, t);
            switch (e) {
              case J: {
                let e = (0, u.default)(n.filters, ({ type: e }) => e === t);
                return e ? e.value : 0;
              }
              case ee: {
                let e = (0, u.default)(
                  n.fontVariations,
                  ({ type: e }) => e === t
                );
                return e ? e.value : 0;
              }
              default:
                return n[t];
            }
          };
        function eL({ element: e, actionItem: t, elementApi: n }) {
          if ((0, E.isPluginType)(t.actionTypeId))
            return (0, E.getPluginDestination)(t.actionTypeId)(t.config);
          switch (t.actionTypeId) {
            case Q:
            case $:
            case K:
            case q: {
              let { xValue: e, yValue: n, zValue: i } = t.config;
              return { xValue: e, yValue: n, zValue: i };
            }
            case et: {
              let { getStyle: i, setStyle: a, getProperty: r } = n,
                { widthUnit: o, heightUnit: u } = t.config,
                { widthValue: c, heightValue: l } = t.config;
              if (!p.IS_BROWSER_ENV) return { widthValue: c, heightValue: l };
              if (o === X) {
                let t = i(e, L);
                a(e, L, ""), (c = r(e, "offsetWidth")), a(e, L, t);
              }
              if (u === X) {
                let t = i(e, v);
                a(e, v, ""), (l = r(e, "offsetHeight")), a(e, v, t);
              }
              return { widthValue: c, heightValue: l };
            }
            case en:
            case ei:
            case ea: {
              let {
                rValue: i,
                gValue: a,
                bValue: r,
                aValue: o,
                globalSwatchId: u,
              } = t.config;
              if (u && u.startsWith("--")) {
                let { getStyle: t } = n,
                  i = t(e, u),
                  a = (0, f.normalizeColor)(i);
                return {
                  rValue: a.red,
                  gValue: a.green,
                  bValue: a.blue,
                  aValue: a.alpha,
                };
              }
              return { rValue: i, gValue: a, bValue: r, aValue: o };
            }
            case J:
              return t.config.filters.reduce(eS, {});
            case ee:
              return t.config.fontVariations.reduce(eC, {});
            default: {
              let { value: e } = t.config;
              return { value: e };
            }
          }
        }
        function ev(e) {
          return /^TRANSFORM_/.test(e)
            ? W
            : /^STYLE_/.test(e)
            ? H
            : /^GENERAL_/.test(e)
            ? Y
            : /^PLUGIN_/.test(e)
            ? z
            : void 0;
        }
        function eM(e, t) {
          return e === H ? t.replace("STYLE_", "").toLowerCase() : null;
        }
        function eP(e, t, n, i, a, r, u, c, l) {
          switch (c) {
            case W:
              var s = e,
                d = t,
                f = n,
                g = a,
                I = u;
              let T = eG
                  .map((e) => {
                    let t = eF[e],
                      {
                        xValue: n = t.xValue,
                        yValue: i = t.yValue,
                        zValue: a = t.zValue,
                        xUnit: r = "",
                        yUnit: o = "",
                        zUnit: u = "",
                      } = d[e] || {};
                    switch (e) {
                      case Q:
                        return `${y}(${n}${r}, ${i}${o}, ${a}${u})`;
                      case $:
                        return `${O}(${n}${r}, ${i}${o}, ${a}${u})`;
                      case K:
                        return `${_}(${n}${r}) ${b}(${i}${o}) ${m}(${a}${u})`;
                      case q:
                        return `${R}(${n}${r}, ${i}${o})`;
                      default:
                        return "";
                    }
                  })
                  .join(" "),
                { setStyle: S } = I;
              eX(s, p.TRANSFORM_PREFIXED, I),
                S(s, p.TRANSFORM_PREFIXED, T),
                (function (
                  { actionTypeId: e },
                  { xValue: t, yValue: n, zValue: i }
                ) {
                  return (
                    (e === Q && void 0 !== i) ||
                    (e === $ && void 0 !== i) ||
                    (e === K && (void 0 !== t || void 0 !== n))
                  );
                })(g, f) && S(s, p.TRANSFORM_STYLE_PREFIXED, A);
              return;
            case H:
              return (function (e, t, n, i, a, r) {
                let { setStyle: u } = r;
                switch (i.actionTypeId) {
                  case et: {
                    let { widthUnit: t = "", heightUnit: a = "" } = i.config,
                      { widthValue: o, heightValue: c } = n;
                    void 0 !== o &&
                      (t === X && (t = "px"), eX(e, L, r), u(e, L, o + t)),
                      void 0 !== c &&
                        (a === X && (a = "px"), eX(e, v, r), u(e, v, c + a));
                    break;
                  }
                  case J:
                    var c = i.config;
                    let l = (0, o.default)(
                        n,
                        (e, t, n) => `${e} ${n}(${t}${eU(n, c)})`,
                        ""
                      ),
                      { setStyle: s } = r;
                    eX(e, C, r), s(e, C, l);
                    break;
                  case ee:
                    i.config;
                    let d = (0, o.default)(
                        n,
                        (e, t, n) => (e.push(`"${n}" ${t}`), e),
                        []
                      ).join(", "),
                      { setStyle: f } = r;
                    eX(e, h, r), f(e, h, d);
                    break;
                  case en:
                  case ei:
                  case ea: {
                    let t = ec[i.actionTypeId],
                      a = Math.round(n.rValue),
                      o = Math.round(n.gValue),
                      c = Math.round(n.bValue),
                      l = n.aValue;
                    eX(e, t, r),
                      u(
                        e,
                        t,
                        l >= 1
                          ? `rgb(${a},${o},${c})`
                          : `rgba(${a},${o},${c},${l})`
                      );
                    break;
                  }
                  default: {
                    let { unit: t = "" } = i.config;
                    eX(e, a, r), u(e, a, n.value + t);
                  }
                }
              })(e, 0, n, a, r, u);
            case Y:
              var M = e,
                P = a,
                F = u;
              let { setStyle: V } = F;
              if (P.actionTypeId === er) {
                let { value: e } = P.config;
                V(M, w, e === N && p.IS_BROWSER_ENV ? p.FLEX_PREFIXED : e);
              }
              return;
            case z: {
              let { actionTypeId: e } = a;
              if ((0, E.isPluginType)(e))
                return (0, E.renderPlugin)(e)(l, t, a);
            }
          }
        }
        let eF = {
            [Q]: Object.freeze({ xValue: 0, yValue: 0, zValue: 0 }),
            [$]: Object.freeze({ xValue: 1, yValue: 1, zValue: 1 }),
            [K]: Object.freeze({ xValue: 0, yValue: 0, zValue: 0 }),
            [q]: Object.freeze({ xValue: 0, yValue: 0 }),
          },
          eV = Object.freeze({
            blur: 0,
            "hue-rotate": 0,
            invert: 0,
            grayscale: 0,
            saturate: 100,
            sepia: 0,
            contrast: 100,
            brightness: 100,
          }),
          eD = Object.freeze({ wght: 0, opsz: 0, wdth: 0, slnt: 0 }),
          eU = (e, t) => {
            let n = (0, u.default)(t.filters, ({ type: t }) => t === e);
            if (n && n.unit) return n.unit;
            switch (e) {
              case "blur":
                return "px";
              case "hue-rotate":
                return "deg";
              default:
                return "%";
            }
          },
          eG = Object.keys(eF),
          ew = /^rgb/,
          ex = RegExp("rgba?\\(([^)]+)\\)");
        function eX(e, t, n) {
          if (!p.IS_BROWSER_ENV) return;
          let i = el[t];
          if (!i) return;
          let { getStyle: a, setStyle: r } = n,
            o = a(e, x);
          if (!o) return void r(e, x, i);
          let u = o.split(k).map(eu);
          -1 === u.indexOf(i) && r(e, x, u.concat(i).join(k));
        }
        function ek(e, t, n) {
          if (!p.IS_BROWSER_ENV) return;
          let i = el[t];
          if (!i) return;
          let { getStyle: a, setStyle: r } = n,
            o = a(e, x);
          o &&
            -1 !== o.indexOf(i) &&
            r(
              e,
              x,
              o
                .split(k)
                .map(eu)
                .filter((e) => e !== i)
                .join(k)
            );
        }
        function ej({ store: e, elementApi: t }) {
          let { ixData: n } = e.getState(),
            { events: i = {}, actionLists: a = {} } = n;
          Object.keys(i).forEach((e) => {
            let n = i[e],
              { config: r } = n.action,
              { actionListId: o } = r,
              u = a[o];
            u && eB({ actionList: u, event: n, elementApi: t });
          }),
            Object.keys(a).forEach((e) => {
              eB({ actionList: a[e], elementApi: t });
            });
        }
        function eB({ actionList: e = {}, event: t, elementApi: n }) {
          let { actionItemGroups: i, continuousParameterGroups: a } = e;
          i &&
            i.forEach((e) => {
              eW({ actionGroup: e, event: t, elementApi: n });
            }),
            a &&
              a.forEach((e) => {
                let { continuousActionGroups: i } = e;
                i.forEach((e) => {
                  eW({ actionGroup: e, event: t, elementApi: n });
                });
              });
        }
        function eW({ actionGroup: e, event: t, elementApi: n }) {
          let { actionItems: i } = e;
          i.forEach((e) => {
            let i,
              { actionTypeId: a, config: r } = e;
            (i = (0, E.isPluginType)(a)
              ? (t) => (0, E.clearPlugin)(a)(t, e)
              : eH({ effect: ez, actionTypeId: a, elementApi: n })),
              e_({ config: r, event: t, elementApi: n }).forEach(i);
          });
        }
        function eY(e, t, n) {
          let { setStyle: i, getStyle: a } = n,
            { actionTypeId: r } = t;
          if (r === et) {
            let { config: n } = t;
            n.widthUnit === X && i(e, L, ""), n.heightUnit === X && i(e, v, "");
          }
          a(e, x) && eH({ effect: ek, actionTypeId: r, elementApi: n })(e);
        }
        let eH =
          ({ effect: e, actionTypeId: t, elementApi: n }) =>
          (i) => {
            switch (t) {
              case Q:
              case $:
              case K:
              case q:
                e(i, p.TRANSFORM_PREFIXED, n);
                break;
              case J:
                e(i, C, n);
                break;
              case ee:
                e(i, h, n);
                break;
              case Z:
                e(i, S, n);
                break;
              case et:
                e(i, L, n), e(i, v, n);
                break;
              case en:
              case ei:
              case ea:
                e(i, ec[t], n);
                break;
              case er:
                e(i, w, n);
            }
          };
        function ez(e, t, n) {
          let { setStyle: i } = n;
          ek(e, t, n),
            i(e, t, ""),
            t === p.TRANSFORM_PREFIXED && i(e, p.TRANSFORM_STYLE_PREFIXED, "");
        }
        function eQ(e) {
          let t = 0,
            n = 0;
          return (
            e.forEach((e, i) => {
              let { config: a } = e,
                r = a.delay + a.duration;
              r >= t && ((t = r), (n = i));
            }),
            n
          );
        }
        function e$(e, t) {
          let { actionItemGroups: n, useFirstGroupAsInitialState: i } = e,
            { actionItem: a, verboseTimeElapsed: r = 0 } = t,
            o = 0,
            u = 0;
          return (
            n.forEach((e, t) => {
              if (i && 0 === t) return;
              let { actionItems: n } = e,
                c = n[eQ(n)],
                { config: l, actionTypeId: s } = c;
              a.id === c.id && (u = o + r);
              let d = ev(s) === Y ? 0 : l.duration;
              o += l.delay + d;
            }),
            o > 0 ? (0, d.optimizeFloat)(u / o) : 0
          );
        }
        function eK({ actionList: e, actionItemId: t, rawData: n }) {
          let { actionItemGroups: i, continuousParameterGroups: a } = e,
            r = [],
            o = (e) => (
              r.push((0, c.mergeIn)(e, ["config"], { delay: 0, duration: 0 })),
              e.id === t
            );
          return (
            i && i.some(({ actionItems: e }) => e.some(o)),
            a &&
              a.some((e) => {
                let { continuousActionGroups: t } = e;
                return t.some(({ actionItems: e }) => e.some(o));
              }),
            (0, c.setIn)(n, ["actionLists"], {
              [e.id]: { id: e.id, actionItemGroups: [{ actionItems: r }] },
            })
          );
        }
        function eq(e, { basedOn: t }) {
          return (
            (e === l.EventTypeConsts.SCROLLING_IN_VIEW &&
              (t === l.EventBasedOn.ELEMENT || null == t)) ||
            (e === l.EventTypeConsts.MOUSE_MOVE && t === l.EventBasedOn.ELEMENT)
          );
        }
        function eZ(e, t) {
          return e + j + t;
        }
        function eJ(e, t) {
          return null == t || -1 !== e.indexOf(t);
        }
        function e0(e, t) {
          return (0, s.default)(e && e.sort(), t && t.sort());
        }
        function e1(e) {
          if ("string" == typeof e) return e;
          if (e.pluginElement && e.objectId)
            return e.pluginElement + B + e.objectId;
          if (e.objectId) return e.objectId;
          let { id: t = "", selector: n = "", useEventTarget: i = "" } = e;
          return t + B + n + B + i;
        }
      },
      7164: function (e, t) {
        "use strict";
        function n(e, t) {
          return e === t
            ? 0 !== e || 0 !== t || 1 / e == 1 / t
            : e != e && t != t;
        }
        Object.defineProperty(t, "__esModule", { value: !0 }),
          Object.defineProperty(t, "default", {
            enumerable: !0,
            get: function () {
              return i;
            },
          });
        let i = function (e, t) {
          if (n(e, t)) return !0;
          if (
            "object" != typeof e ||
            null === e ||
            "object" != typeof t ||
            null === t
          )
            return !1;
          let i = Object.keys(e),
            a = Object.keys(t);
          if (i.length !== a.length) return !1;
          for (let a = 0; a < i.length; a++)
            if (!Object.hasOwn(t, i[a]) || !n(e[i[a]], t[i[a]])) return !1;
          return !0;
        };
      },
      5861: function (e, t, n) {
        "use strict";
        Object.defineProperty(t, "__esModule", { value: !0 });
        var i = {
          createElementState: function () {
            return R;
          },
          ixElements: function () {
            return m;
          },
          mergeActionState: function () {
            return A;
          },
        };
        for (var a in i)
          Object.defineProperty(t, a, { enumerable: !0, get: i[a] });
        let r = n(1185),
          o = n(7087),
          {
            HTML_ELEMENT: u,
            PLAIN_OBJECT: c,
            ABSTRACT_NODE: l,
            CONFIG_X_VALUE: s,
            CONFIG_Y_VALUE: d,
            CONFIG_Z_VALUE: f,
            CONFIG_VALUE: E,
            CONFIG_X_UNIT: p,
            CONFIG_Y_UNIT: g,
            CONFIG_Z_UNIT: I,
            CONFIG_UNIT: T,
          } = o.IX2EngineConstants,
          {
            IX2_SESSION_STOPPED: y,
            IX2_INSTANCE_ADDED: O,
            IX2_ELEMENT_STATE_CHANGED: _,
          } = o.IX2EngineActionTypes,
          b = {},
          m = (e = b, t = {}) => {
            switch (t.type) {
              case y:
                return b;
              case O: {
                let {
                    elementId: n,
                    element: i,
                    origin: a,
                    actionItem: o,
                    refType: u,
                  } = t.payload,
                  { actionTypeId: c } = o,
                  l = e;
                return (
                  (0, r.getIn)(l, [n, i]) !== i && (l = R(l, i, u, n, o)),
                  A(l, n, c, a, o)
                );
              }
              case _: {
                let {
                  elementId: n,
                  actionTypeId: i,
                  current: a,
                  actionItem: r,
                } = t.payload;
                return A(e, n, i, a, r);
              }
              default:
                return e;
            }
          };
        function R(e, t, n, i, a) {
          let o =
            n === c ? (0, r.getIn)(a, ["config", "target", "objectId"]) : null;
          return (0, r.mergeIn)(e, [i], {
            id: i,
            ref: t,
            refId: o,
            refType: n,
          });
        }
        function A(e, t, n, i, a) {
          let o = (function (e) {
            let { config: t } = e;
            return N.reduce((e, n) => {
              let i = n[0],
                a = n[1],
                r = t[i],
                o = t[a];
              return null != r && null != o && (e[a] = o), e;
            }, {});
          })(a);
          return (0, r.mergeIn)(e, [t, "refState", n], i, o);
        }
        let N = [
          [s, p],
          [d, g],
          [f, I],
          [E, T],
        ];
      },
      2861: function (e, t, n) {
        n(9461),
          n(7624),
          n(286),
          n(8334),
          n(2338),
          n(3695),
          n(322),
          n(941),
          n(5134),
          n(8094);
      },
      8094: function () {
        Webflow.require("ix2").init({
          events: {
            "e-42": {
              id: "e-42",
              name: "",
              animationType: "preset",
              eventTypeId: "SCROLL_INTO_VIEW",
              action: {
                id: "",
                actionTypeId: "SLIDE_EFFECT",
                instant: !1,
                config: { actionListId: "slideInTop", autoStopEventId: "e-43" },
              },
              mediaQueries: ["main"],
              target: {
                selector: ".collection-item-main",
                originalId:
                  "697419cc5592c9fe72667be3|c979de7f-759e-37e4-677e-078fee19f9d6",
                appliesTo: "CLASS",
              },
              targets: [
                {
                  selector: ".collection-item-main",
                  originalId:
                    "697419cc5592c9fe72667be3|c979de7f-759e-37e4-677e-078fee19f9d6",
                  appliesTo: "CLASS",
                },
              ],
              config: {
                loop: !1,
                playInReverse: !1,
                scrollOffsetValue: 0,
                scrollOffsetUnit: "%",
                delay: 0,
                direction: "TOP",
                effectIn: !0,
              },
              createdOn: 0x1946509efa8,
            },
            "e-44": {
              id: "e-44",
              name: "",
              animationType: "preset",
              eventTypeId: "SCROLL_INTO_VIEW",
              action: {
                id: "",
                actionTypeId: "SLIDE_EFFECT",
                instant: !1,
                config: {
                  actionListId: "slideInLeft",
                  autoStopEventId: "e-45",
                },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                selector: ".howtodiv",
                originalId:
                  "697419cc5592c9fe72667be3|41b89817-98e5-3044-a880-ed0974bff992",
                appliesTo: "CLASS",
              },
              targets: [
                {
                  selector: ".howtodiv",
                  originalId:
                    "697419cc5592c9fe72667be3|41b89817-98e5-3044-a880-ed0974bff992",
                  appliesTo: "CLASS",
                },
              ],
              config: {
                loop: !1,
                playInReverse: !1,
                scrollOffsetValue: 0,
                scrollOffsetUnit: "%",
                delay: 200,
                direction: "LEFT",
                effectIn: !0,
              },
              createdOn: 0x19bf11934c3,
            },
            "e-47": {
              id: "e-47",
              name: "",
              animationType: "custom",
              eventTypeId: "SCROLLING_IN_VIEW",
              action: {
                id: "",
                actionTypeId: "GENERAL_CONTINUOUS_ACTION",
                config: {
                  actionListId: "a-19",
                  affectedElements: {},
                  duration: 0,
                },
              },
              mediaQueries: ["main"],
              target: {
                id: "697419cc5592c9fe72667be3|41b89817-98e5-3044-a880-ed0974bff992",
                appliesTo: "ELEMENT",
                styleBlockIds: [],
              },
              targets: [
                {
                  id: "697419cc5592c9fe72667be3|41b89817-98e5-3044-a880-ed0974bff992",
                  appliesTo: "ELEMENT",
                  styleBlockIds: [],
                },
              ],
              config: [
                {
                  continuousParameterGroupId: "a-19-p",
                  smoothing: 50,
                  startsEntering: !0,
                  addStartOffset: !1,
                  addOffsetValue: 50,
                  startsExiting: !1,
                  addEndOffset: !1,
                  endOffsetValue: 50,
                },
              ],
              createdOn: 0x19bf1264ed9,
            },
            "e-48": {
              id: "e-48",
              name: "",
              animationType: "custom",
              eventTypeId: "SCROLLING_IN_VIEW",
              action: {
                id: "",
                actionTypeId: "GENERAL_CONTINUOUS_ACTION",
                config: {
                  actionListId: "a-20",
                  affectedElements: {},
                  duration: 0,
                },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                id: "697419cc5592c9fe72667be3|41b89817-98e5-3044-a880-ed0974bff990",
                appliesTo: "ELEMENT",
                styleBlockIds: [],
              },
              targets: [
                {
                  id: "697419cc5592c9fe72667be3|41b89817-98e5-3044-a880-ed0974bff990",
                  appliesTo: "ELEMENT",
                  styleBlockIds: [],
                },
              ],
              config: [
                {
                  continuousParameterGroupId: "a-20-p",
                  smoothing: 50,
                  startsEntering: !0,
                  addStartOffset: !1,
                  addOffsetValue: 50,
                  startsExiting: !1,
                  addEndOffset: !1,
                  endOffsetValue: 50,
                },
              ],
              createdOn: 0x19bf128eb35,
            },
            "e-49": {
              id: "e-49",
              name: "",
              animationType: "custom",
              eventTypeId: "MOUSE_OVER",
              action: {
                id: "",
                actionTypeId: "GENERAL_START_ACTION",
                config: {
                  delay: 0,
                  easing: "",
                  duration: 0,
                  actionListId: "a-21",
                  affectedElements: {},
                  playInReverse: !1,
                  autoStopEventId: "e-50",
                },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                selector: ".control",
                originalId:
                  "697419cc5592c9fe72667be3|80e48128-a3ca-75cc-1cff-143905c4f0b1",
                appliesTo: "CLASS",
              },
              targets: [
                {
                  selector: ".control",
                  originalId:
                    "697419cc5592c9fe72667be3|80e48128-a3ca-75cc-1cff-143905c4f0b1",
                  appliesTo: "CLASS",
                },
              ],
              config: {
                loop: !1,
                playInReverse: !1,
                scrollOffsetValue: null,
                scrollOffsetUnit: null,
                delay: null,
                direction: null,
                effectIn: null,
              },
              createdOn: 0x186eba93f61,
            },
            "e-50": {
              id: "e-50",
              name: "",
              animationType: "custom",
              eventTypeId: "MOUSE_OUT",
              action: {
                id: "",
                actionTypeId: "GENERAL_START_ACTION",
                config: {
                  delay: 0,
                  easing: "",
                  duration: 0,
                  actionListId: "a-22",
                  affectedElements: {},
                  playInReverse: !1,
                  autoStopEventId: "e-49",
                },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                selector: ".control",
                originalId:
                  "697419cc5592c9fe72667be3|80e48128-a3ca-75cc-1cff-143905c4f0b1",
                appliesTo: "CLASS",
              },
              targets: [
                {
                  selector: ".control",
                  originalId:
                    "697419cc5592c9fe72667be3|80e48128-a3ca-75cc-1cff-143905c4f0b1",
                  appliesTo: "CLASS",
                },
              ],
              config: {
                loop: !1,
                playInReverse: !1,
                scrollOffsetValue: null,
                scrollOffsetUnit: null,
                delay: null,
                direction: null,
                effectIn: null,
              },
              createdOn: 0x186eba93f61,
            },
            "e-51": {
              id: "e-51",
              name: "",
              animationType: "custom",
              eventTypeId: "MOUSE_MOVE",
              action: {
                id: "",
                actionTypeId: "GENERAL_CONTINUOUS_ACTION",
                config: {
                  actionListId: "a-23",
                  affectedElements: {},
                  duration: 0,
                },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                id: "697419cc5592c9fe72667be3|697419cc5592c9fe72667be8",
                appliesTo: "ELEMENT",
                styleBlockIds: [],
              },
              targets: [
                {
                  id: "697419cc5592c9fe72667be3|697419cc5592c9fe72667be8",
                  appliesTo: "ELEMENT",
                  styleBlockIds: [],
                },
              ],
              config: [
                {
                  continuousParameterGroupId: "a-23-p",
                  selectedAxis: "X_AXIS",
                  basedOn: "ELEMENT",
                  reverse: !1,
                  smoothing: 50,
                  restingState: 50,
                },
                {
                  continuousParameterGroupId: "a-23-p-2",
                  selectedAxis: "Y_AXIS",
                  basedOn: "ELEMENT",
                  reverse: !1,
                  smoothing: 50,
                  restingState: 50,
                },
              ],
              createdOn: 0x19bf5467b6d,
            },
            "e-52": {
              id: "e-52",
              name: "",
              animationType: "custom",
              eventTypeId: "SCROLLING_IN_VIEW",
              action: {
                id: "",
                actionTypeId: "GENERAL_CONTINUOUS_ACTION",
                config: {
                  actionListId: "a-24",
                  affectedElements: {},
                  duration: 0,
                },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                id: "697419cc5592c9fe72667be3|e9789b6e-532d-7481-7513-fd87d23dc5d6",
                appliesTo: "ELEMENT",
                styleBlockIds: [],
              },
              targets: [
                {
                  id: "697419cc5592c9fe72667be3|e9789b6e-532d-7481-7513-fd87d23dc5d6",
                  appliesTo: "ELEMENT",
                  styleBlockIds: [],
                },
              ],
              config: [
                {
                  continuousParameterGroupId: "a-24-p",
                  smoothing: 50,
                  startsEntering: !0,
                  addStartOffset: !1,
                  addOffsetValue: 50,
                  startsExiting: !1,
                  addEndOffset: !1,
                  endOffsetValue: 50,
                },
              ],
              createdOn: 0x19bf55be52d,
            },
            "e-53": {
              id: "e-53",
              name: "",
              animationType: "preset",
              eventTypeId: "SCROLL_INTO_VIEW",
              action: {
                id: "",
                actionTypeId: "GROW_EFFECT",
                instant: !1,
                config: { actionListId: "growIn", autoStopEventId: "e-54" },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                id: "697419cc5592c9fe72667be3|33b5ab84-f5f4-9a9d-b735-e5c69135e6c9",
                appliesTo: "ELEMENT",
                styleBlockIds: [],
              },
              targets: [
                {
                  id: "697419cc5592c9fe72667be3|33b5ab84-f5f4-9a9d-b735-e5c69135e6c9",
                  appliesTo: "ELEMENT",
                  styleBlockIds: [],
                },
              ],
              config: {
                loop: !1,
                playInReverse: !1,
                scrollOffsetValue: 0,
                scrollOffsetUnit: "%",
                delay: 100,
                direction: null,
                effectIn: !0,
              },
              createdOn: 0x19bf60454ec,
            },
            "e-55": {
              id: "e-55",
              name: "",
              animationType: "preset",
              eventTypeId: "SCROLL_INTO_VIEW",
              action: {
                id: "",
                actionTypeId: "GROW_EFFECT",
                instant: !1,
                config: { actionListId: "growIn", autoStopEventId: "e-56" },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                id: "697419cc5592c9fe72667be3|dec72a59-8427-b948-5568-76adc424476e",
                appliesTo: "ELEMENT",
                styleBlockIds: [],
              },
              targets: [
                {
                  id: "697419cc5592c9fe72667be3|dec72a59-8427-b948-5568-76adc424476e",
                  appliesTo: "ELEMENT",
                  styleBlockIds: [],
                },
              ],
              config: {
                loop: !1,
                playInReverse: !1,
                scrollOffsetValue: 0,
                scrollOffsetUnit: "%",
                delay: 300,
                direction: null,
                effectIn: !0,
              },
              createdOn: 0x19bf604f22d,
            },
            "e-57": {
              id: "e-57",
              name: "",
              animationType: "preset",
              eventTypeId: "SCROLL_INTO_VIEW",
              action: {
                id: "",
                actionTypeId: "GROW_EFFECT",
                instant: !1,
                config: { actionListId: "growIn", autoStopEventId: "e-58" },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                id: "697419cc5592c9fe72667be3|19cf0277-7a77-7843-842b-a4a61598d713",
                appliesTo: "ELEMENT",
                styleBlockIds: [],
              },
              targets: [
                {
                  id: "697419cc5592c9fe72667be3|19cf0277-7a77-7843-842b-a4a61598d713",
                  appliesTo: "ELEMENT",
                  styleBlockIds: [],
                },
              ],
              config: {
                loop: !1,
                playInReverse: !1,
                scrollOffsetValue: 0,
                scrollOffsetUnit: "%",
                delay: 500,
                direction: null,
                effectIn: !0,
              },
              createdOn: 0x19bf605082e,
            },
            "e-59": {
              id: "e-59",
              name: "",
              animationType: "custom",
              eventTypeId: "MOUSE_OVER",
              action: {
                id: "",
                actionTypeId: "GENERAL_START_ACTION",
                config: {
                  delay: 0,
                  easing: "",
                  duration: 0,
                  actionListId: "a-3",
                  affectedElements: {},
                  playInReverse: !1,
                  autoStopEventId: "e-60",
                },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                id: "697419cc5592c9fe72667be3|f774a3ff-eafa-7398-fbc9-fb4750d3e81b",
                appliesTo: "ELEMENT",
                styleBlockIds: [],
              },
              targets: [
                {
                  id: "697419cc5592c9fe72667be3|f774a3ff-eafa-7398-fbc9-fb4750d3e81b",
                  appliesTo: "ELEMENT",
                  styleBlockIds: [],
                },
              ],
              config: {
                loop: !1,
                playInReverse: !1,
                scrollOffsetValue: null,
                scrollOffsetUnit: null,
                delay: null,
                direction: null,
                effectIn: null,
              },
              createdOn: 0x19bf60de96f,
            },
            "e-60": {
              id: "e-60",
              name: "",
              animationType: "custom",
              eventTypeId: "MOUSE_OUT",
              action: {
                id: "",
                actionTypeId: "GENERAL_START_ACTION",
                config: {
                  delay: 0,
                  easing: "",
                  duration: 0,
                  actionListId: "a-4",
                  affectedElements: {},
                  playInReverse: !1,
                  autoStopEventId: "e-59",
                },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                id: "697419cc5592c9fe72667be3|f774a3ff-eafa-7398-fbc9-fb4750d3e81b",
                appliesTo: "ELEMENT",
                styleBlockIds: [],
              },
              targets: [
                {
                  id: "697419cc5592c9fe72667be3|f774a3ff-eafa-7398-fbc9-fb4750d3e81b",
                  appliesTo: "ELEMENT",
                  styleBlockIds: [],
                },
              ],
              config: {
                loop: !1,
                playInReverse: !1,
                scrollOffsetValue: null,
                scrollOffsetUnit: null,
                delay: null,
                direction: null,
                effectIn: null,
              },
              createdOn: 0x19bf60de96f,
            },
            "e-61": {
              id: "e-61",
              name: "",
              animationType: "custom",
              eventTypeId: "SCROLL_INTO_VIEW",
              action: {
                id: "",
                actionTypeId: "GENERAL_START_ACTION",
                config: {
                  delay: 0,
                  easing: "",
                  duration: 0,
                  actionListId: "a-7",
                  affectedElements: {},
                  playInReverse: !1,
                  autoStopEventId: "e-62",
                },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                id: "697419cc5592c9fe72667be3|878a16ec-35bc-c523-b003-9d00fa17f9d6",
                appliesTo: "ELEMENT",
                styleBlockIds: [],
              },
              targets: [
                {
                  id: "697419cc5592c9fe72667be3|878a16ec-35bc-c523-b003-9d00fa17f9d6",
                  appliesTo: "ELEMENT",
                  styleBlockIds: [],
                },
              ],
              config: {
                loop: !0,
                playInReverse: !1,
                scrollOffsetValue: 0,
                scrollOffsetUnit: "%",
                delay: null,
                direction: null,
                effectIn: null,
              },
              createdOn: 0x19bf60fa0d9,
            },
            "e-63": {
              id: "e-63",
              name: "",
              animationType: "custom",
              eventTypeId: "SCROLL_INTO_VIEW",
              action: {
                id: "",
                actionTypeId: "GENERAL_START_ACTION",
                config: {
                  delay: 0,
                  easing: "",
                  duration: 0,
                  actionListId: "a-8",
                  affectedElements: {},
                  playInReverse: !1,
                  autoStopEventId: "e-64",
                },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                id: "697419cc5592c9fe72667be3|323ed0cb-4645-006c-e84b-121b513bad35",
                appliesTo: "ELEMENT",
                styleBlockIds: [],
              },
              targets: [
                {
                  id: "697419cc5592c9fe72667be3|323ed0cb-4645-006c-e84b-121b513bad35",
                  appliesTo: "ELEMENT",
                  styleBlockIds: [],
                },
              ],
              config: {
                loop: !0,
                playInReverse: !1,
                scrollOffsetValue: 0,
                scrollOffsetUnit: "%",
                delay: null,
                direction: null,
                effectIn: null,
              },
              createdOn: 0x19bf60fe365,
            },
            "e-65": {
              id: "e-65",
              name: "",
              animationType: "custom",
              eventTypeId: "SCROLL_INTO_VIEW",
              action: {
                id: "",
                actionTypeId: "GENERAL_START_ACTION",
                config: {
                  delay: 0,
                  easing: "",
                  duration: 0,
                  actionListId: "a-9",
                  affectedElements: {},
                  playInReverse: !1,
                  autoStopEventId: "e-66",
                },
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                id: "697419cc5592c9fe72667be3|5577d740-07ce-fd08-5ae8-4efd1848c4b3",
                appliesTo: "ELEMENT",
                styleBlockIds: [],
              },
              targets: [
                {
                  id: "697419cc5592c9fe72667be3|5577d740-07ce-fd08-5ae8-4efd1848c4b3",
                  appliesTo: "ELEMENT",
                  styleBlockIds: [],
                },
              ],
              config: {
                loop: !0,
                playInReverse: !1,
                scrollOffsetValue: 0,
                scrollOffsetUnit: "%",
                delay: null,
                direction: null,
                effectIn: null,
              },
              createdOn: 0x19bf6101f80,
            },
            "e-67": {
              id: "e-67",
              name: "",
              animationType: "preset",
              eventTypeId: "SCROLL_INTO_VIEW",
              action: {
                id: "",
                actionTypeId: "SLIDE_EFFECT",
                config: {
                  actionListId: "slideInBottom",
                  autoStopEventId: "e-68",
                },
                instant: !1,
              },
              mediaQueries: ["main", "medium", "small", "tiny"],
              target: {
                appliesTo: "ELEMENT",
                styleBlockIds: [],
                id: "697419cc5592c9fe72667be3|6a57d55c-ae81-31fe-3b86-47640a4fc58f",
              },
              targets: [],
              config: {
                loop: !1,
                playInReverse: !1,
                scrollOffsetValue: 0,
                scrollOffsetUnit: "%",
                delay: 0,
                direction: "BOTTOM",
                effectIn: !0,
              },
              createdOn: 0x19bf9f7df35,
            },
          },
          actionLists: {
            "a-19": {
              id: "a-19",
              title: "New Scroll Animation",
              continuousParameterGroups: [
                {
                  id: "a-19-p",
                  type: "SCROLL_PROGRESS",
                  parameterLabel: "Scroll",
                  continuousActionGroups: [
                    {
                      keyframe: 0,
                      actionItems: [
                        {
                          id: "a-19-n",
                          actionTypeId: "TRANSFORM_MOVE",
                          config: {
                            delay: 0,
                            easing: "ease",
                            duration: 500,
                            target: {
                              useEventTarget: "CHILDREN",
                              selector: ".image-12",
                              selectorGuids: [
                                "fbc89a77-b8d6-9f00-abb9-6eb9a5e91acc",
                              ],
                            },
                            xValue: 0,
                            xUnit: "px",
                            yUnit: "PX",
                            zUnit: "PX",
                          },
                        },
                      ],
                    },
                    {
                      keyframe: 100,
                      actionItems: [
                        {
                          id: "a-19-n-2",
                          actionTypeId: "TRANSFORM_MOVE",
                          config: {
                            delay: 0,
                            easing: "ease",
                            duration: 500,
                            target: {
                              useEventTarget: "CHILDREN",
                              selector: ".image-12",
                              selectorGuids: [
                                "fbc89a77-b8d6-9f00-abb9-6eb9a5e91acc",
                              ],
                            },
                            xValue: 350,
                            xUnit: "%",
                            yUnit: "PX",
                            zUnit: "PX",
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
              createdOn: 0x19bf12658fb,
            },
            "a-20": {
              id: "a-20",
              title: "New Scroll Animation",
              continuousParameterGroups: [
                {
                  id: "a-20-p",
                  type: "SCROLL_PROGRESS",
                  parameterLabel: "Scroll",
                  continuousActionGroups: [
                    {
                      keyframe: 0,
                      actionItems: [
                        {
                          id: "a-20-n-3",
                          actionTypeId: "TRANSFORM_ROTATE",
                          config: {
                            delay: 0,
                            easing: "ease",
                            duration: 500,
                            target: {
                              selector: ".image-13",
                              selectorGuids: [
                                "ea34f731-f608-5b40-f62b-8e148d346117",
                              ],
                            },
                            zValue: 0,
                            xUnit: "DEG",
                            yUnit: "DEG",
                            zUnit: "deg",
                          },
                        },
                        {
                          id: "a-20-n-6",
                          actionTypeId: "TRANSFORM_MOVE",
                          config: {
                            delay: 0,
                            easing: "ease",
                            duration: 500,
                            target: {
                              selector: ".image-13",
                              selectorGuids: [
                                "ea34f731-f608-5b40-f62b-8e148d346117",
                              ],
                            },
                            xValue: 0,
                            yValue: 0,
                            zValue: 0,
                            xUnit: "px",
                            yUnit: "px",
                            zUnit: "px",
                          },
                        },
                      ],
                    },
                    {
                      keyframe: 100,
                      actionItems: [
                        {
                          id: "a-20-n-4",
                          actionTypeId: "TRANSFORM_ROTATE",
                          config: {
                            delay: 0,
                            easing: "ease",
                            duration: 500,
                            target: {
                              selector: ".image-13",
                              selectorGuids: [
                                "ea34f731-f608-5b40-f62b-8e148d346117",
                              ],
                            },
                            zValue: 720,
                            xUnit: "DEG",
                            yUnit: "DEG",
                            zUnit: "deg",
                          },
                        },
                        {
                          id: "a-20-n-5",
                          actionTypeId: "TRANSFORM_MOVE",
                          config: {
                            delay: 0,
                            easing: "ease",
                            duration: 500,
                            target: {
                              selector: ".image-13",
                              selectorGuids: [
                                "ea34f731-f608-5b40-f62b-8e148d346117",
                              ],
                            },
                            xValue: 0,
                            yValue: -100,
                            zValue: 0,
                            xUnit: "px",
                            yUnit: "vh",
                            zUnit: "vh",
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
              createdOn: 0x19bf128fc02,
            },
            "a-21": {
              id: "a-21",
              title: "control-hover-in",
              actionItemGroups: [
                {
                  actionItems: [
                    {
                      id: "a-21-n",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 500,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".control__fill",
                          selectorGuids: [
                            "367a4920-4dbc-1ae0-31db-78a76299ed98",
                          ],
                        },
                        xValue: 0,
                        yValue: 0,
                        xUnit: "%",
                        yUnit: "%",
                        zUnit: "PX",
                      },
                    },
                    {
                      id: "a-21-n-2",
                      actionTypeId: "STYLE_TEXT_COLOR",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 500,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".html-embed",
                          selectorGuids: [
                            "367a4920-4dbc-1ae0-31db-78a76299ed9b",
                          ],
                        },
                        globalSwatchId: "8d19f9eb",
                        rValue: 255,
                        bValue: 255,
                        gValue: 255,
                        aValue: 1,
                      },
                    },
                    {
                      id: "a-21-n-3",
                      actionTypeId: "STYLE_BACKGROUND_COLOR",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 500,
                        target: {
                          useEventTarget: !0,
                          id: "697419cc5592c9fe72667be3|80e48128-a3ca-75cc-1cff-143905c4f0b1",
                        },
                        globalSwatchId: "",
                        rValue: 0,
                        bValue: 0,
                        gValue: 0,
                        aValue: 0,
                      },
                    },
                    {
                      id: "a-21-n-4",
                      actionTypeId: "STYLE_TEXT_COLOR",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 500,
                        target: {
                          useEventTarget: !0,
                          id: "697419cc5592c9fe72667be3|80e48128-a3ca-75cc-1cff-143905c4f0b1",
                        },
                        globalSwatchId: "8d19f9eb",
                        rValue: 255,
                        bValue: 255,
                        gValue: 255,
                        aValue: 1,
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-21-n-5",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "outQuad",
                        duration: 200,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".control__fill",
                          selectorGuids: [
                            "367a4920-4dbc-1ae0-31db-78a76299ed98",
                          ],
                        },
                        xValue: -100,
                        yValue: 100,
                        xUnit: "%",
                        yUnit: "%",
                        zUnit: "PX",
                      },
                    },
                    {
                      id: "a-21-n-6",
                      actionTypeId: "STYLE_TEXT_COLOR",
                      config: {
                        delay: 0,
                        easing: "inOutQuad",
                        duration: 200,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".html-embed",
                          selectorGuids: [
                            "367a4920-4dbc-1ae0-31db-78a76299ed9b",
                          ],
                        },
                        globalSwatchId: "b63acf87",
                        rValue: 42,
                        bValue: 42,
                        gValue: 42,
                        aValue: 1,
                      },
                    },
                    {
                      id: "a-21-n-7",
                      actionTypeId: "STYLE_TEXT_COLOR",
                      config: {
                        delay: 0,
                        easing: "outQuad",
                        duration: 200,
                        target: {
                          useEventTarget: !0,
                          id: "697419cc5592c9fe72667be3|80e48128-a3ca-75cc-1cff-143905c4f0b1",
                        },
                        globalSwatchId: "",
                        rValue: 255,
                        bValue: 255,
                        gValue: 255,
                        aValue: 1,
                      },
                    },
                    {
                      id: "a-21-n-8",
                      actionTypeId: "STYLE_BACKGROUND_COLOR",
                      config: {
                        delay: 400,
                        easing: "outQuad",
                        duration: 200,
                        target: {
                          useEventTarget: !0,
                          id: "697419cc5592c9fe72667be3|80e48128-a3ca-75cc-1cff-143905c4f0b1",
                        },
                        globalSwatchId: "b63acf87",
                        rValue: 42,
                        bValue: 42,
                        gValue: 42,
                        aValue: 1,
                      },
                    },
                  ],
                },
              ],
              useFirstGroupAsInitialState: !0,
              createdOn: 0x186eba950b4,
            },
            "a-22": {
              id: "a-22",
              title: "control-hover-out",
              actionItemGroups: [
                {
                  actionItems: [
                    {
                      id: "a-22-n",
                      actionTypeId: "STYLE_BACKGROUND_COLOR",
                      config: {
                        delay: 0,
                        easing: "outQuad",
                        duration: 200,
                        target: {
                          useEventTarget: !0,
                          id: "697419cc5592c9fe72667be3|80e48128-a3ca-75cc-1cff-143905c4f0b1",
                        },
                        globalSwatchId: "",
                        rValue: 0,
                        bValue: 0,
                        gValue: 0,
                        aValue: 0,
                      },
                    },
                    {
                      id: "a-22-n-2",
                      actionTypeId: "STYLE_TEXT_COLOR",
                      config: {
                        delay: 100,
                        easing: "outQuad",
                        duration: 200,
                        target: {
                          useEventTarget: !0,
                          id: "697419cc5592c9fe72667be3|80e48128-a3ca-75cc-1cff-143905c4f0b1",
                        },
                        globalSwatchId: "8d19f9eb",
                        rValue: 255,
                        bValue: 255,
                        gValue: 255,
                        aValue: 1,
                      },
                    },
                    {
                      id: "a-22-n-3",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 100,
                        easing: "outQuad",
                        duration: 200,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".control__fill",
                          selectorGuids: [
                            "367a4920-4dbc-1ae0-31db-78a76299ed98",
                          ],
                        },
                        xValue: 0,
                        yValue: 0,
                        xUnit: "%",
                        yUnit: "%",
                        zUnit: "PX",
                      },
                    },
                    {
                      id: "a-22-n-4",
                      actionTypeId: "STYLE_TEXT_COLOR",
                      config: {
                        delay: 100,
                        easing: "inOutQuad",
                        duration: 200,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".html-embed",
                          selectorGuids: [
                            "367a4920-4dbc-1ae0-31db-78a76299ed9b",
                          ],
                        },
                        globalSwatchId: "8d19f9eb",
                        rValue: 255,
                        bValue: 255,
                        gValue: 255,
                        aValue: 1,
                      },
                    },
                  ],
                },
              ],
              useFirstGroupAsInitialState: !1,
              createdOn: 0x186eba950b4,
            },
            "a-23": {
              id: "a-23",
              title: "New Mouse Animation",
              continuousParameterGroups: [
                {
                  id: "a-23-p",
                  type: "MOUSE_X",
                  parameterLabel: "Mouse X",
                  continuousActionGroups: [
                    {
                      keyframe: 0,
                      actionItems: [
                        {
                          id: "a-23-n",
                          actionTypeId: "TRANSFORM_MOVE",
                          config: {
                            delay: 0,
                            easing: "",
                            duration: 500,
                            target: {
                              useEventTarget: "CHILDREN",
                              selector: ".image-14",
                              selectorGuids: [
                                "51a82778-6a76-b088-f56b-e85d350a21c9",
                              ],
                            },
                            xValue: 0,
                            xUnit: "vw",
                            yUnit: "PX",
                            zUnit: "PX",
                          },
                        },
                      ],
                    },
                    {
                      keyframe: 100,
                      actionItems: [
                        {
                          id: "a-23-n-2",
                          actionTypeId: "TRANSFORM_MOVE",
                          config: {
                            delay: 0,
                            easing: "",
                            duration: 500,
                            target: {
                              useEventTarget: "CHILDREN",
                              selector: ".image-14",
                              selectorGuids: [
                                "51a82778-6a76-b088-f56b-e85d350a21c9",
                              ],
                            },
                            xValue: 100,
                            xUnit: "vw",
                            yUnit: "PX",
                            zUnit: "PX",
                          },
                        },
                      ],
                    },
                  ],
                },
                {
                  id: "a-23-p-2",
                  type: "MOUSE_Y",
                  parameterLabel: "Mouse Y",
                  continuousActionGroups: [
                    {
                      keyframe: 0,
                      actionItems: [
                        {
                          id: "a-23-n-3",
                          actionTypeId: "TRANSFORM_MOVE",
                          config: {
                            delay: 0,
                            easing: "",
                            duration: 500,
                            target: {
                              useEventTarget: "CHILDREN",
                              selector: ".image-14",
                              selectorGuids: [
                                "51a82778-6a76-b088-f56b-e85d350a21c9",
                              ],
                            },
                            yValue: 0,
                            xUnit: "PX",
                            yUnit: "vh",
                            zUnit: "PX",
                          },
                        },
                      ],
                    },
                    {
                      keyframe: 100,
                      actionItems: [
                        {
                          id: "a-23-n-4",
                          actionTypeId: "TRANSFORM_MOVE",
                          config: {
                            delay: 0,
                            easing: "",
                            duration: 500,
                            target: {
                              useEventTarget: "CHILDREN",
                              selector: ".image-14",
                              selectorGuids: [
                                "51a82778-6a76-b088-f56b-e85d350a21c9",
                              ],
                            },
                            yValue: 100,
                            xUnit: "PX",
                            yUnit: "vh",
                            zUnit: "PX",
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
              createdOn: 0x19bf546856b,
            },
            "a-24": {
              id: "a-24",
              title: "paralex1",
              continuousParameterGroups: [
                {
                  id: "a-24-p",
                  type: "SCROLL_PROGRESS",
                  parameterLabel: "Scroll",
                  continuousActionGroups: [
                    {
                      keyframe: 22,
                      actionItems: [
                        {
                          id: "a-24-n",
                          actionTypeId: "TRANSFORM_MOVE",
                          config: {
                            delay: 0,
                            easing: "ease",
                            duration: 500,
                            target: {
                              useEventTarget: "CHILDREN",
                              selector: ".divdiv.dicv2",
                              selectorGuids: [
                                "8ada0ebc-ef2a-0926-22fb-57835cc2cdb0",
                                "72c5772c-ed9f-1440-d051-e0aa06d12e03",
                              ],
                            },
                            yValue: 0,
                            xUnit: "PX",
                            yUnit: "%",
                            zUnit: "PX",
                          },
                        },
                        {
                          id: "a-24-n-3",
                          actionTypeId: "TRANSFORM_MOVE",
                          config: {
                            delay: 0,
                            easing: "",
                            duration: 500,
                            target: {
                              useEventTarget: "CHILDREN",
                              selector: ".divdiv.duvduv1",
                              selectorGuids: [
                                "8ada0ebc-ef2a-0926-22fb-57835cc2cdb0",
                                "4e89a2b5-0e43-7df4-3e94-49bbca5d8904",
                              ],
                            },
                            yValue: 0,
                            xUnit: "PX",
                            yUnit: "%",
                            zUnit: "PX",
                          },
                        },
                      ],
                    },
                    {
                      keyframe: 32,
                      actionItems: [
                        {
                          id: "a-24-n-2",
                          actionTypeId: "TRANSFORM_MOVE",
                          config: {
                            delay: 0,
                            easing: "ease",
                            duration: 500,
                            target: {
                              useEventTarget: "CHILDREN",
                              selector: ".divdiv.dicv2",
                              selectorGuids: [
                                "8ada0ebc-ef2a-0926-22fb-57835cc2cdb0",
                                "72c5772c-ed9f-1440-d051-e0aa06d12e03",
                              ],
                            },
                            yValue: -80,
                            xUnit: "PX",
                            yUnit: "%",
                            zUnit: "PX",
                          },
                        },
                        {
                          id: "a-24-n-4",
                          actionTypeId: "TRANSFORM_MOVE",
                          config: {
                            delay: 0,
                            easing: "",
                            duration: 500,
                            target: {
                              useEventTarget: "CHILDREN",
                              selector: ".divdiv.duvduv1",
                              selectorGuids: [
                                "8ada0ebc-ef2a-0926-22fb-57835cc2cdb0",
                                "4e89a2b5-0e43-7df4-3e94-49bbca5d8904",
                              ],
                            },
                            yValue: -50,
                            xUnit: "PX",
                            yUnit: "%",
                            zUnit: "PX",
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
              createdOn: 0x19bf5562fb4,
            },
            "a-3": {
              id: "a-3",
              title: "button 1 - hover",
              actionItemGroups: [
                {
                  actionItems: [
                    {
                      id: "a-3-n",
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        easing: "ease",
                        duration: 500,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".button-1",
                          selectorGuids: [
                            "c2a0dfcd-1eca-a3a7-ee99-36862f541367",
                          ],
                        },
                        value: 1,
                        unit: "",
                      },
                    },
                    {
                      id: "a-3-n-7",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "ease",
                        duration: 500,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".button-1---hover---wojak",
                          selectorGuids: [
                            "e414d9e4-c2e9-998d-970c-6b40c180d8ac",
                          ],
                        },
                        yValue: -120,
                        xUnit: "PX",
                        yUnit: "px",
                        zUnit: "PX",
                      },
                    },
                    {
                      id: "a-3-n-5",
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        easing: "ease",
                        duration: 500,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".button-1---hover",
                          selectorGuids: [
                            "d7f0013e-78f8-3780-cf88-62fa9cb658a3",
                          ],
                        },
                        value: 0,
                        unit: "",
                      },
                    },
                    {
                      id: "a-3-n-2",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "ease",
                        duration: 500,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".button-1--wojak",
                          selectorGuids: [
                            "691c20b6-db0f-aec9-7ee0-5522a6e0450c",
                          ],
                        },
                        yValue: 0,
                        xUnit: "PX",
                        yUnit: "px",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-3-n-3",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "ease",
                        duration: 200,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".button-1--wojak",
                          selectorGuids: [
                            "691c20b6-db0f-aec9-7ee0-5522a6e0450c",
                          ],
                        },
                        yValue: 120,
                        xUnit: "PX",
                        yUnit: "px",
                        zUnit: "PX",
                      },
                    },
                    {
                      id: "a-3-n-8",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "ease",
                        duration: 200,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".button-1---hover---wojak",
                          selectorGuids: [
                            "e414d9e4-c2e9-998d-970c-6b40c180d8ac",
                          ],
                        },
                        yValue: 0,
                        xUnit: "PX",
                        yUnit: "px",
                        zUnit: "PX",
                      },
                    },
                    {
                      id: "a-3-n-6",
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        easing: "ease",
                        duration: 200,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".button-1---hover",
                          selectorGuids: [
                            "d7f0013e-78f8-3780-cf88-62fa9cb658a3",
                          ],
                        },
                        value: 1,
                        unit: "",
                      },
                    },
                    {
                      id: "a-3-n-4",
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        easing: "ease",
                        duration: 200,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".button-1",
                          selectorGuids: [
                            "c2a0dfcd-1eca-a3a7-ee99-36862f541367",
                          ],
                        },
                        value: 0,
                        unit: "",
                      },
                    },
                  ],
                },
              ],
              useFirstGroupAsInitialState: !0,
              createdOn: 0x19bf0345097,
            },
            "a-4": {
              id: "a-4",
              title: "button 1 - hover out",
              actionItemGroups: [
                {
                  actionItems: [
                    {
                      id: "a-4-n-4",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "ease",
                        duration: 200,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".button-1--wojak",
                          selectorGuids: [
                            "691c20b6-db0f-aec9-7ee0-5522a6e0450c",
                          ],
                        },
                        yValue: 0,
                        xUnit: "PX",
                        yUnit: "px",
                        zUnit: "PX",
                      },
                    },
                    {
                      id: "a-4-n-7",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "ease",
                        duration: 200,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".button-1---hover---wojak",
                          selectorGuids: [
                            "e414d9e4-c2e9-998d-970c-6b40c180d8ac",
                          ],
                        },
                        yValue: -120,
                        xUnit: "PX",
                        yUnit: "px",
                        zUnit: "PX",
                      },
                    },
                    {
                      id: "a-4-n-5",
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        easing: "ease",
                        duration: 200,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".button-1---hover",
                          selectorGuids: [
                            "d7f0013e-78f8-3780-cf88-62fa9cb658a3",
                          ],
                        },
                        value: 0,
                        unit: "",
                      },
                    },
                    {
                      id: "a-4-n-6",
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        easing: "ease",
                        duration: 200,
                        target: {
                          useEventTarget: "CHILDREN",
                          selector: ".button-1",
                          selectorGuids: [
                            "c2a0dfcd-1eca-a3a7-ee99-36862f541367",
                          ],
                        },
                        value: 1,
                        unit: "",
                      },
                    },
                  ],
                },
              ],
              useFirstGroupAsInitialState: !1,
              createdOn: 0x19bf0345097,
            },
            "a-7": {
              id: "a-7",
              title: "wojak-head-left",
              actionItemGroups: [
                {
                  actionItems: [
                    {
                      id: "a-7-n",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 500,
                        target: {
                          selector: ".image-10.wojak-head1",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "996eaaea-5ffb-6993-8dc3-8c2a9b37028a",
                          ],
                        },
                        xValue: -115,
                        xUnit: "px",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                    {
                      id: "a-7-n-6",
                      actionTypeId: "TRANSFORM_ROTATE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 500,
                        target: {
                          useEventTarget: !0,
                          id: "697419cc5592c9fe72667be3|878a16ec-35bc-c523-b003-9d00fa17f9d6",
                        },
                        zValue: 65,
                        xUnit: "DEG",
                        yUnit: "DEG",
                        zUnit: "deg",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-7-n-2",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "easeIn",
                        duration: 200,
                        target: {
                          selector: ".image-10.wojak-head1",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "996eaaea-5ffb-6993-8dc3-8c2a9b37028a",
                          ],
                        },
                        xValue: 0,
                        xUnit: "px",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-7-n-3",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 1e3,
                        target: {
                          selector: ".image-10.wojak-head1",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "996eaaea-5ffb-6993-8dc3-8c2a9b37028a",
                          ],
                        },
                        xValue: 0,
                        xUnit: "px",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-7-n-4",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "easeOut",
                        duration: 200,
                        target: {
                          selector: ".image-10.wojak-head1",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "996eaaea-5ffb-6993-8dc3-8c2a9b37028a",
                          ],
                        },
                        xValue: -103,
                        xUnit: "px",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-7-n-5",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 8e3,
                        target: {
                          selector: ".image-10.wojak-head1",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "996eaaea-5ffb-6993-8dc3-8c2a9b37028a",
                          ],
                        },
                        xValue: -103,
                        xUnit: "px",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
              ],
              useFirstGroupAsInitialState: !0,
              createdOn: 0x19bf0d9c8ed,
            },
            "a-8": {
              id: "a-8",
              title: "wojak-head-left 2",
              actionItemGroups: [
                {
                  actionItems: [
                    {
                      id: "a-8-n",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 500,
                        target: {
                          selector: ".image-10.head2",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "32e901ab-2085-8dd9-4a93-2fe359381bee",
                          ],
                        },
                        xValue: 111,
                        xUnit: "px",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                    {
                      id: "a-8-n-2",
                      actionTypeId: "TRANSFORM_ROTATE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 500,
                        target: {
                          useEventTarget: !0,
                          id: "697419cc5592c9fe72667be3|878a16ec-35bc-c523-b003-9d00fa17f9d6",
                        },
                        zValue: -84,
                        xUnit: "DEG",
                        yUnit: "DEG",
                        zUnit: "deg",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-8-n-7",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 4e3,
                        target: {
                          selector: ".image-10.head2",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "32e901ab-2085-8dd9-4a93-2fe359381bee",
                          ],
                        },
                        xValue: 111,
                        xUnit: "px",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-8-n-3",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "easeIn",
                        duration: 200,
                        target: {
                          selector: ".image-10.head2",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "32e901ab-2085-8dd9-4a93-2fe359381bee",
                          ],
                        },
                        xValue: 0,
                        xUnit: "px",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-8-n-4",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 1e3,
                        target: {
                          selector: ".image-10.head2",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "32e901ab-2085-8dd9-4a93-2fe359381bee",
                          ],
                        },
                        xValue: 0,
                        xUnit: "px",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-8-n-5",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "easeOut",
                        duration: 200,
                        target: {
                          selector: ".image-10.head2",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "32e901ab-2085-8dd9-4a93-2fe359381bee",
                          ],
                        },
                        xValue: 195,
                        xUnit: "px",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-8-n-6",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 12e3,
                        target: {
                          selector: ".image-10.head2",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "32e901ab-2085-8dd9-4a93-2fe359381bee",
                          ],
                        },
                        xValue: 187,
                        xUnit: "px",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
              ],
              useFirstGroupAsInitialState: !0,
              createdOn: 0x19bf0d9c8ed,
            },
            "a-9": {
              id: "a-9",
              title: "wojak-head-left 3",
              actionItemGroups: [
                {
                  actionItems: [
                    {
                      id: "a-9-n-2",
                      actionTypeId: "TRANSFORM_ROTATE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 500,
                        target: {
                          selector: ".image-10.head3",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "dc418274-4afd-d0a0-f8a7-8f3b0e0da0fc",
                          ],
                        },
                        zValue: 1,
                        xUnit: "DEG",
                        yUnit: "DEG",
                        zUnit: "deg",
                      },
                    },
                    {
                      id: "a-9-n",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 500,
                        target: {
                          selector: ".image-10.head3",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "dc418274-4afd-d0a0-f8a7-8f3b0e0da0fc",
                          ],
                        },
                        xValue: 0,
                        yValue: 88,
                        xUnit: "px",
                        yUnit: "px",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-9-n-3",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 8e3,
                        target: {
                          selector: ".image-10.head3",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "dc418274-4afd-d0a0-f8a7-8f3b0e0da0fc",
                          ],
                        },
                        xValue: 0,
                        yValue: 103,
                        xUnit: "px",
                        yUnit: "px",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-9-n-4",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "easeIn",
                        duration: 200,
                        target: {
                          selector: ".image-10.head3",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "dc418274-4afd-d0a0-f8a7-8f3b0e0da0fc",
                          ],
                        },
                        xValue: 0,
                        yValue: 0,
                        xUnit: "px",
                        yUnit: "px",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-9-n-5",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 1e3,
                        target: {
                          selector: ".image-10.head3",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "dc418274-4afd-d0a0-f8a7-8f3b0e0da0fc",
                          ],
                        },
                        xValue: 0,
                        xUnit: "px",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-9-n-6",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "easeOut",
                        duration: 200,
                        target: {
                          selector: ".image-10.head3",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "dc418274-4afd-d0a0-f8a7-8f3b0e0da0fc",
                          ],
                        },
                        xValue: 0,
                        yValue: 103,
                        xUnit: "px",
                        yUnit: "px",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      id: "a-9-n-7",
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "",
                        duration: 8e3,
                        target: {
                          selector: ".image-10.head3",
                          selectorGuids: [
                            "1d300718-168c-f0db-6760-3ecb599c0ec8",
                            "dc418274-4afd-d0a0-f8a7-8f3b0e0da0fc",
                          ],
                        },
                        xValue: 7,
                        yValue: 103,
                        xUnit: "px",
                        yUnit: "px",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
              ],
              useFirstGroupAsInitialState: !0,
              createdOn: 0x19bf0d9c8ed,
            },
            slideInTop: {
              id: "slideInTop",
              useFirstGroupAsInitialState: !0,
              actionItemGroups: [
                {
                  actionItems: [
                    {
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        duration: 0,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        value: 0,
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        duration: 0,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        xValue: 0,
                        yValue: -100,
                        xUnit: "PX",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        easing: "outQuart",
                        duration: 1e3,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        value: 1,
                      },
                    },
                    {
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "outQuart",
                        duration: 1e3,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        xValue: 0,
                        yValue: 0,
                        xUnit: "PX",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
              ],
            },
            slideInLeft: {
              id: "slideInLeft",
              useFirstGroupAsInitialState: !0,
              actionItemGroups: [
                {
                  actionItems: [
                    {
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        duration: 0,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        value: 0,
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        duration: 0,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        xValue: -100,
                        yValue: 0,
                        xUnit: "PX",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        easing: "outQuart",
                        duration: 1e3,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        value: 1,
                      },
                    },
                    {
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "outQuart",
                        duration: 1e3,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        xValue: 0,
                        yValue: 0,
                        xUnit: "PX",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
              ],
            },
            growIn: {
              id: "growIn",
              useFirstGroupAsInitialState: !0,
              actionItemGroups: [
                {
                  actionItems: [
                    {
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        duration: 0,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        value: 0,
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      actionTypeId: "TRANSFORM_SCALE",
                      config: {
                        delay: 0,
                        duration: 0,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        xValue: 0.7500000000000001,
                        yValue: 0.7500000000000001,
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      actionTypeId: "TRANSFORM_SCALE",
                      config: {
                        delay: 0,
                        easing: "outQuart",
                        duration: 1e3,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        xValue: 1,
                        yValue: 1,
                      },
                    },
                    {
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        easing: "outQuart",
                        duration: 1e3,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        value: 1,
                      },
                    },
                  ],
                },
              ],
            },
            slideInBottom: {
              id: "slideInBottom",
              useFirstGroupAsInitialState: !0,
              actionItemGroups: [
                {
                  actionItems: [
                    {
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        duration: 0,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        value: 0,
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        duration: 0,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        xValue: 0,
                        yValue: 100,
                        xUnit: "PX",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                  ],
                },
                {
                  actionItems: [
                    {
                      actionTypeId: "TRANSFORM_MOVE",
                      config: {
                        delay: 0,
                        easing: "outQuart",
                        duration: 1e3,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        xValue: 0,
                        yValue: 0,
                        xUnit: "PX",
                        yUnit: "PX",
                        zUnit: "PX",
                      },
                    },
                    {
                      actionTypeId: "STYLE_OPACITY",
                      config: {
                        delay: 0,
                        easing: "outQuart",
                        duration: 1e3,
                        target: {
                          id: "N/A",
                          appliesTo: "TRIGGER_ELEMENT",
                          useEventTarget: !0,
                        },
                        value: 1,
                      },
                    },
                  ],
                },
              ],
            },
          },
          site: {
            mediaQueries: [
              { key: "main", min: 992, max: 1e4 },
              { key: "medium", min: 768, max: 991 },
              { key: "small", min: 480, max: 767 },
              { key: "tiny", min: 0, max: 479 },
            ],
          },
        });
      },
    },
    t = {};
  function n(i) {
    var a = t[i];
    if (void 0 !== a) return a.exports;
    var r = (t[i] = { id: i, loaded: !1, exports: {} });
    return e[i](r, r.exports, n), (r.loaded = !0), r.exports;
  }
  (n.m = e),
    (n.d = (e, t) => {
      for (var i in t)
        n.o(t, i) &&
          !n.o(e, i) &&
          Object.defineProperty(e, i, { enumerable: !0, get: t[i] });
    }),
    (n.hmd = (e) => (
      (e = Object.create(e)).children || (e.children = []),
      Object.defineProperty(e, "exports", {
        enumerable: !0,
        set: () => {
          throw Error(
            "ES Modules may not assign module.exports or exports.*, Use ESM export syntax, instead: " +
              e.id
          );
        },
      }),
      e
    )),
    (n.g = (() => {
      if ("object" == typeof globalThis) return globalThis;
      try {
        return this || Function("return this")();
      } catch (e) {
        if ("object" == typeof window) return window;
      }
    })()),
    (n.o = (e, t) => Object.prototype.hasOwnProperty.call(e, t)),
    (n.r = (e) => {
      "undefined" != typeof Symbol &&
        Symbol.toStringTag &&
        Object.defineProperty(e, Symbol.toStringTag, { value: "Module" }),
        Object.defineProperty(e, "__esModule", { value: !0 });
    }),
    (n.nmd = (e) => ((e.paths = []), e.children || (e.children = []), e)),
    (() => {
      var e = [];
      n.O = (t, i, a, r) => {
        if (i) {
          r = r || 0;
          for (var o = e.length; o > 0 && e[o - 1][2] > r; o--) e[o] = e[o - 1];
          e[o] = [i, a, r];
          return;
        }
        for (var u = 1 / 0, o = 0; o < e.length; o++) {
          for (var [i, a, r] = e[o], c = !0, l = 0; l < i.length; l++)
            (!1 & r || u >= r) && Object.keys(n.O).every((e) => n.O[e](i[l]))
              ? i.splice(l--, 1)
              : ((c = !1), r < u && (u = r));
          if (c) {
            e.splice(o--, 1);
            var s = a();
            void 0 !== s && (t = s);
          }
        }
        return t;
      };
    })(),
    (n.rv = () => "1.3.9"),
    (() => {
      var e = { 533: 0 };
      n.O.j = (t) => 0 === e[t];
      var t = (t, i) => {
          var a,
            r,
            [o, u, c] = i,
            l = 0;
          if (o.some((t) => 0 !== e[t])) {
            for (a in u) n.o(u, a) && (n.m[a] = u[a]);
            if (c) var s = c(n);
          }
          for (t && t(i); l < o.length; l++)
            (r = o[l]), n.o(e, r) && e[r] && e[r][0](), (e[r] = 0);
          return n.O(s);
        },
        i = (self.webpackChunk = self.webpackChunk || []);
      i.forEach(t.bind(null, 0)), (i.push = t.bind(null, i.push.bind(i)));
    })(),
    (n.ruid = "bundler=rspack@1.3.9");
  var i = n.O(void 0, ["87", "985"], function () {
    return n(2861);
  });
  i = n.O(i);
})();
