const id = new URLSearchParams(location.search).get("app");
const app = Object.prototype.hasOwnProperty.call(APPS, id) ? APPS[id] : null;
const main = document.getElementById("main");
const formUrl = `${FORM_URL}?usp=pp_url` + (app ? `&${FORM_APP_FIELD}=${encodeURIComponent(app.name)}` : "");
const mail = EMAIL ? `<a href="mailto:${EMAIL}">${EMAIL}</a>` : `<a href="${formUrl}">contact form</a>`;
const sec = (title, body) => `<h2>${title}</h2>${body}`;
const list = items => `<ul>${items.map(i => `<li>${i}</li>`).join("")}</ul>`;
function appList(page, title) {
  document.title = title;
  main.innerHTML = `<h1>${title}</h1>` +
    list(Object.entries(APPS).map(([k, a]) => `<a href="${page}?app=${k}">${a.name}</a>`)) +
    `<p>Contact: ${mail}</p>`;
}
