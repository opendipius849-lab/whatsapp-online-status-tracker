document.addEventListener('DOMContentLoaded', () => {
    
    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Example: Initialize a placeholder chart if needed later
    // const ctx = document.getElementById('myChart');
    // if(ctx) {
    //     new Chart(ctx, {
    //         type: 'line',
    //         data: { /* ... */ },
    //         options: { responsive: true }
    //     });
    // }

    console.log("WhatsApp Tracker UI Loaded");
});
