document.documentElement.classList.add('js');

const compare = document.querySelector('.compare');
if (compare) {
  const range = compare.querySelector('input[type="range"]');
  const after = compare.querySelector('.after');
  const tagAfter = compare.querySelector('.tag-after');
  const desc = document.querySelector('.look-desc');
  const setPos = (v) => compare.style.setProperty('--pos', v + '%');
  range.addEventListener('input', () => setPos(range.value));
  setPos(range.value);

  document.querySelectorAll('.looks input[name="look"]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      after.src = input.dataset.src;
      after.alt = input.dataset.alt;
      tagAfter.textContent = input.dataset.name;
      desc.textContent = input.dataset.desc;
      range.setAttribute('aria-valuetext', input.dataset.name);
    });
  });

  // Film-strip frames deep-link to a look in the gallery.
  document.querySelectorAll('[data-look]').forEach((link) => {
    link.addEventListener('click', () => {
      const target = document.querySelector('.looks input[value="' + link.dataset.look + '"]');
      if (target) { target.checked = true; target.dispatchEvent(new Event('change')); }
    });
  });
}

document.querySelectorAll('.copy').forEach((btn) => {
  btn.hidden = false;
  const label = btn.textContent;
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy || btn.parentElement.querySelector('pre, code').textContent.trim();
    try {
      await navigator.clipboard.writeText(text);
      btn.textContent = btn.dataset.done;
      btn.dataset.state = 'done';
    } catch {
      btn.textContent = btn.dataset.fail;
    }
    setTimeout(() => { btn.textContent = label; delete btn.dataset.state; }, 1800);
  });
});

const search = document.querySelector('#profile-search');
if (search) {
  const box = search.closest('.search');
  const out = box.querySelector('output');
  const brands = [...document.querySelectorAll('.brand')];
  box.hidden = false;
  const norm = (s) => s.toLowerCase().replace(/\s+/g, ' ').trim();
  search.addEventListener('input', () => {
    const q = norm(search.value);
    let total = 0;
    brands.forEach((brand) => {
      let n = 0;
      brand.querySelectorAll('li').forEach((li) => {
        const hit = !q || norm(li.textContent).includes(q);
        li.hidden = !hit;
        if (hit) n++;
      });
      brand.hidden = n === 0;
      brand.open = Boolean(q) && n > 0;
      total += n;
    });
    out.textContent = q ? out.dataset.template.replace('{n}', total) : '';
  });
}
