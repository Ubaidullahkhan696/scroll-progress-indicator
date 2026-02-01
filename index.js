const scoller = document.querySelector(".loader");

window.addEventListener("scroll", () => {
  let percent =(window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  scoller.style.width = percent + "%";
});
