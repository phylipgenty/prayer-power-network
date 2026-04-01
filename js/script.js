// Mobile menu toggle
const menuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
if (menuBtn) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
  });
}
// Close menu on link click (optional)
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => navLinks.classList.remove('active'));
});

// Simple scroll animation: reveal cards on scroll
const cards = document.querySelectorAll('.glass-card, .pastor-highlight');
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });
cards.forEach(card => {
  card.style.opacity = '0';
  card.style.transform = 'translateY(20px)';
  card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(card);
});

// Newsletter demo alert
const newsBtn = document.getElementById('newsBtn');
if (newsBtn) {
  newsBtn.addEventListener('click', () => {
    const email = document.getElementById('newsEmail').value;
    if (email) alert(`Thank you! ${email} will receive prayer updates.`);
    else alert('Please enter your email to subscribe.');
  });
}
// Appointment demo
const appForm = document.getElementById('appointmentForm');
if (appForm) {
  appForm.addEventListener('submit', (e) => {
    e.preventDefault();
    alert('Appointment request sent. Our team will contact you soon. Stay blessed!');
    appForm.reset();
  });
}

// Countdown to Birmingham 2025 (set your date)
const targetDate = new Date("June 15, 2026 10:00:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").innerText = days < 10 ? "0" + days : days;
  document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
  document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
  document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

  if (distance < 0) {
    clearInterval(timer);
    document.getElementById("countdown").innerHTML = "<h3>Event is happening now!</h3>";
  }
}

const timer = setInterval(updateCountdown, 1000);
updateCountdown();

// Modal elements
const modal = document.getElementById('testimonyModal');
const triggerBtn = document.getElementById('openTestimonyModal'); // We'll add this ID to the button
const closeBtn = document.querySelector('.close-modal');

// Open modal when button is clicked
if (triggerBtn) {
  triggerBtn.addEventListener('click', () => {
    modal.style.display = 'flex';
  });
}

// Close modal when X is clicked
if (closeBtn) {
  closeBtn.addEventListener('click', () => {
    modal.style.display = 'none';
  });
}

// Close modal when clicking outside the modal content
window.addEventListener('click', (event) => {
  if (event.target === modal) {
    modal.style.display = 'none';
  }
});

// Optional: reset form after submission (if you want to show a success message before redirect)
// This is optional – Formspree will redirect by default.

const form = document.getElementById('testimonyForm');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const formData = new FormData(form);
    fetch(form.action, {
      method: 'POST',
      body: formData,
      headers: { 'Accept': 'application/json' }
    }).then(response => {
      if (response.ok) {
        form.innerHTML = '<p class="success-message">Thank you! Your testimony has been submitted.</p>';
        setTimeout(() => {
          modal.style.display = 'none';
          form.reset();
          // restore form fields if needed
        }, 2000);
      } else {
        alert('Something went wrong. Please try again.');
      }
    }).catch(error => {
      alert('Error submitting form. Please check your connection.');
    });
  });
}

// ==================== DETAIL MODAL (Learn More) ====================
const detailModal = document.getElementById('detailModal');
const modalTitle = document.getElementById('modalTitle');
const modalBody = document.getElementById('modalBody');

// Define the detailed content for each card
const cardDetails = {
  birmingham: {
    title: "Birmingham 2025 Conference – Fire & Glory",
    description: `
      <p><strong>Dates:</strong> June 15–17, 2025</p>
      <p><strong>Venue:</strong> Birmingham Convention Centre, UK</p>
      <p><strong>Speakers:</strong> Pastor Henry & Joy, Prophet David O., and special guest ministers.</p>
      <p>Join us for three days of intense worship, prophetic declarations, and life-transforming prayer. This is a time to encounter the Fire of God and step into your destiny. Registration includes conference materials, lunch, and a prayer booklet.</p>
      <p><strong>Early bird discount ends April 30th!</strong> Secure your spot now.</p>
      <p><a href="#" class="btn btn-primary" style="margin-top: 1rem;">Register Now →</a></p>
    `
  },
  edinburgh: {
    title: "Edinburgh Ministers' Conference",
    description: `
      <p><strong>Dates:</strong> August 5–7, 2025</p>
      <p><strong>Venue:</strong> Edinburgh International Conference Centre</p>
      <p><strong>Focus:</strong> Revival, leadership impartation, and prophetic alignment.</p>
      <p>A gathering for pastors, ministers, and leaders who are hungry for a fresh outpouring. Expect powerful sessions, networking, and a release of the anointing for effective ministry.</p>
      <p>Accommodation packages available.</p>
      <p><a href="#" class="btn btn-primary" style="margin-top: 1rem;">Get InTouch →</a></p>
    `
  },
  leaders: {
    title: "Leaders Retreat 2025",
    description: `
      <p><strong>Dates:</strong> October 10–12, 2025</p>
      <p><strong>Location:</strong> Lake District Retreat Centre, Cumbria</p>
      <p><strong>Theme:</strong> "Strategic Intercession for Nations"</p>
      <p>An intimate retreat designed for leaders who carry the weight of ministry. Daily sessions on strategic prayer, rest, and prophetic vision-casting. Limited spaces – apply early.</p>
      <p><a href="#" class="btn btn-primary" style="margin-top: 1rem;">Apply Now →</a></p>
    `
  },
  persistentPrayer: {
    title: "Sermon: The Power of Persistent Prayer",
    description: `
      <p><strong>Preached by:</strong> Pastor Henry</p>
      <p><strong>Date:</strong> March 2025</p>
      <p>In this powerful message, Pastor Henry unpacks Luke 18:1-8 and the parable of the persistent widow. Learn how unwavering prayer moves the heart of God and brings breakthrough.</p>
      <p><strong>Key points:</strong></p>
      <ul>
        <li>Why we must pray and not give up</li>
        <li>The difference between persistent prayer and vain repetition</li>
        <li>How to stay faithful in the waiting season</li>
      </ul>
      <p><a href="#" class="btn btn-primary" style="margin-top: 1rem;">Watch Full Sermon →</a></p>
    `
  },
  dominion: {
    title: "Walking in Dominion",
    description: `
      <p><strong>Preached by:</strong> Pastor Joy</p>
      <p><strong>Date:</strong> February 2025</p>
      <p>Discover your authority in Christ and learn to walk in supernatural dominion over every challenge. This sermon will equip you with practical steps to exercise your God-given authority.</p>
      <p>Includes testimonies of healing and financial breakthrough.</p>
      <p><a href="#" class="btn btn-primary" style="margin-top: 1rem;">Listen Now →</a></p>
    `
  },
  septemberRemember: {
    title: "September-Remember: Revival",
    description: `
      <p><strong>Special Series:</strong> September 2024</p>
      <p>A revival-focused message that ignited a season of miracles across the network. Watch the replay and be refreshed.</p>
      <p>Highlights: prophetic worship, testimonies of restoration, and a call to consecration.</p>
      <p><a href="#" class="btn btn-primary" style="margin-top: 1rem;">Watch Replay →</a></p>
    `
  }
  // Add more as needed for other cards
};

// Attach click handlers to all "Learn More" buttons
document.querySelectorAll('.learn-more-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const cardId = btn.getAttribute('data-card-id');
    const details = cardDetails[cardId];
    if (details) {
      modalTitle.innerHTML = details.title;
      modalBody.innerHTML = details.description;
      detailModal.style.display = 'flex';
    } else {
      console.warn('No details found for card ID:', cardId);
    }
  });
});

// Close detail modal (same as before, but ensure the close button works)
const detailClose = detailModal.querySelector('.close-modal');
const detailCloseBtn = detailModal.querySelector('.close-modal-btn');
if (detailClose) {
  detailClose.addEventListener('click', () => detailModal.style.display = 'none');
}
if (detailCloseBtn) {
  detailCloseBtn.addEventListener('click', () => detailModal.style.display = 'none');
}
window.addEventListener('click', (e) => {
  if (e.target === detailModal) detailModal.style.display = 'none';
});