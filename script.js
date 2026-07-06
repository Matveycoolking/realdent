const appointmentForm = document.querySelector("#appointment-form");
const modal = document.querySelector("#success-modal");
const successText = document.querySelector("#success-text");
const closeButtons = document.querySelectorAll(".modal-close, .modal-ok");
const phoneInput = document.querySelector('input[name="phone"]');

phoneInput?.addEventListener("input", () => {
  const digits = phoneInput.value.replace(/\D/g, "").replace(/^8/, "7").slice(0, 11);
  const normalized = digits.startsWith("7") ? digits : `7${digits}`;
  const parts = [
    normalized.slice(1, 4),
    normalized.slice(4, 7),
    normalized.slice(7, 9),
    normalized.slice(9, 11),
  ];

  let value = "+7";
  if (parts[0]) value += ` (${parts[0]}`;
  if (parts[0]?.length === 3) value += ")";
  if (parts[1]) value += ` ${parts[1]}`;
  if (parts[2]) value += `-${parts[2]}`;
  if (parts[3]) value += `-${parts[3]}`;
  phoneInput.value = value;
});

appointmentForm?.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!appointmentForm.reportValidity()) {
    return;
  }

  const data = new FormData(appointmentForm);
  successText.textContent = `${data.get("name")}, вы записаны на ${data.get("service")} ${data.get("day")} ${data.get("month")} в ${data.get("time")}. Мы свяжемся с вами для подтверждения.`;
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
});

closeButtons.forEach((button) => {
  button.addEventListener("click", () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  });
});

modal?.addEventListener("click", (event) => {
  if (event.target === modal) {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
  }
});
