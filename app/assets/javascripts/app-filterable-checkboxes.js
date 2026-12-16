/**
 * Progressive enhancement: filter checkbox items as the user types.
 * Works without JS (full list shown; search stays hidden until init).
 * Filters once 2+ characters are entered; Enter does not submit the form.
 */
window.GOVUKPrototypeKit.documentReady(() => {
  var MIN_QUERY_LENGTH = 2

  function normalise (value) {
    return String(value || '')
      .toLowerCase()
      .replace(/\s+/g, ' ')
      .trim()
  }

  function initFilterableCheckboxes (root) {
    if (root.getAttribute('data-filterable-checkboxes-init')) {
      return
    }

    const search = root.querySelector('[data-filterable-checkboxes-search]')
    const input = search && search.querySelector('.app-filterable-checkboxes__input')
    const status = search && search.querySelector('[data-filterable-checkboxes-status]')
    const checkboxes = root.querySelector('.govuk-checkboxes')

    if (!search || !input || !checkboxes) {
      return
    }

    const items = Array.from(checkboxes.querySelectorAll('.govuk-checkboxes__item'))
    if (!items.length) {
      return
    }

    root.setAttribute('data-filterable-checkboxes-init', 'true')
    search.removeAttribute('hidden')

    function itemMatches (item, query) {
      if (!query) {
        return true
      }

      const checkbox = item.querySelector('.govuk-checkboxes__input')
      if (checkbox && checkbox.checked) {
        return true
      }

      return normalise(item.textContent).indexOf(query) !== -1
    }

    function updateStatus (query, visibleCount, totalCount) {
      if (!status) {
        return
      }

      if (!query) {
        status.textContent = ''
        return
      }

      if (visibleCount === 0) {
        status.textContent = 'No users match your search'
        return
      }

      status.textContent = visibleCount + ' of ' + totalCount + ' users match'
    }

    function filter () {
      const normalised = normalise(input.value)
      const query = normalised.length >= MIN_QUERY_LENGTH ? normalised : ''
      let visibleCount = 0

      items.forEach(function (item) {
        const match = itemMatches(item, query)
        item.hidden = !match
        if (match) {
          visibleCount += 1
        }
      })

      updateStatus(query, visibleCount, items.length)
    }

    input.addEventListener('input', filter)
    input.addEventListener('search', filter)
    input.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault()
      }
    })
  }

  document.querySelectorAll('[data-module="app-filterable-checkboxes"]').forEach(initFilterableCheckboxes)
})
