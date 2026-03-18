document.addEventListener('DOMContentLoaded', () => {
    const filters = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');

    filters.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.filter;
            filters.forEach(f => f.classList.remove('active'));
            btn.classList.add('active');
            cards.forEach(card => {
                if (category === 'all' || card.dataset.category === category) {
                    card.style.display = '';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    cards.forEach(card => {
        const toggle = card.querySelector('.card-toggle');
        const details = card.querySelector('.card-details');
        if (toggle && details) {
            toggle.addEventListener('click', (e) => {
                e.stopPropagation();
                details.classList.toggle('expanded');
                toggle.textContent = details.classList.contains('expanded') ? 'Less' : 'More';
            });
        }
    });

    const cta = document.querySelector('.cta-btn');
    if (cta) {
        cta.addEventListener('click', (e) => {
            e.preventDefault();
            document.querySelector('#projects').scrollIntoView({ behavior: 'smooth' });
        });
    }
});
