class Mediator {
  constructor() {
    this.checkbox = document.getElementById("checkbox");
    this.input = document.getElementById("input");
    this.select = document.getElementById("select");
    this.email = document.getElementById("email");
    this.button = document.getElementById("btn");
    this.error = document.getElementById("error");
    this.log = document.getElementById("log");

    this.init();
  }

  init() {
    this.checkbox.addEventListener("change", () => this.notify("checkbox"));
    this.input.addEventListener("input", () => this.notify("input"));
    this.select.addEventListener("change", () => this.notify("select"));
    this.email.addEventListener("input", () => this.notify("email"));
    this.button.addEventListener("click", () => this.notify("submit"));
  }

  notify(event) {
    this.log.innerHTML = `Evento: <b>${event}</b>`;

    switch(event) {

      case "checkbox":
        if (this.checkbox.checked) {
          this.enable(this.input);
          this.enable(this.select);
          this.enable(this.email);
        } else {
          this.disable(this.input);
          this.disable(this.select);
          this.disable(this.email);
          this.disable(this.button);
        }
        break;

      case "input":
      case "select":
      case "email":
        this.validate();
        break;

      case "submit":
        alert("Formulario enviado correctamente 🚀");
        break;
    }
  }

  validate() {
    const name = this.input.value.trim();
    const role = this.select.value;
    const email = this.email.value;

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

    if (email && !emailValid) {
      this.error.classList.remove("hidden");
    } else {
      this.error.classList.add("hidden");
    }

    if (name && role && emailValid && this.checkbox.checked) {
      this.enableButton();
    } else {
      this.disable(this.button);
    }
  }

  enable(el) {
    el.disabled = false;
    el.style.opacity = "1";
  }

  disable(el) {
    el.disabled = true;
    el.style.opacity = "0.5";
  }

  enableButton() {
    this.button.disabled = false;
    this.button.classList.add("active");
  }
}

new Mediator();