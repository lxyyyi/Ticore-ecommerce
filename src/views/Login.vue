<template>
  <div class="login">
    <div class="container">
      <h1 class="page-title">Sign In</h1>
      <div class="login-content">
        <div class="login-form">
          <form @submit.prevent="login">
            <div v-if="errorMsg" class="form-error">{{ errorMsg }}</div>
            <div class="form-group">
              <label>Email or mobile phone number</label>
              <input type="text" v-model="loginForm.email" placeholder="Email or mobile phone number" required>
            </div>
            <div class="form-group">
              <label>Password</label>
              <input type="password" v-model="loginForm.password" placeholder="Password" required>
            </div>
            <div class="form-options">
              <div class="remember-me">
                <input type="checkbox" id="remember-me" v-model="loginForm.rememberMe">
                <label for="remember-me">Remember me</label>
              </div>
              <a href="#" class="forgot-password">Forgot password?</a>
            </div>
            <button type="submit" class="login-btn" :disabled="loading">{{ loading ? 'Signing in...' : 'Sign In' }}</button>
          </form>
          <div class="login-divider">
            <span>or</span>
          </div>
          <div class="social-login">
            <button class="social-btn google-btn">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-8.64s-.68-6.48-2.84-8.64c-2.107-2.187-4.8-3.36-8.373-3.36z"/>
              </svg>
              Continue with Google
            </button>
            <button class="social-btn facebook-btn">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z"/>
              </svg>
              Continue with Facebook
            </button>
          </div>
        </div>
        <div class="login-register">
          <h3>Create an account</h3>
          <p>By creating an account, you agree to our Terms and Conditions and Privacy Policy.</p>
          <router-link to="/account/register" class="register-btn">Create account</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import request from '../api/config';

export default {
  name: 'Login',
  data() {
    return {
      loginForm: {
        email: '',
        password: '',
        rememberMe: false
      },
      errorMsg: '',
      loading: false
    }
  },
  methods: {
    async login() {
      this.errorMsg = ''

      if (!this.loginForm.email.trim()) {
        this.errorMsg = 'Email is required'
        return
      }
      if (!this.loginForm.password) {
        this.errorMsg = 'Password is required'
        return
      }

      this.loading = true
      try {
        const response = await request('/api/users/login', {
          method: 'POST',
          body: JSON.stringify({
            email: this.loginForm.email.trim(),
            password: this.loginForm.password
          })
        })
        const data = await response.json()

        if (response.ok && data.token) {
          localStorage.setItem('token', data.token)
          const userData = {
            id: data.user?.id,
            email: data.user?.email || this.loginForm.email,
            name: data.user?.name || ''
          }
          localStorage.setItem('user', JSON.stringify(userData))
          window.dispatchEvent(new CustomEvent('user-login', { detail: userData }))
          this.$router.push('/account/profile')
        } else {
          if (response.status === 400) {
            this.errorMsg = data.error || 'Invalid email or password'
          } else {
            this.errorMsg = data.error || 'Login failed. Please try again.'
          }
        }
      } catch (error) {
        console.error('Error logging in:', error)
        this.errorMsg = 'Network error. Please check your connection and try again.'
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.login {
  padding: 60px 0;
}

.form-error {
  background: #fee;
  color: #c0392b;
  padding: 12px 16px;
  border-radius: 8px;
  margin-bottom: 20px;
  font-size: 0.9rem;
  border: 1px solid #fcc;
}

.page-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
}

.login-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  max-width: 900px;
  margin: 0 auto;
}

.login-form {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  padding: 40px;
}

.form-group {
  margin-bottom: 20px;
}

label {
  display: block;
  margin-bottom: 8px;
  font-weight: 500;
  color: #333;
}

input {
  width: 100%;
  padding: 12px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 1rem;
}

.form-options {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
}

.remember-me {
  display: flex;
  align-items: center;
  gap: 8px;
  white-space: nowrap;
}

.remember-me input[type="checkbox"] {
  width: auto;
  margin: 0;
  cursor: pointer;
}

.remember-me label {
  display: inline;
  margin-bottom: 0;
  font-weight: normal;
  color: #666;
  cursor: pointer;
}

.forgot-password {
  color: #333;
  text-decoration: none;
  font-size: 0.9rem;
}

.forgot-password:hover {
  text-decoration: underline;
}

.login-btn {
  width: 100%;
  padding: 12px;
  background: #333;
  color: white;
  border: none;
  border-radius: 4px;
  font-weight: 500;
  cursor: pointer;
  transition: background 0.3s;
  margin-bottom: 20px;
}

.login-btn:disabled {
  background: #999;
  cursor: not-allowed;
}

.login-btn:hover {
  background: #555;
}

.login-divider {
  display: flex;
  align-items: center;
  margin: 20px 0;
}

.login-divider::before,
.login-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #eee;
}

.login-divider span {
  padding: 0 10px;
  color: #666;
  font-size: 0.9rem;
}

.social-login {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.social-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  padding: 10px;
  border: 1px solid #ddd;
  background: white;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.3s;
  font-size: 0.9rem;
}

.social-btn:hover {
  background: #f5f5f5;
}

.google-btn {
  border-color: #ddd;
  color: #333;
}

.facebook-btn {
  border-color: #3b5998;
  color: #3b5998;
}

.login-register {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.login-register h3 {
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: #333;
}

.login-register p {
  margin-bottom: 30px;
  color: #666;
  line-height: 1.5;
}

.register-btn {
  display: inline-block;
  padding: 12px 30px;
  background: #333;
  color: white;
  text-decoration: none;
  border-radius: 4px;
  font-weight: 500;
  transition: background 0.3s;
  align-self: flex-start;
}

.register-btn:hover {
  background: #555;
}

@media (max-width: 768px) {
  .login-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .login-form,
  .login-register {
    padding: 30px;
  }
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
  .login {
    background: var(--color-gray-200);
  }
  
  .page-title {
    color: var(--color-gray-900);
  }
  
  .login-form,
  .login-register {
    background: var(--color-gray-100);
  }
  
  .form-group label {
    color: var(--color-gray-800);
  }
  
  .form-group input {
    background: var(--color-gray-200);
    border-color: var(--color-gray-400);
    color: var(--color-gray-900);
  }
  
  .form-group input::placeholder {
    color: var(--color-gray-500);
  }
  
  .remember-me label,
  .forgot-password {
    color: var(--color-gray-600);
  }
  
  .login-btn {
    background: var(--color-gray-800);
  }
  
  .login-btn:hover {
    background: var(--color-gray-700);
  }
  
  .login-divider::before,
  .login-divider::after {
    background: var(--color-gray-700);
  }
  
  .login-divider span {
    color: var(--color-gray-500);
  }
  
  .social-btn {
    background: var(--color-gray-100);
    border-color: var(--color-gray-400);
  }
  
  .social-btn:hover {
    background: var(--color-gray-200);
  }
  
  .google-btn {
    color: var(--color-gray-900);
  }
  
  .login-register h3 {
    color: var(--color-gray-900);
  }
  
  .login-register p {
    color: var(--color-gray-600);
  }
  
  .register-btn {
    background: var(--color-gray-800);
  }
  
  .register-btn:hover {
    background: var(--color-gray-700);
  }
}
</style>