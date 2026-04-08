function toggleDropdown() {
    const menu = document.getElementById("dropdownMenu");
    menu.classList.toggle("hidden");
}

// click outside = close dropdown
window.onclick = function(event) {
    if (!event.target.matches('button')) {
        let dropdown = document.getElementById("dropdownMenu");
        if (!dropdown.classList.contains("hidden")) {
            dropdown.classList.add("hidden");
        }
    }
}