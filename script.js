// Optional interactivity: dark-mode toggle and automatic credit total.

document.getElementById("theme-toggle").addEventListener("click", function () {
  document.body.classList.toggle("dark");
});

// Add up the "No. of Credits" column (3rd column) so the total stays correct.
let total = 0;
document.querySelectorAll("#courses tbody tr").forEach(function (row) {
  total += Number(row.cells[2].textContent) || 0;
});
document.getElementById("total-credits").textContent = total;
