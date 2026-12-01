const finalQuestions = [
  ['ما فائدة ماء السماء التي وردت في درس القراءة؟', ['تسير فيه السفن', 'نشرب منه وينبت به الزرع', 'نستخرج منه الحُليّ'], 1, 'ذكرت الآيات أن ماء السماء منه شرابٌ ومنه شجر.'],
  ['ما نوع كلمة «إلى» في «ذهب الراعي إلى المرعى»؟', ['حرف', 'اسم', 'فعل'], 0, '«إلى» حرف يدلّ مع الكلمات المجاورة على الغاية أو الوجهة.'],
  ['أيّ كلمة تبدأ بلام شمسية؟', ['الْبَقَر', 'الْعِنَب', 'النَّخِيل'], 2, 'النون حرف شمسي. نكتب اللام ونشدّد النون.'],
  ['أين تظهر الحاء في كلمة «مِلْح»؟', ['في أول الكلمة', 'في آخر الكلمة', 'في وسط الكلمة'], 1, 'الحاء آخر حرف في «مِلْح»، وهي بلا نقطة.'],
  ['أيّ كلمة تكمل «عاد الرجل إلى البئر ليملأ حذاءه بـ…»؟', ['الرمل', 'العشب', 'الماء'], 2, 'ملأ الرجل حذاءه بالماء لكي يسقي الكلب العطشان.']
];
function finalComparison(before, after) {
  if (after && before === false) return 'تحسّن في الاختبار الختامي';
  if (after && before === true) return 'إجابة صحيحة في الاختبارين';
  if (after) return 'إجابة صحيحة في الاختبار الختامي';
  return before === true ? 'صحيحة قبليًا · تحتاج إلى مراجعة الآن' : 'تحتاج إلى مراجعة';
}
function assessmentPage() {
  main.innerHTML = pageHeading('الاختبار الختامي','خمسة أسئلة جديدة، سؤال لكل مهارة من الوحدة الأولى.','clipboard')+
    audioSection('assessment','تعليمات صوتية قبل الاختبار')+
    '<section class="card activity" id="final-assessment"></section>';
  const root = main.querySelector('#final-assessment');
  function results(answers, focus=false) {
    const score = answers.filter(Boolean).length;
    const prior = state.diagnostic;
    root.innerHTML = `<h2 tabindex="-1">نتيجتك ${num(score)} من ٥</h2>
      <p>${prior ? 'التشخيص القبلي: '+num(prior.filter(Boolean).length)+' من ٥. تستند المقارنة إلى سؤال واحد في كل مهارة.' : 'يمكنك مراجعة نتيجتك لكل مهارة. تظهر المقارنة عندما تتوفر نتيجة التشخيص القبلي.'}</p>
      <div class="results assessment-results">${lessons.map((lesson,index)=>`<div>
        ${badge(lesson.icon,lesson.color)}<span><strong>${lesson.category} · ${lesson.title}</strong>
        <small>${finalComparison(prior?.[index],answers[index])}</small>
        <small>${finalQuestions[index][3]}</small></span>
        ${link('lesson/'+lesson.id,'راجع الدرس','soft')}</div>`).join('')}</div>
      <div class="actions"><button class="button outline" id="retry-final">أعد الاختبار</button>${link('achievement','بطاقة الإنجاز','primary','chart')}</div>`;
    root.querySelector('#retry-final').onclick = start;
    if (focus) root.querySelector('h2').focus();
  }
  function start() {
    quiz(root,finalQuestions,()=>{},answers=>{
      state.finalAssessment = answers;
      save();
      results(answers,true);
    },false);
    root.querySelector('h3').focus();
  }
  if (state.finalAssessment) results(state.finalAssessment);
  else {
    root.innerHTML = '<h2>اختبر ما تعلّمته</h2><p>اختر إجابة لكل سؤال. ستظهر النتيجة وتفسير الإجابات بعد إكمال الاختبار.</p><button class="button primary">ابدأ الاختبار</button>';
    root.querySelector('button').onclick = start;
  }
}
function achievementPage() {
  const count = lessons.filter(lesson=>percentage(lesson)===100).length;
  const final = state.finalAssessment;
  main.innerHTML = pageHeading('بطاقة الإنجاز','ملخّص تقدّمك في الوحدة الأولى، جاهز للطباعة.','chart')+
    `<article class="card achievement-sheet">
      <div class="section-icon">${badge('book','mint')}<div><h2>بطاقة إنجاز · عظمة الخالق</h2><p>منصة مداد الذكية · الصف الخامس الأساسي</p></div></div>
      <dl class="achievement-stats">
        <div><dt>الطالب أو الطالبة</dt><dd>${escapeText(state.name || 'الاسم غير مسجّل')}</dd></div>
        <div><dt>المسارات المكتملة</dt><dd>${num(count)} من ٥</dd></div>
        <div><dt>النقاط</dt><dd>${num(state.points)}</dd></div>
        <div><dt>الاختبار الختامي</dt><dd>${final ? num(final.filter(Boolean).length)+' من ٥' : 'لم يُستكمل بعد'}</dd></div>
      </dl>
      <h3>تقدّم المسارات</h3>
      <ul class="achievement-list">${lessons.map(lesson=>`<li><span>${lesson.category} · ${lesson.title}</span><strong>${percentage(lesson)===100 ? 'مكتمل' : num(percentage(lesson))+'٪'}</strong></li>`).join('')}</ul>
    </article>
    ${audioSection('achievement','دليل صوتي لبطاقة الإنجاز')}
    <div class="actions achievement-actions"><button class="button primary" id="print-achievement">اطبع البطاقة</button>${link('assessment','الاختبار الختامي','outline')}${!state.name ? link('home','سجّل اسمك في بطاقة الطالب','outline') : ''}</div>`;
  main.querySelector('#print-achievement').onclick = ()=>window.print();
}
