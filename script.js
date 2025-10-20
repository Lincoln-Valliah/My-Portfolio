// Basic JavaScript for Lincoln M.K. Valliah Portfolio

// Display current year automatically in the footer
const footer = document.querySelector('footer p');
if (footer) {
  const currentYear = new Date().getFullYear();
  footer.innerHTML = `© ${currentYear} Lincoln M.K. Valliah — All Rights Reserved`;
}

// Smooth scroll for navigation links
const links = document.querySelectorAll('a[href^="#"]');
links.forEach(link => {
  link.addEventListener('click', function(e) {
    e.preventDefault();
    const targetId = this.getAttribute('href').substring(1);
    const targetElement = document.getElementById(targetId);
    if (targetElement) {
      window.scrollTo({
        top: targetElement.offsetTop - 20,
        behavior: 'smooth'
      });
    }
  });
});

// Simple contact alert for demo
const contactSection = document.getElementById('contact');
if (contactSection) {
  const contactEmail = contactSection.querySelector('p');
  if (contactEmail) {
    contactEmail.addEventListener('click', () => {
      alert('You can contact Lincoln at lincoln@example.com');
    });
  }
}
