const form = document.querySelector("#personality-form");
const result = document.querySelector("#result");
const resultHeading = document.querySelector("#result-heading");
const resultConfidence = document.querySelector("#result-confidence");
const featureNames = [
  "Time_spent_Alone",
  "Social_event_attendance",
  "Going_outside",
  "Friends_circle_size",
  "Post_frequency",
];
const coefficients = [
  0.1373519985175717,
  -0.25915749105374714,
  -0.3039205485624471,
  -0.06424630845527786,
  -0.23048280022166343,
];
const intercept = 2.250190561138782;

document.querySelectorAll('input[type="range"]').forEach((slider) => {
  const output = slider.closest(".question").querySelector("output");
  slider.addEventListener("input", () => {
    output.value = slider.value;
    output.textContent = slider.value;
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const answers = new FormData(form);
  const values = featureNames.map((feature) => Number(answers.get(feature)));
  const logit = intercept + values.reduce((sum, value, index) => {
    return sum + value * coefficients[index];
  }, 0);
  const introvertProbability = 1 / (1 + Math.exp(-logit));
  const extrovertProbability = 1 - introvertProbability;
  const isExtrovert = extrovertProbability >= introvertProbability;
  const confidence = Math.max(extrovertProbability, introvertProbability);

  resultHeading.textContent = isExtrovert ? "Extrovert" : "Introvert";
  resultConfidence.textContent = `${(confidence * 100).toFixed(1)}% confidence`;
  result.hidden = false;
});
