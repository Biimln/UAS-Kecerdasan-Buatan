// DATA PERTANYAAN KONSULTASI
// Pertanyaan diambil dari basis pengetahuan (data.js) agar tidak ada data ganda
const questions = symptoms;


// VARIABEL KONSULTASI
let currentQuestion = 0;
let answers = {};


// MENGGANTI HALAMAN
function showPage(page) {

    const pages = {
        home: document.getElementById("homePage"),
        consult: document.getElementById("consultPage"),
        result: document.getElementById("resultPage")
    };

    Object.keys(pages).forEach(key => {
        pages[key].classList.add("hidden");
    });

    pages[page].classList.remove("hidden");

    document.getElementById("homeLink")
        .classList.toggle("active", page === "home");

    document.getElementById("consultLink")
        .classList.toggle("active", page === "consult");

    window.scrollTo(0, 0);
}


// MEMULAI KONSULTASI
function startConsultation() {

    currentQuestion = 0;
    answers = {};

    showPage("consult");
    displayQuestion();
}


// MENAMPILKAN PERTANYAAN
function displayQuestion() {

    const question = questions[currentQuestion];

    document.getElementById("questionNumber").textContent =
        `PERTANYAAN ${currentQuestion + 1} DARI ${questions.length}`;

    document.getElementById("questionText").textContent =
        question.question;

    document.getElementById("questionDescription").textContent =
        question.hint;

    // Menghitung progress
    const progress =
        ((currentQuestion + 1) / questions.length) * 100;

    document.getElementById("progressBar").style.width =
        progress + "%";

    document.getElementById("progressText").textContent =
        Math.round(progress) + "%";

    // Menghitung jumlah pertanyaan yang sudah dijawab
    const totalAnswered = Object.keys(answers).length;

    document.getElementById("answeredText").textContent =
        `${totalAnswered} / ${questions.length} dijawab`;

    // Mengatur tombol jawaban
    const yesButton = document.getElementById("yesButton");
    const noButton = document.getElementById("noButton");

    yesButton.classList.remove("selected");
    noButton.classList.remove("selected");

    if (answers[question.code] === "Ya") {
        yesButton.classList.add("selected");
    }

    if (answers[question.code] === "Tidak") {
        noButton.classList.add("selected");
    }

    // Mengatur tombol kembali
    document.getElementById("backButton").disabled =
        currentQuestion === 0;

    // Mengatur tombol selanjutnya
    const nextButton = document.getElementById("nextButton");

    nextButton.disabled = !answers[question.code];

    if (currentQuestion === questions.length - 1) {
        nextButton.textContent = "Selesai →";
    } else {
        nextButton.textContent = "Selanjutnya →";
    }
}


// MENYIMPAN JAWABAN
function answerQuestion(answer) {

    const question = questions[currentQuestion];

    answers[question.code] = answer;

    displayQuestion();
}


// PINDAH KE PERTANYAAN SELANJUTNYA
function nextQuestion() {

    const question = questions[currentQuestion];

    if (!answers[question.code]) {
        return;
    }

    if (currentQuestion < questions.length - 1) {

        currentQuestion++;
        displayQuestion();

    } else {

        finishConsultation();

    }
}


// KEMBALI KE PERTANYAAN SEBELUMNYA
function previousQuestion() {

    if (currentQuestion > 0) {

        currentQuestion--;
        displayQuestion();

    }
}


// MENYELESAIKAN KONSULTASI
function finishConsultation() {
    const selectedSymptoms = questions
        .filter(question => answers[question.code] === "Ya")
        .map(question => question.code);

    // Proses Forward Chaining
    const result = forwardChaining(selectedSymptoms);

    // Proses Certainty Factor
    const cfResults = calculateCertaintyFactor(
        result.activeRules
    );

    // Tampilkan hasil diagnosis dan nilai CF
    displayResult(result, cfResults);
    displayInferenceSteps(result.trace);

    showPage("result");
}


// MENAMPILKAN HASIL DIAGNOSIS
function displayResult(result, cfResults) {
    const diagnosisList = document.getElementById("diagnosisList");
    const selectedSymptoms = document.getElementById("selectedSymptoms");
    const activeRules = document.getElementById("activeRules");

    // Menampilkan hasil diagnosis
    if (cfResults.length > 0) {
        diagnosisList.innerHTML = cfResults.map(item => {
            const info = getDamageInfo(item.code);
            const percentage = Math.round(item.cf * 100);

            return `
                <div class="diagnosis-item">
                    <strong>${item.code} - ${item.name}</strong>
                    <p>${info.description}</p>

                    <div class="cf-info">
                        <div class="cf-label">
                            <span>Tingkat keyakinan sistem</span>
                            <b>${percentage}%</b>
                        </div>

                        <div class="cf-bar">
                            <div class="cf-fill"
                                 style="width: ${percentage}%"></div>
                        </div>
                    </div>

                    <p>Solusi: ${info.solution}</p>
                    <p>Aturan: ${item.rules.join(", ")}</p>
                    <div class="cf-steps">
                        <b>Perhitungan CF:</b>
                        ${formatCFSteps(item.steps)}
                    </div>
                </div>
            `;
        }).join("");
    } else {
        diagnosisList.innerHTML = `
            <div class="no-result">
                Belum ditemukan kerusakan yang sesuai dengan gejala.
                Silakan konsultasikan lebih lanjut dengan teknisi.
            </div>
        `;
    }

    // Menampilkan gejala yang dipilih
    if (result.facts.length > 0) {
        selectedSymptoms.innerHTML = result.facts.map(code => `
            <span class="result-tag">${code} - ${getSymptomName(code)}</span>
        `).join("");
    } else {
        selectedSymptoms.innerHTML = `
            <p class="no-result">Tidak ada gejala yang dipilih.</p>
        `;
    }

    // Menampilkan aturan yang aktif
    if (result.activeRules.length > 0) {
        activeRules.innerHTML = result.activeRules.map(rule => `
            <div class="diagnosis-item">
                <strong>${rule.code}</strong>
                <p>Gejala: ${rule.symptoms.join(", ")}</p>
                <p>Kesimpulan: ${getDamageName(rule.damage)}</p>
                <p>Nilai CF aturan: ${rule.cf}</p>
            </div>
        `).join("");
    } else {
        activeRules.innerHTML = `
            <p class="no-result">Tidak ada aturan yang terpenuhi.</p>
        `;
    }
}


// MEMFORMAT LANGKAH PERHITUNGAN CF
function formatCFSteps(steps) {

    return steps.map((step, index) => {

        // Aturan pertama: CF langsung dari nilai aturan
        if (index === 0) {
            return `<p>${step.rule}: CF = ${step.cf.toFixed(2)}</p>`;
        }

        // Aturan berikutnya: kombinasi dengan CF sebelumnya
        return `<p>${step.rule}: CF gabungan =
            ${step.previousCF.toFixed(3)} + ${step.cf.toFixed(2)} ×
            (1 − ${step.previousCF.toFixed(3)}) =
            <b>${step.combinedCF.toFixed(3)}</b></p>`;

    }).join("");
}


// MENAMPILKAN JEJAK PEMERIKSAAN SELURUH ATURAN
function displayInferenceSteps(trace) {

    document.getElementById("inferenceSteps").innerHTML =
        trace.map((step, index) => `
            <div class="trace-row ${step.matched ? "trace-ok" : ""}">
                <span class="trace-no">${index + 1}</span>
                <span class="trace-rule">${step.rule}</span>
                <span class="trace-text">
                    JIKA ${step.symptoms.join(" DAN ")}
                    →
                    ${step.matched
                        ? "terpenuhi, aturan AKTIF"
                        : "tidak terpenuhi (gejala " +
                          step.missing.join(", ") + " tidak dipilih)"}
                </span>
            </div>
        `).join("");
}
