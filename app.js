// SPA navigation and UI rendering
const pages = {
  landing: `
    <section class="hero">
      <div class="hero-content">
        <div class="hero-title">Emergency Ambulance Tracking System</div>
        <div class="hero-desc">Fast, reliable, and real-time ambulance response for emergencies. Track, request, and monitor ambulances instantly.</div>
        <div class="hero-btns">
          <button class="hero-btn">🚑 Simulate Detection</button>
          <button class="hero-btn">📍 Track Ambulance</button>
        </div>
      </div>
      <div class="hero-bg"></div>
    </section>

    <section class="map-preview">
      <h3>Live Map Preview (Tamil Nadu)</h3>
      <div class="map-sample-embed" style="margin-bottom:1rem;">
        <iframe width="100%" height="320" frameborder="0" scrolling="no" marginheight="0" marginwidth="0"
          src="https://www.openstreetmap.org/export/embed.html?bbox=80.2200%2C12.9700%2C80.2500%2C12.9900&amp;layer=mapnik&amp;marker=12.9800%2C80.2350"></iframe>
        <small><a href="https://www.openstreetmap.org/?mlat=12.98&amp;mlon=80.235#map=15/12.9800/80.2350" target="_blank">View Larger Map</a></small>
      </div>
    </section>

    <div class="quick-actions">
      <div class="quick-action">Request Ambulance</div>
      <div class="quick-action">Track Live Location</div>
      <div class="quick-action">Emergency Contact Alert</div>
      <div class="quick-action">View Nearby Hospitals</div>
    </div>

    <div class="features">
      <div class="feature">Real-time GPS Tracking</div>
      <div class="feature">Route Optimization</div>
      <div class="feature">Instant Notifications</div>
      <div class="feature">Hospital Pre-Alert System</div>
      <div class="feature">Traffic Integration</div>
    </div>

    <div class="workflow">
      <h3>System Workflow</h3>
      <div class="workflow-steps">
        <div class="workflow-step">1. Accident Reported</div>
        <div class="workflow-step">2. Ambulance Dispatched</div>
        <div class="workflow-step">3. Route Optimization</div>
        <div class="workflow-step">4. Hospital Alerted</div>
        <div class="workflow-step">5. Patient Reaches Hospital</div>
      </div>
    </div>

    <div class="status-panel" id="main-status-panel">
      <div>Status: <strong id="status-label">Idle</strong></div>
      <div>ETA: <strong id="eta-label">--:--</strong></div>
      <div>Distance: <strong id="distance-label">-- km</strong></div>
      <div>Alerts: <strong id="alerts-label">None</strong></div>
      <button class="button" id="mark-reached-btn">Mark as Reached</button>
    </div>

    <div class="dashboard-mini">
      <div class="dashboard-card">Active Ambulances<br><span style="font-size:2rem;">3</span></div>
      <div class="dashboard-card">Completed Trips<br><span style="font-size:2rem;">12</span></div>
      <div class="dashboard-card">Emergency Alerts<br><span style="font-size:2rem;">1</span></div>
      <div class="dashboard-card">Avg. Response<br><span style="font-size:2rem;">7 min</span></div>
    </div>

    <div class="emergency-contact">
      <div>
        <strong>Emergency Contacts</strong><br>
        <span>+91-98765-43210</span> | <span>+91-91234-56789</span>
      </div>
      <div>
        <button class="emergency-contact-btn">Quick Call</button>
        <label><input type="checkbox" checked> Notification On</label>
      </div>
    </div>

    <div class="about">
      <h3>About the System</h3>
      <p>This Emergency Ambulance Tracking System is designed for smart cities, hospitals, and public safety. It reduces emergency response time, improves coordination, and saves lives with real-time tracking and communication.</p>
      <div class="testimonials">
        "A game-changer for emergency response!"<br>
        "Helped us save precious minutes during critical cases."
      </div>
    </div>
  `,
  driver: `
    <section class="track-ambulance-page">
      <h2 class="section-title">Track Ambulance</h2>
      <div class="track-ambulance-layout">
        <!-- 1. Live Map Section -->
        <div class="live-map-section">
          <h3>Live Map (Tamil Nadu)</h3>
            <div class="map-sample-embed" style="margin-bottom:1rem;">
              <iframe width="100%" height="320" frameborder="0" scrolling="no" marginheight="0" marginwidth="0"
                src="https://www.openstreetmap.org/export/embed.html?bbox=80.2200%2C12.9700%2C80.2500%2C12.9900&amp;layer=mapnik&amp;marker=12.9800%2C80.2350"></iframe>
              <small><a href="https://www.openstreetmap.org/?mlat=12.98&amp;mlon=80.235#map=15/12.9800/80.2350" target="_blank">View Larger Map</a></small>
            </div>
        </div>
        <!-- 2. Ambulance Details Panel -->
        <div class="ambulance-details-panel">
          <h4>Ambulance Details</h4>
          <ul>
            <li><strong>ID:</strong> AMB-001</li>
            <li><strong>Driver:</strong> John Doe</li>
            <li><strong>Location:</strong> <span id="driver-location">12.9716° N, 80.2210° E</span></li>
            <li><strong>Speed:</strong> <span id="driver-speed">0 km/h</span></li>
            <li><strong>Status:</strong> <span id="driver-status-indicator" class="status-indicator idle">Idle</span></li>
          </ul>
        </div>
        <!-- 3. Route & Navigation Info -->
        <div class="route-nav-info">
          <h4>Route & Navigation</h4>
          <ul>
            <li><strong>ETA:</strong> <span id="driver-eta">--:--</span></li>
            <li><strong>Distance Remaining:</strong> <span id="driver-distance-remain">-- km</span></li>
            <li><strong>Total Distance:</strong> <span id="driver-distance-total">8.2 km</span></li>
            <li><strong>Suggested Route:</strong> Fastest</li>
            <li><strong>Traffic:</strong> <span id="driver-traffic" class="traffic-indicator low">Low</span></li>
          </ul>
        </div>
        <!-- 4. Control Panel (Driver Actions) -->
        <div class="driver-control-panel">
          <h4>Driver Actions</h4>
          <button class="button" id="start-trip">▶️ Start Trip</button>
          <button class="button" id="pause-trip">⏸️ Pause</button>
          <button class="button" id="update-location">📍 Update Location</button>
          <button class="button" id="mark-reached">✅ Mark as Reached</button>
          <button class="button emergency-btn" id="emergency-alert">🚨 Emergency Alert</button>
        </div>
        <!-- 5. Status Updates Section -->
        <div class="status-updates-section">
          <h4>Status Updates</h4>
          <ul id="driver-status-updates">
            <li><span class="status-dot idle"></span> Idle <span class="timestamp">--:--</span></li>
          </ul>
        </div>
        <!-- 6. Communication Panel -->
        <div class="comm-panel driver-comm-panel">
          <h4>Communication</h4>
          <div class="chat-box" id="driver-chat-box">
            <div class="chat-history" id="driver-chat-history"></div>
            <input type="text" id="driver-chat-input" placeholder="Type a message..." />
            <button class="button" id="driver-chat-send">Send</button>
            <button class="button" id="driver-call-btn">Call Hospital</button>
          </div>
        </div>
        <!-- 7. Notification Panel -->
        <div class="notification-panel">
          <h4>Notifications</h4>
          <ul id="driver-notifications">
            <li>Alerts sent to hospital: <span class="notif-status sent">Sent</span></li>
            <li>Alerts sent to contacts: <span class="notif-status delivered">Delivered</span></li>
          </ul>
        </div>
        <!-- 8. Trip Summary (After Completion) -->
        <div class="trip-summary-panel" id="driver-trip-summary" style="display:none;">
          <h4>Trip Summary</h4>
          <ul>
            <li><strong>Total Time:</strong> <span id="driver-trip-time">--</span></li>
            <li><strong>Distance Covered:</strong> <span id="driver-trip-distance">--</span></li>
            <li><strong>Route Traveled:</strong> <span id="driver-trip-route">A → H</span></li>
            <li><strong>Final Status:</strong> <span class="status-indicator completed">Completed 🟢</span></li>
          </ul>
        </div>
      </div>
    </section>
  `,
  login: `
  <section class="auth-page">
    <h2 class="section-title">Login</h2>
    <div class="auth-container">
      <form id="login-form" class="auth-form">
        <div class="form-group">
          <label>Email</label>
          <input type="email" id="login-email" placeholder="Enter your email" required />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input type="password" id="login-password" placeholder="Enter your password" required />
        </div>

        <div class="form-options">
          <label><input type="checkbox" /> Remember Me</label>
          <a href="#">Forgot Password?</a>
        </div>

        <button type="submit" class="button">Login</button>

        <div class="auth-footer">
          Don’t have an account?
          <a href="#" onclick="renderPage('signup')">Sign Up</a>
        </div>
      </form>
    </div>
  </section>
`,

signup: `
  <section class="auth-page">
    <h2 class="section-title">Sign Up</h2>
    <div class="auth-container">
      <form id="signup-form" class="auth-form">

        <div class="form-group">
          <label>Full Name</label>
          <input type="text" id="signup-name" placeholder="Enter your name" required />
        </div>

        <div class="form-group">
          <label>Email</label>
          <input type="email" id="signup-email" placeholder="Enter your email" required />
        </div>

        <div class="form-group">
          <label>Password</label>
          <input type="password" id="signup-password" placeholder="Create password" required />
        </div>

        <div class="form-group">
          <label>Confirm Password</label>
          <input type="password" id="signup-confirm" placeholder="Confirm password" required />
        </div>

        <div class="form-group">
          <label>User Role</label>
          <select id="signup-role">
            <option>Driver</option>
            <option>Hospital Staff</option>
            <option>General User</option>
            <option>Emergency Contact</option>
          </select>
        </div>

        <button type="submit" class="button">Register</button>

        <div class="auth-footer">
          Already have an account?
          <a href="#" onclick="renderPage('login')">Login</a>
        </div>

      </form>
    </div>
  </section>
`,
  admin: `
    <section>
      <h2 class="section-title">Hospital Staff / Admin Dashboard</h2>
      <div class="dashboard">
        <div>
          <div class="map-placeholder">[Ambulance Locations Map]</div>
          <div class="status-panel">Ambulance ETA: <strong>--:--</strong></div>
          <div class="status-panel">Patient Info: <strong>Not Available</strong></div>
        </div>
        <div>
          <div class="alert-panel">No new ambulance alerts.</div>
          <div class="comm-panel">Direct Messaging with Driver</div>
          <div class="status-panel">Monitoring <strong>0</strong> ambulances.</div>
        </div>
      </div>
    </section>
  `,
  user: `
    <section>
      <h2 class="section-title">General User Dashboard</h2>
      <div class="dashboard">
        <div>
          <div class="map-placeholder">[Ambulance Approaching Map]</div>
          <button class="button">Request Ambulance</button>
        </div>
        <div>
          <div class="alert-panel">Status: No ambulance dispatched.</div>
          <div class="status-panel">Updates will appear here.</div>
        </div>
      </div>
    </section>
  `,
  contact: `
    <section>
      <h2 class="section-title">Emergency Contact Dashboard</h2>
      <div class="dashboard">
        <div>
          <div class="map-sample-embed" style="margin-bottom:1rem;">
            <iframe width="100%" height="220" frameborder="0" scrolling="no" marginheight="0" marginwidth="0"
              src="https://www.openstreetmap.org/export/embed.html?bbox=80.2200%2C12.9700%2C80.2500%2C12.9900&amp;layer=mapnik&amp;marker=12.9800%2C80.2350"></iframe>
            <small><a href="https://www.openstreetmap.org/?mlat=12.98&amp;mlon=80.235#map=15/12.9800/80.2350" target="_blank">View Larger Map</a></small>
          </div>
        </div>
        <div>
          <div class="alert-panel">No emergency notifications.</div>
          <div class="status-panel">Real-time updates will appear here.</div>
        </div>
      </div>
    </section>
  `,
  traffic: `
    <section>
      <h2 class="section-title">Traffic Management Authority Dashboard</h2>
      <div class="dashboard">
        <div>
          <div class="map-placeholder">[City Map with Ambulance Routes]</div>
        </div>
        <div>
          <div class="alert-panel">No emergency vehicle alerts.</div>
          <div class="status-panel">Traffic data integration active.</div>
        </div>
      </div>
    </section>
  `
};

function renderPage(page) {
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.page === page) link.classList.add('active');
  });
  document.getElementById('main-content').innerHTML = pages[page] || pages.home;

  // Home page logic
  if (page === 'home') {
    document.getElementById('simulate-btn').onclick = () => {
      ambulanceState.status = 'Dispatched';
      ambulanceState.eta = '10:15';
      ambulanceState.distance = '8.2 km';
      ambulanceState.alerts = 'Ambulance dispatched!';
      ambulanceState.tripStarted = true;
      ambulanceState.tripCompleted = false;
      ambulanceState.location = 'OnRoute';
      ambulanceState.lastUpdate = new Date().toLocaleString();
      renderPage('home');
    };
    document.getElementById('goto-driver').onclick = () => renderPage('driver');
    document.getElementById('goto-hospital').onclick = () => renderPage('hospital');
  }

  // DRIVER PAGE LOGIC: animated ambulance, simulated data, status, chat, notifications, trip summary
  if (page === 'driver') {
    // Animation and simulation state
    let animFrame, animProgress = 0, tripActive = false, tripPaused = false, tripStartTime, tripDistance = 8.2, speed = 0, statusHistory = [];
    const ambulance = document.getElementById('driver-ambulance');
    const route = document.getElementById('driver-route');
    const statusLabel = document.getElementById('driver-status-indicator');
    const speedLabel = document.getElementById('driver-speed');
    const locationLabel = document.getElementById('driver-location');
    const etaLabel = document.getElementById('driver-eta');
    const distRemainLabel = document.getElementById('driver-distance-remain');
    const trafficLabel = document.getElementById('driver-traffic');
    const statusUpdates = document.getElementById('driver-status-updates');
    const tripSummary = document.getElementById('driver-trip-summary');
    const tripTime = document.getElementById('driver-trip-time');
    const tripDist = document.getElementById('driver-trip-distance');
    // Helper for status color
    function setStatus(status) {
      statusLabel.textContent = status;
      statusLabel.className = 'status-indicator ' + status.toLowerCase().replace(/ /g, '-');
    }
    // Helper for traffic
    function setTraffic(level) {
      trafficLabel.textContent = level;
      trafficLabel.className = 'traffic-indicator ' + level.toLowerCase();
    }
    // Helper for status updates
    function addStatusUpdate(status) {
      const now = new Date();
      statusHistory.push({ status, time: now });
      const dotClass = status === 'Emergency' ? 'emergency' : status === 'On the Way' ? 'onway' : status === 'Completed' ? 'completed' : status.toLowerCase();
      statusUpdates.innerHTML += `<li><span class="status-dot ${dotClass}"></span> ${status} <span class="timestamp">${now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span></li>`;
    }
    // Animate ambulance
    function animateAmbulance() {
      if (!tripActive || tripPaused) return;
      animProgress += 0.005; // speed of animation
      if (animProgress > 1) animProgress = 1;
      // Move ambulance along route
      const startX = 40, startY = 140, endX = 260, endY = 40;
      const x = startX + (endX - startX) * animProgress;
      const y = startY + (endY - startY) * animProgress;
      ambulance.style.left = x + 'px';
      ambulance.style.top = y + 'px';
      // Simulate speed, ETA, distance
      speed = tripPaused ? 0 : Math.round(60 + Math.random() * 20);
      speedLabel.textContent = speed + ' km/h';
      const remain = (tripDistance * (1 - animProgress)).toFixed(2);
      distRemainLabel.textContent = remain + ' km';
      etaLabel.textContent = (10 + Math.round(10 * (1 - animProgress))).toString().padStart(2, '0') + ':15';
      locationLabel.textContent = `12.${Math.round(9716 + 500 * animProgress)}° N, 80.${Math.round(2210 + 300 * animProgress)}° E`;
      // Traffic simulation
      setTraffic(animProgress < 0.3 ? 'Low' : animProgress < 0.7 ? 'Medium' : 'High');
      if (animProgress < 1) {
        animFrame = requestAnimationFrame(animateAmbulance);
      } else {
        // Arrived
        setStatus('Completed');
        addStatusUpdate('Reached Hospital');
        tripActive = false;
        tripPaused = false;
        tripSummary.style.display = '';
        tripTime.textContent = ((new Date() - tripStartTime) / 60000).toFixed(1) + ' min';
        tripDist.textContent = tripDistance + ' km';
        ambulance.style.left = endX + 'px';
        ambulance.style.top = endY + 'px';
      }
    }
    // Controls
    document.getElementById('start-trip').onclick = () => {
      if (tripActive) return;
      tripActive = true;
      tripPaused = false;
      animProgress = 0;
      setStatus('On the Way');
      addStatusUpdate('Dispatched');
      addStatusUpdate('On the Way');
      tripStartTime = new Date();
      tripSummary.style.display = 'none';
      animateAmbulance();
    };
    document.getElementById('pause-trip').onclick = () => {
      tripPaused = !tripPaused;
      setStatus(tripPaused ? 'Paused' : 'On the Way');
      if (!tripPaused) animateAmbulance();
    };
    document.getElementById('update-location').onclick = () => {
      addStatusUpdate('Location Updated');
    };
    document.getElementById('mark-reached').onclick = () => {
      animProgress = 1;
      animateAmbulance();
      setStatus('Completed');
      addStatusUpdate('Reached Hospital');
      tripSummary.style.display = '';
      tripTime.textContent = ((new Date() - tripStartTime) / 60000).toFixed(1) + ' min';
      tripDist.textContent = tripDistance + ' km';
    };
    document.getElementById('emergency-alert').onclick = () => {
      setStatus('Emergency');
      addStatusUpdate('Emergency');
      document.getElementById('driver-notifications').innerHTML += '<li><span class="notif-status sent">Emergency alert sent!</span></li>';
    };
    // Chat simulation
    const chatHistory = document.getElementById('driver-chat-history');
    const chatInput = document.getElementById('driver-chat-input');
    document.getElementById('driver-chat-send').onclick = () => {
      if (chatInput.value.trim()) {
        chatHistory.innerHTML += `<div class="chat-msg driver-msg">${chatInput.value}</div>`;
        setTimeout(() => {
          chatHistory.innerHTML += `<div class="chat-msg hospital-msg">Hospital: Received - ${chatInput.value}</div>`;
          chatHistory.scrollTop = chatHistory.scrollHeight;
        }, 800);
        chatInput.value = '';
        chatHistory.scrollTop = chatHistory.scrollHeight;
      }
    };
    document.getElementById('driver-call-btn').onclick = () => {
      chatHistory.innerHTML += `<div class="chat-msg system-msg">📞 Calling hospital...</div>`;
      chatHistory.scrollTop = chatHistory.scrollHeight;
    };
    // Initial status
    setStatus('Idle');
    setTraffic('Low');
    addStatusUpdate('Idle');
  }

  // Hospital page logic
  if (page === 'hospital') {
    // No controls, just live view
  }

  // Contacts page logic
  if (page === 'contacts') {
    // No controls, just live view
  }

  // Admin page logic
  if (page === 'admin') {
    // No controls, just live view
  }
}

document.addEventListener('DOMContentLoaded', () => {
  renderPage('landing');
  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', e => {
      e.preventDefault();
      renderPage(link.dataset.page);
    });
  });
});
