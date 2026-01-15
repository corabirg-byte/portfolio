
const links = document.querySelectorAll(".planet-link");
const contents = document.querySelectorAll(".content");

links.forEach(link => {
  link.addEventListener("click", e => {
    e.preventDefault(); // verhindert Seitenwechsel

    const target = link.getAttribute("href").replace("#", "");

    contents.forEach(c => c.classList.remove("active"));

    document.getElementById(target).classList.add("active");
  });
});

