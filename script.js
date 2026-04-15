document.addEventListener('DOMContentLoaded', () => {
    const toSignupBtn = document.getElementById('to-signup');
    const toSigninBtn = document.getElementById('to-signin');
    const signinForm = document.getElementById('signin-form');
    const signupForm = document.getElementById('signup-form');
    
    // Switch to Sign Up
    toSignupBtn.addEventListener('click', (e) => {
        e.preventDefault();
        signinForm.classList.remove('active');
        signupForm.classList.add('active');
    });

    // Switch to Sign In
    toSigninBtn.addEventListener('click', (e) => {
        e.preventDefault();
        signupForm.classList.remove('active');
        signinForm.classList.add('active');
    });

    // Handle Forms Submission via Fetch
    
    // Login
    signinForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('signin-email').value;
        const password = document.getElementById('signin-password').value;
        const btn = signinForm.querySelector('.submit-btn');
        btn.textContent = 'Signing in...';
        
        try {
            const res = await fetch('php/login.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });
            const data = await res.json();
            
            if(data.success) {
                showToast(data.message, 'success');
                setTimeout(() => {
                    // Redirect to dashboard or home
                    document.querySelector('.auth-forms').innerHTML = `
                    <div style="width:100%; height:100%; display:flex; justify-content:center; align-items:center; flex-direction:column; color:white; text-align:center;">
                        <i class='bx bx-check-circle' style='font-size: 5rem; color: #2ecc71; margin-bottom: 20px;'></i>
                        <h2 style="font-size: 1.8rem;">Welcome, ${data.username}!</h2>
                        <p style="opacity:0.8; margin-top:10px;">You are successfully logged in.</p>
                    </div>`;
                }, 1500);
            } else {
                showToast(data.message, 'error');
            }
        } catch(err) {
            showToast('Server error. Please try again.', 'error');
        } finally {
            if(btn) btn.textContent = 'Sign In';
        }
    });

    // Register
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const username = document.getElementById('signup-name').value;
        const email = document.getElementById('signup-email').value;
        const password = document.getElementById('signup-password').value;
        const btn = signupForm.querySelector('.submit-btn');
        btn.textContent = 'Creating account...';
        
        try {
            const res = await fetch('php/signup.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });
            const data = await res.json();
            
            if(data.success) {
                showToast(data.message, 'success');
                signupForm.reset();
                // Automatically switch to sign in panel after 1.5s
                setTimeout(() => {
                    toSigninBtn.click();
                }, 1500);
            } else {
                showToast(data.message, 'error');
            }
        } catch(err) {
            showToast('Server error. Please try again.', 'error');
        } finally {
            btn.textContent = 'Sign Up';
        }
    });

    // Toast Notification logic
    function showToast(message, type) {
        const toastContainer = document.getElementById('toast-container');
        const toast = document.createElement('div');
        toast.className = `toast ${type}`;
        toast.textContent = message;
        
        toastContainer.appendChild(toast);
        
        // Remove toast from DOM after animation completes
        setTimeout(() => {
            toast.remove();
        }, 3500);
    }
});
