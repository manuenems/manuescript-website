(() => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(opened));
      toggle.setAttribute("aria-label", opened ? "Close navigation" : "Open navigation");
    });

    nav.querySelectorAll("a").forEach(link => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
        toggle.setAttribute("aria-label", "Open navigation");
      });
    });
  }

  const year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();

  const form = document.getElementById("contact-form");
  if (form) {
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;

      const values = new FormData(form);
      const subject = encodeURIComponent("ManueScript website enquiry: " + values.get("interest"));
      const body = encodeURIComponent(
        "Name: " + values.get("name") + "\n" +
        "Email: " + values.get("email") + "\n" +
        "Enquiry type: " + values.get("interest") + "\n\n" +
        values.get("message")
      );
      const note = document.getElementById("form-note");
      if (note) note.textContent = "Your email application is opening with the enquiry details.";
      window.location.href = "mailto:manuescript.pc@gmail.com?subject=" + subject + "&body=" + body;
    });
  }
})();