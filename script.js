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
      //strip spaces first
      let number = this._numberInput.value.replace(/\s+/g, "").trim();
      const errorEl = document.querySelector(".error-number");

      //only digits
      if (!/^\d*$/.test(number)) {
        errorEl.textContent = "Wrong format, numbers only";
        this._numberInput.classList.add("error");
      } else {
        errorEl.textContent = "";
        this._numberInput.classList.remove("error");
      }

      // limit to 16 digits
      if (number.length > 16) {
        number = number.slice(0, 16);
      }

      // format with spaces every 4 digits
      const formatted = number.replace(/(.{4})/g, "$1 ").trim();

      // update UI
      this._numberInput.value = formatted;
      this._cardNumber.textContent = formatted || "0000 0000 0000 0000";

      // show error if not complete
      if (number.length > 0 && number.length < 16) {
        errorEl.textContent = "Card number must be 16 digits";
      } else {
        errorEl.textContent = "";
      }
    });

    this._monthInput.addEventListener("input", () => {
      const month = this._monthInput.value.trim();
      const errorEl = document.querySelector(".error-mm");
      this._cardMonthly.textContent = month || "00";

      //blank
      if (month === "") {
        errorEl.textContent = "Can't be blank";
        this._monthInput.classList.add("error");
      } else {
        errorEl.textContent = "";
        this._monthInput.classList.remove("error");
      }

      //only digits
      if (!/^\d*$/.test(month)) {
        errorEl.textContent = "Wrong format, numbers only";
        this._monthInput.classList.add("error");
        return;
      }

      //valid range 01-12
      const num = parseInt(month, 10);
      if (num < 1 || num > 12) {
        errorEl.textContent = "Must be between 01 and 12";
        this._monthInput.classList.add("error");
        return;
      }

      //valid
      errorEl.textContent = "";
      this._monthInput.classList.remove("error");
    });

    this._yearInput.addEventListener("input", () => {
      const year = this._yearInput.value.trim();
      const errorEl = document.querySelector(".error-yy");
      this._cardYearly.textContent = year || "00";

      //blank
      if (year === "") {
        errorEl.textContent = "Can't be blank";
        this._yearInput.classList.add("error");
      } else {
        errorEl.textContent = "";
        this._yearInput.classList.remove("error");
      }

      //only digits
      if (!/^\d*$/.test(year)) {
        errorEl.textContent = "Wrong format, numbers only";
        this._yearInput.classList.add("error");
        return;
      }

      //must be 2 digits
      if (year.length !== 2) {
        errorEl.textContent = "Must be 2 digits";
        this._yearInput.classList.add("error");
        return;
      }

      // expiry date
      const currentYear = new Date().getFullYear() % 100; // 2025 to just 25
      if (parseInt(year, 10) < currentYear) {
        errorEl.textContent = "Card expired";
        this._yearInput.classList.add("error");
        return;
      }

      //valid
      errorEl.textContent = "";
      this._yearInput.classList.remove("error");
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

      let isValid = true;

      // name validation
      if (name === "") {
        document.querySelector(".error-name").textContent = "Can't be blank";
        this._nameInput.classList.add("error");
        isValid = false;
      }

      // number validation
      if (!onlyNumbers.test(number) || number.length !== 16) {
        document.querySelector(".error-number").textContent =
          // "Must be 16 digits";
          "Card number must be 16 digits";
        this._numberInput.classList.add("error");
        isValid = false;
      }

      //month validation
      const monthNum = parseInt(month, 10);
      if (!onlyNumbers.test(month) || monthNum < 1 || monthNum > 12) {
        document.querySelector(".error-mm").textContent = "can't be blank";
        this._monthInput.classList.add("error");
        isValid = false;
      }

      //  year validation
      if (!onlyNumbers.test(year) || year.length !== 2) {
        document.querySelector(".error-yy").textContent = "can't be blank";
        this._yearInput.classList.add("error");
        isValid = false;
      }

      //cvc validation
      if (!onlyNumbers.test(cvc) || cvc.length !== 3) {
        document.querySelector(".error-cvc").textContent = "Can't be blank";
        this._cvcInput.classList.add("error");
        isValid = false;
      }

      // ✅ If everything is valid
      if (isValid) {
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
