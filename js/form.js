// NextGen QA - form.js
// Configure Web3Forms by replacing YOUR_ACCESS_KEY below.

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("contactForm");
    if (!form) return;

    const status = document.getElementById("formStatus");

    form.addEventListener("submit", async (e) => {

        e.preventDefault();

        const data = new FormData(form);

        data.append("access_key", "YOUR_ACCESS_KEY");
        data.append("subject", "New Demo Request - NextGen QA");
        data.append("from_name", "NextGen QA Website");

        try {

            const response = await fetch("https://api.web3forms.com/submit", {
                method: "POST",
                body: data
            });

            const result = await response.json();

            if (result.success) {
                if (status) {
                    status.textContent = "Thank you! Your request has been submitted successfully.";
                    status.style.color = "#16a34a";
                }
                form.reset();
            } else {
                throw new Error(result.message || "Submission failed.");
            }

        } catch (err) {
            if (status) {
                status.textContent = "Unable to submit the form. Please try again later.";
                status.style.color = "#dc2626";
            }
            console.error(err);
        }

    });

});
