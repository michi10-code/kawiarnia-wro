const tabs = document.querySelectorAll('.tab');
const contents = document.querySelectorAll('.tab-content');

tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        
        // Zdejmij aktywność ze wszystkich
        tabs.forEach(t => t.classList.remove('active'));
        contents.forEach(c => c.classList.remove('active-content'));

        // Dodaj aktywność do klikniętego przycisku
        tab.classList.add('active');

        // Pokaż odpowiednią sekcję
        const targetId = tab.getAttribute('data-target');
        document.getElementById(targetId).classList.add('active-content');
    });
});