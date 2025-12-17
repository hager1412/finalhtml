
document.addEventListener('DOMContentLoaded', () => {
    const menuBtn = document.getElementById('menuBtn');
    const navLinks = document.querySelector('.nav-links');
    if (menuBtn && navLinks) {
        menuBtn.addEventListener('click', () => {
            navLinks.classList.toggle('active');
        });
    }

   
    const darkModeBtn = document.getElementById('darkModeBtn');
    if (darkModeBtn) {

        
        if (localStorage.getItem('darkMode') === 'true') {
            document.body.classList.add('dark-mode');
        }

       
        darkModeBtn.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');


            if (document.body.classList.contains('dark-mode')) {
                localStorage.setItem('darkMode', 'true');
            } else {
                localStorage.setItem('darkMode', 'false');
            }
        });

    } else {
        console.warn('Dark Mode button not found on this page.');
    }
});