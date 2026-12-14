/**
 * WebCAF 2-0 inactivity session timeout.
 *
 * Defaults: warn at 10 minutes idle, redirect at 15 minutes.
 *
 * Demo overrides (do not use as default):
 * - ?timeoutDemo=1 → warn at 10s, timeout at 15s
 * - window.__webcafTimeoutMs = { warning: 10000, timeout: 15000 }
 */
;(function () {
  const ACTIVITY_EVENTS = ['mousemove', 'mousedown', 'keydown', 'scroll', 'touchstart', 'click']
  const THROTTLE_MS = 1000

  const DEFAULT_TIMEOUT_MS = 15 * 60 * 1000
  const DEFAULT_WARNING_MS = 10 * 60 * 1000
  const DEMO_TIMEOUT_MS = 15 * 1000
  const DEMO_WARNING_MS = 10 * 1000

  function parseOverrideMs () {
    if (window.__webcafTimeoutMs && typeof window.__webcafTimeoutMs === 'object') {
      const warning = Number(window.__webcafTimeoutMs.warning)
      const timeout = Number(window.__webcafTimeoutMs.timeout)
      if (warning > 0 && timeout > warning) {
        return { warningMs: warning, timeoutMs: timeout }
      }
    }

    try {
      const params = new URLSearchParams(window.location.search)
      if (params.get('timeoutDemo') === '1') {
        return { warningMs: DEMO_WARNING_MS, timeoutMs: DEMO_TIMEOUT_MS }
      }
    } catch (error) {
      // Ignore URL parse errors
    }

    return null
  }

  function initTimeout (root) {
    if (!root || root.getAttribute('data-webcaf-timeout-ready') === 'true') {
      return
    }
    root.setAttribute('data-webcaf-timeout-ready', 'true')

    const overlay = root.querySelector('.app-webcaf-timeout__overlay')
    const dialog = root.querySelector('.app-webcaf-timeout__dialog')
    const stayButton = root.querySelector('[data-webcaf-timeout-stay]')
    const signOutLink = root.querySelector('[data-webcaf-timeout-sign-out]')
    const sessionEndedUrl = root.getAttribute('data-session-ended-url')
    const signOutUrl = root.getAttribute('data-sign-out-url')

    if (!dialog || !stayButton || !sessionEndedUrl) {
      return
    }

    const override = parseOverrideMs()
    const timeoutMs = override
      ? override.timeoutMs
      : (Number(root.getAttribute('data-timeout-ms')) || DEFAULT_TIMEOUT_MS)
    const warningMs = override
      ? override.warningMs
      : (Number(root.getAttribute('data-warning-ms')) || DEFAULT_WARNING_MS)

    let warningTimer = null
    let timeoutTimer = null
    let lastActivityAt = 0
    let warningVisible = false
    let previousFocus = null
    let redirecting = false

    function clearTimers () {
      if (warningTimer) {
        window.clearTimeout(warningTimer)
        warningTimer = null
      }
      if (timeoutTimer) {
        window.clearTimeout(timeoutTimer)
        timeoutTimer = null
      }
    }

    function hideWarning () {
      if (!warningVisible) {
        return
      }
      warningVisible = false
      root.hidden = true
      root.classList.remove('app-webcaf-timeout--open')
      document.body.classList.remove('app-webcaf-timeout-body--locked')
      if (previousFocus && typeof previousFocus.focus === 'function') {
        previousFocus.focus()
      }
      previousFocus = null
    }

    function showWarning () {
      if (warningVisible || redirecting) {
        return
      }
      warningVisible = true
      previousFocus = document.activeElement
      root.hidden = false
      root.classList.add('app-webcaf-timeout--open')
      document.body.classList.add('app-webcaf-timeout-body--locked')
      stayButton.focus()
    }

    function endSession () {
      if (redirecting) {
        return
      }
      redirecting = true
      clearTimers ()
      hideWarning()
      window.location.href = sessionEndedUrl
    }

    function scheduleTimers () {
      clearTimers()
      warningTimer = window.setTimeout(showWarning, warningMs)
      timeoutTimer = window.setTimeout(endSession, timeoutMs)
    }

    function resetTimers () {
      if (redirecting) {
        return
      }
      hideWarning()
      scheduleTimers()
    }

    function onActivity () {
      if (warningVisible || redirecting) {
        return
      }
      const now = Date.now()
      if (now - lastActivityAt < THROTTLE_MS) {
        return
      }
      lastActivityAt = now
      scheduleTimers()
    }

    function onKeydown (event) {
      if (!warningVisible) {
        return
      }

      if (event.key === 'Escape') {
        event.preventDefault()
        resetTimers()
        return
      }

      if (event.key !== 'Tab') {
        return
      }

      const focusable = [stayButton, signOutLink].filter(Boolean)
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

    stayButton.addEventListener('click', function (event) {
      event.preventDefault()
      resetTimers()
    })

    if (signOutLink && signOutUrl) {
      signOutLink.setAttribute('href', signOutUrl)
    }

    if (overlay) {
      overlay.addEventListener('click', function (event) {
        event.preventDefault()
      })
    }

    document.addEventListener('keydown', onKeydown)

    ACTIVITY_EVENTS.forEach(function (eventName) {
      document.addEventListener(eventName, onActivity, { passive: true, capture: true })
    })

    // Expose a small demo hook to force the warning / timeout immediately.
    window.__webcafSessionTimeout = {
      reset: resetTimers,
      showWarning: showWarning,
      endSession: endSession,
      getTiming: function () {
        return { warningMs: warningMs, timeoutMs: timeoutMs }
      }
    }

    scheduleTimers()
  }

  function boot () {
    document.querySelectorAll('[data-module="webcaf-session-timeout"]').forEach(initTimeout)
  }

  if (window.GOVUKPrototypeKit && typeof window.GOVUKPrototypeKit.documentReady === 'function') {
    window.GOVUKPrototypeKit.documentReady(boot)
  } else if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot)
  } else {
    boot()
  }
})()
