const filterButtons = document.querySelectorAll("[data-filter]");
const publications = document.querySelectorAll("[data-publications] .publication");
const header = document.querySelector("[data-header]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.classList.toggle("is-active", item === button);
    });

    publications.forEach((publication) => {
      const topics = publication.dataset.topic.split(" ");
      const shouldShow = filter === "all" || topics.includes(filter);
      publication.classList.toggle("is-hidden", !shouldShow);
    });
  });
});

const updateHeader = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
};

updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });
