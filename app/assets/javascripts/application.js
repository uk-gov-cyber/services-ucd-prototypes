import './webcaf-session-timeout.js'
import './webcaf-persona-switcher.js'
import './app-filterable-checkboxes.js'

// MoJ FilterToggleButton is exported but not wired by MOJFrontend.initAll() (v8).
// Initialise it for filter-a-list layouts; keep the panel closed until Show filter.
window.GOVUKPrototypeKit.documentReady(() => {
  const FilterToggleButton = window.MOJFrontend && window.MOJFrontend.FilterToggleButton
  if (!FilterToggleButton) {
    return
  }

  document.querySelectorAll('[data-module="moj-filter"]').forEach((element) => {
    if (element.hasAttribute('data-moj-filter-init')) {
      return
    }

    // Prefer always-toggleable behaviour (hidden until Show filter) over MoJ
    // desktop default which forces the panel open above 48.0625em.
    new FilterToggleButton(element, {
      startHidden: true,
      bigModeMediaQuery: '(min-width: 100000px)'
    })
  })
})

window.GOVUKPrototypeKit.documentReady(() => {
  function initServiceNavigation (root) {
    const menuButton = root.querySelector('.govuk-js-service-navigation-toggle')
    if (!menuButton) {
      return
    }

    const menuId = menuButton.getAttribute('aria-controls')
    if (!menuId) {
      return
    }

    const menu = document.getElementById(menuId)
    if (!menu) {
      return
    }

    let menuIsOpen = false
    const tabletMql = window.matchMedia('(min-width: 40.0625em)')

    function hideMenuButton () {
      menuButton.setAttribute('hidden', '')
      menuButton.setAttribute('aria-hidden', 'true')
      menuButton.removeAttribute('aria-expanded')
    }

    function syncMenuState () {
      if (tabletMql.matches) {
        menu.removeAttribute('hidden')
        hideMenuButton()
        return
      }

      menuButton.removeAttribute('hidden')
      menuButton.removeAttribute('aria-hidden')
      menuButton.setAttribute('aria-expanded', menuIsOpen.toString())

      if (menuIsOpen) {
        menu.removeAttribute('hidden')
      } else {
        menu.setAttribute('hidden', '')
      }
    }

    if ('addEventListener' in tabletMql) {
      tabletMql.addEventListener('change', syncMenuState)
    } else if (tabletMql.addListener) {
      tabletMql.addListener(syncMenuState)
    }

    menuButton.addEventListener('click', function () {
      menuIsOpen = !menuIsOpen
      syncMenuState()
    })

    syncMenuState()
  }

  document.querySelectorAll('[data-module="govuk-service-navigation"]').forEach(initServiceNavigation)
})

window.GOVUKPrototypeKit.documentReady(() => {
  const outcomeOptions = {
    A: ['A1.a', 'A1.c', 'A2.b', 'A3.a', 'A4.a'],
    B: ['B1.a', 'B2.d', 'B3.b', 'B4.b', 'B5.c', 'B6.a'],
    C: ['C1.a', 'C1.b', 'C1.c', 'C1.d', 'C1.e', 'C2.a'],
    D: ['D1.b', 'D2.a']
  };

  function populateOutcomeFilter() {
    const objectiveSelect = document.getElementById('objective-filter');
    const outcomeSelect = document.getElementById('outcome-filter');

    if (!objectiveSelect || !outcomeSelect) return;

    const selectedObjective = objectiveSelect.value;
    const currentOutcome = outcomeSelect.value;

    outcomeSelect.innerHTML = '';

    const defaultOption = document.createElement('option');
    defaultOption.value = '';
    defaultOption.textContent = 'All outcomes';
    outcomeSelect.appendChild(defaultOption);

    if (selectedObjective && outcomeOptions[selectedObjective]) {
      outcomeOptions[selectedObjective].forEach(function (outcome) {
        const option = document.createElement('option');
        option.value = outcome;
        option.textContent = outcome;
        outcomeSelect.appendChild(option);
      });
    } else {
      Object.keys(outcomeOptions).forEach(function (objective) {
        outcomeOptions[objective].forEach(function (outcome) {
          const option = document.createElement('option');
          option.value = outcome;
          option.textContent = outcome;
          outcomeSelect.appendChild(option);
        });
      });
    }

    if ([...outcomeSelect.options].some(option => option.value === currentOutcome)) {
      outcomeSelect.value = currentOutcome;
    } else {
      outcomeSelect.value = '';
    }
  }

  window.applyTipFilters = function () {
    const rows = document.querySelectorAll('.tip-queue-row');
    const resultsCount = document.getElementById('tip-results-count');
    const objectiveSelect = document.getElementById('objective-filter');
    const outcomeSelect = document.getElementById('outcome-filter');
    const statusSelect = document.getElementById('status-filter');

    const selectedObjective = objectiveSelect ? objectiveSelect.value : '';
    const selectedOutcome = outcomeSelect ? outcomeSelect.value : '';
    const selectedStatus = statusSelect ? statusSelect.value : '';

    let visibleCount = 0;

    Array.prototype.forEach.call(rows, function (row) {
      const rowObjective = row.getAttribute('data-objective');
      const rowOutcome = row.getAttribute('data-outcome');
      const rowStatus = row.getAttribute('data-status');

      let visible = true;

      if (selectedObjective && rowObjective !== selectedObjective) {
        visible = false;
      }

      if (selectedOutcome && rowOutcome !== selectedOutcome) {
        visible = false;
      }

      if (selectedStatus && rowStatus !== selectedStatus) {
        visible = false;
      }

      row.style.display = visible ? '' : 'none';

      if (visible) {
        visibleCount += 1;
      }
    });

    if (resultsCount) {
      resultsCount.textContent = 'Showing ' + visibleCount + ' of 125 recommendations';
    }
  };

  window.clearTipFilters = function () {
    const objectiveSelect = document.getElementById('objective-filter');
    const outcomeSelect = document.getElementById('outcome-filter');
    const statusSelect = document.getElementById('status-filter');

    if (objectiveSelect) {
      objectiveSelect.value = '';
    }

    populateOutcomeFilter();

    if (outcomeSelect) {
      outcomeSelect.value = '';
    }

    if (statusSelect) {
      statusSelect.value = '';
    }

    window.applyTipFilters();
  };

  const objectiveSelect = document.getElementById('objective-filter');
  if (objectiveSelect) {
    objectiveSelect.addEventListener('change', function () {
      populateOutcomeFilter();
    });
  }

  populateOutcomeFilter();
});

window.GOVUKPrototypeKit.documentReady(() => {
  const $ = window.jQuery
  if (!$) {
    return
  }

  const $blueprint = $('.app-blueprint')
  if (!$blueprint.length) {
    return
  }

  const $form = $('#blueprint-filters')
  const $count = $('#blueprint-count')

  function selectedActors () {
    const actors = []
    $form.find('input[name="actor"]:checked').each(function () {
      actors.push($(this).val())
    })
    return actors
  }

  function applyBlueprintFilters () {
    const actors = selectedActors()
    const stage = $form.find('#blueprint-stage').val() || ''
    const painOnly = $form.find('input[name="pain"]:checked').length > 0
    let visible = 0
    let total = 0

    $blueprint.find('.app-blueprint-card').each(function () {
      const $card = $(this)
      const actor = $card.attr('data-actor')
      const cardStage = $card.attr('data-stage')
      const isPain = $card.attr('data-pain') === 'true'
      let match = true

      if (actors.length && actors.indexOf(actor) === -1) {
        match = false
      }
      if (stage && cardStage !== stage) {
        match = false
      }
      if (painOnly && !isPain) {
        match = false
      }

      $card.prop('hidden', !match)
      total += 1
      if (match) {
        visible += 1
      }
    })

    // Board notes have no actor, so hide them while an actor or pain point filter is on.
    $blueprint.find('[data-note]').prop('hidden', actors.length > 0 || painOnly)

    $blueprint.find('[data-stage-col]').each(function () {
      const column = $(this).attr('data-stage-col')
      $(this).prop('hidden', Boolean(stage) && column !== stage)
    })

    $blueprint.find('.app-blueprint-cell').each(function () {
      const $cell = $(this)
      const $cards = $cell.find('.app-blueprint-card')
      const visibleCards = $cards.filter(function () {
        return !this.hidden
      }).length
      const $empty = $cell.find('.app-blueprint-empty')
      const boardEmpty = $empty.attr('data-board-empty') === 'true'

      $empty.prop('hidden', visibleCards > 0)
      if (visibleCards === 0) {
        $empty.text(boardEmpty ? 'Nothing on the board.' : 'No items match these filters.')
      }
    })

    $count.text('Showing ' + visible + ' of ' + total + ' items')
  }

  $form.on('change', 'input, select', applyBlueprintFilters)
  applyBlueprintFilters()
});