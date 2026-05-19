/* ─── SCROLL REVEAL ─── */
const reveals = document.querySelectorAll('.reveal');
const obs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); obs.unobserve(e.target); } });
}, { threshold: 0.12 });
reveals.forEach(r => obs.observe(r));

/* ─── SMOOTH SCROLL FOR NAV LINKS ─── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({ behavior: 'smooth' });
  });
});

/* ─── SEARCH & FILTER LOGIC ─── */
const searchInput = document.getElementById('mainSearch');
const allCards = document.querySelectorAll('.fac-card');
const noResultsMsg = document.querySelector('.no-results');

// Core filter function
function filterData(query) {
  let visibleCount = 0;
  const lowerQuery = query.toLowerCase().trim();

  allCards.forEach(card => {
    // Check the text content of the entire card for a match
    const cardText = card.textContent.toLowerCase();
    if (cardText.includes(lowerQuery)) {
      card.classList.remove('hidden');
      visibleCount++;
    } else {
      card.classList.add('hidden');
    }
  });

  // Handle empty state
  noResultsMsg.style.display = visibleCount === 0 ? 'block' : 'none';
  
  // Auto-scroll to results if not already there
  document.getElementById('nearby').scrollIntoView({behavior: "smooth"});
}

// Bind main search input
searchInput.addEventListener('input', (e) => filterData(e.target.value));

// Bind Quick Chips
document.querySelectorAll('.chip').forEach(chip => {
  chip.addEventListener('click', () => {
    // Manage active states visually
    document.querySelectorAll('.chip').forEach(c => c.classList.remove('active'));
    chip.classList.add('active');
    
    const query = chip.getAttribute('data-query');
    searchInput.value = chip.textContent.trim().split(' ')[1]; // Extract text without emoji
    filterData(query);
  });
});

// Bind Category Cards
document.querySelectorAll('.cat-card').forEach(card => {
  card.addEventListener('click', () => {
    // Manage active states visually
    document.querySelectorAll('.cat-card').forEach(c => c.classList.remove('active'));
    card.classList.add('active');

    const query = card.getAttribute('data-query');
    searchInput.value = ''; // Clear main search for clarity
    filterData(query);
  });
});

// Clear Filters button
function clearFilters(e) {
  e.preventDefault();
  searchInput.value = '';
  document.querySelectorAll('.cat-card, .chip').forEach(el => el.classList.remove('active'));
  filterData('');
}

/* ─── FAKE LOCATION SIMULATOR ─── */
document.getElementById('locBtn').addEventListener('click', function() {
  const textSpan = document.getElementById('locText');
  textSpan.textContent = "Locating...";
  this.style.opacity = '0.7';
  
  setTimeout(() => {
    textSpan.textContent = "Location Found";
    this.style.opacity = '1';
    this.style.color = '#fff';
    this.style.background = 'var(--mint)';
    this.style.borderRadius = '50px';
    this.style.padding = '0.3rem 0.8rem';
  }, 1200);
});

/* ─── MODAL LOGIC ─── */
const modal = document.getElementById('bookingModal');
const modalTitle = document.getElementById('modalFacilityName');

function openBookingModal(facilityName) {
  modalTitle.textContent = facilityName;
  modal.classList.add('active');
}

function closeBookingModal() {
  modal.classList.remove('active');
  document.getElementById('bookingForm').reset();
}

// Close modal when clicking outside the box
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeBookingModal();
});

function handleBooking(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const originalText = btn.textContent;
  
  btn.textContent = "Confirming...";
  btn.style.opacity = "0.8";

  // Simulate network request
  setTimeout(() => {
    alert(`Success! Your appointment at ${modalTitle.textContent} is confirmed.`);
    closeBookingModal();
    btn.textContent = originalText;
    btn.style.opacity = "1";
  }, 800);
}

/* ─── MAP INTERACTION ─── */
document.querySelectorAll('.map-pin').forEach(pin => {
  pin.addEventListener('click', () => {
    const label = pin.querySelector('.pin-label').textContent;
    document.querySelector('.map-oc-title').textContent = label;
    document.querySelector('.map-oc-dist').textContent = "📍 Selected on Map";
  });
});