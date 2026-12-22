// Search that ignores case and accents, takes words in any order, and can forgive typos.
// Close matches (typos) are meant for when an exact search finds nothing: see filter().
(function () {
    "use strict";

    const MAX_WORDS = 6;          // a longer search is cut here, so a pasted paragraph stays quick
    const MAX_WORD_LENGTH = 30;
    const MIN_INSIDE = 3;         // shorter than this, a fragment only counts at the start of a word
    const EXACT = 4;
    const START = 3;
    const INSIDE = 2;
    const CLOSE = 1;
    const FIRST_FIELD_BONUS = 0.5;

    // lower case, no accents, letters and digits only (Hindi and Kannada letters are kept)
    const normalize = text => String(text).normalize("NFKD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
        .replace(/[^a-z0-9\u0900-\u097f\u0c80-\u0cff]+/g, " ").trim();

    const wordsOf = text => normalize(text).split(" ").filter(Boolean);

    // letters that may be wrong: none in short words, so "lob" never turns into "lab"
    const allowedTypos = word => (word.length >= 9 ? 2 : word.length >= 5 ? 1 : 0);

    // edits between a and b (a missing, extra, wrong or swapped letter is one edit), giving up past limit
    function distance(a, b, limit) {
        if (Math.abs(a.length - b.length) > limit) return limit + 1;
        let beforeLast = [];
        let last = Array.from({ length: b.length + 1 }, (_, j) => j);
        for (let i = 1; i <= a.length; i++) {
            const row = [i];
            for (let j = 1; j <= b.length; j++) {
                const same = a[i - 1] === b[j - 1] ? 0 : 1;
                row[j] = Math.min(last[j] + 1, row[j - 1] + 1, last[j - 1] + same);
                if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) {
                    row[j] = Math.min(row[j], beforeLast[j - 2] + 1);
                }
            }
            if (Math.min(...row) > limit) return limit + 1;
            beforeLast = last;
            last = row;
        }
        return last[b.length];
    }

    function matchWord(token, word, fuzzy, alone) {
        if (word === token) return EXACT;
        // beside other words, one letter is a whole word ("sample c"), not the start of any word
        if (token.length === 1 && !alone) return 0;
        if (word.startsWith(token)) return START;
        if (token.length >= MIN_INSIDE && word.includes(token)) return INSIDE;
        const typos = allowedTypos(token);
        return fuzzy && typos && distance(word, token, typos) <= typos ? CLOSE : 0;
    }

    // 0 means no match; every word of the query has to match something
    function score(query, fields, options) {
        const fuzzy = Boolean(options && options.fuzzy);
        const tokens = wordsOf(query).slice(0, MAX_WORDS).map(word => word.slice(0, MAX_WORD_LENGTH));
        if (!tokens.length) return 0;
        const fieldWords = fields.filter(field => field !== undefined && field !== null).map(wordsOf);
        let total = 0;
        for (const token of tokens) {
            let best = 0;
            fieldWords.forEach((words, index) => words.forEach(word => {
                const found = matchWord(token, word, fuzzy, tokens.length === 1);
                if (found) best = Math.max(best, found + (index === 0 ? FIRST_FIELD_BONUS : 0));
            }));
            if (!best) return 0;
            total += best;
        }
        return total;
    }

    // best matches first; equal scores keep their original order
    function rank(query, items, fieldsOf, options) {
        return items
            .map((item, index) => ({ item, index, points: score(query, fieldsOf(item), options) }))
            .filter(entry => entry.points > 0)
            .sort((a, b) => b.points - a.points || a.index - b.index)
            .map(entry => entry.item);
    }

    // exact matches, or, only if there are none, close matches. A blank query keeps everything.
    function filter(query, items, fieldsOf) {
        if (!normalize(query)) return items;
        const exact = rank(query, items, fieldsOf);
        return exact.length ? exact : rank(query, items, fieldsOf, { fuzzy: true });
    }

    const api = { normalize, score, rank, filter };
    if (typeof module !== "undefined") module.exports = api;
    else window.CampusSearch = api;
})();
