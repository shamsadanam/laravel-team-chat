// Shared interactive components for lessons. Include with <script src="../assets/quiz.js" defer>.
//
// Quiz:     <div class="quiz" data-answer="2"> .q, ol.opts > li > button.opt, p.why[hidden] </div>
//           data-answer is the 0-based index of the right option. Wrong picks stay marked so the
//           learner has to keep retrieving; only the first click counts toward the score.
// Bug hunt: <div class="hunt"> label > input[data-bug="1|0"] + span + span.note ... button.btn </div>
// Tasks:    <ul class="tasks" data-key="lesson-id"> li > input + span.label </ul>

(function () {
    const quizzes = [...document.querySelectorAll('.quiz')];
    let firstTryRight = 0;
    let answered = 0;

    function renderScore() {
        const el = document.querySelector('.quiz-score');
        if (el) {
            el.textContent = `${firstTryRight} of ${quizzes.length} right on the first try` +
                (answered < quizzes.length ? ` (${quizzes.length - answered} left)` : '.');
        }
    }

    quizzes.forEach((quiz, qi) => {
        const answer = Number(quiz.dataset.answer);
        const buttons = [...quiz.querySelectorAll('button.opt')];
        const why = quiz.querySelector('.why');
        let tried = false;
        const n = quiz.querySelector('.q .n');
        if (n) n.textContent = `Question ${qi + 1} of ${quizzes.length}`;

        buttons.forEach((button, i) => {
            button.addEventListener('click', () => {
                if (i === answer) {
                    button.classList.add('right');
                    buttons.forEach((b) => (b.disabled = true));
                    if (why) why.hidden = false;
                    if (!tried) firstTryRight++;
                    answered++;
                    renderScore();
                } else {
                    button.classList.add('wrong');
                    button.disabled = true;
                }
                tried = true;
            });
        });
    });
    renderScore();

    document.querySelectorAll('.hunt').forEach((hunt) => {
        const button = hunt.querySelector('.btn');
        const result = hunt.querySelector('.result');
        button?.addEventListener('click', () => {
            let correct = 0;
            const labels = [...hunt.querySelectorAll('label')];
            labels.forEach((label) => {
                const input = label.querySelector('input');
                const isBug = input.dataset.bug === '1';
                const ok = input.checked === isBug;
                label.classList.toggle('right', ok);
                label.classList.toggle('wrong', !ok);
                if (ok) correct++;
            });
            hunt.classList.add('graded');
            if (result) result.textContent = `${correct} of ${labels.length} judged correctly.`;
        });
    });

    // Storage can throw (private mode, blocked site data); progress is a convenience, so fail quietly.
    function load(key) {
        try { return JSON.parse(localStorage.getItem(key) || '[]'); } catch { return []; }
    }
    function save(key, value) {
        try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* ignore */ }
    }

    document.querySelectorAll('.tasks').forEach((list) => {
        const key = `teach:${list.dataset.key}`;
        const done = new Set(load(key));
        [...list.querySelectorAll(':scope > li')].forEach((li, i) => {
            const input = li.querySelector('input');
            input.checked = done.has(i);
            li.classList.toggle('done', input.checked);
            input.addEventListener('change', () => {
                input.checked ? done.add(i) : done.delete(i);
                li.classList.toggle('done', input.checked);
                save(key, [...done]);
            });
        });
    });
})();
