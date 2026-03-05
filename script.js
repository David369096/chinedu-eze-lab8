// 1. Sticky Header Effect
window.onscroll = function() {
    scrollFunction();
};

function scrollFunction() {
    const header = document.querySelector(".main-nav");
    const backToTopBtn = document.getElementById("backToTop");

    // Make header smaller/sticky when scrolling
    if (document.body.scrollTop > 80 || document.documentElement.scrollTop > 80) {
        header.style.boxShadow = "0 2px 10px rgba(0,0,0,0.3)";
        backToTopBtn.style.display = "block";
    } else {
        header.style.boxShadow = "none";
        backToTopBtn.style.display = "none";
    }
}

// 2. Smooth Scroll to Top
document.getElementById("backToTop").addEventListener("click", function() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// 3. Simple Alert for "Start Your Project" buttons
const ctaButtons = document.querySelectorAll(".cta-button");
ctaButtons.forEach(button => {
    button.addEventListener("click", function() {
        alert("Thank you for your interest! Our technical team will reach out with a quote within 24 hours.");
    });
});
// Form Submission Logic
const inquiryForm = document.getElementById('inquiryForm');
const formResponse = document.getElementById('formResponse');

if(inquiryForm) {
    inquiryForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Stop page refresh
        
        // Hide form, show success message
        inquiryForm.style.display = 'none';
        formResponse.style.display = 'block';
        
        console.log("Inquiry received by Information Technology Dept.");
    });
}