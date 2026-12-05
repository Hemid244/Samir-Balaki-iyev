     const wordsList = [
            {
                word: "Resilient",
                phonetic: "/rɪˈzɪl.jənt/",
                pos: "(adjective)",
                az: "Dözümlü, çətinliklərə tez uyğunlaşan",
                def: "Able to withstand or recover quickly from difficult conditions.",
                example: "\"She is a resilient student who never gives up when learning a new language.\""
            },
            {
                word: "Fluency",
                phonetic: "/ˈfluː.ən.si/",
                pos: "(noun)",
                az: "Səlis danışıq qabiliyyəti, axıcılıq",
                def: "The ability to speak or write a foreign language easily and accurately.",
                example: "\"Regular speaking practice is the fastest way to achieve fluency in English.\""
            },
            {
                word: "Consistent",
                phonetic: "/kənˈsɪs.tənt/",
                pos: "(adjective)",
                az: "Davamlı, ardıcıl, sabit",
                def: "Acting or done in the same way over time, especially so as to be fair or accurate.",
                example: "\"Studying for 20 minutes every day is more effective than one long session a week.\""
            },
            {
                word: "Breakthrough",
                phonetic: "/ˈbreɪk.θruː/",
                pos: "(noun)",
                az: "Böyük irəliləyiş, dönüş nöqtəsi",
                def: "A sudden, dramatic, and important discovery or development.",
                example: "\"Watching movies without subtitles was a major breakthrough for him.\""
            },
            {
                word: "Articulate",
                phonetic: "/ɑːˈtɪk.jə.lət/",
                pos: "(adjective)",
                az: "Fikrini aydın və səlis ifadə edən",
                def: "Having or showing the ability to speak fluently and coherently.",
                example: "\"She gave an articulate presentation during the IELTS speaking exam.\""
            },
            {
                word: "Diligent",
                phonetic: "/ˈdɪl.ɪ.dʒənt/",
                pos: "(adjective)",
                az: "Çalışqan, zəhmətkeş, diqqətli",
                def: "Having or showing care and conscientiousness in one's work or duties.",
                example: "\"Diligent students always review their vocabulary notes before class.\""
            }
        ];

        let currentWordIndex = 0;
        const nextWordBtn = document.getElementById("next-word-btn");

        nextWordBtn.addEventListener("click", () => {
            currentWordIndex = (currentWordIndex + 1) % wordsList.length;
            const item = wordsList[currentWordIndex];

            document.getElementById("word-counter").textContent = `Söz ${currentWordIndex + 1} / ${wordsList.length}`;
            document.getElementById("wotd-word").textContent = item.word;
            document.getElementById("wotd-phonetic").textContent = item.phonetic;
            document.getElementById("wotd-pos").textContent = item.pos;
            document.getElementById("wotd-az").textContent = item.az;
            document.getElementById("wotd-def").textContent = item.def;
            document.getElementById("wotd-example").textContent = item.example;
        });

        // ==========================================
        // 2. MİNİ SƏVİYYƏ TESTİ (5 SUALLIQ CEFR QUIZ)
        // ==========================================
        const quizQuestions = [
            {
                question: "1. She _____ to London twice this year.",
                options: ["has been", "have been", "was go", "is going"],
                answer: 0
            },
            {
                question: "2. If I _____ more free time, I would learn another language.",
                options: ["have", "had", "will have", "am having"],
                answer: 1
            },
            {
                question: "3. Which word is closest in meaning to 'inevitable'?",
                options: ["Avoidable", "Unavoidable", "Uncertain", "Temporary"],
                answer: 1
            },
            {
                question: "4. By the time we arrived at the station, the train _____.",
                options: ["already left", "has already left", "had already left", "was already leave"],
                answer: 2
            },
            {
                question: "5. Hardly _____ entered the room when the phone started ringing.",
                options: ["he had", "had he", "he has", "did he"],
                answer: 1
            }
        ];

        let currentQuestion = 0;
        let userScore = 0;
        let selectedOptionIndex = null;

        const quizBox = document.getElementById("quiz-box");
        const quizResult = document.getElementById("quiz-result");
        const quizQuestionEl = document.getElementById("quiz-question");
        const quizOptionsEl = document.getElementById("quiz-options");
        const quizProgressEl = document.getElementById("quiz-progress");
        const quizNextBtn = document.getElementById("quiz-next-btn");

        function renderQuestion() {
            selectedOptionIndex = null;
            quizNextBtn.disabled = true;

            const q = quizQuestions[currentQuestion];
            quizProgressEl.textContent = `Sual ${currentQuestion + 1} / ${quizQuestions.length}`;
            quizQuestionEl.textContent = q.question;
            quizNextBtn.innerHTML = currentQuestion === quizQuestions.length - 1
                ? 'Nəticəni Göstər <i class="bi bi-check2-circle ms-1"></i>'
                : 'Növbəti Sual <i class="bi bi-arrow-right ms-1"></i>';

            quizOptionsEl.innerHTML = "";
            q.options.forEach((opt, idx) => {
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = "quiz-option";
                btn.textContent = opt;
                btn.addEventListener("click", () => {
                    document.querySelectorAll(".quiz-option").forEach(el => el.classList.remove("selected"));
                    btn.classList.add("selected");
                    selectedOptionIndex = idx;
                    quizNextBtn.disabled = false;
                });
                quizOptionsEl.appendChild(btn);
            });
        }

        quizNextBtn.addEventListener("click", () => {
            if (selectedOptionIndex === null) return;

            if (selectedOptionIndex === quizQuestions[currentQuestion].answer) {
                userScore++;
            }

            currentQuestion++;
            if (currentQuestion < quizQuestions.length) {
                renderQuestion();
            } else {
                showQuizResult();
            }
        });

        function showQuizResult() {
            quizBox.classList.add("d-none");
            quizResult.classList.remove("d-none");

            let cefr = "A1 - A2 (Beginner / Elementary)";
            let feedback = "Gündəlik sadə ifadələri anlayırsınız. Baza qrammatikanı möhkəmləndirərək danışıq praktikasını artırmaq sizin üçün çox faydalı olacaq.";

            if (userScore === 3) {
                cefr = "B1 (Intermediate)";
                feedback = "Orta səviyyədə baza bilikləriniz var! Daha mürəkkəb zaman formaları və sərbəst danışıq klubları ilə səviyyənizi B2-yə qaldıra bilərsiniz.";
            } else if (userScore >= 4) {
                cefr = "B2 - C1 (Upper-Intermediate / Advanced)";
                feedback = "Əla nəticə! Mürəkkəb qrammatik strukturları və akademik lüğəti yaxşı mənimsəmisiniz. IELTS və ya akademik danışıq proqramları üçün tam hazırsınız.";
            }

            document.getElementById("result-cefr").textContent = cefr;
            document.getElementById("result-score").textContent = `${quizQuestions.length} sualdan ${userScore} düzgün cavab`;
            document.getElementById("result-feedback").textContent = feedback;

            // Nəticəni avtomatik əlaqə formundakı səviyyə xanasına yazır
            document.getElementById("studentLevel").value = cefr;
        }

        document.getElementById("quiz-restart-btn").addEventListener("click", () => {
            currentQuestion = 0;
            userScore = 0;
            quizResult.classList.add("d-none");
            quizBox.classList.remove("d-none");
            renderQuestion();
        });

        // İlk sualı yüklə
        renderQuestion();

        // ==========================================
        // 3. DƏRS SEÇİMİ VƏ WHATSAPP QEYDİYYAT FORMU
        // ==========================================
        document.querySelectorAll(".select-course-btn").forEach(btn => {
            btn.addEventListener("click", () => {
                const chosenCourse = btn.getAttribute("data-course");
                document.getElementById("courseSelect").value = chosenCourse;
            });
        });

        const bookingForm = document.getElementById("booking-form");
        bookingForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const nameInput = document.getElementById("studentName");
            const courseInput = document.getElementById("courseSelect");
            const levelInput = document.getElementById("studentLevel");
            const noteInput = document.getElementById("studentNote");
            const feedbackEl = document.getElementById("form-feedback");

            if (!nameInput.value.trim()) {
                nameInput.classList.add("is-invalid");
                return;
            }
            nameInput.classList.remove("is-invalid");

    
            const teacherPhone = "994996064988";

            const messageText =
                `Salam Samir müəllim! Saytınızdan müraciət edirəm.%0A` +
                `• Ad Soyad: ${encodeURIComponent(nameInput.value.trim())}%0A` +
                `• Proqram: ${encodeURIComponent(courseInput.value)}%0A` +
                `• Səviyyə: ${encodeURIComponent(levelInput.value.trim() || "Qeyd edilməyib")}%0A` +
                `• Qeyd: ${encodeURIComponent(noteInput.value.trim() || "Yoxdur")}`;

            const whatsappUrl = `https://wa.me/${teacherPhone}?text=${messageText}`;

            feedbackEl.innerHTML = `<i class="bi bi-check-circle-fill me-1"></i> Müraciətiniz hazırdır! WhatsApp pəncərəsi açılır...`;
            feedbackEl.classList.remove("d-none");

            window.open(whatsappUrl, "_blank", "noopener");
        });