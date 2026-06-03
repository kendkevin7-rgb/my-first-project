// Navigation Dropdown Toggle
function toggleNavDropdown() {
    const dropdown = document.getElementById("navDropdown");
    if (dropdown) {
        dropdown.classList.toggle("show");
    }
}

// Close dropdown when clicking outside
document.addEventListener("click", function(event) {
    const dropdown = document.getElementById("navDropdown");
    const dropdownBtn = document.querySelector(".nav-dropdown-btn");
    if (dropdown && !event.target.closest(".nav-dropdown")) {
        dropdown.classList.remove("show");
    }
});

// Add to Cart functionality
document.querySelectorAll(".buy-btn").forEach(button => {
    button.addEventListener("click", () => {
        alert("Item added to cart!");
    });
});