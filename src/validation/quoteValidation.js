// react-hook-form register() rule objects, centralized so the form
// components don't hardcode validation logic inline.

export const layoutRules = {
  required: "Tell us a bit about the project.",
};

export const dimensionRule = {
  validate: (v) => !v || !isNaN(Number(v)) || "Numbers only.",
};

export const nameRules = {
  required: "Name is required.",
};

export const emailRules = {
  required: "Enter a valid email.",
  pattern: { value: /^\S+@\S+\.\S+$/, message: "Enter a valid email." },
};

// Which fields must pass validation before advancing past each wizard step.
export const STEP_FIELDS = [
  ["category", "layout"],
  ["width", "depth", "height"],
  ["name", "email", "phone"],
  [],
];

export const STEP_LABELS = ["Project", "Dimensions", "Contact & Files", "Review"];
