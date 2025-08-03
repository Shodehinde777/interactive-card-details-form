class Intercard {
  constructor() {
    this._parentElement = document.querySelector(".form");
    this._nameInput = document.getElementById("text");
    this._numberInput = document.getElementById("number");
    this._monthInput = document.getElementById("exp-mm");
    this._yearInput = document.getElementById("exp-yy");
    this._cvcInput = document.getElementById("cvc");
    this._success = document.querySelector(".success");
    this._continueBtn = document.querySelector(".cont-btn");

    this._cardName = document.querySelector(".your-name");
    this._cardNumber = document.querySelector(".main-number");
    this._cardMonthly = document.querySelector(".card-exp-mm");
    this._cardYearly = document.querySelector(".card-exp-yy");
    this._cardCvc = document.querySelector(".cvc");

    this._handleInputs();
    this._handleSubmit();
    this._btnContinue();
  }

  _handleInputs() {
    this._nameInput.addEventListener("input", () => {
      const name = this._nameInput.value.trim();
      const errorEl = document.querySelector(".error-name");
      this._cardName.textContent = name || "Jane Appleseed";

      if (name === "") {
        errorEl.textContent = "Can't be blank";
        this._nameInput.classList.add("error");
      } else {
        errorEl.textContent = "";
        this._nameInput.classList.remove("error");
      }
    });

    this._numberInput.addEventListener("input", () => {
      const number = this._numberInput.value.trim();
      const errorEl = document.querySelector(".error-number");
      this._cardNumber.textContent = number || "0000 0000 0000 0000";

      if (!/^\d*$/.test(number)) {
        errorEl.textContent = "Wrong format, numbers only";
        this._numberInput.classList.add("error");
      } else {
        errorEl.textContent = "";
        this._numberInput.classList.remove("error");
      }
    });

    this._monthInput.addEventListener("input", () => {
      const month = this._monthInput.value.trim();
      const errorEl = document.querySelector(".error-mm");
      this._cardMonthly.textContent = month || "00";

      if (month === "") {
        errorEl.textContent = "Can't be blank";
        this._monthInput.classList.add("error");
      } else {
        errorEl.textContent = "";
        this._monthInput.classList.remove("error");
      }
    });

    this._yearInput.addEventListener("input", () => {
      const year = this._yearInput.value.trim();
      const errorEl = document.querySelector(".error-yy");
      this._cardYearly.textContent = year || "00";

      if (year === "") {
        errorEl.textContent = "Can't be blank";
        this._yearInput.classList.add("error");
      } else {
        errorEl.textContent = "";
        this._yearInput.classList.remove("error");
      }
    });

    this._cvcInput.addEventListener("input", () => {
      const cvc = this._cvcInput.value.trim();
      const errorEl = document.querySelector(".error-cvc");
      this._cardCvc.textContent = cvc || "000";

      if (cvc === "") {
        errorEl.textContent = "Can't be blank";
        this._cvcInput.classList.add("error");
      } else {
        errorEl.textContent = "";
        this._cvcInput.classList.remove("error");
      }
    });
  }

  _handleSubmit() {
    this._parentElement.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = this._nameInput.value.trim();
      const number = this._numberInput.value.trim().replaceAll(" ", "");
      const month = this._monthInput.value.trim();
      const year = this._yearInput.value.trim();
      const cvc = this._cvcInput.value.trim();

      const onlyNumbers = /^\d+$/;

      const allValid =
        name !== "" &&
        onlyNumbers.test(number) &&
        month !== "" &&
        year !== "" &&
        cvc !== "";

      if (allValid) {
        // 👇 hide form and show success
        this._parentElement.classList.add("hidden");
        this._success.classList.remove("hidden");
      }
    });
  }

  _btnContinue() {
    this._continueBtn.addEventListener("click", () => {
      this._nameInput.value = "";
      this._numberInput.value = "";
      this._monthInput.value = "";
      this._yearInput.value = "";
      this._cvcInput.value = "";

      this._parentElement.classList.remove("hidden");
      this._success.classList.add("hidden");
      this._nameInput.focus();

      // card contents back to defaults
      this._cardName.textContent = "Jane Appleseed";
      this._cardNumber.textContent = "0000 0000 0000 0000";
      this._cardMonthly.textContent = "00";
      this._cardYearly.textContent = "00";
      this._cardCvc.textContent = "000";
    });
  }
}

const intercard = new Intercard();
