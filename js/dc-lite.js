/* Tiny renderer for the interactive pages (guides library, quiz, start-here path).
   Each page has <template id="dc-tpl"> with {{ value }}, <sc-if value="{{ x }}"> and
   <sc-for list="{{ items }}" as="item">, plus a `Component` class whose renderVals()
   returns the values. Clicking re-renders the page. */
(function () {
  function DCLogic(props) { this.props = props || {}; this.state = {}; }
  DCLogic.prototype.setState = function (patch) {
    Object.assign(this.state, patch);
    if (this._render) this._render();
  };
  window.DCLogic = DCLogic;

  var EXPR = /\{\{\s*([^}]+?)\s*\}\}/g;

  function lookup(path, scope) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    var parts = path.split('.');
    var v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }
  function single(text) {
    var m = /^\s*\{\{\s*([^}]+?)\s*\}\}\s*$/.exec(text || '');
    return m ? m[1] : null;
  }
  function fill(text, scope) {
    return text.replace(EXPR, function (_, p) {
      var v = lookup(p, scope);
      return v == null ? '' : String(v);
    });
  }

  function build(node, scope, out) {
    if (node.nodeType === 3) { out.appendChild(document.createTextNode(fill(node.nodeValue, scope))); return; }
    if (node.nodeType !== 1) return;
    var tag = node.tagName.toLowerCase();
    if (tag === 'sc-if') {
      if (lookup(single(node.getAttribute('value')) || 'false', scope)) {
        node.childNodes.forEach(function (c) { build(c, scope, out); });
      }
      return;
    }
    if (tag === 'sc-for') {
      var list = lookup(single(node.getAttribute('list')) || '', scope) || [];
      var as = node.getAttribute('as') || 'item';
      list.forEach(function (item, i) {
        var s = Object.create(scope);
        s[as] = item;
        s.$index = i;
        node.childNodes.forEach(function (c) { build(c, s, out); });
      });
      return;
    }
    var el = document.createElement(tag);
    Array.prototype.forEach.call(node.attributes, function (a) {
      var name = a.name;
      if (name.indexOf('hint-') === 0) return;
      if (name === 'onclick') {
        var fn = lookup(single(a.value) || '', scope);
        if (typeof fn === 'function') el.addEventListener('click', function (e) { e.preventDefault(); fn(e); });
        return;
      }
      el.setAttribute(name, fill(a.value, scope));
    });
    var kids = node.content ? node.content.childNodes : node.childNodes;
    kids.forEach(function (c) { build(c, scope, el); });
    out.appendChild(el);
  }

  window.dcMount = function (Component) {
    var tpl = document.getElementById('dc-tpl');
    var root = document.getElementById('dc-root');
    var comp = new Component({});
    comp._render = function () {
      var frag = document.createDocumentFragment();
      var vals = comp.renderVals();
      tpl.content.childNodes.forEach(function (c) { build(c, vals, frag); });
      root.replaceChildren(frag);
    };
    comp._render();
  };
})();
