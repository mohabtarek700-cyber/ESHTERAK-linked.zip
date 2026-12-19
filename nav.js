// Shared site menu: add a page here once and it appears on every page.
(function () {
  var pages = [
    ["index.html",      "Home"],
    ["parthenia.html",  "Search Orders"],
    ["Farah.html",      "Order Details / Join"],
    ["linah.html",      "Create Order"],
    ["calculator.html", "Cost Calculator"],
    ["aly.html",        "Payment"],
    ["shahin.html",     "My Orders & Notifications"],
    ["mazen.html",      "Reviews & Ratings"],
    ["currency.html",   "Currency Rates"],
    ["register.html",   "Sign Up / Profile"],
    ["ali.html",        "Welcome (Ali)"]
  ];
  var here = location.pathname.split("/").pop() || "index.html";

  var link = document.createElement("link");
  link.rel = "stylesheet"; link.href = "nav.css";
  document.head.appendChild(link);

  var btn = document.createElement("button");
  btn.id = "site-menu-btn"; btn.type = "button";
  btn.setAttribute("aria-label", "All pages"); btn.textContent = "\u2630";

  var menu = document.createElement("nav");
  menu.id = "site-menu";
  var html = "<h3>ESHTERAK - All pages</h3>";
  pages.forEach(function (p) {
    html += '<a href="' + p[0] + '"' + (p[0] === here ? ' class="current"' : "") + ">" + p[1] + "</a>";
  });
  menu.innerHTML = html;

  btn.addEventListener("click", function () { menu.classList.toggle("open"); });
  document.addEventListener("DOMContentLoaded", function () {
    document.body.appendChild(menu);
    document.body.appendChild(btn);
  });
})();
