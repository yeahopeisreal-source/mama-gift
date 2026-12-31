
const app = document.querySelector(".app");

const awards = [
    {
        icon: "🌷",
        title: "Самое доброе сердце",
        description:
            "За твою доброту, тепло и способность делать этот мир чуточку лучше. Спасибо за то, что рядом с тобой всегда есть место любви и заботе."
    },
    {
        icon: "🏆",
        title: "Железное терпение",
        description:
            "За выдержку в непростых условиях воспитания одного сына. Это явно заслуживает отдельной награды. Хотя, возможно, даже двух 😂"
    },
    {
        icon: "❤️",
        title: "Мастер заботы",
        description:
            "За еду на столе, уют, помощь и все те маленькие вещи, которые ты делаешь каждый день. Я не всегда это замечаю, но очень ценю."
    },
    {
        icon: "🏡",
        title: "Создатель самого уютного дома",
        description:
            "За крышу над головой, тепло и место, куда всегда можно вернуться. Дом — это не просто стены, а ещё и человек, который делает его домом."
    },
    {
        icon: "✨",
        title: "Главная поддержка",
        description:
            "За то, что помогаешь, поддерживаешь и веришь в меня. Спасибо, что не оставляешь меня один на один с трудностями."
    },
    {
        icon: "💖",
        title: "Самая большая любовь",
        description:
            "За любовь, которую невозможно измерить подарками, словами или наградами. Она проявляется в тысячах поступков, даже самых незаметных."
    },
    {
        icon: "🌟",
        title: "Человек, которому можно доверять",
        description:
            "За то, что рядом с тобой можно быть собой. За понимание, поддержку и возможность знать, что я не один."
    },
    {
        icon: "😂",
        title: "Самая стойкая мама",
        description:
            "За способность справляться со всем, даже когда твой сын иногда проверяет твои нервы на прочность. Тут без комментариев."
    },
    {
        icon: "👑",
        title: "Мама года",
        description:
            "За всё, что ты делаешь, за твою любовь, заботу и терпение. Никакая награда не сможет выразить, насколько ты важна для меня."
    },
    {
        icon: "💐",
        title: "Самая важная награда",
        description:
            "За то, что ты просто есть. Мне очень повезло, что именно ты — моя мама. И это награда, которую я получил в жизни."
    }
];

let currentAward = 0;
let audioContext = null;

function playAwardSound() {
    try {
        audioContext ??= new (
            window.AudioContext || window.webkitAudioContext
        )();

        if (audioContext.state === "suspended") {
            audioContext.resume();
        }

        const notes = [659.25, 830.61, 987.77];

        notes.forEach((frequency, index) => {
            const oscillator = audioContext.createOscillator();
            const gain = audioContext.createGain();

            oscillator.type = "sine";
            oscillator.frequency.value = frequency;

            const startTime = audioContext.currentTime + index * 0.12;

            gain.gain.setValueAtTime(0.0001, startTime);
            gain.gain.exponentialRampToValueAtTime(
                0.12,
                startTime + 0.02
            );
            gain.gain.exponentialRampToValueAtTime(
                0.0001,
                startTime + 0.7
            );

            oscillator.connect(gain);
            gain.connect(audioContext.destination);

            oscillator.start(startTime);
            oscillator.stop(startTime + 0.75);
        });
    } catch (error) {
        console.log("Звук недоступен:", error);
    }
}

function start() {
    currentAward = 0;
    showAward();
}

function showAward() {
    const award = awards[currentAward];

    playAwardSound();

    app.innerHTML = `
        <section class="award-screen">
            <p class="award-count">
                НАГРАДА ${currentAward + 1} ИЗ ${awards.length}
            </p>

            <div class="award-icon">${award.icon}</div>

            <h2 class="award-title">${award.title}</h2>

            <p class="award-description">
                ${award.description}
            </p>

            <div class="award-progress">
                <div class="award-progress-fill"
                    style="width: ${((currentAward + 1) / awards.length) * 100}%">
                </div>
            </div>

            <button id="nextButton">
                ${currentAward === awards.length - 1
                    ? "Получить последнее письмо ❤️"
                    : "Следующая награда ✨"}
            </button>
        </section>
    `;

    document.querySelector("#nextButton")
        .addEventListener("click", nextAward);
}

function nextAward() {
    currentAward++;

    if (currentAward < awards.length) {
        showAward();
    } else {
        showFinal();
    }
}

function showFinal() {
    playAwardSound();

    app.innerHTML = `
        <section class="envelope-screen">

            <h2 class="envelope-title">
                Для самой дорогой мамы ❤️
            </h2>

            <p class="envelope-subtitle">
                Я приготовил для тебя кое-что особенное...
            </p>

            <div class="envelope" id="envelope">
    <div class="envelope-back"></div>

    <div class="letter-preview">
        <span>Мам, это тебе ❤️</span>
        <span>С любовью, твой сын</span>
    </div>

    <div class="envelope-flap"></div>
    <div class="envelope-front"></div>
    <div class="envelope-heart">❤️</div>
</div>

            <p class="envelope-hint">
                Нажми на конверт, чтобы открыть письмо
            </p>

        </section>
    `;

    document.querySelector("#envelope")
        .addEventListener("click", openLetter);
}

function openLetter() {
    const envelope = document.querySelector("#envelope");

    if (!envelope || envelope.classList.contains("open")) return;

    envelope.classList.add("open");

    setTimeout(() => {
        showLetter();
    }, 1800);
}

function showLetter() {
    app.innerHTML = `
        <section class="award-screen final-screen">

            <p class="final-kicker">ПОСЛЕДНЯЯ НАГРАДА</p>

            <div class="final-seal">♥</div>

            <h2 class="final-heading">
                Мам, спасибо,<br>что ты есть
            </h2>

            <div class="letter-paper">

                <div class="letter-decoration">✧　🌷　✧</div>

                <p class="letter-greeting">Дорогая мама,</p>

                <p>
                    Я не всегда говорю тебе об этом, но сегодня
                    хочу, чтобы ты знала, насколько сильно
                    я тебя ценю.
                </p>

                <p>
                    Спасибо тебе за всё, что ты для меня делаешь.
                    За заботу, за еду на столе, за крышу над головой,
                    за уют и чувство безопасности. Возможно,
                    я не всегда задумываюсь об этом в повседневной
                    жизни, но понимаю, насколько всё это важно.
                </p>

                <p>
                    Спасибо за твою любовь, терпение и поддержку.
                    За то, что помогаешь мне, переживаешь за меня
                    и остаёшься рядом даже тогда, когда со мной
                    бывает непросто. Особенно учитывая, какой
                    иногда у тебя сын 😂
                </p>

                <p>
                    Я благодарен тебе не только за конкретные вещи,
                    но и просто за то, что ты есть в моей жизни.
                    За возможность назвать тебя мамой.
                </p>

                <p>
                    Я понимаю, что не всегда бываю идеальным,
                    не всегда правильно выражаю свои чувства
                    и не всегда говорю спасибо за то, что порой
                    кажется привычным.
                </p>

                <p>
                    Но я хочу, чтобы ты знала: я замечаю твою
                    заботу, ценю твои старания и очень сильно
                    тебя люблю.
                </p>

                <p>
                    Мне не нужны особенные поводы, чтобы сказать
                    тебе всё это. Ты заслуживаешь слышать такие
                    слова не только по праздникам.
                </p>

                <p>
                    Спасибо за всё, мам. За каждый день,
                    за каждую частичку твоей заботы и просто
                    за то, что ты у меня есть. ❤️
                </p>

                <div class="letter-signature">
                    С любовью,<br>
                    <span>твой сын ❤️</span>
                </div>

            </div>

            <button id="restartButton">
                Пережить эту церемонию ещё раз 🌷
            </button>

        </section>
    `;

    document.querySelector("#restartButton")
        .addEventListener("click", restart);
}
openLetter()

function restart() {
    app.innerHTML = `
        <section class="welcome">

            <p class="subtitle">
                МАЛЕНЬКИЙ ПОДАРОК ДЛЯ ТЕБЯ
            </p>

            <h1>Привет,<br>мам ❤️</h1>

            <p class="description">
                В этом году ты сделала очень много.
                И сегодня настало время получить
                награды, которые ты заслужила.
            </p>

            <div class="gift">🎁</div>

            <button id="startButton">
                Начать церемонию ✨
            </button>

            <p class="footer">
                С любовью, от сына
            </p>

        </section>
    `;

    document.querySelector("#startButton")
        .addEventListener("click", start);
}

if (app) {
    const startButton = document.querySelector("#startButton");

    if (startButton) {
        startButton.addEventListener("click", start);
    }
} else {
    console.error("Не найден контейнер .app");
}

// Падающие лепестки
function createPetals() {
    if (document.querySelector(".petal-layer")) return;

    const layer = document.createElement("div");
    layer.className = "petal-layer";

    document.body.appendChild(layer);

    const symbols = ["✿", "❀", "✧", "❁"];

    for (let i = 0; i < 18; i++) {
        const petal = document.createElement("span");

        petal.className = "petal";
        petal.textContent =
            symbols[Math.floor(Math.random() * symbols.length)];

        petal.style.left = Math.random() * 100 + "%";
        petal.style.fontSize = (12 + Math.random() * 14) + "px";
        petal.style.animationDuration = (9 + Math.random() * 12) + "s";
        petal.style.animationDelay = (-Math.random() * 20) + "s";

        layer.appendChild(petal);
    }
}

createPetals();
