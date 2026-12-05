(function () {
  var iconNames = {
    'ti-user': 'user',
    'ti-lock': 'lock',
    'ti-email': 'mail',
    'ti-search': 'search',
    'ti-settings': 'settings',
    'ti-more': 'more-horizontal',
    'ti-plus': 'plus',
    'ti-wallet': 'credit-card',
    'fa-angle-left': 'chevron-left',
    'fa-angle-right': 'chevron-right',
    'fa-angle-up': 'chevron-up',
    'fa-clock-o': 'clock',
    'fa-cog': 'settings',
    'fa-comments': 'message-circle',
    'fa-comments-o': 'message-circle',
    'fa-edit': 'edit-2',
    'fa-envelope': 'mail',
    'fa-envelope-open': 'mail',
    'fa-facebook': 'facebook',
    'fa-instagram': 'instagram',
    'fa-minus': 'minus',
    'fa-money': 'dollar-sign',
    'fa-paper-plane-o': 'send',
    'fa-power-off': 'power',
    'fa-share': 'share-2',
    'fa-shopping-cart': 'shopping-cart',
    'fa-thumbs-o-up': 'thumbs-up',
    'fa-times': 'x',
    'fa-trash-o': 'trash-2',
    'fa-twitter': 'twitter',
    'fa-user': 'user',
    'fa-users': 'users',
    'fa-warning': 'alert-triangle',
    'ion-close': 'x',
    'ion-images': 'image',
    'ion-ios-people-outline': 'users',
    'ion-locked': 'lock',
    'mdi-alert': 'alert-triangle',
    'mdi-arrow-expand-all': 'maximize',
    'mdi-bell-ring': 'bell',
    'mdi-briefcase': 'briefcase',
    'mdi-bulletin-board': 'grid',
    'mdi-chart-bar': 'bar-chart-2',
    'mdi-comment-multiple-outline': 'message-square',
    'mdi-database': 'database',
    'mdi-email-open': 'mail',
    'mdi-email-outline': 'mail',
    'mdi-email-variant': 'mail',
    'mdi-file-account': 'user',
    'mdi-gift': 'gift',
    'mdi-image-filter-vintage': 'image',
    'mdi-kodi': 'command',
    'mdi-lightbulb': 'sun',
    'mdi-lightbulb-on': 'sun',
    'mdi-lock-open': 'unlock',
    'mdi-map-marker': 'map-pin',
    'mdi-menu': 'menu',
    'mdi-message-text': 'message-square',
    'mdi-page-first': 'skip-back',
    'mdi-pencil': 'edit-2',
    'mdi-playlist-check': 'list',
    'mdi-settings': 'settings',
    'mdi-shopping': 'shopping-cart',
    'mdi-table': 'grid',
    'wi-day-sunny': 'sun',
    'wi-sprinkles': 'cloud-rain',
    'wi-strong-wind': 'wind'
  };

  if (!window.feather || !window.feather.icons) {
    return;
  }

  function replaceIcons(root) {
    var elements = [];

    if (root.nodeType === 1 && root.matches('i')) {
      elements.push(root);
    }

    if (root.querySelectorAll) {
      elements = elements.concat(Array.prototype.slice.call(root.querySelectorAll('i')));
    }

    elements.forEach(function (element) {
      var iconClass = Array.prototype.find.call(element.classList, function (name) {
        return Object.prototype.hasOwnProperty.call(iconNames, name);
      });
      var iconName = iconNames[iconClass];

      if (!iconName || !window.feather.icons[iconName]) {
        return;
      }

      var fragment = document.createRange().createContextualFragment(
        window.feather.icons[iconName].toSvg()
      );
      var svg = fragment.firstElementChild;
      Array.prototype.forEach.call(element.classList, function (name) {
        svg.classList.add(name);
      });
      svg.setAttribute('aria-hidden', 'true');
      svg.style.width = '1em';
      svg.style.height = '1em';
      svg.style.verticalAlign = '-0.125em';
      element.parentNode.replaceChild(svg, element);
    });
  }

  replaceIcons(document);

  new MutationObserver(function (records) {
    records.forEach(function (record) {
      if (record.type === 'attributes') {
        replaceIcons(record.target);
      } else {
        record.addedNodes.forEach(replaceIcons);
      }
    });
  }).observe(document.body, {
    attributes: true,
    attributeFilter: ['class'],
    childList: true,
    subtree: true
  });
})();
