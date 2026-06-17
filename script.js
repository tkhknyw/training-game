const behaviorDetails = {
  flank: {
    title: "Flank pressure",
    copy:
      "Vektor rotates through side tunnel routes when you hold the central bridge too long.",
  },
  bait: {
    title: "Bait and punish",
    copy:
      "Vektor exposes a short sightline, breaks contact, then re-peeks once your aim drifts.",
  },
  hunt: {
    title: "Low-health hunt",
    copy:
      "When your shield drops below critical, Vektor closes distance and denies safe resets.",
  },
};

const behaviorButtons = document.querySelectorAll(".behavior-item");
const behaviorTitle = document.querySelector("#behavior-title");
const behaviorCopy = document.querySelector("#behavior-copy");

behaviorButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedBehavior = button.dataset.behavior;
    const details = behaviorDetails[selectedBehavior];

    if (!details) {
      return;
    }

    behaviorButtons.forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    behaviorTitle.textContent = details.title;
    behaviorCopy.textContent = details.copy;
  });
});
