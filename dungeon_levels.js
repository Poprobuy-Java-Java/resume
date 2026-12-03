/* =========================================================
   ИНТЕРАКТИВНАЯ КАРТА ПОДЗЕМЕЛЬЯ
   ========================================================= */

(() => {

  const dungeon = document.querySelector("#dungeonLevels");
  const info = document.querySelector("#dungeonLevelInfo");

  if (!dungeon || !info) return;


const levels = {

  /* ЭТАЖ 0 — ГЛАВНЫЙ ЗАЛ */

  1: {

    title: "Первые шаги",

    story: "Очнувшись на холодном каменном полу, путешественник обнаруживает, что грубая сила здесь бесполезна. Его единственное оружие — заклинания. Среди пустых комнат, осуждающих скелетов и забытых свитков ему предстоит найти путь глубже в подземелье.",

    description: "Знакомство с игровым окружением, навигация по файловой системе, чтение свитков и изучение базовых команд Linux. Для открытия следующего этажа необходимо разгадать загадку, связанную с сетевыми технологиями.",

    tags: [
      "Файловая система",
      "Командная строка",
      "Сетевые технологии"
    ],

    commands: [
      "ls",
      "cd",
      "cat",
      "map",
      "linus"
    ]

  },


  /* ЭТАЖ 1 — БИБЛИОТЕКА И ОБСЕРВАТОРИЯ */

  2: {

    title: "Тайны некроманта",

    story: "За дубовой дверью скрывается читальня некроманта. Среди множества книг спрятаны фрагменты загадки, а в заброшенной обсерватории ощущается присутствие чего-то незримого. Не все двери можно увидеть невооруженным глазом.",

    description: "Поиск и сопоставление информации в текстовых файлах, решение загадки о процессах Linux и выполнение задания на составление SQL-запросов в DBeaver. Успешное прохождение открывает возможность обнаруживать скрытые объекты файловой системы.",

    tags: [
      "Поиск информации",
      "SQL",
      "Скрытые файлы",
      "Процессы Linux"
    ],

    commands: [
      "cat",
      "grep",
      "ls -a",
      "cd",
      "linus"
    ]

  },


  /* ЭТАЖ 2 — СОКРОВИЩНИЦА */

  3: {

    title: "Сундуки и мимики",

    story: "Перед путешественником пять сундуков. В одном из них спрятан ключ к следующему этажу, но некоторые сундуки лишь притворяются сокровищами. Неосторожное открытие может оглушить героя или отбросить его к началу подземелья.",

    description: "Определение типов файлов и работа с архивами различных форматов. Студенту необходимо исследовать содержимое сокровищницы, отличить безопасные архивы от замаскированных ловушек и выбрать подходящий инструмент распаковки.",

    tags: [
      "Типы файлов",
      "Архивы",
      "Анализ объектов"
    ],

    commands: [
      "ls",
      "file",
      "tar",
      "unzip",
      "linus"
    ]

  },


  /* ЭТАЖ 3 — ЛАБИРИНТ */

  4: {

    title: "Непроходимый лабиринт",

    story: "Бесконечные коридоры, одинаковые комнаты и переходы, ведущие в уже знакомые места. Можно потратить драгоценное время на поиски выхода, а можно вспомнить заклинание телепорта и создать собственную дверь.",

    description: "Исследование разветвленной структуры каталогов и работа с символическими ссылками. Вместо последовательного прохождения лабиринта студент может создать прямой переход между входом и выходом, применив знания об устройстве файловой системы Linux.",

    tags: [
      "Дерево каталогов",
      "Символические ссылки",
      "Навигация"
    ],

    commands: [
      "ls",
      "cd",
      "pwd",
      "ln -s",
      "map"
    ]

  },


  /* ЭТАЖ 4 — ЛОГОВО ДРАКОНА */

  5: {

    title: "Древний дракон Rootrax",

    story: "Последняя дверь запечатана двумя магическими замками. За ней спит древний дракон Rootrax. Путешественнику необходимо снять печати, обнаружить дракона и нанести точный удар. Ошибка может разбудить чудовище и усложнить финальное испытание.",

    description: "Работа с идентификаторами пользователей, правами доступа и управлением процессами Linux. Финальный босс представлен имитацией процесса с уникальным PID. При ошибочной атаке идентификатор дракона меняется, усложняя поиск цели.",

    tags: [
      "UID и PID",
      "Права доступа",
      "Процессы Linux"
    ],

    commands: [
      "linus",
      "chmod",
      "ps",
      "ps aux",
      "kill"
    ]

  }

};


  /* =======================================================
     ИНИЦИАЛИЗАЦИЯ
     ======================================================= */

  const buttons = Array.from(
    dungeon.querySelectorAll(".dungeon-level-button")
  );

  const defaultContent = info.innerHTML;

  let activeLevel = null;
  let infoAnimation = null;


  /* Заполняем легенды этажей */

  buttons.forEach(button => {

    const number = Number(button.dataset.level);
    const level = levels[number];

    const article = button.closest(".dungeon-level");

    const story = article.querySelector(
      ".dungeon-level-story-inner"
    );

    if (!level || !story) return;

    story.innerHTML = `
      <div class="dungeon-level-story-content">
        <h4>${level.title}</h4>
        <p>${level.story}</p>
      </div>
    `;

  });


  /* =======================================================
     ОБНОВЛЕНИЕ ПРАВОЙ КОЛОНКИ
     ======================================================= */

  function updateInfo(number) {

    if (infoAnimation) {
      infoAnimation.cancel();
      infoAnimation = null;
    }

    info.classList.toggle("is-final", number === 5);

    if (number === null) {

      info.innerHTML = defaultContent;

    } else {

      const level = levels[number];

      info.innerHTML = `

        <span class="dungeon-level-label">
          DUNGEON / LEVEL ${String(number - 1).padStart(2, "0")}
        </span>

        <h3>${level.title}</h3>

        <p>${level.description}</p>

        <div class="dungeon-level-tags">

          ${level.tags.map(tag => `
            <span>${tag}</span>
          `).join("")}

        </div>

        <ul class="dungeon-level-commands">

          ${level.commands.map(command => `
            <li><code>${command}</code></li>
          `).join("")}

        </ul>

      `;

    }


    /* Плавное появление нового содержимого */

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (!reducedMotion && typeof info.animate === "function") {

      infoAnimation = info.animate(
        [
          {
            opacity: 0,
            transform: "translateY(8px)"
          },
          {
            opacity: 1,
            transform: "translateY(0)"
          }
        ],
        {
          duration: 280,
          easing: "ease-out"
        }
      );

    }

  }


  /* =======================================================
     ВЫБОР ЭТАЖА
     ======================================================= */

  function selectLevel(number) {

    // Повторное нажатие закрывает этаж

    activeLevel = activeLevel === number
      ? null
      : number;


    buttons.forEach(button => {

      const buttonLevel = Number(button.dataset.level);

      const isActive = buttonLevel === activeLevel;

      const article = button.closest(".dungeon-level");

      const story = article.querySelector(
        ".dungeon-level-story"
      );

      article.classList.toggle("is-active", isActive);

      button.setAttribute(
        "aria-expanded",
        String(isActive)
      );

      story.setAttribute(
        "aria-hidden",
        String(!isActive)
      );

    });


    updateInfo(activeLevel);

  }


  /* =======================================================
     ОБРАБОТЧИКИ СОБЫТИЙ
     ======================================================= */

  buttons.forEach(button => {

    button.addEventListener("click", () => {

      selectLevel(Number(button.dataset.level));

    });

  });

})();