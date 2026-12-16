const GA_MEASUREMENT_ID = 'G-51CBY9F45Z';

let analyticsLoaded = false;
let analyticsTimer;

const loadAnalytics = () => {
  if (!GA_MEASUREMENT_ID || analyticsLoaded) {
    return;
  }

  analyticsLoaded = true;
  window.clearTimeout(analyticsTimer);
  ['scroll', 'pointerdown', 'keydown'].forEach((eventName) => {
    window.removeEventListener(eventName, loadAnalytics);
  });

  const analyticsScript = document.createElement('script');
  analyticsScript.async = true;
  analyticsScript.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`;
  document.head.appendChild(analyticsScript);

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = window.gtag || gtag;

  window.gtag('js', new Date());
  window.gtag('config', GA_MEASUREMENT_ID);
};

analyticsTimer = window.setTimeout(loadAnalytics, 4000);
['scroll', 'pointerdown', 'keydown'].forEach((eventName) => {
  window.addEventListener(eventName, loadAnalytics, { once: true, passive: true });
});

document.documentElement.classList.add('js');

const config = window.VINE_STUDIO_CONFIG;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
document.body.classList.add('js-enabled');

const revealElements = document.querySelectorAll('.rv, [data-reveal]');

if (revealElements.length && 'IntersectionObserver' in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add(entry.target.classList.contains('rv') ? 'in' : 'is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  revealElements.forEach((element, index) => {
    if (element.classList.contains('rv')) {
      element.style.transitionDelay = `${(index % 4) * 70}ms`;
    }
    revealObserver.observe(element);
  });
} else {
  revealElements.forEach((element) => {
    element.classList.add(element.classList.contains('rv') ? 'in' : 'is-visible');
  });
}

// Homepage design-reference mockup and service-preview interactions.
const typedText = document.querySelector('#ty');
const heroExamples = ['Pine View Homestay', 'Your café, online', 'A portfolio that works'];

if (typedText) {
  if (reducedMotion.matches) {
    typedText.textContent = heroExamples[0];
  } else {
    let exampleIndex = 0;
    let characterIndex = 0;
    let deleting = false;

    const typeNextCharacter = () => {
      const currentText = heroExamples[exampleIndex];
      typedText.textContent = currentText.slice(0, characterIndex);

      if (!deleting && characterIndex < currentText.length) {
        characterIndex += 1;
        window.setTimeout(typeNextCharacter, 85);
      } else if (!deleting) {
        deleting = true;
        window.setTimeout(typeNextCharacter, 2200);
      } else if (characterIndex > 0) {
        characterIndex -= 1;
        window.setTimeout(typeNextCharacter, 40);
      } else {
        deleting = false;
        exampleIndex = (exampleIndex + 1) % heroExamples.length;
        window.setTimeout(typeNextCharacter, 400);
      }
    };

    window.setTimeout(typeNextCharacter, 900);
  }
}

const preview = document.querySelector('#pv');

if (preview) {
  document.querySelectorAll('.sr').forEach((row) => {
    row.addEventListener('mouseenter', () => {
      preview.querySelector('strong').textContent = row.dataset.n;
      preview.querySelector('span').textContent = row.dataset.d;
      preview.classList.add('on');
    });
    row.addEventListener('mouseleave', () => preview.classList.remove('on'));
    row.addEventListener('mousemove', (event) => {
      preview.style.transform = `translate(${event.clientX + 22}px,${event.clientY + 16}px)`;
    });
  });
}

// Homepage design-reference vine drawing and sticky demo-step progression.
const vine = document.querySelector('#vine');
const vinePath = vine && vine.querySelector('path.st');
const vineLeaves = vine && vine.querySelector('g');
const steps = document.querySelector('#steps');
const stepNumber = document.querySelector('#big');
const stepItems = document.querySelectorAll('.si');
let vineLength = 1;
let vineHeight = 1;
let leafPositions = [];
let currentStep = -1;

const vineX = (y) => 28 + 10 * Math.sin(y / 110);

const updateScrollDesign = (measuredStepRect) => {
  const visibleY = window.scrollY + window.innerHeight * 0.65;
  const stepRect = steps && stepItems.length && stepNumber
    ? measuredStepRect || steps.getBoundingClientRect()
    : null;
  const progress = stepRect
    ? reducedMotion.matches
      ? 0
      : Math.min(1, Math.max(0, -stepRect.top / Math.max(1, stepRect.height - window.innerHeight)))
    : 0;
  const stepIndex = stepRect
    ? reducedMotion.matches
      ? 0
      : Math.min(stepItems.length - 1, Math.floor(progress * stepItems.length))
    : -1;

  if (vinePath) {
    vinePath.style.strokeDashoffset = reducedMotion.matches
      ? '0'
      : String(Math.max(0, vineLength - vineLength * Math.min(1, visibleY / vineHeight)));
    leafPositions.forEach(({ element, y }) => {
      element.classList.toggle('on', reducedMotion.matches || y < visibleY);
    });
  }

  if (stepRect) {
    if (stepIndex !== currentStep) {
      currentStep = stepIndex;
      stepItems.forEach((item, index) => item.classList.toggle('a', reducedMotion.matches || index === stepIndex));
      stepNumber.textContent = `0${stepIndex + 1}`;
    }
  }
};

const buildVine = () => {
  if (!vine || !vinePath || !vineLeaves) {
    return;
  }

  const footer = document.querySelector('footer');
  if (!footer) {
    return;
  }

  const H = Math.round(footer.getBoundingClientRect().bottom + window.scrollY);
  const headings = document.body.classList.contains('home-page')
    ? document.querySelectorAll('[data-leaf]')
    : document.querySelectorAll('main h2');
  const measuredStepRect = steps && stepItems.length && stepNumber
    ? steps.getBoundingClientRect()
    : null;
  const headingYs = [...headings].map((heading) => (
    heading.getBoundingClientRect().top + window.scrollY + 20
  ));
  let pathData = '';

  for (let y = 0; y <= H; y += 40) {
    pathData += `${y ? 'L' : 'M'}${vineX(y).toFixed(1)} ${y}`;
  }

  vineHeight = H;
  vine.setAttribute('height', H);
  vine.setAttribute('viewBox', `0 0 56 ${H}`);
  vinePath.setAttribute('d', pathData);
  vineLength = vinePath.getTotalLength();
  vinePath.style.strokeDasharray = String(vineLength);
  vineLeaves.replaceChildren();

  leafPositions = headingYs.map((y, index) => {
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    const leaf = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    group.setAttribute('transform', `translate(${vineX(y).toFixed(1)} ${y}) scale(${index % 2 ? 1 : -1} 1) rotate(-25)`);
    leaf.setAttribute('d', 'M0 0C6-9 18-9 24 0C18 9 6 9 0 0Z');
    leaf.setAttribute('class', 'lf');
    group.appendChild(leaf);
    vineLeaves.appendChild(group);
    return { element: leaf, y };
  });

  [[0.12, 1], [0.3, -1], [0.5, 1], [0.7, -1], [0.88, 1]].forEach(([ratio, direction]) => {
    const y = H * ratio;
    const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
    const leaf = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    group.setAttribute('transform', `translate(${vineX(y).toFixed(1)} ${y}) scale(${direction} 1) rotate(-25)`);
    leaf.setAttribute('d', 'M0 0C5-7 14-7 18 0C14 7 5 7 0 0Z');
    leaf.setAttribute('class', 'lf');
    group.appendChild(leaf);
    vineLeaves.appendChild(group);
    leafPositions.push({ element: leaf, y });
  });

  updateScrollDesign(measuredStepRect);
};

let scrollUpdatePending = false;
window.addEventListener('scroll', () => {
  if (!scrollUpdatePending) {
    scrollUpdatePending = true;
    window.requestAnimationFrame(() => {
      scrollUpdatePending = false;
      updateScrollDesign();
    });
  }
}, { passive: true });
let pageLoaded = false;
let vineResizeTimer;
const scheduleVineBuild = () => window.requestAnimationFrame(buildVine);
window.addEventListener('resize', () => {
  if (!pageLoaded) {
    return;
  }
  window.clearTimeout(vineResizeTimer);
  vineResizeTimer = window.setTimeout(scheduleVineBuild, 200);
});
window.addEventListener('load', () => {
  pageLoaded = true;
  scheduleVineBuild();
}, { once: true });
reducedMotion.addEventListener('change', updateScrollDesign);
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    if (pageLoaded) {
      scheduleVineBuild();
    }
  });
}

// Keep the floating Instagram link clear of nearby content and Instagram actions.
const instagramFloat = document.querySelector('.instagram-float');

if (instagramFloat) {
  const placeInstagramFloat = () => {
    var mobileNavigation = document.getElementById('nav') || document.querySelector('.nav');
    if (!mobileNavigation) {
      return;
    }

    instagramFloat.style.removeProperty('visibility');
    instagramFloat.style.removeProperty('bottom');

    const floatingRect = instagramFloat.getBoundingClientRect();
    const overlaps = (first, second) => (
      first.top < second.bottom
      && first.bottom > second.top
      && first.left < second.right
      && first.right > second.left
    );
    const fixedExclusions = [
      ...document.querySelectorAll('.site-footer, .contact-instagram')
    ].filter((element) => {
      const rect = element.getBoundingClientRect();
      const style = window.getComputedStyle(element);
      return style.display !== 'none'
        && style.visibility !== 'hidden'
        && rect.width
        && rect.height
        && rect.bottom > 0
        && rect.top < window.innerHeight;
    });

    if (fixedExclusions.some((element) => overlaps(
      floatingRect,
      element.getBoundingClientRect()
    ))) {
      instagramFloat.style.visibility = 'hidden';
      return;
    }

    if (!window.matchMedia('(max-width: 760px)').matches) {
      return;
    }

    const viewportHeight = document.documentElement.clientHeight;
    const minimumBottom = Math.max(0, 16 - (window.innerHeight - viewportHeight));
    const blockers = [...document.querySelectorAll('h1, h2, h3, p, a, button')]
      .filter((element) => element !== instagramFloat
        && !element.matches('.site-footer a, .contact-instagram'))
      .map((element) => {
        const rect = element.getBoundingClientRect();
        const style = window.getComputedStyle(element);
        return style.display === 'none' || style.visibility === 'hidden'
          || !rect.width || !rect.height || rect.bottom <= 0 || rect.top >= window.innerHeight
          ? null
          : rect;
      })
      .filter(Boolean);

    for (let bottom = minimumBottom; bottom <= viewportHeight - floatingRect.height - 16; bottom += 8) {
      const top = viewportHeight - floatingRect.height - bottom;
      const collides = blockers.some((rect) => (
        top < rect.bottom
        && top + floatingRect.height > rect.top
        && floatingRect.left < rect.right
        && floatingRect.right > rect.left
      ));

      if (!collides) {
        instagramFloat.style.bottom = `${bottom}px`;
        return;
      }
    }

    instagramFloat.style.visibility = 'hidden';
  };

  let instagramPositionPending = false;
  const scheduleInstagramPlacement = () => {
    if (!instagramPositionPending) {
      instagramPositionPending = true;
      window.requestAnimationFrame(() => {
        instagramPositionPending = false;
        placeInstagramFloat();
      });
    }
  };

  placeInstagramFloat();
  window.addEventListener('scroll', scheduleInstagramPlacement, { passive: true });
  window.addEventListener('resize', scheduleInstagramPlacement);
  window.addEventListener('load', scheduleInstagramPlacement, { once: true });
}

// Optional configured WhatsApp and contact-form features.
if (config && config.WHATSAPP_NUMBER) {
  const number = config.WHATSAPP_NUMBER.replace(/\D/g, '');

  if (number) {
    document.querySelectorAll('[data-whatsapp]').forEach((link) => {
      const message = link.dataset.message || 'Hi, I would like to ask about your services.';
      link.href = `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
      link.hidden = false;
    });
  }
}

const contactType = new URLSearchParams(window.location.search).get('type');
const contactHeading = document.querySelector('[data-contact-heading]');
const contactIntroduction = document.querySelector('[data-contact-introduction]');
const contactForm = document.querySelector('[data-contact-form]');

if (contactHeading && contactIntroduction) {
  const contactCopy = {
    demo: {
      heading: 'Request a free demo',
      introduction: 'Tell us about your business and what you want your website to do. We will reply on Instagram or email.'
    },
    quote: {
      heading: 'Get a quote',
      introduction: 'Tell us what you need and we will reply with a written quote before work begins.'
    }
  };
  const selectedCopy = contactCopy[contactType] || {
    heading: 'Contact Vine Studio',
    introduction: 'Tell us a little about your business and how we can help.'
  };

  const headingLabel = contactHeading.querySelector('span');
  (headingLabel || contactHeading).textContent = selectedCopy.heading;
  contactIntroduction.textContent = selectedCopy.introduction;
}

if (contactForm && config && config.FORM_ENDPOINT) {
  contactForm.hidden = false;

  const requestType = contactForm.elements.namedItem('request_type');
  if (requestType && ['demo', 'quote'].includes(contactType)) {
    requestType.value = contactType;
  }

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const status = contactForm.querySelector('[data-form-status]');
    const submitButton = contactForm.querySelector('[type="submit"]');
    const honeypot = contactForm.elements.namedItem('website');

    if (honeypot.value) {
      status.textContent = 'Your message could not be sent. Please try again.';
      status.dataset.state = 'error';
      return;
    }

    submitButton.disabled = true;
    status.textContent = 'Sending your message…';
    status.dataset.state = '';

    try {
      const response = await fetch(config.FORM_ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(contactForm)
      });

      if (!response.ok) {
        throw new Error(`Form submission failed with status ${response.status}`);
      }

      contactForm.reset();
      status.textContent = 'Thanks. Your message has been sent.';
      status.dataset.state = 'success';
    } catch (error) {
      console.error('Contact form submission failed.', error);
      status.textContent = 'We could not send your message. Please email us or message us on Instagram.';
      status.dataset.state = 'error';
    } finally {
      submitButton.disabled = false;
    }
  });
}
(function(){var n=document.querySelector('.nav'),h=document.querySelector('header');if(!n||!h)return;
var ind=document.createElement('span');ind.className='ind';n.prepend(ind);
var links=[].slice.call(n.querySelectorAll('a:not(.btn)'));
function mv(a){if(!a){ind.style.opacity=0;return}ind.style.opacity=1;ind.style.width=a.offsetWidth+'px';ind.style.transform='translateX('+a.offsetLeft+'px)'}
function home(){mv(n.querySelector('a[aria-current="page"]'))}
links.forEach(function(a){a.addEventListener('mouseenter',function(){mv(a)});a.addEventListener('focus',function(){mv(a)})});
n.addEventListener('mouseleave',home);addEventListener('resize',home);home();
function sc(){h.classList.toggle('scrolled',scrollY>24)}addEventListener('scroll',sc,{passive:true});sc()})();
(function(){
var n=document.querySelector('.nav');if(!n)return;
var mq=matchMedia('(max-width:760px)'),rm=matchMedia('(prefers-reduced-motion: reduce)');
var links=[].slice.call(n.querySelectorAll('a:not(.btn)'));if(!links.length)return;
var cur=links.filter(function(a){return a.getAttribute('aria-current')==='page'})[0]||links[0];
var pill=document.createElement('span');pill.className='nav-pill no-anim';n.insertBefore(pill,n.firstChild);
function place(a){pill.style.width=a.offsetWidth+'px';pill.style.height=a.offsetHeight+'px';pill.style.transform='translate('+a.offsetLeft+'px,'+a.offsetTop+'px)'}
function init(){
if(!mq.matches){n.classList.remove('pill-ready');return}
links.forEach(function(l){l.classList.remove('is-active')});
pill.classList.add('no-anim');place(cur);
void pill.offsetWidth;
n.classList.add('pill-ready');
requestAnimationFrame(function(){requestAnimationFrame(function(){pill.classList.remove('no-anim')})})}
init();
addEventListener('load',init);addEventListener('resize',init);
addEventListener('pageshow',function(e){if(e.persisted)init()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(init);
links.forEach(function(a){a.addEventListener('click',function(e){
if(!mq.matches||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0||a===cur)return;
var u=new URL(a.href,location.href);if(u.origin!==location.origin)return;
if(rm.matches)return;
e.preventDefault();
links.forEach(function(l){l.classList.remove('is-active')});
a.classList.add('is-active');place(a);
setTimeout(function(){location.href=a.href},280)})});
})();
