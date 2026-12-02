'use strict';
const profile = window.PROFILE;
const $ = (selector) => document.querySelector(selector);
const el = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text) node.textContent = text;
  return node;
};
const safeURL = (value) => {
  try { const url = new URL(value); return ['https:', 'http:'].includes(url.protocol) ? url.href : ''; }
  catch { return ''; }
};
function appendProfileText(node, text) {
  node.replaceChildren();
  const profileLinks = {
    'HCP Lab': 'https://www.sysu-hcp.net/',
    'Human Cyber Physical Intelligence Integration (HCP) Lab': 'https://www.sysu-hcp.net/',
    'Liang Lin': 'https://scholar.google.com/citations?user=Nav8m8gAAAAJ&hl=zh-CN',
    'Guangrun Wang': 'https://scholar.google.com/citations?hl=zh-CN&user=nuHIZx0AAAAJ'
  };
  const linkedNames = /((?:Human Cyber Physical Intelligence Integration \(HCP\)|HCP) Lab|Liang Lin|Guangrun Wang)/g;
  text.split(linkedNames).forEach(part => {
    if (Object.hasOwnProperty.call(profileLinks, part)) {
      const link = el('a', 'inline-link', part);
      link.href = profileLinks[part];
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      node.append(link);
    } else {
      node.append(document.createTextNode(part));
    }
  });
}
document.querySelectorAll('[data-profile]').forEach(node => {
  const value = profile[node.dataset.profile];
  if (typeof value === 'string') appendProfileText(node, value);
});
document.title = `${profile.name} — Embodied Intelligence`;
if (profile.avatar) {
  const portrait = el('img');
  portrait.alt = `${profile.name} portrait`;
  portrait.width = 128;
  portrait.height = 128;
  const crop = profile.avatarCrop || {};
  const zoom = Math.max(1, Number(crop.zoom) || 1);
  const cropX = Math.max(.5 / zoom, Math.min(1 - .5 / zoom, Number(crop.x) || .5));
  const cropY = Math.max(.5 / zoom, Math.min(1 - .5 / zoom, Number(crop.y) || .5));
  portrait.dataset.cropZoom = zoom;
  portrait.dataset.cropX = cropX;
  portrait.dataset.cropY = cropY;
  portrait.style.width = portrait.style.height = `${zoom * 100}%`;
  portrait.style.left = `${(0.5 - cropX * zoom) * 100}%`;
  portrait.style.top = `${(0.5 - cropY * zoom) * 100}%`;
  portrait.addEventListener('load', () => {
    const texture = el('span', 'avatar-texture');
    texture.append(portrait);
    $('#avatar-frame').replaceChildren(texture);
  });
  portrait.src = profile.avatar;
}
$('#year').textContent = new Date().getFullYear();
profile.news.forEach(item => {
  const row = el('div', 'news-item');
  const announcement = el('p');
  const icon = el('span', 'news-icon', item.icon || '🎉');
  icon.setAttribute('aria-hidden', 'true');
  announcement.append(icon);
  const url = safeURL(item.linkUrl);
  const position = item.linkText ? item.text.indexOf(item.linkText) : -1;
  if (url && position >= 0) {
    const link = el('a', 'inline-link', item.linkText);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    announcement.append(
      document.createTextNode(item.text.slice(0, position)),
      link,
      document.createTextNode(item.text.slice(position + item.linkText.length))
    );
  } else {
    announcement.append(document.createTextNode(item.text));
  }
  const date = el('time', '', item.date);
  if (/^\d{4}\.\d{2}$/.test(item.date)) date.dateTime = item.date.replace('.', '-');
  row.append(date, announcement);
  $('#news-items').append(row);
});
function timeline(items, selector) {
  items.forEach(item => {
    const row = el('article', 'timeline-item');
    const detail = el('p');
    appendProfileText(detail, item.detail);
    const heading = el('h4');
    const url = safeURL(item.url);
    if (url) {
      const link = el('a', 'inline-link', item.title);
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      heading.append(link);
    } else {
      heading.textContent = item.title;
    }
    row.append(el('small', '', item.date), heading, detail);
    $(selector).append(row);
  });
}
timeline(profile.education, '#education-list');
timeline(profile.internships, '#internship-list');
const prizeMedals = { 'First Prize': '🥇', 'Second Prize': '🥈', 'Third Prize': '🥉' };
profile.awards.forEach(award => {
  const separator = award.indexOf(' · ');
  const group = el('div', 'award-year-group');
  const year = el('span', 'award-year', award.slice(0, separator));
  const entries = el('div', 'award-entries');
  award.slice(separator + 3).split(';').forEach(entry => {
    const row = el('p');
    entry.trim().split(/(First Prize|Second Prize|Third Prize)/g).forEach(part => {
      if (!prizeMedals[part]) {
        row.append(document.createTextNode(part));
        return;
      }
      const prize = el('span', 'award-prize');
      const medal = el('span', 'award-medal', prizeMedals[part]);
      medal.setAttribute('aria-hidden', 'true');
      prize.append(medal, document.createTextNode(part));
      row.append(prize);
    });
    entries.append(row);
  });
  group.append(year, entries);
  $('#awards-list').append(group);
});
// Publication figures are downloaded from the original arXiv/CVF papers.
const dialog = $('#project-dialog');
function publicationLinks(project) {
  const links = el('div', 'publication-links');
  (project.links || []).forEach(resource => {
    const url = safeURL(resource.url);
    if (!url) return;
    const link = el('a', 'resource-link', resource.label);
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.setAttribute('aria-label', `${project.title}: ${resource.label}`);
    links.append(link);
  });
  return links;
}
function openPublication(project) {
  $('#dialog-title').textContent = project.fullTitle || project.title;
  $('#dialog-description').textContent = project.description;
  $('#dialog-tags').replaceChildren(...project.tags.map(tag => el('span', '', tag)));
  dialog.querySelector('.eyebrow').textContent = project.category;
  dialog.querySelector('.dialog-note').textContent = project.authors || '';
  const image = $('#dialog-image');
  image.src = project.image;
  image.alt = project.imageAlt;
  $('#dialog-links').replaceChildren(publicationLinks(project));
  dialog.showModal();
}
profile.projects.forEach((project, index) => {
  const article = el('article', 'publication');
  const headingID = `publication-title-${index}`;
  article.setAttribute('aria-labelledby', headingID);
  const figure = el('figure', 'publication-figure');
  const preview = el('button', 'paper-preview');
  preview.type = 'button';
  preview.setAttribute('aria-label', `Enlarge ${project.title} figure`);
  const image = el('img');
  image.src = project.image;
  image.alt = project.imageAlt;
  image.width = project.imageWidth;
  image.height = project.imageHeight;
  image.loading = 'lazy';
  image.decoding = 'async';
  preview.append(image);
  preview.addEventListener('click', () => openPublication(project));
  figure.append(preview);
  const content = el('div', 'publication-content');
  const meta = el('div', 'publication-meta');
  meta.append(el('span', 'publication-venue', project.category), el('span', 'publication-role', project.authors));
  const heading = el('h3');
  heading.id = headingID;
  const title = el('button', 'publication-title', project.fullTitle || project.title);
  title.type = 'button';
  title.addEventListener('click', () => openPublication(project));
  heading.append(title);
  content.append(meta, heading, el('p', 'publication-summary', project.summary), publicationLinks(project));
  article.append(figure, content);
  $('#publication-list').append(article);
});
$('.dialog-close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const rect = dialog.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
});
function contact(label, url, primary) {
  const node = el(url ? 'a' : 'button', `button ${primary ? 'primary' : 'secondary'}`, label);
  if (url) {
    node.href = url;
    if (!url.startsWith('mailto:')) { node.target = '_blank'; node.rel = 'noopener noreferrer'; }
  } else {
    node.type = 'button';
    node.addEventListener('click', () => { $('#contact-status').textContent = `${label} details are not available yet.`; });
  }
  $('#contact-actions').append(node);
}
contact('Email me', profile.email ? `mailto:${profile.email}` : '', true);
contact('GitHub', safeURL(profile.github), false);
