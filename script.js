document.addEventListener("DOMContentLoaded", function () {

  const product = document.querySelector(".product-card");

  // dátum produktu
  const created = new Date(product.dataset.created);
  const now = new Date();

  const diff = (now - created) / (1000 * 60 * 60 * 24);

  // 1. novinka
  if (diff <= 30) {
    document.querySelector(".badge").style.display = "block";
  }

  // 2. doprava
  const price = parseFloat(document.querySelector(".price").dataset.price);

  if (price < 50) {
    document.querySelector(".shipping").innerText =
      "🚚 Doprava zadarmo nad 50 €";
  }

});