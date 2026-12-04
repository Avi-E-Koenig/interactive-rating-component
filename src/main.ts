// Fails loudly if the markup changes, so the rest of the code needs no null checks
function getElement<T extends HTMLElement>(selector: string): T {
  const element = document.querySelector<T>(selector);
  if (!element) throw new Error(`Missing element: ${selector}`);
  return element;
}

const form = getElement<HTMLFormElement>("#rating-form");
const firstOption = getElement<HTMLInputElement>("#rating-1");
const status = getElement("#rating-status");
const thanks = getElement(".thanks");
const thanksTitle = getElement("#thanks-title");
const selectedRating = getElement("#selected-rating");

// The design has no error state, so nothing visible changes: screen readers
// hear the message and keyboard users land back on the numbers.
function askForRating(): void {
  // Clear first so a repeated message is announced again
  status.textContent = "";
  requestAnimationFrame(() => {
    status.textContent = "Please select a rating from 1 to 5.";
  });
  firstOption.focus();
}

function showThanks(rating: string): void {
  selectedRating.textContent = rating;
  form.hidden = true;
  thanks.hidden = false;
  // Focus moves to the new heading, which also reads out the chosen rating
  thanksTitle.focus();
}

function handleSubmit(event: SubmitEvent): void {
  event.preventDefault();
  const rating = new FormData(form).get("rating");

  if (typeof rating === "string") {
    showThanks(rating);
  } else {
    askForRating();
  }
}

form.addEventListener("submit", handleSubmit);
