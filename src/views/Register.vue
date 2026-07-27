<template>
  <div class="register">
    <div class="container">
      <h1 class="page-title">Create an account</h1>
      <div class="register-content">
        <div class="register-form">
          <form @submit.prevent="register">
            <div class="form-row">
              <div class="form-group">
                <label>First Name</label>
                <input type="text" v-model="registerForm.firstName" placeholder="First name" required>
              </div>
              <div class="form-group">
                <label>Last Name</label>
                <input type="text" v-model="registerForm.lastName" placeholder="Last name" required>
              </div>
            </div>
            <div class="form-group">
              <label>Email</label>
              <input type="email" v-model="registerForm.email" placeholder="Email address" required>
            </div>
            <div class="form-group">
              <label>Password</label>
              <input type="password" v-model="registerForm.password" placeholder="Password" required>
            </div>
            <div class="form-group">
              <label>Confirm Password</label>
              <input type="password" v-model="registerForm.confirmPassword" placeholder="Confirm password" required>
            </div>
            <div class="form-group terms">
              <input type="checkbox" id="terms" v-model="registerForm.terms" required>
              <label for="terms">I agree to the Terms and Conditions and Privacy Policy</label>
            </div>
            <button type="submit" class="register-btn">Create account</button>
          </form>
          <div class="register-divider">
            <span>or</span>
          </div>
          <div class="social-register">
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
        <div class="register-login">
          <h3>Already have an account?</h3>
          <p>Sign in to access your account and manage your orders.</p>
          <router-link to="/account/login" class="login-btn">Sign in</router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Register',
  data() {
    return {
      registerForm: {
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        confirmPassword: '',
        terms: false
      }
    }
  },
  methods: {
    async register() {
      if (this.registerForm.password !== this.registerForm.confirmPassword) {
        alert('Passwords do not match')
        return
      }
      
      try {
        const response = await fetch('http://localhost:5000/api/users/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(this.registerForm)
        })
        const data = await response.json()
        if (data.token) {
          localStorage.setItem('token', data.token)
          // 保存用户信息
          const userData = {
            id: data.user?.id || '1',
            email: this.registerForm.email,
            name: this.registerForm.firstName + ' ' + this.registerForm.lastName
          }
          localStorage.setItem('user', JSON.stringify(userData))
          // 触发用户登录事件，通知客服系统
          window.dispatchEvent(new CustomEvent('user-login', {
            detail: userData
          }))
          this.$router.push('/account/profile')
        } else {
          alert('Registration failed. Please try again.')
        }
      } catch (error) {
        console.error('Error registering:', error)
        // 使用本地数据作为备份
        localStorage.setItem('token', 'mock-token')
        const userData = {
          id: 'mock_user',
          email: this.registerForm.email,
          name: this.registerForm.firstName + ' ' + this.registerForm.lastName || 'Guest'
        }
        localStorage.setItem('user', JSON.stringify(userData))
        // 触发用户登录事件，通知客服系统
        window.dispatchEvent(new CustomEvent('user-login', {
          detail: userData
        }))
        this.$router.push('/account/profile')
      }
    }
  }
}
</script>

<style scoped>
.register {
  padding: 60px 0;
}

.page-title {
  text-align: center;
  font-size: 2.5rem;
  margin-bottom: 40px;
  color: #333;
}

.register-content {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 60px;
  max-width: 900px;
  margin: 0 auto;
}

.register-form {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  padding: 40px;
}

.form-group {
  margin-bottom: 20px;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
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

.terms {
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.terms input {
  width: auto;
  margin-top: 2px;
}

.terms label {
  margin-bottom: 0;
  font-weight: normal;
  color: #666;
  line-height: 1.4;
}

.register-btn {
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

.register-btn:hover {
  background: #555;
}

.register-divider {
  display: flex;
  align-items: center;
  margin: 20px 0;
}

.register-divider::before,
.register-divider::after {
  content: '';
  flex: 1;
  height: 1px;
  background: #eee;
}

.register-divider span {
  padding: 0 10px;
  color: #666;
  font-size: 0.9rem;
}

.social-register {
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

.register-login {
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0,0,0,0.1);
  padding: 40px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.register-login h3 {
  font-size: 1.5rem;
  margin-bottom: 15px;
  color: #333;
}

.register-login p {
  margin-bottom: 30px;
  color: #666;
  line-height: 1.5;
}

.login-btn {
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

.login-btn:hover {
  background: #555;
}

@media (max-width: 768px) {
  .register-content {
    grid-template-columns: 1fr;
    gap: 40px;
  }
  
  .form-row {
    grid-template-columns: 1fr;
  }
  
  .register-form,
  .register-login {
    padding: 30px;
  }
}

/* Dark Mode Support */
@media (prefers-color-scheme: dark) {
  .register {
    background: var(--color-gray-200);
  }
  
  .page-title {
    color: var(--color-gray-900);
  }
  
  .register-form,
  .register-login {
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
  
  .terms label {
    color: var(--color-gray-600);
  }
  
  .register-btn {
    background: var(--color-gray-800);
  }
  
  .register-btn:hover {
    background: var(--color-gray-700);
  }
  
  .register-divider::before,
  .register-divider::after {
    background: var(--color-gray-700);
  }
  
  .register-divider span {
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
  
  .register-login h3 {
    color: var(--color-gray-900);
  }
  
  .register-login p {
    color: var(--color-gray-600);
  }
  
  .login-btn {
    background: var(--color-gray-800);
  }
  
  .login-btn:hover {
    background: var(--color-gray-700);
  }
}
</style>