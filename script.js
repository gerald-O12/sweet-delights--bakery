// Shared across all pages
document.addEventListener('DOMContentLoaded', () => {
    // Cart functionality
    let cartCount = 0;
    const cartElement = document.getElementById('cart-count');
    const addButtons = document.querySelectorAll('.add-to-cart');

    addButtons.forEach(button => {
        button.addEventListener('click', () => {
            cartCount++;
            cartElement.textContent = cartCount;
            alert('Added to cart!');
        });
    });

    // Theme toggle
    const themeButton = document.getElementById('theme-toggle');
    themeButton.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        if (document.body.classList.contains('dark-mode')) {
            themeButton.textContent = '☀️ Light Mode';
        } else {
            themeButton.textContent = '🌙 Dark Mode';
        }
    });

    // Dynamic greeting and date (on home page)
    if (document.getElementById('greeting')) {
        const hour = new Date().getHours();
        let greeting;
        if (hour < 12) greeting = 'Good Morning!';
        else if (hour < 18) greeting = 'Good Afternoon!';
        else greeting = 'Good Evening!';

        document.getElementById('greeting').textContent = greeting;
        document.getElementById('date').textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
    }

    // Form validation (on contact page)
    const form = document.getElementById('contact-form');
    if (form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            const email = document.getElementById('email').value;
            if (!email.includes('@')) {
                document.getElementById('form-message').textContent = 'Please enter a valid email (must contain @).';
                document.getElementById('form-message').style.color = 'red';
            } else {
                document.getElementById('form-message').textContent = 'Message sent successfully!';
                document.getElementById('form-message').style.color = 'green';
                form.reset();
            }
        });
    }
});
