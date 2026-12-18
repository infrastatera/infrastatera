// InfraStatera — demo catalog.
//
// To add a demo, copy one block below and fill it in. That's it: the /demo page
// builds its cards from this list. Put screenshots in assets/img/ (a desktop
// shot about 800x500 and, optionally, a phone shot about 780x1688).
//
//   group:       which section it appears in: 'contractors', 'inspections' or 'websites' (see INFRASTATERA_DEMO_GROUPS)
//   need:        optional; which /start answer the "Build one like this" button preselects (default: website or app)
//   status:      short label shown above the title ("New demo", "Deployed in the field", "Beta"...)
//   title:       demo name
//   description: one or two sentences
//   tags:        a few short keywords
//   url:         link to the live demo
//   desktop:     desktop screenshot path + alt text
//   phone:       optional phone screenshot path + alt text (remove the line if none)

window.INFRASTATERA_DEMOS = [
  {
    status: 'New demo',
    group: 'websites',
    title: 'Land Surveying Website',
    description: 'A website for a land surveying firm: a sample boundary plat that draws itself with real bearings and distances, a step-by-step survey quote request, project fees by agency and a capability statement PDF. Built for a fictional company, Benchline Land Surveying.',
    tags: ['Websites', 'Surveying', 'Quote requests', 'Capability statement'],
    url: 'https://benchline-survey-demo.vercel.app/',
    desktop: { src: 'assets/img/benchline-survey-office.jpg', alt: 'Benchline Land Surveying homepage: the headline "We find the lines, then we prove them." beside a photo of a surveyor holding a GPS pole over a monument' },
    phone: { src: 'assets/img/benchline-survey-phone.jpg', alt: 'Benchline Land Surveying on a phone: headline, request-a-survey-quote button, DBE and WBE certifications and license number' }
  },
  {
    status: 'Live demo',
    group: 'websites',
    title: 'Underground & Striping Website',
    description: 'A website for a pipeline and striping subcontractor: a to-scale street cross-section of the work, safety record (EMR and incident rate), the equipment fleet by unit number, a job photo gallery and a service-area map. Built for a fictional company, Marrick Underground & Striping.',
    tags: ['Websites', 'Underground', 'Safety record', 'Equipment fleet'],
    url: 'https://marrick-underground-demo.vercel.app/',
    desktop: { src: 'assets/img/marrick-underground-office.jpg', alt: 'Marrick Underground & Striping homepage: the headline "We dig the street, lay the pipe and stripe it back." beside a photo of an excavator digging a water main trench' },
    phone: { src: 'assets/img/marrick-underground-phone.jpg', alt: 'Marrick Underground & Striping on a phone: trench photo, headline, request-a-bid button and DBE and DVBE certifications' }
  },
  {
    status: 'Live demo',
    group: 'websites',
    title: 'Subcontractor Website',
    description: 'A website for an electrical and ITS subcontractor: DBE and SBE certifications up front, a project list with agency and contract value for each job, a one-page capability statement PDF and a careers page. Built for a fictional company, Tessmer Electric & ITS.',
    tags: ['Websites', 'Subcontractors', 'Capability statement', 'Mobile-first'],
    url: 'https://tessmer-electric-demo.vercel.app/',
    desktop: { src: 'assets/img/tessmer-electric-office.jpg', alt: 'Tessmer Electric & ITS homepage: the headline "Signals, lighting and fiber for public roads." above a photo of a signal crew in an aerial lift, tagged with numbered plan-sheet keynotes' },
    phone: { src: 'assets/img/tessmer-electric-phone.jpg', alt: 'Tessmer Electric & ITS on a phone: headline, request-a-bid button, keynoted jobsite photo and the DBE and SBE certifications' }
  },
  {
    status: 'Live demo',
    group: 'websites',
    title: 'Supplier Website',
    description: 'A website for a traffic-signal parts distributor: a catalog with stock at each branch, approved-list items, and a quote form that takes a full bid item list. Built for a fictional company, Halden Signal Supply.',
    tags: ['Websites', 'Suppliers', 'Quote requests', 'Mobile-first'],
    url: 'https://halden-signal-supply-demo.vercel.app/',
    desktop: { src: 'assets/img/halden-supply-office.jpg', alt: 'Halden Signal Supply homepage: a crew on a lift at a traffic signal behind the headline "Signal parts, on the shelf." and a quote form for category, quantity and branch' },
    phone: { src: 'assets/img/halden-supply-phone.jpg', alt: 'Halden Signal Supply on a phone: headline, short intro and the start-a-quote form' }
  },
  {
    status: 'Live demo',
    group: 'contractors',
    need: 'bidding',
    title: 'Caltrans Bid Finder',
    description: 'Every advertised Caltrans project in your districts, filtered by estimate and scanned for electrical bid items. Track each bid from new to bidding and get email alerts when a match is posted.',
    tags: ['Bidding', 'Caltrans', 'Electrical', 'Email alerts'],
    url: 'https://caltrans-bid-finder-demo.vercel.app/',
    desktop: { src: 'assets/img/bid-finder-office.jpg', alt: 'Caltrans Bid Finder: filters for district and estimate above a table of advertised projects with bid dates and electrical items found' },
    phone: { src: 'assets/img/bid-finder-phone.jpg', alt: 'Caltrans Bid Finder on a phone: district and estimate filters, email alert settings and the project list' }
  },
  {
    status: 'Live demo',
    group: 'contractors',
    need: 'automate',
    title: 'Submittal Generator',
    description: 'Fill a short form and download a formatted submittal cover sheet as Word or PDF. Numbering and revisions (004-R1) are handled for you, with a live preview as you type.',
    tags: ['Submittals', 'Caltrans', 'Word & PDF', 'Revisions'],
    url: 'https://submittal-generator-demo.vercel.app/',
    desktop: { src: 'assets/img/submittal-office.jpg', alt: 'Submittal Generator: form on the left with submittal number 001 and a live preview of the formatted cover sheet on the right' },
    phone: { src: 'assets/img/submittal-phone.jpg', alt: 'Submittal Generator on a phone: the form above a live preview of the submittal cover sheet' }
  },
  {
    status: 'Live demo',
    group: 'inspections',
    title: 'Defect Capture',
    description: 'Photograph a concrete defect, rate it with AASHTO condition states and pin it on the map. Engineers review it from the office instantly and flag repair, reinforce or revisit.',
    tags: ['Inspections', 'AASHTO', 'Map review', 'PDF export'],
    url: 'https://mab899195.github.io/defect-capture-demo/',
    desktop: { src: 'assets/img/defect-capture-office.jpg', alt: 'Office view of Defect Capture: a map of defects colored by condition state beside a list sorted worst first' },
    phone: { src: 'assets/img/defect-capture-phone.jpg', alt: 'Field view of Defect Capture on a phone: defect cards with photos and condition states' }
  },
  {
    status: 'Deployed in the field',
    group: 'contractors',
    title: 'Field Management App',
    description: "Daily logs, plans and material requests from the foreman's phone to the office dashboard. In daily use by a Caltrans contractor's crew.",
    tags: ['Daily logs', 'Material requests', 'Submittals & RFIs', 'Multi-project'],
    url: 'https://kanaan-pm-demo.vercel.app',
    desktop: { src: 'assets/img/field-app-office.jpg', alt: 'Office dashboard of the Field Management App showing projects, working days, submittals, RFIs and material requests' },
    phone: { src: 'assets/img/field-app-phone.jpg', alt: 'Field app on a phone showing working day 60 of 180 and buttons for material requests, tasks, photos and daily reports' }
  }
];

// Sections on the /demo page, in order. Each demo's `group` must match an id here.
window.INFRASTATERA_DEMO_GROUPS = [
  { id: 'contractors', title: 'For contractors', lead: 'Apps that replace spreadsheets and paperwork for bidding, submittals, material requests and daily logs.' },
  { id: 'inspections', title: 'For engineers and inspectors', lead: 'Capture defects on site and review them from the office.' },
  { id: 'websites', title: 'Websites', lead: 'Sites for subcontractors, suppliers and survey firms on agency work: certifications, past projects, capability statement and quote or bid forms.' }
];

// Renders the catalog into any element with [data-demo-grid].
// Image paths are relative to the site root; data-base adjusts them for pages in subfolders.
(function () {
  'use strict';
  var grid = document.querySelector('[data-demo-grid]');
  if (!grid || !window.INFRASTATERA_DEMOS) return;
  var base = grid.getAttribute('data-base') || '';

  function el(tag, cls, text) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text != null) node.textContent = text;
    return node;
  }

  function img(spec, w, h) {
    var i = document.createElement('img');
    i.src = base + spec.src;
    i.alt = spec.alt || '';
    i.width = w; i.height = h;
    i.loading = 'lazy';
    return i;
  }

  var groups = window.INFRASTATERA_DEMO_GROUPS || [];
  var grids = {};
  if (groups.length) {
    groups.forEach(function (g) {
      var items = window.INFRASTATERA_DEMOS.filter(function (d) { return d.group === g.id; });
      if (!items.length) return;
      var section = el('section', 'demo-group');
      section.id = g.id;
      section.setAttribute('aria-labelledby', g.id + '-h');
      var head = el('div', 'demo-group-head');
      var h = el('h2', null, g.title); h.id = g.id + '-h';
      head.appendChild(h);
      head.appendChild(el('p', null, g.lead));
      section.appendChild(head);
      grids[g.id] = el('div', 'demo-grid');
      section.appendChild(grids[g.id]);
      grid.appendChild(section);
    });
  } else {
    grid.classList.add('demo-grid');
  }
  var titleTag = groups.length ? 'h3' : 'h2';

  window.INFRASTATERA_DEMOS.forEach(function (d) {
    var card = el('article', 'demo-card');

    var media = el('a', 'demo-card-media');
    media.href = d.url; media.target = '_blank'; media.rel = 'noopener';
    media.setAttribute('aria-label', 'Open the ' + d.title + ' demo');
    var stage = el('div', 'device-stage device-stage--card');
    var browser = el('div', 'device-browser');
    var bar = el('div', 'device-bar');
    bar.setAttribute('aria-hidden', 'true');
    bar.appendChild(el('span')); bar.appendChild(el('span')); bar.appendChild(el('span'));
    browser.appendChild(bar);
    browser.appendChild(img(d.desktop, 800, 500));
    stage.appendChild(browser);
    if (d.phone) {
      var phone = el('div', 'device-phone');
      phone.appendChild(img(d.phone, 780, 1688));
      stage.appendChild(phone);
    } else {
      stage.classList.add('device-stage--no-phone');
    }
    media.appendChild(stage);
    card.appendChild(media);

    var body = el('div', 'demo-card-body');
    body.appendChild(el('p', 'tier', d.status));
    body.appendChild(el(titleTag, null, d.title));
    body.appendChild(el('p', 'demo-card-text', d.description));
    if (d.tags && d.tags.length) {
      var tags = el('ul', 'tags');
      d.tags.forEach(function (t) { tags.appendChild(el('li', null, t)); });
      body.appendChild(tags);
    }
    var actions = el('div', 'demo-actions');
    var open = el('a', 'btn btn-primary', 'Open demo');
    open.href = d.url; open.target = '_blank'; open.rel = 'noopener';
    var talk = el('a', 'btn btn-outline', 'Build one like this');
    var need = d.need || (d.group === 'websites' ? 'website' : 'app');
    talk.href = base + 'start/?need=' + need + '&demo=' + encodeURIComponent(d.title);
    actions.appendChild(open); actions.appendChild(talk);
    body.appendChild(actions);
    card.appendChild(body);

    (grids[d.group] || grid).appendChild(card);
  });

  // The sections are built after the page loads, so go to the one in the address (demo/#contractors). #tools is the old name.
  var hash = location.hash.slice(1);
  var target = hash && document.getElementById(hash === 'tools' ? 'contractors' : hash);
  if (target && grid.contains(target)) target.scrollIntoView();
})();
