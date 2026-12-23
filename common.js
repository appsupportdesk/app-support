const id = new URLSearchParams(location.search).get("app");
const app = Object.prototype.hasOwnProperty.call(APPS, id) ? APPS[id] : null;
const main = document.getElementById("main");
const mail = EMAIL ? `<a href="mailto:${EMAIL}">${EMAIL}</a>` : `<a href="index.html?app=${app ? id : Object.keys(APPS)[0]}#feedback">feedback form</a>`;
const feedbackForm = `<form id="feedback">
<label>Your email<input name="emailAddress" type="email" required maxlength="200" autocomplete="email"></label>
<label>Message<textarea name="entry.528952602" rows="6" required maxlength="5000"></textarea></label>
<button>Send feedback</button><p id="status" role="status"></p></form>`;
function setupFeedbackForm() {
  const form = document.getElementById("feedback");
  const status = document.getElementById("status");
  const button = form.querySelector("button");
  form.addEventListener("submit", async event => {
    event.preventDefault();
    button.disabled = true;
    status.textContent = "Sending...";
    try {
      const body = new URLSearchParams(new FormData(form));
      body.set("entry.2034268381", app.name);
      await fetch(FORM_URL, { method: "POST", mode: "no-cors", credentials: "omit", body });
      form.reset();
      status.textContent = "Thank you. Your feedback was sent.";
    } catch {
      status.textContent = "Your feedback could not be sent. Please check your connection and try again.";
    }
    button.disabled = false;
  });
  if (location.hash === "#feedback") form.scrollIntoView();
}
const sec = (title, body) => `<h2>${title}</h2>${body}`;
const list = items => `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
function appList(page, title) {
  document.title = title;
  main.innerHTML = `<h1>${title}</h1>` +
    list(Object.entries(APPS).map(([k, a]) => `<a href="${page}?app=${k}">${a.name}</a>`)) +
    `<p>Contact: ${mail}</p>`;
}
