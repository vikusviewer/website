// Newsletter sign-up in the footer. Sends the form in the background and shows
// the answer in place. Without JavaScript the form is sent the normal way.
(function () {
  var form = document.getElementById("newsletter");
  if (!form || !window.fetch) return;
  var status = form.querySelector(".newsletter-status");
  var button = form.querySelector("button");

  function say(text) {
    status.textContent = text;
    status.hidden = false;
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    button.disabled = true;
    say(form.getAttribute("data-sending"));
    fetch(form.action, {
      method: "POST",
      headers: { "Accept": "application/json" },
      body: new FormData(form)
    }).then(function (response) {
      if (!response.ok) throw new Error(response.status);
      form.querySelector(".newsletter-row").hidden = true;
      say(form.getAttribute("data-done"));
    }).catch(function () {
      button.disabled = false;
      say(form.getAttribute("data-error"));
    });
  });
})();
