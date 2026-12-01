        (function() {
            const symbols = '!T@I7#C3$Y%^O&S4*()A_-K+=/\\';
            const LENGTH = 9;
            const el = document.getElementById('companyName');

            // Массив текущих символов
            let chars = [];

            function getRandomSymbol() {
                return symbols[Math.floor(Math.random() * symbols.length)];
            }

            // Инициализация
            function initChars() {
                for (let i = 0; i < LENGTH; i++) {
                    chars.push(getRandomSymbol());
                }
                render();
            }

            function render() {
                el.innerHTML = chars.map(ch => `<span class="char">${ch}</span>`).join('');
            }

            // Обновление одного символа по индексу с визуальным эффектом
            function updateChar(index) {
                const charElements = el.querySelectorAll('.char');
                if (charElements[index]) {
                    chars[index] = getRandomSymbol();
                    charElements[index].textContent = chars[index];
                    
                    // Эффект "прокрутки" — мигание
                    charElements[index].style.opacity = '0.2';
                    setTimeout(() => {
                        charElements[index].style.opacity = '1';
                    }, 100);
                }
            }

            // Запуск: для каждого символа свой интервал со случайной задержкой
            function startRoulette() {
                for (let i = 0; i < LENGTH; i++) {
                    // Случайная задержка от 0.3 до 2 секунд перед первым запуском
                    const initialDelay = Math.random() * 1700 + 300; // 300-2000ms
                    // Случайный интервал обновления для каждого символа (0.8–2.5 сек)
                    const interval = Math.random() * 1700 + 800; // 800-2500ms

                    setTimeout(() => {
                        // Запускаем периодическое обновление для этого символа
                        setInterval(() => {
                            updateChar(i);
                        }, interval);
                    }, initialDelay);
                }
            }

            // Инициализируем и запускаем
            initChars();
            startRoulette();

        })();

