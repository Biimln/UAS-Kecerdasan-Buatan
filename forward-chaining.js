/*METODE FORWARD CHAINING*/
function forwardChaining(selectedSymptoms) {

    // Menyimpan aturan yang berhasil aktif
    const activeRules = [];

    // Menyimpan hasil diagnosis
    const conclusions = [];

    // Menyimpan jejak pemeriksaan setiap aturan (langkah inferensi)
    const trace = [];


    // Memeriksa seluruh aturan
    rules.forEach(rule => {

        // Memeriksa apakah semua gejala
        // dalam aturan terdapat pada fakta pengguna
        const isMatched = rule.symptoms.every(symptom =>
            selectedSymptoms.includes(symptom)
        );


        // Mencatat langkah inferensi untuk ditampilkan ke pengguna
        trace.push({
            rule: rule.code,
            symptoms: rule.symptoms,
            missing: rule.symptoms.filter(symptom =>
                !selectedSymptoms.includes(symptom)
            ),
            matched: isMatched
        });

        // Jika semua gejala cocok
        if (isMatched) {

            activeRules.push(rule);

            // Memeriksa apakah kesimpulan
            // sudah pernah ditemukan
            const existingConclusion = conclusions.find(item =>
                item.code === rule.damage
            );

            // Jika belum ada, tambahkan kesimpulan
            if (!existingConclusion) {

                conclusions.push({
                    code: rule.damage,
                    name: getDamageName(rule.damage),
                    rules: [rule.code]
                });

            } else {

                // Jika sudah ada, tambahkan aturan
                // yang menghasilkan kesimpulan sama
                existingConclusion.rules.push(rule.code);

            }

        }

    });


    // Mengembalikan hasil penalaran
    return {
        facts: selectedSymptoms,
        activeRules: activeRules,
        conclusions: conclusions,
        trace: trace
    };

}
