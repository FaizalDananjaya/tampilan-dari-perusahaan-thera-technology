// Auth utilities for Thera Technology website
const API_BASE = './api/';

class Auth {
    static getToken() {
        return localStorage.getItem('token');
    }

    static getRole() {
        return localStorage.getItem('role');
    }

    static getUser() {
        const userStr = localStorage.getItem('user');
        return userStr ? JSON.parse(userStr) : null;
    }

    static isAuthenticated() {
        return this.getToken() && this.getRole();
    }

    static isAdmin() {
        return this.getRole() === 'admin';
    }

    static async apiRequest(endpoint, options = {}) {
        const token = this.getToken();
        if (!token) {
            throw new Error('No token available');
        }

        const defaultOptions = {
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`,
                ...options.headers
            }
        };

        const response = await fetch(`${API_BASE}${endpoint}`, {
            ...defaultOptions,
            ...options
        });

        const result = await response.json();

        if (!response.ok) {
            if (response.status === 401) {
                this.logout();
                window.location.href = 'login.html';
            }
            throw new Error(result.message || 'API request failed');
        }

        return result;
    }

    static async login(username, password, role) {
        const response = await fetch(API_BASE + 'login.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ username, password, role })
        });

        const result = await response.json();

        if (result.success) {
            localStorage.setItem('token', result.token);
            localStorage.setItem('role', result.role);
            localStorage.setItem('user', JSON.stringify(result.user));
            return result;
        } else {
            throw new Error(result.message || 'Login failed');
        }
    }

    static async logout() {
        try {
            const token = this.getToken();
            if (token) {
                await fetch(API_BASE + 'logout.php', {
                    headers: { 'Authorization': `Bearer ${token}` }
                });
            }
        } catch (error) {
            console.error('Logout error:', error);
        } finally {
            localStorage.clear();
        }
    }

    static protectRoute(requiredRole = null) {
        if (!this.isAuthenticated()) {
            window.location.href = 'login.html';
            return false;
        }
        if (requiredRole && this.getRole() !== requiredRole) {
            alert('Access denied');
            window.location.href = 'login.html';
            return false;
        }
        return true;
    }
}

// Export for use in other scripts (if using modules, but for simplicity, global)
window.Auth = Auth;
