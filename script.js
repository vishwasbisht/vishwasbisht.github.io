document.addEventListener('DOMContentLoaded', () => {
    // Select all links that start with '#' (internal links)
    const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');

    smoothScrollLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            // Prevent the default anchor jump behavior
            e.preventDefault();

            // Get the target ID from the link's href (e.g., #hero)
            const targetId = link.getAttribute('href');
            
            // Get the target element
            const targetElement = document.querySelector(targetId);

            if (targetElement) {
                // Calculate the position to scroll to (element's top - navbar height)
                const navbarHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navbarHeight;

                // Perform the smooth scroll
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
});