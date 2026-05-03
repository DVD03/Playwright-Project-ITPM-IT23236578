const { test, expect } = require('@playwright/test');
const fs = require('fs');

test('Translate Singlish to Sinhala', async ({ page }) => {
    const testCases = [
        "moko wenne??", "khmda sapa?", "danma enna!", "eka karanna epaa", "Suba dawasak wewa bro!",
        "Good Morning mcn", "puluwannam help ekak denna", "mata eka kiyala dennako", "ok, mama ennam", "na na, eka epa",
        "podi podi dewal", "kaala kaala epa wela", "ayyo.... mktda?", "ko? (nane)", "shapa shaneepada?",
        "api yanawaa", "mage phone eka", "bike eka gawa", "I am feeling happy ada", "see you later machan",
        "wifi nane", "router eka off", "FB eke danna", "Insta balanna", "ASAP ewanna",
        "OT thiyenawa", "uni yanna ona", "gym yanawada?", "Kandy walata emuda?", "Galle face gawa",
        "Dilum katha kara", "Amma kiwwa", "api 4 denek", "100k danna", "Rs. 500k",
        "50$ kiyada?", "rata 11:30 ta", "heta 9am wenakota", "2026-05-05 deadline", "August 15 wenida",
        "bara 50kg wage", "usa 5ft thiyenawa", "ado machan!", "patta siraa", "link: google.com",
        "email: test@mail.com", "kiyanna 🔥🔥", "balamu 🙄", "mge wde iwarai", "uba mara dial ekak","mehaatta hodhatama wahinawa adha",
        "eya thiyenna denawa kenekuta",
        "eya anith ayata harida denna næ",
        "eya hari dosa behetu weyi",
        "eya ayata minissu wisthara karanawa",
        "eya hithanne kisima deyak næ",
        "mama adha ohuwa maranawaa",
        "eya balayen nedda danne",
        "eya samahara welaata durathai",
        "oya mathekara widihata durala na",
        "eya lazy widihata weda karanawa"
    ];

    const results = [];

    for (const word of testCases) {
        console.log(`Translating: ${word}`);

        let sinhalaText = "";
        let attempts = 0;
        const maxAttempts = 3;

        while (attempts < maxAttempts && !sinhalaText) {
            attempts++;
            if (attempts > 1) console.log(`  Retry attempt ${attempts} for "${word}"...`);

            try {
                await page.goto('https://www.pixelssuite.com/chat-translator', { waitUntil: 'load', timeout: 60000 });

                const inputSelector = "textarea[placeholder='Type your English text here…']";
                const outputSelector = "textarea[placeholder='Transliterated Sinhala will appear here…']";

                await page.fill(inputSelector, word);
                await page.click("button:has-text('Transliterate')");

                await page.waitForFunction(
                    selector => {
                        const el = document.querySelector(selector);
                        return el && el.value.trim().length > 0;
                    },
                    outputSelector,
                    { timeout: 120000 }
                );

                sinhalaText = await page.inputValue(outputSelector);
            } catch (e) {
                console.log(`  Attempt ${attempts} failed for "${word}": ${e.message}`);
            }
        }

        if (!sinhalaText) {
            console.log(`Error: Could not translate "${word}" after ${maxAttempts} attempts.`);
        } else {
            console.log(`Result: ${sinhalaText}`);
        }
        
        results.push({ Singlish: word, Sinhala: sinhalaText });
    }

    const csvContent = 'Singlish,Sinhala\n' + results.map(r => `"${r.Singlish}","${r.Sinhala}"`).join('\n');
    fs.writeFileSync('translation_results.csv', csvContent);

    console.log('All words checked! Results saved to translation_results.csv');
});
