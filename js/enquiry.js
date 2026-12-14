(function(){
  document.addEventListener("DOMContentLoaded", function(){
    var items = document.querySelectorAll("#menu li.mega-menu-item");
    Array.prototype.forEach.call(items, function(li){
      if (!li.querySelector(":scope > ul.mega-submenu")) return;
      var t = document.createElement("span"); t.className = "sub-toggle"; t.setAttribute("role", "button"); t.setAttribute("aria-label", "Toggle submenu");
      t.addEventListener("click", function(e){ e.preventDefault(); e.stopPropagation(); li.classList.toggle("sub-open"); });
      li.appendChild(t);
    });
  });
  var NUM = "919500267008";
  document.addEventListener("submit", function(e){
    var f = e.target;
    if (!f.classList || !f.classList.contains("wa-form")) return;
    e.preventDefault();
    var v = function(n){ var el = f.elements[n]; return el ? el.value.trim() : ""; };
    var t = "Hello Erode Best Packers and Movers, I would like a free quote.\n" +
            "Name: " + v("name") + "\nPhone: " + v("phone") + "\nService: " + v("service") +
            "\nLocation: " + v("location") + (v("message") ? "\nDetails: " + v("message") : "");
    window.open("https://wa.me/" + NUM + "?text=" + encodeURIComponent(t), "_blank");
  });
})();
