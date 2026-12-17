const variables = document.getElementById("variables-style")
const modeSelect = document.getElementById("mode")

const page = document.body.dataset.page
const storageKey = `${page}-mode`

modeSelect.addEventListener("change", function(event) {
  variables.setAttribute("href", event.target.value)
  localStorage.setItem(storageKey, event.target.value)
})

if (localStorage.getItem(storageKey)) {
  variables.setAttribute("href", localStorage.getItem(storageKey))
  modeSelect.value = localStorage.getItem(storageKey)
}