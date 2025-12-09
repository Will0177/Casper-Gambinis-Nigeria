// Contact Form Handling

document.addEventListener('DOMContentLoaded', () => {
  const contactForm = document.getElementById('contactForm');
  const formMessage = document.getElementById('formMessage');

  contactForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    // Get form data
    const formData = {
      fullName: document.getElementById('fullName').value,
      phoneNumber: document.getElementById('phoneNumber').value,
      email: document.getElementById('email').value,
      message: document.getElementById('message').value
    };

    // Show loading state
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalButtonText = submitButton.innerHTML;
    submitButton.innerHTML = 'Sending...';
    submitButton.disabled = true;

    // Simulate form submission (replace with actual API call)
    try {
      // In a real implementation, you would send this to your backend
      // Example: await fetch('/api/contact', { method: 'POST', body: JSON.stringify(formData) });
      
      // Simulate API delay
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Show success message
      formMessage.classList.remove('hidden');
      formMessage.classList.add('text-green-400');
      formMessage.classList.remove('text-red-400');
      formMessage.textContent = 'Thank you! Your message has been sent. We\'ll get back to you soon.';

      // Reset form
      contactForm.reset();

      // Reset button after 3 seconds
      setTimeout(() => {
        submitButton.innerHTML = originalButtonText;
        submitButton.disabled = false;
        formMessage.classList.add('hidden');
      }, 3000);

      // Log to console (in production, this would be sent to hello@crownect.com)
      console.log('Form submission:', formData);
      
      // Note: In production, implement actual email sending via backend
      // This could be done with services like EmailJS, Formspree, or a custom backend

    } catch (error) {
      // Show error message
      formMessage.classList.remove('hidden');
      formMessage.classList.add('text-red-400');
      formMessage.classList.remove('text-green-400');
      formMessage.textContent = 'Sorry, there was an error sending your message. Please try again or contact us directly.';

      // Reset button
      submitButton.innerHTML = originalButtonText;
      submitButton.disabled = false;
    }
  });
});

