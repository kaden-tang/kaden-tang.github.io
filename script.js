// Which section opens first: publications, projects, coursework or teaching
const FIRST_TAB = 'publications';

const tabs = [...document.querySelectorAll('[role="tab"]')];
const nameOf = (tab) => tab.id.replace('tab-', '');

function show(name) {
  for (const tab of tabs) {
    const selected = nameOf(tab) === name;
    tab.setAttribute('aria-selected', selected);
    tab.tabIndex = selected ? 0 : -1;
    document.getElementById('panel-' + nameOf(tab)).hidden = !selected;
  }
}

// Links such as yoursite/#projects open that tab directly
function showFromAddress() {
  const name = location.hash.slice(1);
  if (tabs.some((tab) => nameOf(tab) === name)) show(name);
}

tabs.forEach((tab, i) => {
  tab.addEventListener('click', () => {
    show(nameOf(tab));
    history.replaceState(null, '', '#' + nameOf(tab));
  });
  tab.addEventListener('keydown', (event) => {
    const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
    if (!step) return;
    const next = tabs[(i + step + tabs.length) % tabs.length];
    next.focus();
    next.click();
  });
});

show(FIRST_TAB);
showFromAddress();
window.addEventListener('hashchange', showFromAddress);
