document.addEventListener("DOMContentLoaded", () => {
  const tabTriggers = document.querySelectorAll(".tab-trigger");
  const tabContents = document.querySelectorAll(".tab-content");

  tabTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      // Remove 'active' class from all triggers
      tabTriggers.forEach((tab) => tab.classList.remove("active"));

      // Add 'active' class to the clicked trigger
      trigger.classList.add("active");

      // Hide all tab contents
      tabContents.forEach((content) => (content.style.display = "none"));

      // Show the selected tab's content
      const selectedTab = trigger.dataset.tab;
      const activeTabContent = document.getElementById(selectedTab);
      if (activeTabContent) {
        activeTabContent.style.display = "block";
      }
    });
  });

  // Initialize: Show the first tab by default
  tabTriggers[0].classList.add("active");
  tabContents.forEach((content, index) => {
    content.style.display = index === 0 ? "block" : "none";
  });
});