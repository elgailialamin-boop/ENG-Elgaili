const languageToggle = document.querySelector('#language-toggle');
const menuToggle = document.querySelector('#menu-toggle');
const nav = document.querySelector('.nav-links');

function setLanguage(language) {
  const isEnglish = language === 'en';
  document.documentElement.lang = language;
  document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
  document.body.dir = isEnglish ? 'ltr' : 'rtl';
  document.title = isEnglish ? 'Elgaili — Resume' : 'Elgaili — السيرة الذاتية';
  document.querySelectorAll('[data-ar][data-en]').forEach((element) => {
    element.textContent = isEnglish ? element.dataset.en : element.dataset.ar;
  });
  languageToggle.textContent = isEnglish ? 'عربي' : 'EN';
  languageToggle.setAttribute('aria-label', isEnglish ? 'التبديل إلى العربية' : 'Switch to English');
  document.querySelector('.nav-links').setAttribute('aria-label', isEnglish ? 'Main navigation' : 'التنقل الرئيسي');
  document.querySelector('#menu-toggle').setAttribute('aria-label', isEnglish ? 'Open menu' : 'فتح القائمة');
  document.querySelector('.back-top').setAttribute('aria-label', isEnglish ? 'Back to top' : 'العودة إلى الأعلى');
  localStorage.setItem('cv-language', language);
}

languageToggle.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar');
});

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});

nav.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  });
});

document.querySelector('#print-cv').addEventListener('click', () => window.print());

const savedLanguage = localStorage.getItem('cv-language');
if (savedLanguage === 'en' || savedLanguage === 'ar') setLanguage(savedLanguage);
