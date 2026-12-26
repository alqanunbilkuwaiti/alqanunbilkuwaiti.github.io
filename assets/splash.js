/* افتتاحية القانون بالكويتي — نفس افتتاحية تطبيق أندرويد */
(function(){try{
if(sessionStorage.getItem('qbk-splash'))return;
sessionStorage.setItem('qbk-splash','1');
var en=document.documentElement.lang==='en';
var d=document.createElement('div');d.id='qbk-splash';d.setAttribute('aria-hidden','true');
d.innerHTML='<svg class="qs-art" viewBox="0 0 400 800" preserveAspectRatio="xMidYMax slice">'
+'<circle cx="200" cy="790" r="185" fill="none" stroke="rgba(201,162,39,.18)"/>'
+'<circle cx="200" cy="790" r="152" fill="none" stroke="rgba(201,162,39,.18)"/>'
+'<g fill="rgba(8,31,56,.4)" stroke="rgba(201,162,39,.4)"><path d="M30 750V480M22 750h16"/><circle cx="30" cy="545" r="13"/><circle cx="30" cy="500" r="7"/>'
+'<path d="M60 750V540M53 750h14"/><circle cx="60" cy="595" r="10"/><circle cx="60" cy="558" r="6"/>'
+'<path d="M368 750V510M361 750h14"/><circle cx="368" cy="570" r="11"/><circle cx="368" cy="528" r="6"/></g>'
+'<g fill="none" stroke="rgba(201,162,39,.45)" stroke-width="1.6"><path d="M95 738q17 12 34 0l-5 6q-12 6-24 0zM112 738v-42q20 16 15 38h-15"/>'
+'<path d="M270 742q15 10 30 0l-4 5q-11 5-22 0zM285 742v-36q-17 14-13 32h13"/>'
+'<path d="M0 762q25-10 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0"/>'
+'<path d="M0 778q25-10 50 0t50 0 50 0 50 0 50 0 50 0 50 0 50 0" opacity=".6"/></g></svg>'
+'<div class="qs-col"><div class="qs-ring">⚖️</div>'
+'<div class="qs-title">'+(en?'Alqanun Balkuwaiti':'القانون بالكويتي')+'</div>'
+'<div class="qs-orn"><span></span>◆<span></span></div>'
+'<p class="qs-sub">'+(en?'Daily legal information with the article text and cassation judgment number':'معلومة قانونية يومية بنص المادة ورقم حكم التمييز')+'</p>'
+'<p class="qs-sub2">'+(en?'Lawyer & Legal Consultant — Kuwait City':'محامٍ ومستشار قانوني — مدينة الكويت')+'</p>'
+'<div class="qs-spin"></div>'
+'<p class="qs-foot">'+(en?'General legal awareness, not legal advice':'توعية قانونية عامة وليست استشارة قانونية')+'</p></div>';
document.body.appendChild(d);
var reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
setTimeout(function(){d.classList.add('qs-gone');setTimeout(function(){d.remove()},reduced?50:600)},reduced?300:5000);
}catch(e){}})();
