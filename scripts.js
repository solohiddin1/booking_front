// Initialize language switcher
document.addEventListener('DOMContentLoaded', function() {
    // Language switcher functionality
    const languageButtons = document.querySelectorAll('.language-btn');
    languageButtons.forEach(button => {
        button.addEventListener('click', function() {
            languageButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            // Here you would typically update the page content to the selected language
        });
    });

    // Toast notification function
    window.showToast = function(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = `fixed bottom-4 right-4 px-6 py-3 rounded-lg shadow-lg text-white ${
            type === 'success' ? 'bg-green-500' : 
            type === 'error' ? 'bg-red-500' : 'bg-blue-500'
        }`;
        toast.textContent = message;
        document.body.appendChild(toast);
        
        setTimeout(() => {
            toast.remove();
        }, 3000);
    };
});

// Service booking functionality
function bookService(serviceId) {
    // In a real app, this would make an API call to book the service
    console.log(`Booking service with ID: ${serviceId}`);
    showToast('Service booked successfully!', 'success');
}