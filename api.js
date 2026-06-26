const API_BASE = '/api';

// Helper to get auth headers
function getAuthHeaders() {
  const username = sessionStorage.getItem('admin_username') || '';
  const password = sessionStorage.getItem('admin_password') || '';
  return {
    'X-Admin-Username': username,
    'X-Admin-Password': password,
    'Content-Type': 'application/json'
  };
}

// Global API Object
window.TqfApi = {
  // Check if logged in
  isLoggedIn() {
    return sessionStorage.getItem('admin_logged_in') === 'true';
  },

  // Set login state
  setLogin(status, username = '', password = '', fullname = '') {
    if (status) {
      sessionStorage.setItem('admin_logged_in', 'true');
      sessionStorage.setItem('admin_username', username);
      sessionStorage.setItem('admin_password', password);
      sessionStorage.setItem('admin_user_name', fullname);
      sessionStorage.setItem('last_active', Date.now().toString());
    } else {
      sessionStorage.removeItem('admin_logged_in');
      sessionStorage.removeItem('admin_username');
      sessionStorage.removeItem('admin_password');
      sessionStorage.removeItem('admin_user_name');
      sessionStorage.removeItem('last_active');
    }
  },

  // Authenticate user
  async login(username, password) {
    try {
      const res = await fetch(`${API_BASE}/users`, {
        method: 'GET',
        headers: {
          'X-Admin-Username': username,
          'X-Admin-Password': password
        }
      });
      if (res.ok) {
        const users = await res.json();
        const found = users.find(u => u.username === username);
        if (found) {
          this.setLogin(true, username, password, found.name);
          return found;
        }
      }
    } catch (e) {
      console.warn("API login failed, checking localStorage fallback:", e);
    }

    // LocalStorage Fallback
    const users = JSON.parse(localStorage.getItem('tqf_users') || '[]');
    if (users.length === 0) {
      const defaultUsers = [{ id: '1', username: 'admin', password: 'admin', name: 'ผู้ดูแลระบบ' }];
      localStorage.setItem('tqf_users', JSON.stringify(defaultUsers));
      const found = defaultUsers.find(u => u.username === username && u.password === password);
      if (found) {
        this.setLogin(true, username, password, found.name);
        return found;
      }
    } else {
      const found = users.find(u => u.username === username && u.password === password);
      if (found) {
        this.setLogin(true, username, password, found.name);
        return found;
      }
    }
    return null;
  },

  // Regulations API
  async getRegulations() {
    try {
      const res = await fetch(`${API_BASE}/regulations`);
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('tqf_regulations', JSON.stringify(data));
        return data;
      }
    } catch (e) {
      console.warn("Fetch regulations failed, using localStorage:", e);
    }
    return JSON.parse(localStorage.getItem('tqf_regulations') || '[]');
  },

  async saveRegulations(regs) {
    localStorage.setItem('tqf_regulations', JSON.stringify(regs));
    try {
      const res = await fetch(`${API_BASE}/regulations`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(regs)
      });
      return res.ok;
    } catch (e) {
      console.error("Save regulations to API failed:", e);
      return false;
    }
  },

  // Forms API
  async getForms() {
    try {
      const res = await fetch(`${API_BASE}/forms`);
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('tqf_forms', JSON.stringify(data));
        return data;
      }
    } catch (e) {
      console.warn("Fetch forms failed, using localStorage:", e);
    }
    return JSON.parse(localStorage.getItem('tqf_forms') || '[]');
  },

  async saveForms(forms) {
    localStorage.setItem('tqf_forms', JSON.stringify(forms));
    try {
      const res = await fetch(`${API_BASE}/forms`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(forms)
      });
      return res.ok;
    } catch (e) {
      console.error("Save forms to API failed:", e);
      return false;
    }
  },

  // Users API
  async getUsers() {
    try {
      const res = await fetch(`${API_BASE}/users`, {
        headers: getAuthHeaders()
      });
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('tqf_users', JSON.stringify(data));
        return data;
      }
    } catch (e) {
      console.warn("Fetch users failed, using localStorage:", e);
    }
    return JSON.parse(localStorage.getItem('tqf_users') || '[]');
  },

  async saveUsers(users) {
    localStorage.setItem('tqf_users', JSON.stringify(users));
    try {
      const res = await fetch(`${API_BASE}/users`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(users)
      });
      return res.ok;
    } catch (e) {
      console.error("Save users to API failed:", e);
      return false;
    }
  },

  // Regulation Categories API
  async getRegulationCategories() {
    try {
      const res = await fetch(`${API_BASE}/regulation_categories`);
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('tqf_regulation_categories', JSON.stringify(data));
        return data;
      }
    } catch (e) {
      console.warn("Fetch regulation categories failed, using localStorage:", e);
    }
    return JSON.parse(localStorage.getItem('tqf_regulation_categories') || '[]');
  },

  async saveRegulationCategories(cats) {
    localStorage.setItem('tqf_regulation_categories', JSON.stringify(cats));
    try {
      const res = await fetch(`${API_BASE}/regulation_categories`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(cats)
      });
      return res.ok;
    } catch (e) {
      console.error("Save regulation categories to API failed:", e);
      return false;
    }
  },

  // Form Categories API
  async getFormCategories() {
    try {
      const res = await fetch(`${API_BASE}/form_categories`);
      if (res.ok) {
        const data = await res.json();
        localStorage.setItem('tqf_form_categories', JSON.stringify(data));
        return data;
      }
    } catch (e) {
      console.warn("Fetch form categories failed, using localStorage:", e);
    }
    return JSON.parse(localStorage.getItem('tqf_form_categories') || '[]');
  },

  async saveFormCategories(cats) {
    localStorage.setItem('tqf_form_categories', JSON.stringify(cats));
    try {
      const res = await fetch(`${API_BASE}/form_categories`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(cats)
      });
      return res.ok;
    } catch (e) {
      console.error("Save form categories to API failed:", e);
      return false;
    }
  }
};

// Global Utilities Object
window.TqfUtils = {
  // Format dates into Thai Buddhist calendar style (DD Mmm YYYY)
  formatThaiDate(dateStr) {
    if (!dateStr) return '';
    try {
      const date = new Date(dateStr);
      const thaiMonths = [
        'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
        'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.'
      ];
      return `${date.getDate()} ${thaiMonths[date.getMonth()]} ${date.getFullYear() + 543}`;
    } catch (e) {
      return dateStr;
    }
  },

  // Secure HTML escaping
  escapeHTML(str) {
    return (str || '').replace(/[&<>'"]/g, 
      tag => ({
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        "'": '&#39;',
        '"': '&quot;'
      }[tag] || tag)
    );
  }
};
