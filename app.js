/* Localy — Travel Like a Local Application Logic */

// Application State
const state = {
  activeView: 'home',
  planForm: {
    destination: 'Kerala, India',
    days: 5,
    budget: 750,
    travelers: '2 Travelers',
    interests: ['Food', 'Culture', 'Hidden Gems'],
    style: 'Balanced'
  },
  savedPlaces: [
    { id: 'p1', name: 'Munroe Island Backwater Canoe', location: 'Kollam, Kerala', rating: 4.9, image: 'assets/hero_bg.jpg', category: 'Culture & Nature' },
    { id: 'p2', name: 'Hidden Rice Terrace Walk', location: 'Ubud, Bali', rating: 4.95, image: 'assets/bali.jpg', category: 'Adventure' }
  ],
  bookings: [
    { id: 'bk-101', title: 'Private Sunrise Canoe & Breakfast', host: 'Rohan Nair', date: 'Oct 14, 2026', guests: 2, price: 90, status: 'Confirmed' }
  ],
  walletBalance: 480.50,
  messages: {
    'rohan': [
      { sender: 'guide', text: 'Hey Alex! Excited to show you the hidden canals in Alleppey next month! 🚣‍♂️', time: '10:14 AM' },
      { sender: 'user', text: 'Thanks Rohan! Can we add a stop at a local toddy shop for lunch?', time: '10:18 AM' },
      { sender: 'guide', text: 'Absolutely! I know the best place with fresh Karimeen fish fry. See you soon!', time: '10:20 AM' }
    ],
    'maya': [
      { sender: 'guide', text: 'Hi! Welcome to Bali. Let me know if you need driver recommendations.', time: 'Yesterday' }
    ]
  },
  activeChat: 'rohan'
};

// Router Function
function navigateTo(viewId) {
  state.activeView = viewId;

  // Hide all views
  document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));

  // Show active view
  const targetView = document.getElementById(`view-${viewId}`);
  if (targetView) {
    targetView.classList.add('active');
  }

  // Update Nav Links
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.toggle('active', link.getAttribute('data-view') === viewId);
  });

  // Update Mobile Bottom Nav
  document.querySelectorAll('.bottom-tab').forEach(tab => {
    tab.classList.toggle('active', tab.getAttribute('data-view') === viewId);
  });

  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Toast Notifications
function showToast(message, icon = '✓') {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `<span>${icon}</span> <span>${message}</span>`;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(20px)';
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// Multi-step Plan Flow Manager
let currentStep = 1;

function goToStep(stepNum) {
  currentStep = stepNum;
  
  // Update indicator UI
  document.querySelectorAll('.step-item').forEach((item, idx) => {
    const step = idx + 1;
    item.classList.remove('active', 'completed');
    if (step === stepNum) item.classList.add('active');
    else if (step < stepNum) item.classList.completed = true;
  });

  // Show step container
  document.querySelectorAll('.planner-step-content').forEach((content, idx) => {
    content.style.display = (idx + 1 === stepNum) ? 'block' : 'none';
  });
}

function toggleInterestPill(btn) {
  btn.classList.toggle('active');
  const tag = btn.innerText.replace(/^[^\s]+\s*/, ''); // strip emoji
  if (btn.classList.contains('active')) {
    if (!state.planForm.interests.includes(tag)) state.planForm.interests.push(tag);
  } else {
    state.planForm.interests = state.planForm.interests.filter(i => i !== tag);
  }
}

function startAIGeneration() {
  const loader = document.getElementById('ai-loader-modal');
  if (loader) loader.classList.add('active');

  const steps = [
    'Fetching hyperlocal insights from verified guides...',
    'Optimizing route efficiency and travel budget...',
    'Curating hidden spots & local dining spots...',
    'Finalizing your personalized day-by-day itinerary!'
  ];

  let idx = 0;
  const statusEl = document.getElementById('ai-loader-status');

  const interval = setInterval(() => {
    idx++;
    if (idx < steps.length) {
      if (statusEl) statusEl.innerText = steps[idx];
    } else {
      clearInterval(interval);
      if (loader) loader.classList.remove('active');
      showToast('Itinerary Generated Successfully! ✦');
      navigateTo('itinerary');
    }
  }, 750);
}

// Modal Handlers
function openModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.add('active');
}

function closeModal(modalId) {
  const modal = document.getElementById(modalId);
  if (modal) modal.classList.remove('active');
}

// Booking Experience Calculation
let guestCount = 2;
const pricePerPerson = 45;

function updateGuestCount(delta) {
  guestCount = Math.max(1, guestCount + delta);
  document.getElementById('guest-count-val').innerText = guestCount;
  document.getElementById('total-booking-price').innerText = `$${guestCount * pricePerPerson}`;
}

function confirmBooking() {
  const title = document.getElementById('booking-title-text')?.innerText || 'Local Experience';
  state.bookings.unshift({
    id: `bk-${Math.floor(1000 + Math.random() * 9000)}`,
    title: title,
    host: 'Rohan Nair',
    date: 'Oct 16, 2026',
    guests: guestCount,
    price: guestCount * pricePerPerson,
    status: 'Confirmed'
  });

  closeModal('booking-modal');
  showToast('Booking Confirmed! View in your Dashboard.', '🎉');
  renderDashboardBookings();
}

// Interactive Map Pins
const mapPinsData = [
  { id: 1, top: '40%', left: '35%', name: 'Munroe Backwater Canal', cat: 'Culture', rating: 4.9, price: '$$', img: 'assets/hero_bg.jpg', desc: 'Silent canoe tour through narrow mangrove channels.' },
  { id: 2, top: '60%', left: '65%', name: 'Secret Beach Cove', cat: 'Beach', rating: 4.95, price: '$', img: 'assets/bali.jpg', desc: 'Hidden cliffside beach free from crowds.' },
  { id: 3, top: '25%', left: '70%', name: 'Old Town Organic Bistro', cat: 'Food', rating: 4.8, price: '$$$', img: 'assets/hero_bg.jpg', desc: 'Farm-to-table Kerala home cooking.' }
];

function selectMapPin(pinId) {
  const item = mapPinsData.find(p => p.id === pinId);
  if (!item) return;

  document.querySelectorAll('.map-pin').forEach(p => p.classList.remove('active'));
  const targetPin = document.getElementById(`map-pin-${pinId}`);
  if (targetPin) targetPin.classList.add('active');

  const popup = document.getElementById('map-card-popup');
  if (popup) {
    popup.innerHTML = `
      <img src="${item.img}" style="width:72px;height:72px;border-radius:10px;object-fit:cover;">
      <div style="flex:1">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <span class="badge badge-green">${item.cat}</span>
          <span class="text-sm font-bold">★ ${item.rating}</span>
        </div>
        <h4 style="margin:4px 0 2px">${item.name}</h4>
        <p class="text-xs text-muted" style="margin-bottom:8px">${item.desc}</p>
        <button class="btn btn-primary btn-sm" onclick="showToast('Added spot to Itinerary!', '📍')">Add to Itinerary</button>
      </div>
    `;
    popup.style.display = 'flex';
  }
}

// Chat System
function sendMessage() {
  const input = document.getElementById('chat-input-field');
  if (!input || !input.value.trim()) return;

  const text = input.value.trim();
  input.value = '';

  const thread = state.messages[state.activeChat];
  const now = new Date();
  const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

  thread.push({ sender: 'user', text: text, time: timeStr });
  renderChatMessages();

  // Simulated Guide Reply
  setTimeout(() => {
    thread.push({
      sender: 'guide',
      text: 'Got it! I will update the itinerary and send you recommendations right away. 👍',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
    renderChatMessages();
  }, 1200);
}

function renderChatMessages() {
  const container = document.getElementById('chat-messages-container');
  if (!container) return;

  const thread = state.messages[state.activeChat] || [];
  container.innerHTML = thread.map(msg => `
    <div class="msg-bubble ${msg.sender === 'user' ? 'sent' : 'received'}">
      <div>${msg.text}</div>
      <div class="text-xs ${msg.sender === 'user' ? 'text-white' : 'text-muted'}" style="margin-top:4px;opacity:0.8;text-align:right">${msg.time}</div>
    </div>
  `).join('');

  container.scrollTop = container.scrollHeight;
}

// Dashboard Bookings Render
function renderDashboardBookings() {
  const container = document.getElementById('dashboard-bookings-list');
  if (!container) return;

  if (state.bookings.length === 0) {
    container.innerHTML = `<p class="text-muted">No upcoming bookings yet.</p>`;
    return;
  }

  container.innerHTML = state.bookings.map(b => `
    <div class="card-body" style="background:var(--bg-surface);border:1px solid var(--border-color);border-radius:12px;margin-bottom:12px">
      <div style="display:flex;justify-content:space-between;align-items:center">
        <div>
          <span class="badge badge-green">${b.status}</span>
          <h4 style="margin:4px 0">${b.title}</h4>
          <p class="text-xs text-muted">Host: ${b.host} • ${b.date} • ${b.guests} Guests</p>
        </div>
        <div class="font-bold text-green" style="font-size:1.1rem">$${b.price}</div>
      </div>
    </div>
  `).join('');
}

// Kerala State & Filtering
let currentKeralaDestFilter = 'all';
let currentKeralaCatFilter = 'all';

function renderKeralaDestinations() {
  const container = document.getElementById('kerala-destinations-grid');
  if (!container || typeof KERALA_DESTINATIONS === 'undefined') return;

  container.innerHTML = KERALA_DESTINATIONS.map(d => `
    <div class="card" onclick="setKeralaDestFilter('${d.name}', null)" style="cursor:pointer">
      <div class="card-img-top">
        <img src="${d.image}" alt="${d.name}">
        <span class="badge badge-green" style="position:absolute;top:12px;left:12px">${d.category}</span>
        <span class="badge badge-amber" style="position:absolute;top:12px;right:12px">★ ${d.rating}</span>
      </div>
      <div class="card-body">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div class="card-title">${d.name}</div>
          <span class="text-xs text-muted font-bold">${d.placesCount} Places</span>
        </div>
        <p class="text-xs text-muted">${d.desc}</p>
        <div style="margin-top:auto;padding-top:10px;display:flex;justify-content:space-between;align-items:center">
          <span class="text-xs font-bold text-green">${d.region}</span>
          <button class="btn btn-outline btn-sm">Explore →</button>
        </div>
      </div>
    </div>
  `).join('');
}

function setKeralaDestFilter(destName, pillEl) {
  currentKeralaDestFilter = destName;

  if (pillEl) {
    document.querySelectorAll('#kerala-dest-filter-pills .pill-btn').forEach(p => p.classList.remove('active'));
    pillEl.classList.add('active');
  } else {
    document.querySelectorAll('#kerala-dest-filter-pills .pill-btn').forEach(p => {
      const txt = p.innerText.trim().toLowerCase();
      p.classList.toggle('active', (destName === 'all' && txt.includes('all')) || txt.includes(destName.toLowerCase()));
    });
  }

  filterKeralaContent();
  document.getElementById('kerala-spots-section')?.scrollIntoView({ behavior: 'smooth' });
}

function setKeralaCatFilter(catName, pillEl) {
  currentKeralaCatFilter = catName;

  if (pillEl) {
    document.querySelectorAll('#kerala-cat-filter-pills .pill-btn').forEach(p => p.classList.remove('active'));
    pillEl.classList.add('active');
  }

  filterKeralaContent();
}

function filterKeralaContent() {
  const container = document.getElementById('kerala-spots-grid');
  if (!container || typeof KERALA_SPOTS === 'undefined') return;

  const searchQuery = document.getElementById('kerala-search-input')?.value.toLowerCase().trim() || '';
  const sortBy = document.getElementById('kerala-sort-select')?.value || 'recommended';

  let filtered = KERALA_SPOTS.filter(spot => {
    const matchesDest = (currentKeralaDestFilter === 'all') ||
                        (spot.destination.toLowerCase() === currentKeralaDestFilter.toLowerCase());

    const matchesCat = (currentKeralaCatFilter === 'all') ||
                       (spot.category.toLowerCase() === currentKeralaCatFilter.toLowerCase());

    const matchesSearch = !searchQuery ||
      spot.name.toLowerCase().includes(searchQuery) ||
      spot.destination.toLowerCase().includes(searchQuery) ||
      spot.category.toLowerCase().includes(searchQuery) ||
      spot.desc.toLowerCase().includes(searchQuery) ||
      spot.tags.some(t => t.toLowerCase().includes(searchQuery));

    return matchesDest && matchesCat && matchesSearch;
  });

  if (sortBy === 'rating') {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortBy === 'popular') {
    filtered.sort((a, b) => (b.verified ? 1 : 0) - (a.verified ? 1 : 0));
  }

  if (filtered.length === 0) {
    container.innerHTML = `<div style="grid-column:1/-1;text-align:center;padding:40px" class="text-muted"><p>No spots found matching your criteria. Try searching for "Munnar", "Tea Gardens", or "Fort Kochi".</p></div>`;
    return;
  }

  container.innerHTML = filtered.map(s => `
    <div class="card">
      <div class="card-img-top">
        <img src="${s.image}" alt="${s.name}">
        <span class="badge badge-green" style="position:absolute;top:12px;left:12px">${s.category}</span>
        ${s.verified ? '<span class="badge badge-green" style="position:absolute;top:12px;right:12px">✓ Verified</span>' : ''}
      </div>
      <div class="card-body">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div class="card-title">${s.name}</div>
          <span class="font-bold text-sm">★ ${s.rating}</span>
        </div>
        <p class="text-xs text-muted" style="margin:2px 0">📍 ${s.destination}, Kerala</p>
        <p class="text-xs" style="margin:8px 0">${s.desc}</p>
        <div style="display:flex;flex-wrap:wrap;gap:6px;margin:8px 0">
          ${s.tags.map(t => `<span class="badge badge-blue">#${t}</span>`).join('')}
        </div>
        <div style="display:flex;gap:6px;margin-top:auto;padding-top:10px">
          <button class="btn btn-outline btn-sm" style="flex:1" onclick="saveKeralaSpot('${s.id}')">♥ Save</button>
          <button class="btn btn-primary btn-sm" style="flex:1" onclick="addKeralaSpotToTrip('${s.name}')">+ Add to Trip</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderKeralaGuides() {
  const container = document.getElementById('kerala-guides-grid');
  if (!container || typeof KERALA_LOCAL_GUIDES === 'undefined') return;

  container.innerHTML = KERALA_LOCAL_GUIDES.map(g => `
    <div class="card">
      <div class="card-img-top">
        <img src="${g.avatar}" alt="${g.name}">
        <span class="badge badge-green" style="position:absolute;top:12px;right:12px">${g.badge}</span>
      </div>
      <div class="card-body">
        <div style="display:flex;justify-content:space-between;align-items:center">
          <div class="card-title">${g.name}</div>
          <span class="font-bold text-sm">★ ${g.rating}</span>
        </div>
        <p class="text-xs text-muted">📍 ${g.location}</p>
        <p class="text-xs font-bold text-green" style="margin:6px 0">Expertise: ${g.expertise}</p>
        <p class="text-xs text-muted">${g.recommendationsCount} Recommendations • ${g.reviews} Reviews</p>
        <div style="display:flex;gap:8px;margin-top:auto;padding-top:12px">
          <button class="btn btn-primary btn-sm" style="flex:1" data-view="messages">Ask a Local 💬</button>
          <button class="btn btn-outline btn-sm" data-view="local-profile">Profile</button>
        </div>
      </div>
    </div>
  `).join('');
}

function renderKeralaGems() {
  const container = document.getElementById('kerala-gems-grid');
  if (!container || typeof KERALA_HIDDEN_GEMS === 'undefined') return;

  container.innerHTML = KERALA_HIDDEN_GEMS.map(gem => `
    <div class="card">
      <div class="card-img-top">
        <img src="${gem.image}" alt="${gem.name}">
        <span class="badge badge-amber" style="position:absolute;top:12px;left:12px">💎 Hidden Gem</span>
        <span class="badge badge-amber" style="position:absolute;top:12px;right:12px">★ ${gem.rating}</span>
      </div>
      <div class="card-body">
        <div class="card-title">${gem.name}</div>
        <p class="text-xs text-muted">📍 ${gem.location}</p>
        <p class="text-xs" style="margin:8px 0">${gem.desc}</p>
        <button class="btn btn-outline btn-sm" style="margin-top:auto" onclick="addKeralaSpotToTrip('${gem.name}')">+ Add to Itinerary</button>
      </div>
    </div>
  `).join('');
}

function renderKeralaFood() {
  const container = document.getElementById('kerala-food-grid');
  if (!container || typeof KERALA_FOOD === 'undefined') return;

  container.innerHTML = KERALA_FOOD.map(f => `
    <div class="card">
      <div class="card-img-top">
        <img src="${f.image}" alt="${f.name}">
        <span class="badge badge-green" style="position:absolute;top:12px;left:12px">🍲 ${f.region}</span>
      </div>
      <div class="card-body">
        <div class="card-title">${f.name}</div>
        <p class="text-xs text-muted" style="margin:4px 0">${f.desc}</p>
        <button class="btn btn-outline btn-sm" style="margin-top:auto" onclick="showToast('Finding nearby restaurants for ${f.name}...', '🔍')">Find Nearby 📍</button>
      </div>
    </div>
  `).join('');
}

function selectKeralaMapDestination(destName) {
  showToast(`Selected destination: ${destName}`, '📍');
  setKeralaDestFilter(destName, null);
}

function planKeralaTrip() {
  state.planForm.destination = 'Kerala, India';
  state.planForm.interests = ['Food', 'Culture', 'Hidden Gems', 'Backwaters', 'Nature'];
  const destInput = document.querySelector('#step-1 input[type="text"]');
  if (destInput) destInput.value = 'Kerala, India';
  navigateTo('plan');
  showToast('Kerala pre-selected in AI Trip Planner! ✦', '🌴');
}

function saveKeralaSpot(spotId) {
  const spot = KERALA_SPOTS.find(s => s.id === spotId);
  if (!spot) return;
  state.savedPlaces.push({
    id: spot.id,
    name: spot.name,
    location: `${spot.destination}, Kerala`,
    rating: spot.rating,
    image: spot.image,
    category: spot.category
  });
  showToast(`Saved "${spot.name}" to Saved Places!`, '❤️');
}

function addKeralaSpotToTrip(spotName) {
  showToast(`Added "${spotName}" to your Kerala Trip Itinerary!`, '📍');
}

// Event Listeners Setup
document.addEventListener('DOMContentLoaded', () => {
  // Navigation Links Click
  document.querySelectorAll('[data-view]').forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const view = el.getAttribute('data-view');
      if (view) navigateTo(view);
    });
  });

  // Step planner initialization
  goToStep(1);

  // Render chat messages & bookings
  renderChatMessages();
  renderDashboardBookings();

  // Render Kerala Destination System
  renderKeralaDestinations();
  filterKeralaContent();
  renderKeralaGuides();
  renderKeralaGems();
  renderKeralaFood();
});
