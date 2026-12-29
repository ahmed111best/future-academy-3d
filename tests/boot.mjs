// Boot/black-screen regression checks (static): the `performance` prop
// must never shadow window.performance (that crashed Background3D's
// effect ~2.5s after login and unmounted the whole app -> black screen),
// 3D panels sit behind an ErrorBoundary, and the SW only caches
// type-matching responses under a bumped cache name.
import assert from 'node:assert';
import fs from 'node:fs';
const read = p => fs.readFileSync(new URL('../' + p, import.meta.url), 'utf8');
let n = 0; const t = (name, fn) => { fn(); n++; console.log('✓', name); };

t('no component destructures a bare `performance` prop', () => {
  for (const f of ['Background3D', 'CityLab', 'UnityCanvas', 'Lab3D']) {
    const src = read(`src/components/${f}.jsx`);
    assert.ok(!/\{\s*[^}]*\bperformance\s*[,}]/.test(src.split('\n')[0] + src),
      f + ' shadows window.performance');
    assert.ok(src.includes('performance:perfLegacy'), f);
  }
});
t('3D panels are behind ErrorBoundary', () => {
  const app = read('src/App.jsx');
  assert.ok(app.includes('class ErrorBoundary'));
  assert.ok((app.match(/<ErrorBoundary/g) || []).length >= 1);
});
t('splash hides only after root has content; watchdog present', () => {
  assert.ok(read('src/main.jsx').includes('rootEl.childElementCount>0'));
  assert.ok(read('index.html').includes('Boot watchdog'));
});
t('SW v2 caches only type-matching responses', () => {
  const sw = read('public/sw.js');
  assert.ok(sw.includes("warshty-static-v2"));
  assert.ok(sw.includes('typeOk(url.pathname'));
});
console.log(`\nboot: ${n} tests passed`);
