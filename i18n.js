(function(){
  const SK='simanalysis_lang';
  let lang=localStorage.getItem(SK)||'en';

  function apply(l){
    lang=l; localStorage.setItem(SK,l);
    document.documentElement.lang=l==='zh'?'zh-Hant':'en';
    document.querySelectorAll('[data-lang]').forEach(el=>{
      el.style.display=el.dataset.lang===l?'':'none';
    });
    document.querySelectorAll('[data-zh][data-en]').forEach(el=>{
      el.textContent=el.dataset[l];
    });
    const btn=document.getElementById('langToggle');
    if(btn) btn.textContent=l==='zh'?'EN':'中文';
    document.dispatchEvent(new CustomEvent('langchange',{detail:{lang:l}}));
  }

  function toggle(){ apply(lang==='zh'?'en':'zh'); }
  function get(){ return lang; }

  document.addEventListener('DOMContentLoaded',()=>{
    const nav=document.querySelector('.top-nav-inner');
    if(nav && !document.getElementById('langToggle')){
      const btn=document.createElement('button');
      btn.id='langToggle'; btn.className='lang-toggle';
      btn.textContent=lang==='zh'?'EN':'中文';
      btn.onclick=toggle; nav.appendChild(btn);
    }
    apply(lang);

    // Progress bar
    const pb=document.getElementById('progressBar');
    if(pb){
      window.addEventListener('scroll',()=>{
        const h=document.documentElement;
        const max=h.scrollHeight-h.clientHeight;
        pb.style.width=(h.scrollTop/max*100)+'%';
      },{passive:true});
    }

    // Code tabs
    document.querySelectorAll('.code-tabs').forEach(box=>{
      const btns=box.querySelectorAll('.code-tab-btn');
      const conts=box.querySelectorAll('.code-tab-content');
      btns.forEach((b,i)=>b.addEventListener('click',()=>{
        btns.forEach(x=>x.classList.remove('active'));
        conts.forEach(x=>x.classList.remove('active'));
        b.classList.add('active');
        conts[i].classList.add('active');
      }));
    });

    // Accordions
    document.querySelectorAll('.accordion-btn').forEach(b=>{
      b.addEventListener('click',()=>{
        b.classList.toggle('open');
        const body=b.nextElementSibling;
        if(body) body.classList.toggle('open');
      });
    });

    // Quiz handler — works for inline quizzes in topic pages
    document.querySelectorAll('.quiz-q').forEach(q=>{
      const opts=q.querySelectorAll('.quiz-opt');
      const fb=q.querySelector('.quiz-feedback');
      opts.forEach(o=>{
        o.addEventListener('click',()=>{
          if(q.dataset.answered) return;
          q.dataset.answered='1';
          const correct=o.dataset.correct==='1';
          o.classList.add(correct?'correct':'wrong');
          if(!correct){
            // also reveal the correct one
            opts.forEach(x=>{ if(x.dataset.correct==='1') x.classList.add('correct'); });
          }
          if(fb){
            fb.classList.add('show');
            fb.classList.add(correct?'correct-fb':'wrong-fb');
          }
        });
      });
    });
  });

  window.I18n={apply,toggle,get};
})();
