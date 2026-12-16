/**
 * WebCAF 2-0 prototype persona switcher dialog.
 * Opens from footer "Switch user type"; Confirm posts to org-change.
 */
;(function () {
  function getFocusable (container) {
    if (!container) {
      return []
    }
    return Array.prototype.slice.call(
      container.querySelectorAll(
        'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    ).filter(function (el) {
      return !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true'
    })
  }

  function initSwitcher (root) {
    if (!root || root.getAttribute('data-webcaf-persona-switcher-ready') === 'true') {
      return
    }
    root.setAttribute('data-webcaf-persona-switcher-ready', 'true')

    const dialog = root.querySelector('.app-webcaf-dialog__dialog')
    const cancelControls = root.querySelectorAll('[data-webcaf-persona-switcher-cancel]')
    const openLinks = document.querySelectorAll('[data-webcaf-persona-switcher-open]')

    if (!dialog) {
      return
    }

    let isOpen = false
    let previousFocus = null

    function closeDialog () {
      if (!isOpen) {
        return
      }
      isOpen = false
      root.hidden = true
      root.classList.remove('app-webcaf-dialog--open')
      document.body.classList.remove('app-webcaf-dialog-body--locked')
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus()
      }
      previousFocus = null
    }

    function openDialog (event) {
      if (event) {
        event.preventDefault()
      }
      if (isOpen) {
        return
      }
      isOpen = true
      previousFocus = document.activeElement
      root.hidden = false
      root.classList.add('app-webcaf-dialog--open')
      document.body.classList.add('app-webcaf-dialog-body--locked')

      const checked = dialog.querySelector('input[type="radio"]:checked')
      const focusTarget = checked || getFocusable(dialog)[0] || dialog
      if (focusTarget && typeof focusTarget.focus === 'function') {
        focusTarget.focus()
      }
    }

    function onKeydown (event) {
      if (!isOpen) {
        return
      }

      if (event.key === 'Escape') {
        event.preventDefault()
        closeDialog()
        return
      }

      if (event.key !== 'Tab') {
        return
      }

      const focusable = getFocusable(dialog)
      if (focusable.length === 0) {
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement

      if (event.shiftKey && active === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && active === last) {
        event.preventDefault()
        first.focus()
      }
    }

    openLinks.forEach(function (link) {
      link.addEventListener('click', openDialog)
    })

    cancelControls.forEach(function (control) {
      control.addEventListener('click', function (event) {
        event.preventDefault()
        closeDialog()
      })
    })

    document.addEventListener('keydown', onKeydown)
  }

  function boot () {
    document.querySelectorAll('[data-module="webcaf-persona-switcher"]').forEach(initSwitcher)
  }

  if (window.GOVUKPrototypeKit && typeof window.GOVUKPrototypeKit.documentReady === 'function') {
    window.GOVUKPrototypeKit.documentReady(boot)
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot)
  } else {
    boot()
  }
})()
