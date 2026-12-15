const filters = document.querySelector('#filters')
const dishes = [...document.querySelectorAll('#menu-cards article')]
const results = document.querySelector('#results')

if (filters && results) {
  filters.hidden = false
  filters.addEventListener('change', (event) => {
    const category = event.target.value
    let shown = 0
    for (const dish of dishes) {
      dish.hidden = category !== 'all' && dish.dataset.category !== category
      if (!dish.hidden) shown++
    }
    results.textContent = `${shown} menu items shown.`
  })
}
