document.getElementById("navmenu").innerHTML = `
<button class="menu-toggle" id="menu-toggle">&#9776;</button>
    <ul class="nav-links" id="nav-links">
        <li><a href="index.html">Index</a></li>
        <li><a href="category.html">Category</a></li>
        <li><a href="order.html">Varukorgen</a></li>

</ul>
`

// Get the hamburger menu button element by its ID
const menuToggle = document.getElementById('menu-toggle')

// Get the navigation links container by its ID
const navLinks = document.getElementById('nav-links')

// Add a click event listener to the menu button
menuToggle.addEventListener('click', () => {
  // Toggle the 'show' class on the nav links to show/hide the menu
  navLinks.classList.toggle('show')
})