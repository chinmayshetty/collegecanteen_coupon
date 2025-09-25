document.addEventListener("DOMContentLoaded", () => {
  const weeklyHoursContainer = document.getElementById("weekly-hours");
  const todayHoursContainer = document.getElementById("today-hours");
  const currentDayBadge = document.getElementById("current-day");
  const tabTriggers = document.querySelectorAll(".tab-trigger");
  const tabsContent = document.querySelectorAll(".tab-content");

  let weeklyData = ""; // Store weekly schedule data for reuse

  // Fetch the content of the details.txt file
  fetch("details.txt")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.text();
    })
    .then((data) => {
      // Split the file content into lines
      const lines = data.split("\n");
      weeklyData = lines; // Store the weekly data for reuse

      // Display the weekly schedule by default
      weeklyHoursContainer.innerHTML = lines
        .map((line) => `<p>${line}</p>`)
        .join("");

      // Get the current day of the week
      const daysOfWeek = [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ];
      const today = new Date();
      const todayName = daysOfWeek[today.getDay()];

      // Highlight the current day in the badge
      currentDayBadge.textContent = todayName;

      // Find the timing for the current day
      const todayTiming = lines.find((line) => line.startsWith(todayName));

      // Display the timing for today
      if (todayTiming) {
        todayHoursContainer.innerHTML = `<p>${todayTiming.split(":")[1].trim()}</p>`;
      } else {
        todayHoursContainer.innerHTML = "<p>Hours not available for today.</p>";
      }

      // Add event listeners for tab switching
      tabTriggers.forEach((trigger) => {
        trigger.addEventListener("click", () => {
          const targetTab = trigger.dataset.tab;

          // Remove active class from all tabs and contents
          tabTriggers.forEach((btn) => btn.classList.remove("active"));
          tabsContent.forEach((content) => content.classList.remove("active"));

          // Add active class to the selected tab and content
          trigger.classList.add("active");
          document.getElementById(`tab-${targetTab}`).classList.add("active");

          // Handle tab-specific content
          if (targetTab === "today") {
            // Clear weekly schedule and show today's hours
            weeklyHoursContainer.innerHTML = "";
          } else if (targetTab === "weekly") {
            // Clear today's hours and show weekly schedule
            todayHoursContainer.innerHTML = "";
            weeklyHoursContainer.innerHTML = weeklyData
              .map((line) => `<p>${line}</p>`)
              .join("");
          }
        });
      });
    })
    .catch((error) => {
      console.error("Error fetching the details.txt file:", error);
      weeklyHoursContainer.innerHTML = "<p>Failed to load weekly schedule.</p>";
      todayHoursContainer.innerHTML = "<p>Failed to load today's hours.</p>";
    });
});