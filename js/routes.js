const escapeHtml = (value) => String(value ?? '').replace(/[&<>"']/g, (char) => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
fetch('data/routes.json').then((response) => { if (!response.ok) throw new Error('Не удалось загрузить список'); return response.json(); }).then((routes) => {
  const groups = document.querySelector('#route-groups');
  const sections = [
    {id:'slow', title:'Медленный город', routes:routes.filter((route) => ['river','green','bookshops','morning'].includes(route.id))},
    {id:'notice', title:'Замечать детали', routes:routes.filter((route) => ['courtyards','details','sunset','architecture'].includes(route.id))}
  ];
  groups.innerHTML = sections.map((section) => `<section class="route-section" id="${section.id}"><span class="eyebrow">${section.id === 'slow' ? '01 — выдохнуть' : '02 — исследовать'}</span><h2>${section.title}</h2><div class="route-grid">${section.routes.map((route) => `<article class="route-card"><span class="route-icon ${escapeHtml(route.color)}" aria-hidden="true">${escapeHtml(route.icon)}</span><span class="route-meta">${escapeHtml(route.area)} · ${escapeHtml(route.mood)}</span><h3>${escapeHtml(route.title)}</h3><p>${escapeHtml(route.description)}</p><div class="route-bottom"><span>${escapeHtml(route.time)} · ${escapeHtml(route.distance)}</span><a href="request.html?route=${encodeURIComponent(route.title)}">Хочу сюда ↗</a></div></article>`).join('')}</div><a class="back-top" href="#top">К началу страницы ↑</a></section>`).join('');
}).catch(() => { document.querySelector('#route-groups').innerHTML = '<p class="loading">Не удалось загрузить маршруты. Откройте страницу через веб-сервер (например, GitHub Pages), чтобы браузер получил файл data/routes.json.</p>'; });
