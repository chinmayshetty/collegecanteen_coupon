document.addEventListener("DOMContentLoaded", () => {
  const feedbackForm = document.getElementById("feedback-form");

  feedbackForm.addEventListener("submit", async (event) => {
    event.preventDefault(); // Prevent the default form submission

    // Collect form data
    const formData = new FormData(feedbackForm);

    try {
      // Send the data to the server
      const response = await fetch("save_feedback.php", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        alert("Thank you for your feedback!");
        feedbackForm.reset(); // Clear the form
      } else {
        alert("Failed to save feedback: " + result.message);
      }
    } catch (error) {
      console.error("Error submitting feedback:", error);
      alert("An error occurred while submitting your feedback.");
    }
  });
});