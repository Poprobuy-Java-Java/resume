/* =========================================================
   КНОПКА ВОЗВРАТА НАВЕРХ
   ========================================================= */

(() => {

  // Создаём кнопку

  const scrollTopButton = document.createElement("button");

  scrollTopButton.className = "scroll-top";
  scrollTopButton.type = "button";

  scrollTopButton.setAttribute(
    "aria-label",
    "Вернуться наверх"
  );

  scrollTopButton.title = "Наверх";


  // SVG-иконка

  scrollTopButton.innerHTML = `
    <svg viewBox="0 0 24 24"
         fill="none"
         aria-hidden="true">

      <path d="M5 15L12 8L19 15"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"/>

    </svg>
  `;


  // Добавляем кнопку на страницу

  document.body.appendChild(scrollTopButton);


  // Управляем видимостью

  function updateScrollTopButton() {

    scrollTopButton.classList.toggle(
      "is-visible",
      window.scrollY > 500
    );

  }


  // Следим за прокруткой

  window.addEventListener(
    "scroll",
    updateScrollTopButton,
    { passive: true }
  );


  // Возвращаемся наверх

  scrollTopButton.addEventListener("click", () => {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth"
    });

  });


  // Проверяем положение при загрузке страницы

  updateScrollTopButton();

})();