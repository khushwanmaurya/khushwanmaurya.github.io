(() => {
  'use strict';

  const CONTENT_URL = '/content/portfolio.json';

  const $ = (selector, root = document) => root.querySelector(selector);
  const esc = (value = '') => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
  const safeUrl = (value = '') => {
    const raw = String(value).trim();
    if (!raw) return '';
    if (/^(https?:\/\/|mailto:|\/|\.\.\/)/i.test(raw)) return raw;
    return '';
  };
  const externalLink = (url, label, className = 'text-link') => {
    const href = safeUrl(url);
    return href ? `<a class="${className}" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${esc(label)} <span aria-hidden="true">↗</span></a>` : '';
  };
  const renderTags = (items = []) => (Array.isArray(items) ? items : [])
    .filter(Boolean).map(item => `<span class="tag">${esc(item)}</span>`).join('');
  const renderBullets = (items = []) => (Array.isArray(items) ? items : [])
    .filter(Boolean).map(item => `<li>${esc(item)}</li>`).join('');
  const paragraph = value => value ? `<p>${esc(value)}</p>` : '';

  async function readJson(path) {
    const response = await fetch(path, { cache: 'no-store' });
    if (!response.ok) throw new Error(`Could not load ${path} (${response.status})`);
    return response.json();
  }

  function renderProfile(profile) {
    if (!profile) return;
    document.title = `${profile.fullName || 'Khushwant Maurya'} | Embedded Systems & IoT`;
    const heroIntro = $('#hero-intro');
    const heroLocation = $('#hero-location');
    const heroEducation = $('#hero-education');
    const emailCta = $('#email-cta');
    const email = profile.email || 'khushwanmaurya@gmail.com';

    if (profile.heroIntro) heroIntro.textContent = profile.heroIntro;
    if (profile.heroHeadline) $('#hero-headline').textContent = profile.heroHeadline;
    if (profile.heroHeadlineAccent) $('#hero-headline-accent').textContent = profile.heroHeadlineAccent;
    if (Array.isArray(profile.stats) && profile.stats.length) {
      $('#proof-strip').innerHTML = profile.stats.map(stat => `<div class="proof-item"><strong>${esc(stat.value || '')}</strong><span>${esc(stat.label || '')}</span></div>`).join('');
    }
    if (profile.location) heroLocation.textContent = profile.location;
    if (profile.education?.university) {
      heroEducation.textContent = `${profile.education.university} · ${profile.education.years || ''}`.trim();
    }
    emailCta.href = `mailto:${email}`;
    const headerContact = $('.header-contact');
    if (headerContact) headerContact.href = `mailto:${email}`;

    const photo = safeUrl(profile.profilePhoto);
    if (photo) {
      $('#profile-photo').src = photo;
      $('#profile-photo').hidden = false;
      $('#portrait-placeholder').hidden = true;
    }

    const resume = safeUrl(profile.resumeFile);
    const resumeLink = $('#resume-link');
    if (resume) {
      resumeLink.href = resume;
      resumeLink.hidden = false;
      resumeLink.setAttribute('download', '');
    }

    if (profile.about) {
      $('#about-copy').innerHTML = profile.about.split(/\n\s*\n/).filter(Boolean)
        .map(text => `<p>${esc(text).replace(/\n/g, '<br>')}</p>`).join('');
    }
    if (profile.education) {
      $('#degree-title').textContent = profile.education.degree || 'B.Tech · Electronics (IoT)';
      $('#degree-school').textContent = profile.education.university || '';
      $('#degree-years').textContent = profile.education.years || '';
      $('#degree-location').textContent = profile.education.location || profile.location || '';
    }

    const skills = Array.isArray(profile.skills) ? profile.skills : [];
    $('#skills-list').innerHTML = skills.map(group =>
      `<div class="skill-group"><p class="skill-group-name">${esc(group.group || '')}</p>${(group.items || []).map(item => `<span class="skill-chip">${esc(item)}</span>`).join('')}</div>`
    ).join('');

    $('#leadership-list').innerHTML = (profile.leadership || [])
      .map(item => `<span class="leadership-pill">${esc(item)}</span>`).join('');
    $('#languages-list').innerHTML = (profile.languages || [])
      .map(item => `<span class="language-pill">${esc(item)}</span>`).join('');

    const socials = [
      ['GitHub', profile.github], ['LinkedIn', profile.linkedin],
      ['YouTube', profile.youtube], ['Instagram', profile.instagram]
    ].filter(([, url]) => safeUrl(url));
    $('#social-links').innerHTML = socials.map(([label, url]) =>
      `<a href="${esc(safeUrl(url))}" target="_blank" rel="noopener noreferrer">${esc(label)} ↗</a>`
    ).join('');
  }

  function projectVisual(project, index) {
    const image = safeUrl(project.coverImage);
    const imageMarkup = image ? `<img src="${esc(image)}" alt="${esc(project.imageAlt || project.title || 'Project image')}" loading="lazy">` : '';
    const serial = String(index + 1).padStart(2, '0');
    const overlay = `<span class="visual-label">FIELD NOTES / ${serial}</span><span class="visual-code">${esc(project.visualCaption || 'SYSTEM / HARDWARE\nFIRMWARE / INTEGRATION')}</span>`;
    return `<div class="project-visual">${imageMarkup}${overlay}</div>`;
  }

  function renderProjects(data) {
    const projects = (data?.projects || []).filter(project => project.visible !== false);
    const target = $('#project-grid');
    if (!projects.length) {
      target.innerHTML = '<div class="empty-note">Projects will appear here when published from the portfolio manager.</div>';
      return;
    }
    target.innerHTML = projects.map((project, index) => {
      const featured = project.featured === true;
      const detailItems = [
        ['THE CHALLENGE', project.challenge],
        ['MY CONTRIBUTION', project.contribution],
        ['DESIGN & IMPLEMENTATION', project.implementation],
        ['RESULT / LEARNING', project.outcome]
      ].filter(([, value]) => value);
      const gallery = (project.gallery || []).filter(item => safeUrl(item));
      const galleryMarkup = gallery.length ? `<div class="gallery-grid">${gallery.map((item, imageIndex) => `<a href="${esc(safeUrl(item))}" target="_blank" rel="noopener noreferrer"><img src="${esc(safeUrl(item))}" alt="${esc(project.title || 'Project')} image ${imageIndex + 1}" loading="lazy"></a>`).join('')}</div>` : '';
      const detailMarkup = detailItems.length || galleryMarkup ? `<details class="project-details"><summary>Explore the engineering behind it</summary>${detailItems.length ? `<div class="detail-body">${detailItems.map(([heading, text]) => `<div><h4>${esc(heading)}</h4>${paragraph(text)}</div>`).join('')}</div>` : ''}${galleryMarkup}</details>` : '';
      const links = [
        externalLink(project.repoUrl, 'View source'),
        externalLink(project.videoUrl, 'Watch demo'),
        externalLink(project.liveUrl, 'Live project'),
        externalLink(project.publicationUrl, 'Related paper')
      ].filter(Boolean).join('');
      return `<article class="project-card ${featured ? 'featured' : ''}">
        ${projectVisual(project, index)}
        <div class="project-content">
          <div class="project-kicker"><span>${esc(project.category || 'ENGINEERING PROJECT')}</span><span>${esc(project.team || '')}</span></div>
          <h3>${esc(project.title || 'Untitled project')}</h3>
          ${paragraph(project.summary || project.description || '')}
          <div class="tag-row">${renderTags(project.technologies || [])}</div>
          ${detailMarkup}
          ${links ? `<div class="project-links">${links}</div>` : ''}
        </div>
      </article>`;
    }).join('');
  }

  function renderExperience(data) {
    const entries = (data?.experience || []).filter(item => item.visible !== false);
    const target = $('#experience-list');
    if (!entries.length) {
      target.innerHTML = '<div class="empty-note">Experience entries will appear here when published.</div>';
      return;
    }
    target.innerHTML = entries.map(item => `<article class="timeline-item">
      <div class="timeline-date">${esc(item.period || '')}</div>
      <div class="timeline-main">
        <h3>${esc(item.role || '')}</h3>
        <div class="timeline-company">${esc(item.company || '')}${item.domain ? ` · ${esc(item.domain)}` : ''}</div>
        ${paragraph(item.summary || '')}
        <ul class="bullet-list">${renderBullets(item.contributions || [])}</ul>
        ${item.skills?.length ? `<div class="tag-row">${renderTags(item.skills)}</div>` : ''}
      </div>
    </article>`).join('');
  }

  function renderResearch(data) {
    const entries = (data?.research || []).filter(item => item.visible !== false);
    const target = $('#research-list');
    if (!entries.length) {
      target.innerHTML = '<div class="empty-note">Research and presentation entries will appear here when published.</div>';
      return;
    }
    target.innerHTML = entries.map(item => `<article class="research-card">
      <div class="research-top"><span class="research-type">${esc(item.type || 'PRESENTATION')}</span><span class="research-date">${esc(item.date || '')}</span></div>
      <h3>${esc(item.title || '')}</h3>
      <div class="research-event">${esc(item.event || '')}${item.mentor ? ` · Mentor: ${esc(item.mentor)}` : ''}</div>
      ${paragraph(item.summary || '')}
      ${externalLink(item.linkUrl, 'View paper / poster', 'research-link')}
    </article>`).join('');
  }

  function renderEvents(data) {
    const entries = (data?.events || []).filter(item => item.visible !== false);
    const target = $('#events-list');
    if (!entries.length) {
      target.innerHTML = '<div class="empty-note">Events and training entries will appear here when published.</div>';
      return;
    }
    target.innerHTML = entries.map(item => `<article class="research-card">
      <div class="research-top"><span class="research-type">${esc(item.type || 'EVENT')}</span><span class="research-date">${esc(item.date || '')}</span></div>
      <h3>${esc(item.title || '')}</h3>
      <div class="research-event">${esc(item.organisation || '')}${item.location ? ` · ${esc(item.location)}` : ''}</div>
      ${paragraph(item.description || '')}
      ${externalLink(item.linkUrl, 'View details / proof', 'research-link')}
    </article>`).join('');
  }

  function renderAwards(data) {
    const entries = (data?.awards || []).filter(item => item.visible !== false);
    const target = $('#awards-list');
    if (!entries.length) {
      target.innerHTML = '<div class="empty-note">Awards and recognition will appear here when published.</div>';
      return;
    }
    target.innerHTML = entries.map((item, index) => `<article class="award-row">
      <span class="award-index">${String(index + 1).padStart(2, '0')}</span>
      <div><h3>${esc(item.title || '')}</h3><p>${esc(item.organisation || '')}${item.year ? ` · ${esc(item.year)}` : ''}</p></div>
      <div class="award-prize">${esc(item.prize || '')}</div>
    </article>`).join('');
  }

  function renderCertificates(data) {
    const entries = (data?.certificates || []).filter(item => item.visible !== false);
    const target = $('#certificate-list');
    if (!entries.length) {
      target.innerHTML = '<div class="empty-note">Certificates will appear here when added through the portfolio manager.</div>';
      return;
    }
    target.innerHTML = entries.map(item => {
      const documentUrl = safeUrl(item.documentFile) || safeUrl(item.credentialUrl);
      const imageUrl = safeUrl(item.previewImage);
      const proof = documentUrl ? `<a href="${esc(documentUrl)}" target="_blank" rel="noopener noreferrer">Open credential <span>↗</span></a>` : '<span class="certificate-meta">Credential scan can be added in the manager.</span>';
      return `<article class="certificate-card">
        ${imageUrl ? `<img class="certificate-thumb" src="${esc(imageUrl)}" alt="${esc(item.title || 'Certificate')}" loading="lazy">` : ''}
        <div class="certificate-issuer">${esc(item.issuer || item.type || 'CERTIFICATE')}</div>
        <h3>${esc(item.title || '')}</h3>
        <div class="certificate-meta">${esc(item.detail || item.score || item.validity || '')}</div>
        ${item.description ? `<p class="certificate-description">${esc(item.description)}</p>` : ''}
        ${proof}
      </article>`;
    }).join('');
  }

  function setupNavigation() {
    const toggle = $('#menu-toggle');
    const nav = $('#primary-nav');
    if (!toggle || !nav) return;
    toggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
      toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open navigation');
      }
    });
  }

  async function init() {
    setupNavigation();
    $('#current-year').textContent = String(new Date().getFullYear());
    try {
      const portfolio = await readJson(CONTENT_URL);
      renderProfile(portfolio.profile);
      renderProjects({ projects: portfolio.projects });
      renderExperience({ experience: portfolio.experience });
      renderResearch({ research: portfolio.research });
      renderEvents({ events: portfolio.events });
      renderAwards({ awards: portfolio.awards });
      renderCertificates({ certificates: portfolio.certificates });
    } catch (error) {
      console.error('Portfolio content could not be loaded:', error);
      ['project-grid','experience-list','research-list','events-list','awards-list','certificate-list'].forEach(id => {
        const node = document.getElementById(id);
        if (node) node.innerHTML = '<div class="empty-note">Portfolio content is temporarily unavailable. Please try again later.</div>';
      });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
