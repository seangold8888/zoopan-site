/* Language: ?lang=ko / ?lang=en, else saved choice, else browser language. */
(function () {
  var q = /[?&]lang=(ko|en)/.exec(location.search);
  var saved = null;
  try { saved = localStorage.getItem("zp-lang"); } catch (e) {}
  var lang = q ? q[1] : saved || (/^ko\b/i.test(navigator.language || "") ? "ko" : "en");
  function set(l) {
    lang = l;
    document.body.classList.toggle("ko", l === "ko");
    document.body.classList.toggle("en", l !== "ko");
    document.documentElement.lang = l;
    var pl = document.getElementById("privacy-link");
    if (pl) pl.href = "zizzan/privacy.html" + (l === "ko" ? "?lang=ko" : "");
    try { localStorage.setItem("zp-lang", l); } catch (e) {}
  }
  set(lang);
  document.getElementById("lang").addEventListener("click", function () { set(lang === "ko" ? "en" : "ko"); });
})();
