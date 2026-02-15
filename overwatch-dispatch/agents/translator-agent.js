/**
 * Translates Thai keywords to 4 other languages (English, Japanese, Chinese, French).
 * @param {string} text - The input Thai text.
 * @returns {Object} - Object containing translations in 5 languages.
 */
function translate(text) {
    if (!text) return { TH: text };

    const dictionary = {
        'ไฟไหม้': { EN: 'Fire', JP: '火災', CN: '火灾', FR: 'Incendie' },
        'ระเบิด': { EN: 'Explosion', JP: '爆発', CN: '爆炸', FR: 'Explosion' },
        'ชน': { EN: 'Crash', JP: '衝突', CN: '碰撞', FR: 'Collision' },
        'ตาย': { EN: 'Fatality', JP: '死亡', CN: '死亡', FR: 'Fatalité' },
        'รถติด': { EN: 'Traffic Jam', JP: '交通渋滞', CN: '交通堵塞', FR: 'Embouteillage' },
        'น้ำท่วม': { EN: 'Flood', JP: '洪水', CN: '洪水', FR: 'Inondation' },
        'ด่วน': { EN: 'Urgent', JP: '緊急', CN: '紧急', FR: 'Urgent' },
        'สนับสนุน': { EN: 'Support', JP: 'サポート', CN: '支援', FR: 'Soutien' }
    };

    let results = {
        TH: text,
        EN: text,
        JP: text,
        CN: text,
        FR: text
    };

    // Replace keywords for each language
    for (const [thai, translations] of Object.entries(dictionary)) {
        const regex = new RegExp(thai, 'g');
        results.EN = results.EN.replace(regex, translations.EN);
        results.JP = results.JP.replace(regex, translations.JP);
        results.CN = results.CN.replace(regex, translations.CN);
        results.FR = results.FR.replace(regex, translations.FR);
    }

    return results;
}

/**
 * Formats translations into a single multi-line string.
 */
function formatMultiLang(translations) {
    return [
        `🇹🇭 ${translations.TH}`,
        `🇺🇸 ${translations.EN}`,
        `🇯🇵 ${translations.JP}`,
        `🇨🇳 ${translations.CN}`,
        `🇫🇷 ${translations.FR}`
    ].join('\n');
}

module.exports = { translate, formatMultiLang };
