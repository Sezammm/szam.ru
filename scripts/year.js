
document.addEventListener("DOMContentLoaded", () => {
  const copyrightYear = document.getElementById("copyright-year");

  if (copyrightYear) {
    const startYear = 2026;
    const currentYear = new Date().getFullYear();

    copyrightYear.textContent =
      currentYear > startYear
        ? `${startYear}–${currentYear}`
        : String(startYear);
  }
});
