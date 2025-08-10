(function () {
  'use strict';

  /** Utility **/
  function $(selector) { return document.querySelector(selector); }
  function createElement(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (typeof text === 'string') el.textContent = text;
    return el;
  }

  /** State **/
  const quizData = (window && window.QUIZ_DATA) || {};
  const questions = Array.isArray(quizData.questions) ? quizData.questions : [];
  const successRedirectUrl = quizData.successRedirectUrl || '';
  const allCorrectRedirectDelayMs = Number(quizData.allCorrectRedirectDelayMs || 1500);

  let currentQuestionIndex = 0;
  let userSelectedChoiceIndexByQuestion = new Array(questions.length).fill(null);

  /** Elements **/
  const progressEl = $('#progress');
  const startScreen = $('#screen-start');
  const quizScreen = $('#screen-quiz');
  const resultScreen = $('#screen-result');
  const startBtn = $('#startBtn');
  const prevBtn = $('#prevBtn');
  const nextBtn = $('#nextBtn');
  const retryBtn = $('#retryBtn');
  const questionTextEl = $('#questionText');
  const choicesEl = $('#choices');
  const resultSummaryEl = $('#resultSummary');
  const reviewListEl = $('#reviewList');

  /** Guards **/
  if (!questions.length) {
    document.body.innerHTML = '<main class="container"><section class="card"><h2>設定エラー</h2><p>問題データが見つかりません。<br>\n<code>data/quizData.js</code> をご確認ください。</p></section></main>';
    return;
  }

  /** Renderers **/
  function updateProgress() {
    progressEl.textContent = `問 ${currentQuestionIndex + 1} / ${questions.length}`;
  }

  function renderQuestion() {
    const question = questions[currentQuestionIndex];
    questionTextEl.textContent = question.text;

    // choices
    choicesEl.innerHTML = '';
    const selectedIndex = userSelectedChoiceIndexByQuestion[currentQuestionIndex];
    question.choices.forEach((choiceText, choiceIndex) => {
      const li = createElement('li');
      const label = createElement('label', 'choice');
      label.setAttribute('role', 'button');
      label.setAttribute('tabindex', '0');

      const badge = createElement('span', 'badge', String.fromCharCode(65 + choiceIndex));
      const textSpan = createElement('span', 'choice-text', choiceText);

      if (selectedIndex === choiceIndex) label.classList.add('selected');

      label.addEventListener('click', () => selectChoice(choiceIndex));
      label.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectChoice(choiceIndex);
        }
      });

      label.appendChild(badge);
      label.appendChild(textSpan);
      li.appendChild(label);
      choicesEl.appendChild(li);
    });

    // nav
    prevBtn.disabled = currentQuestionIndex === 0;
    nextBtn.disabled = selectedIndex == null;
    nextBtn.textContent = (currentQuestionIndex === questions.length - 1) ? '結果を見る' : 'つぎへ';
  }

  function selectChoice(choiceIndex) {
    userSelectedChoiceIndexByQuestion[currentQuestionIndex] = choiceIndex;
    // refresh choice selected state
    Array.from(choicesEl.querySelectorAll('.choice')).forEach((node, idx) => {
      node.classList.toggle('selected', idx === choiceIndex);
    });
    nextBtn.disabled = false;
  }

  function showStartScreen() {
    startScreen.classList.remove('hidden');
    quizScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    progressEl.textContent = '';
  }

  function showQuizScreen() {
    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    quizScreen.classList.remove('hidden');
    updateProgress();
    renderQuestion();
  }

  function showResultScreen() {
    startScreen.classList.add('hidden');
    quizScreen.classList.add('hidden');
    resultScreen.classList.remove('hidden');

    const { correctCount, reviewItems } = grade();
    resultSummaryEl.textContent = `あなたの正解数は ${correctCount} / ${questions.length} 問でした。`;

    // build review list
    reviewListEl.innerHTML = '';
    reviewItems.forEach((item, idx) => {
      const li = createElement('li', 'review-item');
      const head = createElement('div', 'review-head');
      const qLabel = createElement('strong', '', `問${idx + 1}: ${questions[idx].text}`);
      const verdict = createElement('span', item.isCorrect ? 'correct' : 'wrong', item.isCorrect ? '正解' : '不正解');
      head.appendChild(qLabel);
      head.appendChild(createElement('span', '', '　'));
      head.appendChild(verdict);

      const your = createElement('div', '', `あなたの回答: ${item.yourAnswerText != null ? item.yourAnswerText : '未回答'}`);
      const corr = createElement('div', '', `正解: ${item.correctAnswerText}`);
      li.appendChild(head);
      li.appendChild(your);
      li.appendChild(corr);
      reviewListEl.appendChild(li);
    });

    if (correctCount === questions.length && successRedirectUrl) {
      // small notice
      const info = createElement('p', '', '全問正解！ご褒美ページへ移動します…');
      resultScreen.insertBefore(info, resultScreen.querySelector('.nav-row'));
      setTimeout(() => {
        window.location.href = successRedirectUrl;
      }, allCorrectRedirectDelayMs);
    }
  }


  function grade() {
    let correctCount = 0;
    const reviewItems = questions.map((q, idx) => {
      const yourIdx = userSelectedChoiceIndexByQuestion[idx];
      const isCorrect = yourIdx === q.correctIndex;
      if (isCorrect) correctCount += 1;
      return {
        isCorrect,
        yourAnswerText: (yourIdx != null ? q.choices[yourIdx] : null),
        correctAnswerText: q.choices[q.correctIndex]
      };
    });
    return { correctCount, reviewItems };
  }

  function resetQuiz() {
    currentQuestionIndex = 0;
    userSelectedChoiceIndexByQuestion = new Array(questions.length).fill(null);
    showStartScreen();
  }

  /** Event handlers **/
  startBtn.addEventListener('click', showQuizScreen);
  prevBtn.addEventListener('click', () => {
    if (currentQuestionIndex > 0) {
      currentQuestionIndex -= 1;
      updateProgress();
      renderQuestion();
    }
  });
  nextBtn.addEventListener('click', () => {
    const isLast = currentQuestionIndex === questions.length - 1;
    if (!isLast) {
      currentQuestionIndex += 1;
      updateProgress();
      renderQuestion();
      return;
    }
    showResultScreen();
  });
  retryBtn.addEventListener('click', resetQuiz);

  // （編集UIや保存機能は削除）

  // start screen initially
  showStartScreen();
})();

