
document.addEventListener('DOMContentLoaded', function() {

  const menuBtn = document.getElementById('menuBtn');
  const navDrawer = document.getElementById('navDrawer');
  const closeNav = document.getElementById('closeNav');


  menuBtn?.addEventListener('click', () => {
    navDrawer.classList.add('show');
    navDrawer.setAttribute('aria-hidden','false');
  });


  closeNav?.addEventListener('click', () => {
    navDrawer.classList.remove('show');
    navDrawer.setAttribute('aria-hidden','true');
  });


  document.querySelectorAll('.drawer-link').forEach(a => {
    a.addEventListener('click', () => navDrawer.classList.remove('show'));
  });


  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {

      e.preventDefault();
      const target = document.querySelector(link.getAttribute('href'));
      if (target) target.scrollIntoView({behavior:'smooth', block:'start'});
    });
  });


  document.getElementById('viewWorks')?.addEventListener('click', () => {
    document.getElementById('works')?.scrollIntoView({behavior:'smooth'});
  });

  document.getElementById('seeSkills')?.addEventListener('click', () => {
    document.getElementById('about')?.scrollIntoView({behavior:'smooth'});
  });


  document.getElementById('downloadCV')?.addEventListener('click', () => {
    const url = 'assets/jezza-cv.pdf';
    fetch(url, { method: 'HEAD' })
      .then(res => {
        if (res.ok) {
          const a = document.createElement('a');
          a.href = url;
          a.download = 'Jezza-Lozada-CV.pdf';
          document.body.appendChild(a);
          a.click();
          a.remove();
        } else {
          alert('CV not found in assets/. Please add jezza-cv.pdf or change the URL in script.js');
        }
      }).catch(()=> {
        alert('Could not find CV file. Put jezza-cv.pdf in assets/ or change the download url in script.js');
      });
  });
});


function openMail(){
  const mail = 'mailto:youremail@example.com?subject=Hello%20Jezza&body=Hi%20Jezza%2C%0A%0AI%27d%20like%20to%20talk%20about...';
  window.location.href = mail;
}