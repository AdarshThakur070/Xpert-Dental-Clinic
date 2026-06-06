const phoneNumber = '918708253945';
const whatsappText = encodeURIComponent('Hello Xpert Dental Care, I would like to book an appointment.');
const whatsappUrl = `https://wa.me/${phoneNumber}?text=${whatsappText}`;

const whatsappButtons = document.querySelectorAll('.btn-whatsapp');
whatsappButtons.forEach((button) => {
  button.addEventListener('click', () => {
    window.open(whatsappUrl, '_blank');
  });
});

const headerWhatsappBtn = document.getElementById('headerWhatsappBtn');
if (headerWhatsappBtn) {
  headerWhatsappBtn.addEventListener('click', () => {
    window.open(whatsappUrl, '_blank');
  });
}
