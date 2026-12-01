const paths = {
 book:'M12 6v15M3 5c3-2 6-2 9 1 3-3 6-3 9-1v14c-3-2-6-2-9 2-3-4-6-4-9-2z',
 home:'m3 10 9-7 9 7v10h-6v-6H9v6H3z',
 clipboard:'M9 5H5v16h14V5h-4M9 3h6v4H9zM8 12h8m-8 4h6',
 flask:'M9 3h6m-5 0v7L4 19q-1 2 2 2h12q3 0 2-2l-6-9V3M7 15h10',
 star:'m12 2 3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z',
 layers:'m12 3 9 5-9 5-9-5zm-9 9 9 5 9-5m-18 4 9 5 9-5',
 pen:'m14 5 5 5M4 20l1-5L16 4q2-2 4 0t0 4L9 19z',
 feather:'M4 20 14 10M7 17c-3-7 2-13 13-13 0 11-6 16-13 13m5-5h6',
 message:'M4 4h16v13H9l-5 4zM8 9h8m-8 4h5',
 user:'M16 7a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4 21v-2a5 5 0 0 1 5-5h6a5 5 0 0 1 5 5v2',
 chart:'M4 20V4m0 16h16M9 16v-4m5 4V8m5 8V5',
 sparkle:'M12 2c0 7-3 10-10 10 7 0 10 3 10 10 0-7 3-10 10-10-7 0-10-3-10-10z',
 check:'m5 12 4 4L19 6',
 headphones:'M3 14v-2a9 9 0 1 1 18 0v2M3 14a2 2 0 0 1 2-2h2v8H5a2 2 0 0 1-2-2zm18 0a2 2 0 0 0-2-2h-2v8h2a2 2 0 0 0 2-2z',
 play:'M8 5l12 7-12 7z',
 pause:'M9 5v14m6-14v14',
 volume:'M3 9h4l5-4v14l-5-4H3zM16 9a4 4 0 0 1 0 6m2-9a8 8 0 0 1 0 12',
 muted:'M3 9h4l5-4v14l-5-4H3zm13 1 4 4m0-4-4 4',
 shield:'M12 2l8 4v6c0 5-4 9-8 10-4-1-8-5-8-10V6zm-4 10 3 3 5-6'
};
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = icon(el.dataset.icon));
const main = document.getElementById('main');
const storageKey = 'midad-unit-one-v1';
let state = {name:'', mastered:{}, points:0, diagnostic:null, finalAssessment:null};
let storageAvailable = true;
try {
  Object.assign(state, JSON.parse(localStorage.getItem(storageKey) || '{}'));
} catch { storageAvailable = false; }
const num = n => Number(n).toLocaleString('ar');
const escapeText = str => String(str).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
const badge = (name, color) => '<span class="tile '+color+'">'+icon(name)+'</span>';
const link = (route, label, type='primary', glyph='') => '<a class="button '+type+'" href="#'+route+'">'+(glyph ? icon(glyph) : '')+label+'</a>';
const progress = (value, label) => '<progress max="100" value="'+value+'" aria-label="'+label+'">'+value+'%</progress>';
function save() {
  try { localStorage.setItem(storageKey, JSON.stringify(state)); }
  catch { storageAvailable = false; }
  document.getElementById('points').textContent = num(state.points);
}
function percentage(lesson) {
  return Math.round(100 * (state.mastered[lesson.id]?.length || 0) / lesson.questions.length);
}
function lessonCard(lesson) {
  const percent = percentage(lesson);
  return `<article class="card lesson-card lesson-${lesson.color}">
    <div class="card-top">${badge(lesson.icon,lesson.color)}</div>
    <div class="lesson-copy"><span class="category">${lesson.category}</span><h3>${lesson.title}</h3><p>${lesson.summary}</p></div>
    <div class="lesson-meter"><div class="progress-caption"><span>التقدم</span><b>${num(percent)}٪</b></div>${progress(percent,'تقدم '+lesson.title)}</div>
    ${link('lesson/'+lesson.id,percent === 100 ? 'راجع الدرس' : percent ? 'تابع الدرس' : 'ابدأ الدرس','soft')}
  </article>`;
}
function home() {
  const completed = lessons.filter(lesson => percentage(lesson) === 100).length;
  const total = Math.round(lessons.reduce((sum, lesson) => sum + percentage(lesson),0)/lessons.length);
  main.innerHTML = `<section class="hero">
    <div class="hero-copy"><span class="eyebrow"><span>🇵🇸</span> المنهاج الفلسطيني <b>·</b> الصف الخامس الأساسي</span>
    <div class="hero-sub">الوحدة الأولى في اللغة العربية</div>
    <h1>عظمة الخالق</h1>
    <p>ابدأ بتشخيص قصير لتعرف ما تحتاج إلى مراجعته، ثم تدرّب على مهارات الوحدة خطوة بخطوة.</p>
    ${audioSection('home','استمع إلى دليل المنصّة')}
    <div class="actions">${link('diagnostic', state.diagnostic ? 'نتيجة التشخيص القبلي' : 'ابدأ التشخيص القبلي','primary','clipboard')}${link('library','تصفّح الدروس','outline','book')}${link('assistant','اسأل المساعد','outline','sparkle')}</div></div>
    <nav class="unit-map" aria-label="خطوات التعلّم في الوحدة">
      <h2>خطوات التعلّم</h2>
      <ol role="list">
        <li><a href="#diagnostic"><span><strong>التشخيص القبلي</strong><small>حدّد المهارات التي تحتاج إلى مراجعة.</small></span></a></li>
        <li><a href="#library"><span><strong>تعلّم وتدرّب</strong><small>اختر مسارًا من مسارات الوحدة الخمسة.</small></span></a></li>
        <li><a href="#assessment"><span><strong>الاختبار الختامي</strong><small>قارن نتيجتك بالتشخيص القبلي.</small></span></a></li>
      </ol>
    </nav>
  </section>
  <div class="home-dashboard">
  <section class="home-lessons"><div class="section-heading"><div><h2>مسارات التعلّم</h2></div>${link('library','مكتبة الدروس','outline','book')}</div><div class="lesson-grid">${lessons.map(lessonCard).join('')}</div></section>
  <aside class="overview" aria-label="بطاقة الطالب والتقدم">
    <form class="card student" id="student-form"><div class="section-icon">${badge('user','mint')}<div><h2>بطاقة الطالب</h2><p>الصف الخامس الأساسي</p></div></div>
    <label for="student-name">اسم الطالب أو الطالبة</label><div class="name-row"><input id="student-name" maxlength="60" placeholder="اكتب اسمك هنا" value="${escapeText(state.name)}"><button class="button primary">حفظ</button></div>
    <div class="student-status" id="student-status" role="status">${storageAvailable ? 'تُحفظ بياناتك في هذا المتصفح.' : 'التخزين المحلي غير متاح في هذا المتصفح.'}</div>
    ${audioSection('student','دليل صوتي لبطاقة الطالب')}</form>
    <article class="card journey"><div class="section-icon">${badge('chart','amber')}<div><h2>تقدّمك في الوحدة</h2><p>${num(completed)} من ٥ دروس مكتملة</p></div></div>
    <div class="progress-caption"><span>إنجاز الوحدة</span><b>${num(total)}٪</b></div>${progress(total,'إنجاز الوحدة')}<p class="journey-note">${icon('star')} تكسب ٥ نقاط عن كل إجابة صحيحة لأول مرة في مسار الدرس.</p></article>
  </aside>
  </div>
  <div class="home-extras"><section class="lab-banner assessment-banner"><div class="section-icon">${badge('clipboard','violet')}<div><h2>الاختبار الختامي</h2><p>قارن نتيجتك بالتشخيص القبلي واعرض بطاقة إنجازك.</p></div></div><div class="actions">${link('assessment',state.finalAssessment ? 'اعرض النتيجة' : 'ابدأ الاختبار','primary')}${link('achievement','بطاقة الإنجاز','outline')}</div></section>
  <section class="lab-banner"><div class="section-icon">${badge('flask','mint')}<div><h2>مختبر الأنشطة</h2><p>جرّب التلخيص والتدريب حسب تقدّمك ومراجعة الكتابة.</p></div></div>${link('lab','استكشف المختبر','primary','sparkle')}</section></div>`;
  document.getElementById('student-form').addEventListener('submit', event => {
    event.preventDefault();
    state.name = document.getElementById('student-name').value.trim();
    save();
    document.getElementById('student-status').textContent = storageAvailable ? (state.name ? 'حُفظ الاسم. أهلًا '+state.name+'!' : 'مُسح الاسم المحفوظ.') : 'يتعذّر حفظ الاسم في هذا المتصفح.';
  });
}
function pageHeading(title, description, glyph, color='mint') {
  return `<div class="page-heading">${badge(glyph,color)}<h1>${title}</h1><p>${description}</p></div>`;
}
function library() {
  main.innerHTML = pageHeading('مكتبة الدروس','الوحدة الأولى · عظمة الخالق','book')+
    '<div class="library-grid">'+lessons.map(lessonCard).join('')+'</div>';
}
function quiz(root, questions, onAnswer, onFinish, reveal=true) {
  let index = 0;
  const answers = [];
  function show(focus) {
    const [prompt, options, correct, explanation] = questions[index];
    root.innerHTML = `<div class="progress-caption"><span>السؤال ${num(index+1)} من ${num(questions.length)}</span></div>
      ${progress(index*100/questions.length,'التقدم في الأسئلة')}
      <h3 tabindex="-1">${prompt}</h3><div class="answers">${options.map((choice,i)=>`<button type="button" class="answer" data-option="${i}"><span>${num(i+1)}</span>${choice}</button>`).join('')}</div>
      <p class="feedback" role="status"></p><button class="button primary next" hidden>${index+1 === questions.length ? 'عرض النتيجة' : 'السؤال التالي'}</button>`;
    if (focus) root.querySelector('h3').focus();
    const buttons = [...root.querySelectorAll('.answer')];
    const next = root.querySelector('.next');
    buttons.forEach((button,i)=>button.addEventListener('click',()=>{
      if (answers.length > index) return;
      const right = i === correct;
      answers.push(right);
      onAnswer(index,right);
      buttons.forEach((option,j)=>{
        option.setAttribute('aria-disabled','true');
        if(reveal && j === correct) {
          option.classList.add('right');
          option.insertAdjacentHTML('beforeend','<small class="answer-state">الإجابة الصحيحة</small>');
        }
        if(reveal && j === i && !right) {
          option.classList.add('wrong');
          option.insertAdjacentHTML('beforeend','<small class="answer-state">اختيارك</small>');
        }
        if(!reveal && j === i) {
          option.classList.add('chosen');
          option.insertAdjacentHTML('beforeend','<small class="answer-state">اختيارك</small>');
        }
      });
      const feedback = root.querySelector('.feedback');
      feedback.classList.add(reveal ? (right ? 'success' : 'retry') : 'recorded');
      feedback.textContent = reveal ? (right ? 'أحسنت! ' : 'الإجابة الصحيحة: '+options[correct]+'. ') + explanation : 'سُجّلت إجابتك.';
      root.querySelector('progress').value = (index+1)*100/questions.length;
      next.hidden = false;
    }));
    next.addEventListener('click',()=>{
      index++;
      if (index === questions.length) onFinish(answers);
      else show(true);
    });
  }
  show(false);
}
function diagnostic() {
  main.innerHTML = pageHeading('التشخيص القبلي','خمسة أسئلة تساعدك على اختيار الدرس الذي تبدأ به.','clipboard')+
    audioSection('diagnostic','تعليمات صوتية قبل التشخيص')+
    '<section class="card activity" id="diagnostic-body"></section>';
  const root = document.getElementById('diagnostic-body');
  function showResult(answers, focus=false) {
    const score = answers.filter(Boolean).length;
    root.innerHTML = `<h2 tabindex="-1">نتيجتك ${num(score)} من ٥</h2><p>${score === 5 ? 'أجبت عن الأسئلة الخمسة بصورة صحيحة. جرّب أنشطة الدروس لتثبيت تعلّمك.' : 'ابدأ بالمهارات التي ظهرت فيها حاجة إلى المراجعة.'}</p>
      <div class="results">${[...lessons].sort((a,b)=>Number(answers[lessons.indexOf(a)])-Number(answers[lessons.indexOf(b)])).map(lesson=>{
        const correct = answers[lessons.indexOf(lesson)];
        return `<div>${badge(lesson.icon,lesson.color)}<span><strong>${lesson.title}</strong><small>${correct ? 'إجابة صحيحة' : 'يحتاج إلى مراجعة'}</small></span>${link('lesson/'+lesson.id,correct ? 'عرض الدرس' : 'ابدأ المراجعة', 'soft')}</div>`;
      }).join('')}</div><button class="button outline" id="restart">أعد التشخيص</button>`;
    if(focus) root.querySelector('h2').focus();
    document.getElementById('restart').onclick = start;
  }
  function start() {
    quiz(root,lessons.map(lesson=>lesson.diagnostic),()=>{},answers=>{
      state.diagnostic = answers;
      save();
      showResult(answers,true);
    });
    root.querySelector('h3').focus();
  }
  if(state.diagnostic) showResult(state.diagnostic);
  else {
    root.innerHTML = '<h2>هل أنت مستعد؟</h2><p>اختر إجابة واحدة لكل سؤال. ستعرف سبب الإجابة الصحيحة، ثم ترى الدروس المقترحة للمراجعة.</p><button class="button primary">ابدأ الآن</button>';
    root.querySelector('button').onclick = start;
  }
}
function audioSection(id, title='الشرح الصوتي') {
  const recordings = recordingsByPage[id];
  if (!recordings) return '';
  return `<section class="lesson-audio"><h2>${title}</h2>
    ${recordings.map(({file,label,transcript})=>`<div class="lesson-recording">
      <div class="audio-recording-heading">
        <span class="audio-headphones">${icon('headphones')}</span>
        <h3 id="audio-${file}">${label}</h3>
      </div>
      <div class="audio-player" hidden>
        <button type="button" class="audio-toggle" aria-label="تشغيل التسجيل" aria-describedby="audio-${file}">${icon('play')}<span>تشغيل</span></button>
        <div class="audio-timeline">
          <span class="audio-wave" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
          <input type="range" class="audio-seek" min="0" max="0" value="0" step="0.1" aria-label="موضع التشغيل" disabled>
          <span class="audio-time" dir="ltr" aria-hidden="true">0:00</span>
        </div>
        <button type="button" class="audio-mute" aria-label="كتم الصوت" aria-describedby="audio-${file}" aria-pressed="false">${icon('volume')}</button>
      </div>
      <p class="audio-status" role="status" hidden></p>
      <audio controls preload="none" aria-labelledby="audio-${file}" src="audio/${file}.mp3"></audio>
      <details><summary>${icon('book')} اقرأ نص التسجيل</summary><p>${transcript}</p></details>
    </div>`).join('')}
  </section>`;
}
function setupAudioPlayers() {
  main.querySelectorAll('.lesson-recording').forEach(recording => {
    const audio = recording.querySelector('audio');
    const player = recording.querySelector('.audio-player');
    const toggle = player.querySelector('.audio-toggle');
    const seek = player.querySelector('.audio-seek');
    const time = player.querySelector('.audio-time');
    const mute = player.querySelector('.audio-mute');
    const status = recording.querySelector('.audio-status');
    const formatTime = value => Math.floor(value / 60) + ':' + String(Math.floor(value % 60)).padStart(2,'0');
    function syncTime() {
      const hasDuration = Number.isFinite(audio.duration) && audio.duration > 0;
      seek.disabled = !hasDuration;
      seek.max = hasDuration ? audio.duration : 0;
      seek.value = audio.currentTime;
      seek.setAttribute('aria-valuetext',formatTime(audio.currentTime));
      time.textContent = hasDuration ? formatTime(audio.currentTime)+' / '+formatTime(audio.duration) : formatTime(audio.currentTime);
    }
    function syncPlayback() {
      const playing = !audio.paused && !audio.ended;
      player.classList.toggle('is-playing',playing);
      const action = playing ? 'إيقاف مؤقّت' : 'تشغيل';
      toggle.innerHTML = icon(playing ? 'pause' : 'play')+'<span>'+action+'</span>';
      toggle.setAttribute('aria-label',playing ? action : 'تشغيل التسجيل');
    }
    toggle.addEventListener('click',async () => {
      status.hidden = true;
      if (!audio.paused && !audio.ended) {
        audio.pause();
        return;
      }
      try { await audio.play(); }
      catch (error) {
        if (error.name === 'AbortError') return;
        status.textContent = 'تعذّر تشغيل التسجيل. يمكنك المحاولة مرة أخرى.';
        status.hidden = false;
      }
    });
    for (const event of ['play','pause','ended']) audio.addEventListener(event,syncPlayback);
    for (const event of ['durationchange','timeupdate','seeked']) audio.addEventListener(event,syncTime);
    seek.addEventListener('input',()=>{ audio.currentTime = Number(seek.value); });
    mute.addEventListener('click',()=>{ audio.muted = !audio.muted; });
    audio.addEventListener('volumechange',()=>{
      mute.innerHTML = icon(audio.muted ? 'muted' : 'volume');
      mute.setAttribute('aria-pressed',String(audio.muted));
    });
    audio.controls = false;
    audio.hidden = true;
    player.hidden = false;
    syncTime();
    syncPlayback();
  });
}
main.addEventListener('play', event => {
  if (event.target.tagName !== 'AUDIO') return;
  main.querySelectorAll('audio').forEach(player => {
    if (player !== event.target) player.pause();
  });
}, true);
function renderLesson(lesson) {
  const {goal,title,items,takeaway,sequence} = lessonVisuals[lesson.id];
  const listTag = sequence ? 'ol' : 'ul';
  main.innerHTML = `<div class="breadcrumb"><a href="#library">مكتبة الدروس</a><span> / </span>${lesson.category}</div>`+
    pageHeading(lesson.title,'الكتاب المدرسي · ص '+lesson.pages,lesson.icon,lesson.color)+
    `<div class="lesson-detail"><article class="card explanation"><h2>هدف الدرس</h2><p>${goal}</p>
      <figure class="concept-map"><figcaption>${title}</figcaption>
        <${listTag} class="concept-items" role="list">${items.map(([label,detail,character])=>`<li>${character ? '<span class="concept-letter" aria-hidden="true">'+character+'</span>' : ''}<strong>${label}</strong><span>${detail}</span></li>`).join('')}</${listTag}>
        <p><strong>الخلاصة</strong> · ${takeaway}</p>
      </figure>
      <h2>شرح ومثال</h2>${lesson.explain.map(line=>'<p>'+line+'</p>').join('')}
      <blockquote class="${lesson.id === 'handwriting' ? 'naskh' : ''}">${lesson.sample}</blockquote>${audioSection(lesson.id)}<div class="actions lesson-assist">${link('assistant/'+lesson.id,'اسأل عن هذا الدرس','outline','sparkle')}</div>${lesson.id === 'reading' ? '<details class="source-reading"><summary>اقرأ الآيات في الكتاب المدرسي</summary><img loading="lazy" src="reading-10.jpg" alt="صفحة ٦ من الكتاب، بداية نص القراءة من سورة النحل ومعاني المفردات"><img loading="lazy" src="reading-11.jpg" alt="صفحة ٧ من الكتاب، تتمّة الآيات وأسئلة الفهم والتحليل"></details>' : ''}</article>
      <div id="practice"></div>
      <section class="card activity"><h2>اختبر فهمك</h2><div id="lesson-quiz"></div></section></div>`;
  const root = document.getElementById('lesson-quiz');
  function start() {
    quiz(root, lesson.questions,(index,right)=>{
      const mastered = state.mastered[lesson.id] || [];
      if(right && !mastered.includes(index)) {
        state.mastered[lesson.id] = [...mastered,index];
        state.points += 5;
        save();
      }
    },answers=>{
      const score = answers.filter(Boolean).length;
      root.innerHTML = `<h3 tabindex="-1">${num(score)} من ${num(answers.length)} إجابات صحيحة</h3><p>تقدّمك في المسار ${num(percentage(lesson))}٪.</p>
      ${!storageAvailable ? '<p>التخزين المحلي غير متاح، وسيبقى التقدم في هذه الجلسة فقط.</p>' : ''}
      <div class="actions"><button class="button primary">أعد النشاط</button>${link('library','مكتبة الدروس','outline')}</div>`;
      root.querySelector('h3').focus();
      root.querySelector('button').onclick = () => { start(); root.querySelector('h3').focus(); };
    });
  }
  start();
  if (lesson.id === 'handwriting') handwriting();
  if (lesson.id === 'expression') expression();
}
function handwriting() {
  const root = document.getElementById('practice');
  root.innerHTML = `<section class="card practice"><h2>لوحة الخط</h2><p>تتبّع الحرف بإصبعك أو بالفأرة. يمكنك أيضًا كتابته على الورق ومقارنته بالنموذج.</p>
    <div class="actions"><button class="button soft" id="jeem" aria-pressed="true">الجيم</button><button class="button soft" id="haa" aria-pressed="false">الحاء</button><button class="button outline" id="clear">امسح اللوحة</button></div>
    <div class="drawing"><span class="guide" aria-hidden="true">ج</span><canvas width="720" height="300" aria-label="لوحة لرسم الجيم والحاء"></canvas></div>
    <button class="button primary" id="review-drawing">اعرض قائمة المراجعة</button><p role="status" id="drawing-feedback"></p></section>`;
  const canvas = root.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  ctx.strokeStyle = ctx.fillStyle = '#08665c';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  let active = null;
  const point = event => {
    const bounds = canvas.getBoundingClientRect();
    return [(event.clientX-bounds.left)*canvas.width/bounds.width,(event.clientY-bounds.top)*canvas.height/bounds.height];
  };
  canvas.onpointerdown = event => {
    if (active !== null || event.button !== 0) return;
    active = event.pointerId;
    canvas.setPointerCapture(active);
    const [x,y] = point(event);
    ctx.beginPath(); ctx.arc(x,y,3.5,0,2*Math.PI); ctx.fill();
    ctx.beginPath(); ctx.moveTo(x,y);
  };
  canvas.onpointermove = event => {
    if(event.pointerId !== active) return;
    const [x,y] = point(event);
    ctx.lineTo(x,y); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x,y);
  };
  function stop(event) { if (event.pointerId === active) active = null; }
  canvas.onpointerup = canvas.onpointercancel = canvas.onlostpointercapture = stop;
  const clear = () => { ctx.clearRect(0,0,canvas.width,canvas.height); root.querySelector('#drawing-feedback').textContent = ''; };
  root.querySelector('#clear').onclick = clear;
  for (const [id,char] of [['jeem','ج'],['haa','ح']]) {
    root.querySelector('#'+id).onclick = () => {
      root.querySelector('#jeem').setAttribute('aria-pressed',id === 'jeem');
      root.querySelector('#haa').setAttribute('aria-pressed',id === 'haa');
      root.querySelector('.guide').textContent = char;
      clear();
    };
  }
  root.querySelector('#review-drawing').onclick = () => {
    root.querySelector('#drawing-feedback').textContent = 'مراجعة ذاتية: قارن انحناء الحرف وموقعه بالسطر في النموذج. تحقّق من نقطة الجيم ومن خلوّ الحاء من النقطة.';
  };
}
function expression() {
  document.getElementById('practice').innerHTML = `<form class="card practice" id="title-form"><h2>اكتب عنوانك</h2><p>تذكّر كيف سقى الرجل الكلب العطشان، ثم اقترح عنوانًا مناسبًا.</p>
    <label for="story-title">عنوان القصّة</label><div class="name-row"><input id="story-title" required maxlength="100" placeholder="اكتب عنوانًا من كلمتين إلى خمس"><button class="button primary">راجع عنواني</button></div><p id="title-feedback" role="status"></p></form>`;
  document.getElementById('title-form').onsubmit = event => {
    event.preventDefault();
    const title = document.getElementById('story-title').value.trim();
    const count = title ? title.split(/\s+/u).length : 0;
    document.getElementById('title-feedback').textContent = count >= 2 && count <= 5
      ? 'طول العنوان مناسب. قارن مع «الرحمة بالحيوان»: هل يشير عنوانك إلى أهم موقف في القصة؟'
      : 'جرّب عنوانًا من كلمتين إلى خمس، ثم راجع علاقته بفكرة الرحمة بالحيوان.';
  };
}
function labPage() {
  main.innerHTML = pageHeading('مختبر الأنشطة','أدوات محلية للمراجعة، وتمارين بتغذية راجعة فورية.','flask')+
    audioSection('lab','دليل صوتي للمختبر')+
    '<div class="library-grid">'+smartTools.map(tool=>`<article class="card lesson-card">${badge(tool.icon,tool.color)}<h3>${tool.title}</h3><p>${tool.intro}</p>${link('tools/'+tool.id,'افتح الأداة','soft')}</article>`).join('')+'</div><h2 class="lab-subhead">تمارين الوحدة</h2>'+
    '<div class="library-grid">'+lab.map(item=>`<article class="card lesson-card">${badge(item.icon,item.color)}<h3>${item.title}</h3><p>${item.intro}</p>${link('lab/'+item.id,'جرّب النشاط','soft')}</article>`).join('')+'</div>';
}
function labActivity(item) {
  main.innerHTML = '<div class="breadcrumb"><a href="#lab">مختبر الأنشطة</a></div>'+
    pageHeading(item.title,item.intro,item.icon,item.color)+'<section class="card activity" id="lab-quiz"></section>';
  const root = document.getElementById('lab-quiz');
  const start = () => quiz(root,item.questions,()=>{},answers=>{
    root.innerHTML = `<h2 tabindex="-1">أجبت عن ${num(answers.filter(Boolean).length)} من ${num(answers.length)} إجابات صحيحة</h2>
      <div class="actions"><button class="button primary">جرّب مرة أخرى</button>${link('lab','العودة إلى المختبر','outline')}</div>`;
    root.querySelector('h2').focus();
    root.querySelector('button').onclick = () => { start(); root.querySelector('h3').focus(); };
  });
  start();
}
document.querySelector('.skip').addEventListener('click', event => {
  event.preventDefault();
  main.focus();
});
function route(focus=false) {
  const [page,id] = (location.hash.slice(1) || 'home').split('/');
  if (page === 'main') { main.focus(); return; }
  main.querySelectorAll('.lesson-recording audio').forEach(player=>player.pause());
  const lesson = lessons.find(item=>item.id === id);
  const activity = lab.find(item=>item.id === id);
  const selected = page === 'lesson' ? 'library' : page === 'tools' ? 'lab' : page;
  document.querySelectorAll('.top nav a').forEach(a=>{
    if (a.hash === '#'+selected) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
  if(page === 'diagnostic') diagnostic();
  else if(page === 'library') library();
  else if(page === 'assessment') assessmentPage();
  else if(page === 'achievement') achievementPage();
  else if(page === 'lesson' && lesson) renderLesson(lesson);
  else if(page === 'lab' && activity) labActivity(activity);
  else if(page === 'assistant') assistantPage(id);
  else if(page === 'tools' && smartTools.some(tool=>tool.id===id)) smartToolPage(smartTools.find(tool=>tool.id===id));
  else if(page === 'lab' || page === 'tools') labPage();
  else home();
  setupAudioPlayers();
  document.getElementById('points').textContent = num(state.points);
  if(focus) { window.scrollTo(0,0); main.focus({preventScroll:true}); }
}
window.addEventListener('hashchange',()=>route(true));
if(location.hash === '#main') history.replaceState(null,'','#home');
route();
