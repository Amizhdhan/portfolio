document.addEventListener("DOMContentLoaded", () => {
  // Year
  const y = document.getElementById("year");
  if (y) y.textContent = new Date().getFullYear();

  // Projects: big/small toggle
  const projectCards = document.querySelectorAll(".project-card");
  projectCards.forEach(card => {
    card.addEventListener("click", () => {
      projectCards.forEach(c => c.classList.remove("active"));
      card.classList.add("active");
    });
  });

  // Skills → focus related project (keeps others small)
  const skillCards = document.querySelectorAll(".skill-card");
  skillCards.forEach(skill => {
    skill.addEventListener("click", () => {
      const target = skill.dataset.skill;
      document.querySelector("#projects").scrollIntoView({behavior:"smooth"});
      projectCards.forEach(c => {
        c.classList.toggle("active", c.dataset.skill === target);
      });
    });
  });

  // EmailJS form
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      // TODO: replace these with your EmailJS IDs
      const SERVICE_ID  = "YOUR_SERVICE_ID";
      const TEMPLATE_ID = "YOUR_TEMPLATE_ID";

      emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, this)
        .then(() => {
          status.textContent = "✅ Message sent successfully!";
          status.style.color = "#34d399";
          form.reset();
        })
        .catch(err => {
          console.error(err);
          status.textContent = "❌ Failed to send. Please try again.";
          status.style.color = "#fca5a5";
        });
    });
  }
});
