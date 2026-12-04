
// Simple functionality to add/remove a lil leaf on a selected section
const links = document.querySelectorAll('.sidebar a');

/** Function to toggle on-off a lil leaf icon for a sidebar link if it is the currently selected one */
function toggleLeaf() {
  // Default to first in-page link if page loads without #fragment
  let current = links[0]?.getAttribute('href');

  // location.hash is when a page loads like ".../index.html#overview"
  if (location.hash) {
    // this is the link the hash is referring to
    const target = document.querySelector(location.hash);
    // Nested targets (e.g. #bcan) resolve to their parent section (#projectsFull).
    const section = target?.closest('section[id]');
    current = section ? '#' + section.id : location.hash;
  }

  // this uses a neat CSS trick that relies on the 'aria-current' tag to determine which sidebar link is active
  links.forEach(a => 
    a.toggleAttribute('aria-current', a.getAttribute('href') === current)
  );
}

addEventListener('hashchange', toggleLeaf);
toggleLeaf();