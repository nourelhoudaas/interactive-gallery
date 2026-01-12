function toggleTheme() {
    document.body.classList.toggle('dark-mode');
    const button = document.querySelector('.theme-toggle');
    const text = button.querySelector('.toggle-text');
    
    if (document.body.classList.contains('dark-mode')) {
        text.textContent = 'Mode clair';
    } else {
        text.textContent = 'Mode sombre';
    }
}

function toggleFavorite(button) {
    button.classList.toggle('active');
}

document.addEventListener('DOMContentLoaded', function() {
    const addButtons = document.querySelectorAll('.add-btn');
    
    addButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            this.textContent = 'Ajouté ✓';
            this.style.background = '#10b981';
            
            setTimeout(() => {
                this.textContent = 'Ajouter';
                this.style.background = '';
            }, 1500);
        });
    });
});