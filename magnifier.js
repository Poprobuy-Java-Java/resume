/* =========================================================
   ИНТЕРАКТИВНАЯ ЛУПА — CRIME SQL
   ========================================================= */


// Увеличение	magnifier.js	const zoom = 1.8;
// Диаметр	crime_sql.css	width и height в .sql-map-lens
// Толщина оправы	crime_sql.css	3px в box-shadow стекла
// Длина ручки	crime_sql.css	width: 42px;
// Толщина ручки	crime_sql.css	height: 12px;
// Цвет корпуса	crime_sql.css	#2B2F36  


(() => {

  const map = document.querySelector(".sql-map-magnifier");

  if (!map) return;

  const image = map.querySelector(".sql_img_bd");
  const lens = map.querySelector(".sql-map-lens");
  const glass = map.querySelector(".sql-map-glass");

  if (!image || !lens || !glass) return;


  // Коэффициент увеличения

  const zoom = 2.4;


  // Отображение лупы

  function moveLens(event) {

    // Не используем лупу на сенсорных экранах

    if (event.pointerType !== "mouse") return;

    if (!image.complete || !image.naturalWidth) return;

    const rect = image.getBoundingClientRect();

    // Координаты курсора внутри изображения

    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    if (
      x < 0 ||
      y < 0 ||
      x >= rect.width ||
      y >= rect.height
    ) {
      hideLens();
      return;
    }


    // Размер увеличенного изображения

    glass.style.backgroundImage =
      `url("${image.currentSrc || image.src}")`;

    glass.style.backgroundSize =
      `${rect.width * zoom}px ${rect.height * zoom}px`;


    // Центр увеличиваемой области

    const centerX = glass.clientWidth / 2;
    const centerY = glass.clientHeight / 2;

    glass.style.backgroundPosition =
      `${centerX - x * zoom}px ${centerY - y * zoom}px`;


    // Положение лупы

    lens.style.left = `${x}px`;
    lens.style.top = `${y}px`;

    map.classList.add("is-magnifying");

  }


  // Возвращение обычного курсора

  function hideLens() {
    map.classList.remove("is-magnifying");
  }


  // Обработчики событий

  map.addEventListener("pointerenter", moveLens);
  map.addEventListener("pointermove", moveLens);
  map.addEventListener("pointerleave", hideLens);
  map.addEventListener("pointercancel", hideLens);

  window.addEventListener("blur", hideLens);
  window.addEventListener("resize", hideLens);
  window.addEventListener("scroll", hideLens, {
    passive: true
  });

})();