// Add this to your existing DOMContentLoaded event listener
// After your existing mobile menu code, add:

// Emergency button click handler
document.querySelectorAll('.btn-emergency').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Let the default WhatsApp link work
        // Optional: Add analytics or tracking here
        console.log('Emergency WhatsApp clicked');
    });
});

// WhatsApp service buttons click handlers
document.querySelectorAll('.btn-whatsapp-service, .btn-whatsapp-promo, .btn-whatsapp-large').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Let the default WhatsApp link work
        console.log('WhatsApp service button clicked:', this.textContent);
    });
});

// Area check button with location suggestion
const areaCheckBtn = document.querySelector('.btn-area-check');
if (areaCheckBtn) {
    areaCheckBtn.addEventListener('click', function(e) {
        // Don't prevent default - let WhatsApp open
        // Could add location detection here if desired
        console.log('Area check clicked');
    });
}
