document.addEventListener("DOMContentLoaded", () => {
  const tabTriggers = document.querySelectorAll(".tab-trigger");
  const tabContents = document.querySelectorAll(".tab-content");

  // Function to activate a tab
  const activateTab = (tabId) => {
    // Remove active class from all tabs and contents
    tabTriggers.forEach((trigger) => trigger.classList.remove("active"));
    tabContents.forEach((content) => content.classList.remove("active"));

    // Add active class to the selected tab and content
    const targetTrigger = document.querySelector(`.tab-trigger[data-tab="${tabId}"]`);
    const targetContent = document.getElementById(tabId);

    if (targetTrigger && targetContent) {
      targetTrigger.classList.add("active");
      targetContent.classList.add("active");
    }
  };

  // Add click event listeners to tabs
  tabTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const tabId = trigger.dataset.tab;
      activateTab(tabId);
    });
  });

  // Initialize: Show the first tab by default
  if (tabTriggers.length > 0 && tabContents.length > 0) {
    const defaultTabId = tabTriggers[0].dataset.tab;
    activateTab(defaultTabId);
  }
});