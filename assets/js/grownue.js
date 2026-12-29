/*
 * Grownue site script.
 * Runs the interactive parts of each page. No libraries needed.
 *
 * In the HTML:
 *   data-text="{{ name }}"          fills in text
 *   data-bind-style="... {{ x }}"   fills in an attribute (here, style)
 *   data-on-click="{{ pick }}"      runs a function
 *   <template data-for="{{ list }}" data-as="item">   repeats its content
 *   <template data-if="{{ open }}">                   shows its content when true
 *
 * Elements marked data-r were filled in ahead of time, so that search engines
 * and people without JavaScript see the full page. They are replaced on load.
 */
(function () {
  'use strict';

  function lookup(path, scope) {
    return path
      .trim()
      .split('.')
      .reduce(function (value, key) {
        return value == null ? undefined : value[key];
      }, scope);
  }

  function pathOf(text) {
    return text.replace(/^\s*\{\{|\}\}\s*$/g, '');
  }

  function fill(text, scope) {
    return text.replace(/\{\{(.*?)\}\}/g, function (_, path) {
      var value = lookup(path, scope);
      return value == null ? '' : value;
    });
  }

  function cloneContent(template) {
    return Array.from(template.content.childNodes)
      .filter(function (node) {
        return node.nodeType === 1;
      })
      .map(function (node) {
        var copy = document.importNode(node, true);
        copy.setAttribute('data-r', '');
        return copy;
      });
  }

  // Adds a copy of the template's content before `anchor`.
  function addBlock(template, anchor) {
    var nodes = cloneContent(template);
    nodes.forEach(function (node) {
      anchor.before(node);
    });
    var updates = [];
    nodes.forEach(function (node) {
      connect(node, updates);
    });
    return {
      update: function (scope) {
        updates.forEach(function (update) {
          update(scope);
        });
      },
      remove: function () {
        nodes.forEach(function (node) {
          node.remove();
        });
      },
    };
  }

  function connectTemplate(template, updates) {
    var anchor = document.createComment('');
    template.after(anchor);

    if (template.dataset.for) {
      var listPath = pathOf(template.dataset.for);
      var itemName = template.dataset.as;
      var rows = [];
      updates.push(function (scope) {
        var list = lookup(listPath, scope) || [];
        while (rows.length > list.length) rows.pop().remove();
        while (rows.length < list.length) rows.push(addBlock(template, anchor));
        rows.forEach(function (row, i) {
          var rowScope = Object.assign({}, scope);
          rowScope[itemName] = list[i];
          row.update(rowScope);
        });
      });
    } else if (template.dataset.if) {
      var testPath = pathOf(template.dataset.if);
      var block = null;
      updates.push(function (scope) {
        var show = !!lookup(testPath, scope);
        if (show && !block) block = addBlock(template, anchor);
        if (!show && block) {
          block.remove();
          block = null;
        }
        if (block) block.update(scope);
      });
    }
  }

  function connect(element, updates) {
    if (element.tagName === 'TEMPLATE') {
      connectTemplate(element, updates);
      return;
    }

    Array.from(element.attributes).forEach(function (attribute) {
      var name = attribute.name;
      var text = attribute.value;
      var last;

      if (name === 'data-text') {
        updates.push(function (scope) {
          var value = fill(text, scope);
          if (value !== last) element.textContent = last = value;
        });
      } else if (name.indexOf('data-on-') === 0) {
        var current = null;
        element.addEventListener(name.slice(8), function (event) {
          if (current) current(event);
        });
        updates.push(function (scope) {
          current = lookup(pathOf(text), scope);
        });
      } else if (name.indexOf('data-bind-') === 0) {
        var target = name.slice(10);
        updates.push(function (scope) {
          if (target === 'disabled') {
            element.disabled = !!lookup(pathOf(text), scope);
            return;
          }
          var value = fill(text, scope);
          if (target === 'value') {
            if (element.value !== value) element.value = value;
          } else if (value !== last) {
            last = value;
            element.setAttribute(target, value);
          }
        });
      }
    });

    Array.from(element.children).forEach(function (child) {
      connect(child, updates);
    });
  }

  function Component() {
    this.state = {};
  }
  Component.prototype.setState = function (change) {
    var next = typeof change === 'function' ? change(this.state) : change;
    this.state = Object.assign({}, this.state, next);
    if (!this.waiting) {
      this.waiting = true;
      Promise.resolve().then(
        function () {
          this.waiting = false;
          this.render();
        }.bind(this),
      );
    }
  };

  function start(Page) {
    var page = new Page();
    var updates = [];
    document.querySelectorAll('[data-r]').forEach(function (node) {
      node.remove();
    });
    Array.from(document.body.children).forEach(function (child) {
      connect(child, updates);
    });
    page.render = function () {
      var values = page.renderVals();
      updates.forEach(function (update) {
        update(values);
      });
    };
    page.render();
    if (page.componentDidMount) page.componentDidMount();
  }

  // Sends the demo form. The address is set in assets/js/config.js.
  function sendDemoRequest(details) {
    var url = (window.GROWNUE_CONFIG || {}).demoFormUrl;
    if (!url) {
      console.error('Demo form: set demoFormUrl in assets/js/config.js');
      return Promise.reject(new Error('Demo form is not connected'));
    }
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(details),
    }).then(function (response) {
      if (!response.ok) throw new Error('Demo form: ' + response.status);
    });
  }

  // Show the contact email wherever a page has room for it.
  var contactEmail = (window.GROWNUE_CONFIG || {}).contactEmail;
  if (contactEmail) {
    document.querySelectorAll('[data-email]').forEach(function (link) {
      link.href = 'mailto:' + contactEmail;
      link.textContent = contactEmail;
    });
    document.querySelectorAll('[data-email-show]').forEach(function (part) {
      part.hidden = false;
    });
  }

  // Close the Industries menu with Escape, or by clicking outside it.
  document.addEventListener('click', function (event) {
    document.querySelectorAll('header details[open], details.dd[open]').forEach(function (menu) {
      if (!menu.contains(event.target)) menu.open = false;
    });
  });
  document.addEventListener('keydown', function (event) {
    if (event.key !== 'Escape') return;
    document.querySelectorAll('header details[open], details.dd[open]').forEach(function (menu) {
      menu.open = false;
      menu.querySelector('summary').focus();
    });
  });

  window.Grownue = { Component: Component, start: start, sendDemoRequest: sendDemoRequest };
})();
