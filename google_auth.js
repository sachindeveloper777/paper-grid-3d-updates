(function () {
  function initGooglePlayCompliance() {
    // 1. Replace CrazyGames Sign-In with Google Sign-In + Delete Account + Policy Links
    const oldAuthBtn = document.getElementById('cg-auth-btn');
    const resetBtn = document.getElementById('reset-progress');
    const toolsContainer = oldAuthBtn ? oldAuthBtn.parentElement : (resetBtn ? resetBtn.parentElement : null);

    if (toolsContainer) {
      toolsContainer.style.display = 'flex';
      toolsContainer.style.flexWrap = 'wrap';
      toolsContainer.style.gap = '8px';
      toolsContainer.style.marginTop = '12px';

      if (oldAuthBtn) oldAuthBtn.remove();

      const googleBtn = document.createElement('button');
      googleBtn.id = 'google-auth-btn';
      googleBtn.type = 'button';
      googleBtn.className = 'small-btn';
      googleBtn.style.cssText = 'background:#ffffff;color:#080b16;display:flex;align-items:center;gap:6px;';
      googleBtn.innerHTML = '<b>G</b> <span id="google-auth-label">SIGN IN WITH GOOGLE</span>';
      toolsContainer.prepend(googleBtn);

      const deleteBtn = document.createElement('button');
      deleteBtn.id = 'delete-account-btn';
      deleteBtn.type = 'button';
      deleteBtn.className = 'secondary-btn';
      deleteBtn.style.cssText = 'border-color:#ff4d6d66;color:#ff8fa3;';
      deleteBtn.textContent = 'DELETE ACCOUNT';
      toolsContainer.appendChild(deleteBtn);

      // Add clickable Privacy Policy & Terms of Service notice
      const policyNote = document.createElement('p');
      policyNote.className = 'note';
      policyNote.style.cssText = 'margin-top:8px;font-size:11px;';
      policyNote.innerHTML =
        'By signing in or playing, you agree to our ' +
        '<a href="https://google.com" class="ext-policy-link" style="color:var(--cyan);text-decoration:underline;">Privacy Policy</a> and ' +
        '<a href="https://google.com" class="ext-policy-link" style="color:var(--cyan);text-decoration:underline;">Terms of Service</a>.';
      toolsContainer.parentElement.appendChild(policyNote);

      // Restore saved Google account label if already signed in
      const authLabel = document.getElementById('google-auth-label');
      const savedUser = localStorage.getItem('pg3d_google_user');
      if (savedUser) {
        try {
          const user = JSON.parse(savedUser);
          if (authLabel) authLabel.textContent = 'SIGNED IN: ' + (user.name || user.email);
        } catch (e) {}
      }

      // Sign in with Google click handler
      googleBtn.addEventListener('click', function () {
        if (window.AndroidBridge && typeof window.AndroidBridge.signInWithGoogle === 'function') {
          window.AndroidBridge.signInWithGoogle();
        } else {
          alert('Google Sign-In is available in the Android app.');
        }
      });

      // Delete Account click handler (Google Play requirement)
      deleteBtn.addEventListener('click', function () {
        if (confirm('Delete your account and erase all saved Paper Grid 3D progress on this device?')) {
          localStorage.clear();
          if (window.AndroidBridge && typeof window.AndroidBridge.signOutAndDeleteData === 'function') {
            window.AndroidBridge.signOutAndDeleteData();
          }
          window.onGoogleSignedOut();
        }
      });

      // External Policy Links handler (opens in Chrome)
      policyNote.querySelectorAll('.ext-policy-link').forEach(function (link) {
        link.addEventListener('click', function (e) {
          e.preventDefault();
          const url = this.getAttribute('href');
          if (window.AndroidBridge && typeof window.AndroidBridge.openExternalUrl === 'function') {
            window.AndroidBridge.openExternalUrl(url);
          } else {
            window.open(url, '_blank');
          }
        });
      });
    }

    // 2. Rename "COPY CRAZYGAMES INVITE" to "COPY ROOM INVITE"
    const inviteBtn = document.getElementById('invite-link-btn');
    if (inviteBtn) {
      inviteBtn.textContent = 'COPY ROOM INVITE';
    }
  }

  // Native Android Callbacks
  window.onGoogleSignInSuccess = function (user) {
    localStorage.setItem('pg3d_google_user', JSON.stringify(user));
    const authLabel = document.getElementById('google-auth-label');
    if (authLabel) authLabel.textContent = 'SIGNED IN: ' + (user.name || user.email);
    const nameInput = document.getElementById('username-input');
    const saveNameBtn = document.getElementById('save-name');
    if (nameInput && user.name) {
      nameInput.value = user.name.substring(0, 30);
      if (saveNameBtn) saveNameBtn.click();
    }
  };

  window.onGoogleSignedOut = function () {
    localStorage.removeItem('pg3d_google_user');
    const authLabel = document.getElementById('google-auth-label');
    if (authLabel) authLabel.textContent = 'SIGN IN WITH GOOGLE';
    location.reload();
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGooglePlayCompliance);
  } else {
    initGooglePlayCompliance();
  }
})();
