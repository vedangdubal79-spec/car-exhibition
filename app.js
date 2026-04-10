var cars = [
  { id: 1, name: "Aston Martin DB11", category: "sports", price: "$205,000", priceNum: 205000,
    img: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?w=600&q=80",
    desc: "A grand tourer blending breathtaking performance with refined luxury.",
    specs: [{ label: "Engine", value: "5.2L V12" }, { label: "Power", value: "630 hp" }, { label: "0-60 mph", value: "3.5 s" }, { label: "Top Speed", value: "208 mph" }] },
  { id: 2, name: "BMW 7 Series", category: "sedan", price: "$95,000", priceNum: 95000,
    img: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600&q=80",
    desc: "The pinnacle of BMW luxury sedans with cutting-edge technology.",
    specs: [{ label: "Engine", value: "3.0L I6" }, { label: "Power", value: "375 hp" }, { label: "0-60 mph", value: "4.5 s" }, { label: "Top Speed", value: "155 mph" }] },
  { id: 3, name: "Range Rover Sport", category: "suv", price: "$115,000", priceNum: 115000,
    img: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600&q=80",
    desc: "Commanding presence on and off the road with supreme comfort.",
    specs: [{ label: "Engine", value: "5.0L V8" }, { label: "Power", value: "518 hp" }, { label: "0-60 mph", value: "4.3 s" }, { label: "Drive", value: "AWD" }] },
  { id: 4, name: "Porsche 911 GT3", category: "sports", price: "$175,000", priceNum: 175000,
    img: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=600&q=80",
    desc: "Track-bred precision engineered for the ultimate driving experience.",
    specs: [{ label: "Engine", value: "4.0L Flat-6" }, { label: "Power", value: "502 hp" }, { label: "0-60 mph", value: "3.2 s" }, { label: "Top Speed", value: "197 mph" }] },
  { id: 5, name: "Mercedes S-Class", category: "sedan", price: "$110,000", priceNum: 110000,
    img: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600&q=80",
    desc: "The benchmark of automotive luxury, comfort, and innovation.",
    specs: [{ label: "Engine", value: "3.0L I6" }, { label: "Power", value: "429 hp" }, { label: "0-60 mph", value: "4.4 s" }, { label: "Drive", value: "4MATIC" }] },
  { id: 6, name: "Lamborghini Urus", category: "suv", price: "$230,000", priceNum: 230000,
    img: "https://images.unsplash.com/photo-1621135802920-133df287f89c?w=600&q=80",
    desc: "The world first Super Sport Utility Vehicle - raw power meets versatility.",
    specs: [{ label: "Engine", value: "4.0L V8 TT" }, { label: "Power", value: "641 hp" }, { label: "0-60 mph", value: "3.5 s" }, { label: "Top Speed", value: "190 mph" }] },
  { id: 7, name: "Tesla Model S Plaid", category: "electric", price: "$89,990", priceNum: 89990,
    img: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?w=600&q=80",
    desc: "The quickest production car ever made, with over 1,000 hp from three motors.",
    specs: [{ label: "Motors", value: "Tri-Motor" }, { label: "Power", value: "1020 hp" }, { label: "0-60 mph", value: "1.99 s" }, { label: "Range", value: "396 mi" }] },
  { id: 8, name: "Rivian R1T", category: "electric", price: "$73,000", priceNum: 73000,
    img: "https://images.unsplash.com/photo-1633158829585-23ba8f7c8caf?w=600&q=80",
    desc: "An all-electric adventure truck built for the wild with serious off-road chops.",
    specs: [{ label: "Motors", value: "Quad-Motor" }, { label: "Power", value: "835 hp" }, { label: "0-60 mph", value: "3.0 s" }, { label: "Range", value: "314 mi" }] },
  { id: 9, name: "Porsche Taycan Turbo S", category: "electric", price: "$185,000", priceNum: 185000,
    img: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?w=600&q=80",
    desc: "Electric performance meets Porsche DNA - thrilling, precise, and luxurious.",
    specs: [{ label: "Motors", value: "Dual-Motor" }, { label: "Power", value: "750 hp" }, { label: "0-60 mph", value: "2.6 s" }, { label: "Range", value: "246 mi" }] },
  { id: 10, name: "Ford Mustang GT500", category: "sports", price: "$80,000", priceNum: 80000,
    img: "https://images.unsplash.com/photo-1547744152-14d985cb937f?w=600&q=80",
    desc: "The most powerful street-legal Ford ever built - pure American muscle.",
    specs: [{ label: "Engine", value: "5.2L SC V8" }, { label: "Power", value: "760 hp" }, { label: "0-60 mph", value: "3.3 s" }, { label: "Top Speed", value: "180 mph" }] },
  { id: 11, name: "Cadillac Escalade", category: "suv", price: "$100,000", priceNum: 100000,
    img: "https://images.unsplash.com/photo-1609521263047-f8f205293f24?w=600&q=80",
    desc: "Full-size luxury SUV with a commanding road presence and lavish interior.",
    specs: [{ label: "Engine", value: "6.2L V8" }, { label: "Power", value: "420 hp" }, { label: "0-60 mph", value: "5.9 s" }, { label: "Drive", value: "4WD" }] },
  { id: 12, name: "Audi A8 L", category: "sedan", price: "$90,000", priceNum: 90000,
    img: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600&q=80",
    desc: "Audi flagship sedan with a serene cabin and advanced driver assistance.",
    specs: [{ label: "Engine", value: "3.0L V6 TFSI" }, { label: "Power", value: "335 hp" }, { label: "0-60 mph", value: "5.6 s" }, { label: "Drive", value: "Quattro AWD" }] },
  { id: 13, name: "Ferrari 250 GTO", category: "classic", price: "$70,000,000", priceNum: 70000000,
    img: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?w=600&q=80",
    desc: "The most valuable car in the world - a racing legend from the golden era.",
    specs: [{ label: "Engine", value: "3.0L V12" }, { label: "Power", value: "302 hp" }, { label: "Year", value: "1962" }, { label: "Built", value: "36 units" }] },
  { id: 14, name: "Jaguar E-Type", category: "classic", price: "$350,000", priceNum: 350000,
    img: "https://images.unsplash.com/photo-1566473965997-3de9c817e938?w=600&q=80",
    desc: "Enzo Ferrari called it the most beautiful car ever made. Hard to argue.",
    specs: [{ label: "Engine", value: "4.2L I6" }, { label: "Power", value: "265 hp" }, { label: "Year", value: "1961" }, { label: "Top Speed", value: "150 mph" }] },
  { id: 15, name: "Ford GT40", category: "classic", price: "$6,500,000", priceNum: 6500000,
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    desc: "The car that beat Ferrari at Le Mans four times in a row. An American icon.",
    specs: [{ label: "Engine", value: "7.0L V8" }, { label: "Power", value: "485 hp" }, { label: "Year", value: "1966" }, { label: "Top Speed", value: "212 mph" }] },
  { id: 16, name: "McLaren 720S", category: "sports", price: "$299,000", priceNum: 299000,
    img: "https://images.unsplash.com/photo-1558618047-3c8c76ca7d13?w=600&q=80",
    desc: "Aerodynamic sculpture meets supercar performance in one breathtaking package.",
    specs: [{ label: "Engine", value: "4.0L V8 TT" }, { label: "Power", value: "710 hp" }, { label: "0-60 mph", value: "2.8 s" }, { label: "Top Speed", value: "212 mph" }] }
];

var favorites = JSON.parse(localStorage.getItem("favs") || "[]");
var activeFilter = "all";
var gallery = document.getElementById("gallery");
var modal = document.getElementById("modal");
var searchInput = document.getElementById("searchInput");
var sortSelect = document.getElementById("sortSelect");
var carCount = document.getElementById("carCount");

function saveFavs() { localStorage.setItem("favs", JSON.stringify(favorites)); }

function toggleFav(id, e) {
  e.stopPropagation();
  var idx = favorites.indexOf(id);
  if (idx > -1) { favorites.splice(idx, 1); } else { favorites.push(id); }
  saveFavs();
  renderCards(activeFilter);
}

function getFiltered() {
  var query = searchInput.value.toLowerCase();
  var list;
  if (activeFilter === "favorites") {
    list = cars.filter(function(c) { return favorites.indexOf(c.id) > -1; });
  } else if (activeFilter === "all") {
    list = cars.slice();
  } else {
    list = cars.filter(function(c) { return c.category === activeFilter; });
  }
  if (query) {
    list = list.filter(function(c) {
      return c.name.toLowerCase().indexOf(query) > -1 || c.category.indexOf(query) > -1;
    });
  }
  var sort = sortSelect.value;
  if (sort === "price-asc") list.sort(function(a,b){ return a.priceNum - b.priceNum; });
  else if (sort === "price-desc") list.sort(function(a,b){ return b.priceNum - a.priceNum; });
  else if (sort === "name-asc") list.sort(function(a,b){ return a.name.localeCompare(b.name); });
  return list;
}

function renderCards(filter) {
  activeFilter = filter;
  var list = getFiltered();
  carCount.textContent = list.length + " car" + (list.length !== 1 ? "s" : "");
  gallery.innerHTML = "";
  if (list.length === 0) {
    gallery.innerHTML = "<p style='color:#888;grid-column:1/-1;text-align:center;padding:40px'>No cars found.</p>";
    return;
  }
  list.forEach(function(car) {
    var isFav = favorites.indexOf(car.id) > -1;
    var card = document.createElement("div");
    card.className = "car-card";
    card.innerHTML =
      "<img src='" + car.img + "' alt='" + car.name + "' loading='lazy' />" +
      "<button class='fav-btn" + (isFav ? " active" : "") + "'>&#9829;</button>" +
      "<div class='car-card-body'>" +
        "<span class='tag'>" + car.category + "</span>" +
        "<h3>" + car.name + "</h3>" +
        "<p class='price'>" + car.price + "</p>" +
      "</div>";
    (function(c) {
      card.querySelector(".fav-btn").addEventListener("click", function(e) { toggleFav(c.id, e); });
      card.addEventListener("click", function() { openModal(c); });
    })(car);
    gallery.appendChild(card);
  });
}

function openModal(car) {
  document.getElementById("modalImg").src = car.img;
  document.getElementById("modalImg").alt = car.name;
  document.getElementById("modalName").textContent = car.name;
  document.getElementById("modalDesc").textContent = car.desc;
  var html = "";
  car.specs.forEach(function(s) { html += "<li><span>" + s.label + ":</span> " + s.value + "</li>"; });
  document.getElementById("modalSpecs").innerHTML = html;
  modal.classList.add("open");
}

document.getElementById("closeModal").addEventListener("click", function() { modal.classList.remove("open"); });
modal.addEventListener("click", function(e) { if (e.target === modal) modal.classList.remove("open"); });

document.querySelectorAll(".filter-btn").forEach(function(btn) {
  btn.addEventListener("click", function() {
    document.querySelectorAll(".filter-btn").forEach(function(b) { b.classList.remove("active"); });
    btn.classList.add("active");
    renderCards(btn.getAttribute("data-filter"));
  });
});

searchInput.addEventListener("input", function() { renderCards(activeFilter); });
sortSelect.addEventListener("change", function() { renderCards(activeFilter); });

renderCards("all");
