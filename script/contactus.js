const contactForm = document.querySelector("#contactForm");
const contactStatus = document.querySelector("#contactStatus");
const submitButton = contactForm.querySelector('button[type="submit"]');

const EMAILJS_SERVICE_ID = "service_u0g5utm";
const EMAILJS_TEMPLATE_ID = "template_90hw1hw";
const EMAILJS_PUBLIC_KEY = "YdE6SfL4cktLW9vi-";

contactForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  contactStatus.textContent = "";
  contactStatus.classList.remove("is-error");

  if (!window.emailjs) {
    contactStatus.textContent = "The email service is unavailable. Please try again later.";
    contactStatus.classList.add("is-error");
    return;
  }

  submitButton.disabled = true;
  submitButton.textContent = "Sending...";

  try {
    await window.emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        from_name: contactForm.elements.fullName.value.trim(),
        reply_to: contactForm.elements.email.value.trim(),
        subject: contactForm.elements.subject.selectedOptions[0].textContent,
        message: contactForm.elements.message.value.trim(),
      },
      { publicKey: EMAILJS_PUBLIC_KEY },
    );

    contactStatus.textContent = "Your message has been sent. Thank you for contacting us!";
    contactForm.reset();
  } catch (error) {
    console.error("EmailJS failed to send the contact message.", error);
    contactStatus.textContent = "We couldn't send your message. Please try again.";
    contactStatus.classList.add("is-error");
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Send Message →";
  }
});
