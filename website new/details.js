document.addEventListener("DOMContentLoaded", () => {
  const todayHoursText = document.getElementById("today-hours-text");
  const todayDateText = document.getElementById("today-date-text");

  // Fetch the content of the details.txt file
  fetch("details.txt")
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.text();
    })
    .then((data) => {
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
      const todayDayIndex = today.getDay(); // 0 = Sunday, 1 = Monday, etc.
      const todayName = daysOfWeek[todayDayIndex];

      // Update the day in the "today-date-text" element
      const formattedDate = today.toLocaleDateString("en-US", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      todayDateText.textContent = `Today is ${formattedDate}`;

      // Find the timing for the current day
      const lines = data.split("\n");
      const todayTiming = lines.find((line) => line.startsWith(todayName));

      // Display the timing or a fallback message
      if (todayTiming) {
        // Extract the time range after the colon (":")
        const timeRange = todayTiming.split(":").slice(1).join(":").trim();
        todayHoursText.textContent = timeRange;
      } else {
        todayHoursText.textContent = "Hours not available.";
      }
    })
    .catch((error) => {
      console.error("Error fetching the details.txt file:", error);
      todayHoursText.textContent = "Failed to load hours.";
    });
});