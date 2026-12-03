function calculateCertaintyFactor(activeRules) {
    const cfResults = [];

    activeRules.forEach(rule => {
        let result = cfResults.find(item =>
            item.code === rule.damage
        );

        if (!result) {
            result = {
                code: rule.damage,
                name: getDamageName(rule.damage),
                cf: rule.cf,
                rules: [rule.code],
                steps: []
            };

            result.steps.push({
                rule: rule.code,
                cf: rule.cf
            });

            cfResults.push(result);
        } else {
            const oldCF = result.cf;
            const newCF = rule.cf;

            // Rumus kombinasi Certainty Factor
            result.cf = oldCF + newCF * (1 - oldCF);

            result.rules.push(rule.code);
            result.steps.push({
                rule: rule.code,
                cf: newCF,
                previousCF: oldCF,
                combinedCF: result.cf
            });
        }
    });

    // Urutkan dari tingkat keyakinan tertinggi
    cfResults.sort((a, b) => b.cf - a.cf);

    return cfResults;
}
