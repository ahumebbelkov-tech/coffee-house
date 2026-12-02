
document.addEventListener('DOMContentLoaded', () => {
  // Update footer year automatically
  const year = document.querySelector('footer p');

  if (year) {
    year.textContent = year.textContent.replace(
      /© \d{4}/,
      `© ${new Date().getFullYear()}`
    );
  }

  // Smooth scrolling for internal links
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', event => {
      const targetId = link.getAttribute('href');

      if (!targetId || targetId === '#') return;

      const target = document.querySelector(targetId);

      if (target) {
        event.preventDefault();

        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
});

