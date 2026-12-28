(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const url = value => {
    const s = String(value || '').trim();
    return /^(https?:\/\/|\/|\.\.\/)/i.test(s) ? s : '';
  };
  const link = (href, label) => url(href) ? `<a href="${esc(url(href))}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>` : '';
  async function load() {
    const response = await fetch('/content/portfolio.json', {cache:'no-store'});
    if (!response.ok) throw new Error(`Content fetch failed: ${response.status}`);
    return response.json();
  }
  function profile(p) {
    if (!p) return;
    document.title = `${p.fullName || 'Khushwant Maurya'} | Embedded Systems & IoT`;
    if (p.heroIntro) $('#hero-intro').textContent = p.heroIntro;
    if (p.location) $('#hero-location').textContent = p.location;
    if (p.education) $('#hero-education').textContent = `${p.education.university || ''} · ${p.education.years || ''}`;
    if (p.profilePhoto && url(p.profilePhoto)) $('#profile-photo').src = url(p.profilePhoto);
    if (p.resumeDetailed && url(p.resumeDetailed)) $('#resume-detailed-link').href = url(p.resumeDetailed);
    if (p.resumeOnePage && url(p.resumeOnePage)) $('#resume-onepage-link').href = url(p.resumeOnePage);
    if (p.about) $('#about-copy').innerHTML = p.about.split(/\n\s*\n/).map(x=>`<p>${esc(x)}</p>`).join('');
    if (Array.isArray(p.leadership) && p.leadership.length) $('#leadership-list').innerHTML = p.leadership.map(x=>`<article><strong>${esc(x)}</strong></article>`).join('');
    const social = $('#social-links'); if (social) social.innerHTML = [['GitHub',p.github],['LinkedIn',p.linkedin],['YouTube',p.youtube],['Instagram',p.instagram]].filter(x=>url(x[1])).map(x=>link(x[1],x[0])).join('');
    if (Array.isArray(p.stats) && p.stats.length) $('#proof-strip').innerHTML = p.stats.map(s=>`<div><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`).join('');
    if (Array.isArray(p.skills) && p.skills.length) $('#skills-list').innerHTML = p.skills.map(g=>`<div><strong>${esc(g.group)}</strong><span>${(g.items||[]).map(esc).join(' · ')}</span></div>`).join('');
    if (p.education) {
      const panel = $('.about-side .side-panel:nth-child(2)');
      if (panel) panel.innerHTML = `<p class="eyebrow">EDUCATION</p><h3>${esc(p.education.degree)}</h3><p>${esc(p.education.university)}</p><span>${esc(p.education.years)} · ${esc(p.education.location)}</span>`;
    }
  }
  function renderProjects(items=[]) {
    const target = $('#project-grid'); if (!target || !items.length) return;
    const shown = items.filter(x=>x.visible !== false);
    const featured = shown.find(x=>x.featured) || shown[0];
    const secondary = shown.filter(x=>x!==featured);
    target.innerHTML = (featured ? [featured] : []).map((p,i)=>projectCard(p,i,true)).join('') + `<div class="project-grid">${secondary.map((p,i)=>projectCard(p,i+1,false)).join('')}</div>`;
  }
  function projectCard(p,i,featured) {
    const img = url(p.coverImage);
    const media = img ? `<img src="${esc(img)}" alt="${esc(p.imageAlt || p.title)}" loading="lazy">` : `<div class="media-placeholder">${esc((p.visualCaption || 'ENGINEERING / PROJECT').replace(/\n/g,' '))}</div>`;
    const links = [link(p.videoUrl,'Watch demonstration'),link(p.repoUrl,'Source repository'),link(p.liveUrl,'Live project'),link(p.publicationUrl,'Paper / publication'),...(p.extraLinks||[]).map(x=>link(x.url,x.label||'Additional video'))].filter(Boolean).join('');
    const sections = [['THE CHALLENGE',p.challenge],['MY CONTRIBUTION',p.contribution],['DESIGN & IMPLEMENTATION',p.implementation],['RESULT / LEARNING',p.outcome]].filter(x=>x[1]);
    const gallery = (p.gallery||[]).filter(x=>url(x)).map(x=>`<a href="${esc(url(x))}" target="_blank" rel="noopener"><img src="${esc(url(x))}" alt="${esc(p.title)} project image" loading="lazy"></a>`).join('');
    return `<article class="project-card ${featured?'featured':''}"><div class="project-media">${media}</div><div class="project-body"><p class="project-kicker">${String(i+1).padStart(2,'0')} · ${esc(p.category||'ENGINEERING PROJECT')} ${featured?'· FEATURED':''}</p><h3>${esc(p.title)}</h3><p>${esc(p.summary||'')}</p><div class="project-tags">${(p.technologies||[]).map(t=>`<span>${esc(t)}</span>`).join('')}</div>${sections.length||gallery?`<details><summary>Read the engineering case study</summary><div class="case-study">${sections.map(([h,v])=>`<h4>${esc(h)}</h4><p>${esc(v)}</p>`).join('')}${gallery?`<div class="mini-gallery">${gallery}</div>`:''}</div></details>`:''}<div class="project-links">${links}</div></div></article>`;
  }
  function renderExperience(items=[]) {
    const target=$('#experience-list'); if(!target||!items.length)return;
    target.innerHTML=items.filter(x=>x.visible!==false).map(x=>`<article class="timeline-entry"><div class="timeline-date">${esc(x.period||'')}</div><div class="timeline-detail"><p class="project-kicker">${esc(x.domain||'INDUSTRY EXPERIENCE')}</p><h3>${esc(x.role)}</h3><h4>${esc(x.company)}</h4><p>${esc(x.summary||'')}</p><ul>${(x.contributions||[]).map(v=>`<li>${esc(v)}</li>`).join('')}</ul></div></article>`).join('');
  }
  function renderResearch(items=[]) {
    const target=$('#research-list'); if(!target||!items.length)return;
    target.innerHTML=items.filter(x=>x.visible!==false).map(x=>`<article class="research-card"><p class="project-kicker">${esc(x.type||'PRESENTATION')} · ${esc(x.date||'')}</p><h3>${esc(x.title)}</h3><p>${esc(x.event||'')}</p><span>${x.mentor?`Mentor: ${esc(x.mentor)}`:''}</span>${x.summary?`<p>${esc(x.summary)}</p>`:''}${link(x.linkUrl,'View paper / poster')}</article>`).join('');
  }
  function renderEvents(items=[]) {
    const target=$('#events-list'); if(!target||!items.length)return;
    target.innerHTML=items.filter(x=>x.visible!==false).map(x=>`<article class="research-card"><p class="project-kicker">${esc(x.type||'EVENT')} · ${esc(x.date||'')}</p><h3>${esc(x.title)}</h3><p>${esc(x.organisation||'')}</p><span>${esc(x.location||'')}</span><p>${esc(x.description||'')}</p>${link(x.linkUrl,'View proof')}</article>`).join('');
  }
  function renderAwards(items=[]) {
    const target=$('#awards-list'); if(!target||!items.length)return;
    target.innerHTML=items.filter(x=>x.visible!==false).map((x,i)=>`<article class="award-entry"><span class="award-rank">${String(i+1).padStart(2,'0')}</span><div><h3>${esc(x.title)}</h3><p>${esc(x.organisation||'')}${x.year?` · ${esc(x.year)}`:''}${x.prize?` · ${esc(x.prize)}`:''}</p></div>${link(x.proofUrl,'View proof')||'<span class="proof-pending">Proof to add</span>'}</article>`).join('');
  }
  function renderCredentials(items=[]) {
    const target=$('#credentials-list'); if(!target||!items.length)return;
    target.innerHTML=items.filter(x=>x.visible!==false).map(x=>`<article class="credential-card"><div><p class="project-kicker">${esc(x.type||'CREDENTIAL')} · ${esc(x.issuer||'')}</p><h4>${esc(x.title)}</h4><p>${esc(x.detail||x.description||'')}</p></div>${link(x.documentFile||x.credentialUrl,'Open credential')||'<span class="proof-pending">Upload certificate</span>'}</article>`).join('');
  }
  function navAndMotion() {
    const btn=$('#nav-toggle'),nav=$('#primary-nav');
    btn?.addEventListener('click',()=>{const open=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(open));});
    nav?.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');btn?.setAttribute('aria-expanded','false');}});
    const bar=$('#reading-progress-bar');
    const progress=()=>{const max=document.documentElement.scrollHeight-innerHeight;bar.style.width=`${max>0?scrollY/max*100:0}%`;};
    addEventListener('scroll',progress,{passive:true});progress();
    const nodes=document.querySelectorAll('.reveal');
    if('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('is-visible');io.unobserve(e.target);}}),{threshold:.12});nodes.forEach(n=>io.observe(n));}
    else nodes.forEach(n=>n.classList.add('is-visible'));
  }
  async function init(){
    navAndMotion();$('#current-year').textContent=String(new Date().getFullYear());
    try {const data=await load();profile(data.profile);renderProjects(data.projects);renderExperience(data.experience);renderResearch(data.research);renderEvents(data.events);renderAwards(data.awards);renderCredentials(data.certificates);}
    catch(e){console.error('Portfolio content load error:',e);}
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
