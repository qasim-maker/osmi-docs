// Documentation Website JavaScript

// Navigation Configuration - matches actual file structure
const NAVIGATION_CONFIG = {
    'overview': 'Overview',
    'litepaper': {
        title: 'Litepaper',
        hasDropdown: true,
        subitems: [
            { id: 'litepaper-overview', title: 'Overview', page: 'litepaper-overview' },
            { id: 'litepaper-disclaimer', title: 'Disclaimer', page: 'litepaper-disclaimer' },
            { id: 'litepaper-the-problem', title: 'The Problem', page: 'litepaper-the-problem' },
            { id: 'litepaper-the-solution-osmi', title: 'The Solution: OSMI', page: 'litepaper-the-solution-osmi' },
            { id: 'litepaper-osmi-token', title: '$OSMI Token', page: 'litepaper-osmi-token' },
            { id: 'litepaper-token-generation-event', title: 'Token Generation Event (TGE)', page: 'litepaper-token-generation-event' },
            { id: 'litepaper-ongoing-token-distribution', title: 'On-going Token Distribution', page: 'litepaper-ongoing-token-distribution' },
            { id: 'litepaper-token-utility', title: 'Token Utility', page: 'litepaper-token-utility' },
            { id: 'litepaper-burn-mint-equilibrium', title: 'Burn-Mint-Equilibrium', page: 'litepaper-burn-mint-equilibrium' }
        ]
    },
    'nodes': {
        title: 'Nodes',
        hasDropdown: true,
        subitems: [
            { id: 'nodes-overview', title: 'Overview', page: 'nodes-overview' },
            { id: 'nodes-node-license-offering', title: 'Node License Offering', page: 'nodes-node-license-offering' },
            { id: 'nodes-installation-running', title: 'Installation & Running a Node', page: 'nodes-installation-running' },
            { id: 'nodes-node-token-distribution', title: 'Node Token Distribution', page: 'nodes-node-token-distribution' },
            { id: 'nodes-node-nft', title: 'Node NFT', page: 'nodes-node-nft' }
        ]
    },
    'faqs': {
        title: 'FAQs',
        hasDropdown: true,
        subitems: [
            { id: 'faqs-general', title: 'General', page: 'faqs-general' },
            { id: 'faqs-nodes', title: 'Nodes', page: 'faqs-nodes' }
        ]
    },
    'links': 'Links'
};

class DocumentationApp {
    constructor() {
        this.currentPage = 'overview';
        this.content = document.getElementById('content');
        this.navLinks = document.querySelectorAll('.nav-link');
        this.history = [];
        this.historyIndex = -1;
        
        this.init();
    }
    
    init() {
        this.generateNavigation();
        this.setupNavigation();
        this.setupMobileMenu();
        this.setupBrowserNavigation();
        this.setupSequentialNavigation();
        this.setupLogoClick();
        this.loadPage(this.currentPage);
        this.updateBannerVisibility();
        this.updateSequentialNavigationState();
    }
    
    // Generate navigation menu from configuration
    generateNavigation() {
        const navMenu = document.getElementById('nav-menu');
        if (!navMenu) return;
        
        navMenu.innerHTML = '';
        
        Object.entries(NAVIGATION_CONFIG).forEach(([page, config]) => {
            const li = document.createElement('li');
            
            if (typeof config === 'string') {
                // Simple navigation item
                const link = document.createElement('a');
                link.href = `#${page}`;
                link.className = 'nav-link';
                link.setAttribute('data-page', page);
                link.textContent = config;
                
                if (page === 'overview') {
                    link.classList.add('active');
                }
                
                li.appendChild(link);
            } else if (config.hasDropdown) {
                // Collapsible navigation item
                const collapsibleContainer = document.createElement('div');
                collapsibleContainer.className = 'nav-collapsible';
                
                // Main heading trigger
                const headingTrigger = document.createElement('a');
                headingTrigger.href = '#';
                headingTrigger.className = 'nav-link nav-heading-trigger';
                headingTrigger.setAttribute('data-heading', page);
                headingTrigger.innerHTML = `
                    <span class="heading-text">${config.title}</span>
                    <span class="collapse-arrow">▼</span>
                `;
                
                // Subheadings container
                const subheadingsContainer = document.createElement('div');
                subheadingsContainer.className = 'nav-subheadings nav-subheadings-collapsed';
                
                config.subitems.forEach(subitem => {
                    const subheadingLink = document.createElement('a');
                    subheadingLink.href = `#${subitem.page}`;
                    subheadingLink.className = 'nav-link nav-subheading';
                    subheadingLink.setAttribute('data-page', subitem.page);
                    subheadingLink.textContent = subitem.title;
                    
                    subheadingsContainer.appendChild(subheadingLink);
                });
                
                collapsibleContainer.appendChild(headingTrigger);
                collapsibleContainer.appendChild(subheadingsContainer);
                li.appendChild(collapsibleContainer);
            }
            
            navMenu.appendChild(li);
        });
    }
    
    
    // Navigation Management
    setupNavigation() {
        // Get fresh nav links after generation
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const page = link.getAttribute('data-page');
                if (page) {
                    // Close mobile menu when clicking a nav link
                    this.closeMobileMenu();
                    this.navigateToPage(page);
                }
            });
        });
        
        // Handle collapsible heading triggers
        const headingTriggers = document.querySelectorAll('.nav-heading-trigger');
        headingTriggers.forEach(trigger => {
            trigger.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.toggleCollapsibleHeading(trigger);
            });
        });
    }
    
    // Close mobile menu if on mobile view
    closeMobileMenu() {
        if (window.innerWidth <= 768) {
            const sidebar = document.querySelector('.sidebar');
            if (sidebar) {
                sidebar.classList.remove('open');
            }
        }
    }
    
    toggleCollapsibleHeading(trigger) {
        const collapsible = trigger.closest('.nav-collapsible');
        const subheadingsContainer = collapsible.querySelector('.nav-subheadings');
        const arrow = trigger.querySelector('.collapse-arrow');
        
        // Toggle collapsed state
        if (subheadingsContainer.classList.contains('nav-subheadings-collapsed')) {
            subheadingsContainer.classList.remove('nav-subheadings-collapsed');
            subheadingsContainer.classList.add('nav-subheadings-expanded');
            arrow.style.transform = 'rotate(180deg)';
        } else {
            subheadingsContainer.classList.remove('nav-subheadings-expanded');
            subheadingsContainer.classList.add('nav-subheadings-collapsed');
            arrow.style.transform = 'rotate(0deg)';
        }
    }
    
    updateBannerVisibility() {
        const bannerSection = document.querySelector('.banner-section');
        if (!bannerSection) return;
        
        // Show banner only on the first page (overview)
        if (this.currentPage === 'overview') {
            bannerSection.classList.remove('banner-hidden');
        } else {
            bannerSection.classList.add('banner-hidden');
        }
    }
    
    setupSequentialNavigation() {
        this.navPrevBtn = document.getElementById('nav-prev');
        this.navNextBtn = document.getElementById('nav-next');
        
        if (this.navPrevBtn && this.navNextBtn) {
            this.navPrevBtn.addEventListener('click', () => this.goToPreviousPage());
            this.navNextBtn.addEventListener('click', () => this.goToNextPage());
        }
    }
    
    setupLogoClick() {
        const logoContainer = document.querySelector('.logo-container');
        if (logoContainer) {
            logoContainer.addEventListener('click', () => {
                this.collapseAllNavItems();
                this.navigateToFirstSection();
            });
            
            // Add cursor pointer to indicate it's clickable
            logoContainer.style.cursor = 'pointer';
        }
    }
    
    collapseAllNavItems() {
        // Find all collapsible sections
        const collapsibleSections = document.querySelectorAll('.nav-collapsible');
        
        collapsibleSections.forEach(section => {
            const subheadingsContainer = section.querySelector('.nav-subheadings');
            const arrow = section.querySelector('.collapse-arrow');
            
            if (subheadingsContainer && arrow) {
                // Collapse the section
                subheadingsContainer.classList.remove('nav-subheadings-expanded');
                subheadingsContainer.classList.add('nav-subheadings-collapsed');
                arrow.style.transform = 'rotate(0deg)';
            }
        });
    }
    
    navigateToFirstSection() {
        // Navigate to the first section (Overview)
        this.navigateToPage('overview');
    }
    
    getSequentialPageList() {
        const pages = [];
        
        // Add main navigation items
        Object.entries(NAVIGATION_CONFIG).forEach(([page, config]) => {
            if (typeof config === 'string') {
                // Simple navigation item - add it as a page
                pages.push(page);
            } else if (config.hasDropdown) {
                // For dropdown items, skip the main heading (it's not a real page)
                // Only add the actual subpages
                config.subitems.forEach(subitem => {
                    pages.push(subitem.page);
                });
            }
        });
        
        return pages;
    }
    
    goToPreviousPage() {
        const pages = this.getSequentialPageList();
        const currentIndex = pages.indexOf(this.currentPage);
        
        // If current page not found, try to navigate to first page
        if (currentIndex === -1) {
            console.warn(`Current page "${this.currentPage}" not found in sequential list. Navigating to first page.`);
            if (pages.length > 0) {
                this.navigateToPage(pages[0]);
            }
            return;
        }
        
        if (currentIndex > 0) {
            const previousPage = pages[currentIndex - 1];
            this.navigateToPage(previousPage);
        }
    }
    
    goToNextPage() {
        const pages = this.getSequentialPageList();
        const currentIndex = pages.indexOf(this.currentPage);
        
        // If current page not found, try to navigate to first page
        if (currentIndex === -1) {
            console.warn(`Current page "${this.currentPage}" not found in sequential list. Navigating to first page.`);
            if (pages.length > 0) {
                this.navigateToPage(pages[0]);
            }
            return;
        }
        
        if (currentIndex < pages.length - 1) {
            const nextPage = pages[currentIndex + 1];
            this.navigateToPage(nextPage);
        }
    }
    
    updateSequentialNavigationState() {
        const pages = this.getSequentialPageList();
        const currentIndex = pages.indexOf(this.currentPage);
        
        if (this.navPrevBtn && this.navNextBtn) {
            // Update previous button
            if (currentIndex <= 0 || currentIndex === -1) {
                this.navPrevBtn.disabled = true;
            } else {
                this.navPrevBtn.disabled = false;
            }
            
            // Update next button
            if (currentIndex >= pages.length - 1 || currentIndex === -1) {
                this.navNextBtn.disabled = true;
            } else {
                this.navNextBtn.disabled = false;
            }
        }
    }
    
    navigateToPage(page, addToHistory = true) {
        // Update active nav link
        this.updateActiveNavLink(page);
        
        // Update current page
        this.currentPage = page;
        
        // Add to history if requested
        if (addToHistory) {
            this.addToHistory(page);
        }
        
        // Load page content
        this.loadPage(page);
        
        // Update URL hash
        window.location.hash = page;
        
        // Update banner visibility
        this.updateBannerVisibility();
        
        // Update sequential navigation state
        this.updateSequentialNavigationState();
    }
    
    updateActiveNavLink(page) {
        this.navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === page) {
                link.classList.add('active');
            }
        });
        
        // Handle subheading navigation - expand parent section if needed
        this.expandParentSectionIfNeeded(page);
    }
    
    expandParentSectionIfNeeded(page) {
        // Find which section this page belongs to
        Object.entries(NAVIGATION_CONFIG).forEach(([sectionPage, config]) => {
            if (config.hasDropdown) {
                const isSubheading = config.subitems.some(subitem => subitem.page === page);
                if (isSubheading) {
                    // Expand this section
                    this.expandCollapsibleSection(sectionPage);
                }
            }
        });
    }
    
    expandCollapsibleSection(sectionPage) {
        const headingTrigger = document.querySelector(`[data-heading="${sectionPage}"]`);
        if (headingTrigger) {
            const collapsible = headingTrigger.closest('.nav-collapsible');
            const subheadingsContainer = collapsible.querySelector('.nav-subheadings');
            const arrow = headingTrigger.querySelector('.collapse-arrow');
            
            // Expand the section
            subheadingsContainer.classList.remove('nav-subheadings-collapsed');
            subheadingsContainer.classList.add('nav-subheadings-expanded');
            arrow.style.transform = 'rotate(180deg)';
        }
    }
    
    addToHistory(page) {
        // Remove any future history if we're not at the end
        if (this.historyIndex < this.history.length - 1) {
            this.history = this.history.slice(0, this.historyIndex + 1);
        }
        
        // Add new page to history
        this.history.push(page);
        this.historyIndex = this.history.length - 1;
    }
    
    // Page Loading
    async loadPage(page) {
        this.showLoading();
        
        try {
            const markdownContent = await this.fetchMarkdownContent(page);
            const htmlContent = this.parseMarkdown(markdownContent);
            this.renderContent(htmlContent);
        } catch (error) {
            console.error('Error loading page:', error);
            this.renderError(`Failed to load ${page} page.`);
        }
    }
    
    async fetchMarkdownContent(page) {
        try {
            // Try to fetch the actual markdown file
            const response = await fetch(`pages/${page}.md`);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            const markdownContent = await response.text();
            return markdownContent;
        } catch (error) {
            console.warn(`Could not load ${page}.md, falling back to static content:`, error);
            // Fallback to static content if file doesn't exist
            return this.getStaticContent(page);
        }
    }
    
    getStaticContent(page) {
        const contentMap = {
            'home': `# Welcome to Our Documentation

This is a comprehensive documentation website built with HTML, CSS, and JavaScript. It features:

- **Responsive Design**: Works on desktop and mobile devices
- **Theme Switching**: Toggle between light and dark themes
- **Markdown Support**: Content written in Markdown format
- **Multi-page Navigation**: Easy navigation between different sections
- **Modern UI**: Clean and professional design

## Quick Start

1. Navigate through the sidebar to explore different sections
2. Use the theme toggle button to switch between light and dark modes
3. All content is rendered from Markdown files for easy maintenance

## Features

- 📱 Mobile responsive design
- 🎨 Theme color switching
- 📝 Markdown content support
- 🧭 Easy navigation
- 🎯 Modern UI/UX`,

            'getting-started': `# Getting Started

This guide will help you get up and running quickly with our platform.

## Prerequisites

Before you begin, make sure you have:

- Node.js 16+ installed
- A modern web browser
- Basic knowledge of HTML, CSS, and JavaScript

## Installation

\`\`\`bash
# Clone the repository
git clone https://github.com/your-org/your-project.git

# Navigate to the project directory
cd your-project

# Install dependencies
npm install

# Start the development server
npm run dev
\`\`\`

## Configuration

Create a \`config.json\` file in your project root:

\`\`\`json
{
  "apiUrl": "https://api.example.com",
  "theme": "light",
  "features": {
    "analytics": true,
    "notifications": false
  }
}
\`\`\`

## First Steps

1. **Set up your environment**
   - Configure your API endpoints
   - Set up authentication
   - Customize your theme

2. **Create your first project**
   - Use the project wizard
   - Configure basic settings
   - Deploy to staging

3. **Explore the features**
   - Check out the API reference
   - Try the examples
   - Read the troubleshooting guide`,

            'api-reference': `# API Reference

Complete reference for all available API endpoints and methods.

## Authentication

All API requests require authentication using an API key:

\`\`\`javascript
const headers = {
  'Authorization': 'Bearer YOUR_API_KEY',
  'Content-Type': 'application/json'
};
\`\`\`

## Base URL

All API endpoints are relative to the base URL:

\`\`\`
https://api.example.com/v1
\`\`\`

## Endpoints

### Users

#### GET /users
Retrieve a list of all users.

**Parameters:**
- \`limit\` (optional): Number of users to return (default: 50)
- \`offset\` (optional): Number of users to skip (default: 0)

**Response:**
\`\`\`json
{
  "users": [
    {
      "id": 1,
      "name": "John Doe",
      "email": "john@example.com",
      "created_at": "2023-01-01T00:00:00Z"
    }
  ],
  "total": 100,
  "limit": 50,
  "offset": 0
}
\`\`\`

#### POST /users
Create a new user.

**Request Body:**
\`\`\`json
{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "securepassword"
}
\`\`\`

**Response:**
\`\`\`json
{
  "id": 2,
  "name": "Jane Doe",
  "email": "jane@example.com",
  "created_at": "2023-01-01T00:00:00Z"
}
\`\`\`

### Projects

#### GET /projects
Retrieve user's projects.

#### POST /projects
Create a new project.

#### PUT /projects/:id
Update an existing project.

#### DELETE /projects/:id
Delete a project.

## Error Handling

All API endpoints return appropriate HTTP status codes:

- \`200\` - Success
- \`201\` - Created
- \`400\` - Bad Request
- \`401\` - Unauthorized
- \`404\` - Not Found
- \`500\` - Internal Server Error

Error responses include a message and error code:

\`\`\`json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid email format"
  }
}
\`\`\``,

            'examples': `# Examples

Practical examples to help you get started quickly.

## Basic Usage

### Creating a Simple Request

\`\`\`javascript
// Initialize the client
const client = new ApiClient('YOUR_API_KEY');

// Make a simple GET request
async function getUsers() {
  try {
    const users = await client.get('/users');
    console.log('Users:', users);
  } catch (error) {
    console.error('Error fetching users:', error);
  }
}
\`\`\`

### Working with Authentication

\`\`\`javascript
// Login and store token
async function login(email, password) {
  const response = await fetch('/api/auth/login', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({ email, password })
  });
  
  const data = await response.json();
  localStorage.setItem('token', data.token);
  return data.user;
}
\`\`\`

## Advanced Examples

### File Upload

\`\`\`javascript
async function uploadFile(file) {
  const formData = new FormData();
  formData.append('file', file);
  
  const response = await fetch('/api/upload', {
    method: 'POST',
    headers: {
      'Authorization': \`Bearer \${localStorage.getItem('token')}\`
    },
    body: formData
  });
  
  return response.json();
}
\`\`\`

### Real-time Updates

\`\`\`javascript
// WebSocket connection for real-time updates
const ws = new WebSocket('wss://api.example.com/ws');

ws.onmessage = function(event) {
  const data = JSON.parse(event.data);
  console.log('Real-time update:', data);
};

// Send a message
ws.send(JSON.stringify({
  type: 'subscribe',
  channel: 'notifications'
}));
\`\`\`

### Error Handling

\`\`\`javascript
async function handleApiCall() {
  try {
    const response = await fetch('/api/data');
    
    if (!response.ok) {
      throw new Error(\`HTTP error! status: \${response.status}\`);
    }
    
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('API call failed:', error);
    
    // Handle different error types
    if (error.name === 'TypeError') {
      console.log('Network error - check your connection');
    } else {
      console.log('Server error - try again later');
    }
  }
}
\`\`\`

## Integration Examples

### React Component

\`\`\`jsx
import React, { useState, useEffect } from 'react';

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    async function fetchUsers() {
      try {
        const response = await fetch('/api/users');
        const data = await response.json();
        setUsers(data.users);
      } catch (error) {
        console.error('Error fetching users:', error);
      } finally {
        setLoading(false);
      }
    }
    
    fetchUsers();
  }, []);
  
  if (loading) return <div>Loading...</div>;
  
  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
\`\`\`

### Vue.js Component

\`\`\`vue
<template>
  <div>
    <h2>Users</h2>
    <ul v-if="!loading">
      <li v-for="user in users" :key="user.id">
        {{ user.name }}
      </li>
    </ul>
    <div v-else>Loading...</div>
  </div>
</template>

<script>
export default {
  data() {
    return {
      users: [],
      loading: true
    };
  },
  async mounted() {
    try {
      const response = await fetch('/api/users');
      const data = await response.json();
      this.users = data.users;
    } catch (error) {
      console.error('Error fetching users:', error);
    } finally {
      this.loading = false;
    }
  }
};
</script>
\`\`\``,

            'troubleshooting': `# Troubleshooting

Common issues and their solutions.

## Authentication Issues

### Problem: "Invalid API Key" Error

**Symptoms:**
- Getting 401 Unauthorized responses
- "Invalid API Key" error messages

**Solutions:**
1. Check that your API key is correct
2. Ensure the key is properly formatted
3. Verify the key hasn't expired
4. Check for extra spaces or characters

\`\`\`javascript
// Correct format
const apiKey = 'sk-1234567890abcdef';

// Incorrect formats
const wrong1 = ' sk-1234567890abcdef '; // Extra spaces
const wrong2 = 'sk_1234567890abcdef';   // Wrong prefix
\`\`\`

### Problem: Token Expired

**Symptoms:**
- Getting 401 responses after initial success
- "Token expired" error messages

**Solutions:**
1. Implement token refresh logic
2. Store refresh tokens securely
3. Handle token expiration gracefully

\`\`\`javascript
async function refreshToken() {
  const refreshToken = localStorage.getItem('refreshToken');
  const response = await fetch('/api/auth/refresh', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ refreshToken })
  });
  
  if (response.ok) {
    const data = await response.json();
    localStorage.setItem('token', data.token);
    return data.token;
  } else {
    // Redirect to login
    window.location.href = '/login';
  }
}
\`\`\`

## Network Issues

### Problem: CORS Errors

**Symptoms:**
- "Access to fetch at '...' has been blocked by CORS policy"
- Network requests failing in browser

**Solutions:**
1. Configure CORS on your server
2. Use a proxy for development
3. Check your domain configuration

### Problem: Network Timeouts

**Symptoms:**
- Requests taking too long
- "Request timeout" errors

**Solutions:**
1. Increase timeout values
2. Implement retry logic
3. Check network connectivity

\`\`\`javascript
async function fetchWithTimeout(url, options = {}, timeout = 10000) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  
  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(timeoutId);
    return response;
  } catch (error) {
    clearTimeout(timeoutId);
    if (error.name === 'AbortError') {
      throw new Error('Request timeout');
    }
    throw error;
  }
}
\`\`\`

## Data Issues

### Problem: Missing Data

**Symptoms:**
- Empty responses
- Undefined values in responses

**Solutions:**
1. Check API documentation for required parameters
2. Verify data format expectations
3. Add proper error handling

\`\`\`javascript
function validateResponse(data) {
  if (!data) {
    throw new Error('Empty response received');
  }
  
  if (!data.users || !Array.isArray(data.users)) {
    throw new Error('Invalid data format');
  }
  
  return data;
}
\`\`\`

### Problem: Data Format Issues

**Symptoms:**
- Parsing errors
- Incorrect data types

**Solutions:**
1. Validate data before processing
2. Use proper parsing methods
3. Handle different data formats

## Performance Issues

### Problem: Slow Loading

**Symptoms:**
- Long loading times
- Poor user experience

**Solutions:**
1. Implement caching
2. Use pagination for large datasets
3. Optimize API queries

\`\`\`javascript
// Implement simple caching
const cache = new Map();

async function getCachedData(key, fetcher) {
  if (cache.has(key)) {
    return cache.get(key);
  }
  
  const data = await fetcher();
  cache.set(key, data);
  return data;
}
\`\`\`

## Getting Help

If you're still experiencing issues:

1. **Check the logs** - Look for error messages in browser console
2. **Test with curl** - Verify API endpoints work independently
3. **Contact support** - Reach out to our support team
4. **Check status page** - Verify if there are any known issues

### Debug Mode

Enable debug mode for more detailed logging:

\`\`\`javascript
// Enable debug logging
localStorage.setItem('debug', 'true');

// Debug function
function debugLog(message, data) {
  if (localStorage.getItem('debug') === 'true') {
    console.log(\`[DEBUG] \${message}\`, data);
  }
}
\`\`\``,

            'changelog': `# Changelog

All notable changes to this project will be documented in this file.

## [2.1.0] - 2024-01-15

### Added
- Dark theme support with automatic system preference detection
- Mobile-responsive navigation menu
- Markdown content rendering with syntax highlighting
- Theme persistence across browser sessions

### Changed
- Updated UI components for better accessibility
- Improved mobile navigation experience
- Enhanced code block styling

### Fixed
- Fixed sidebar navigation on mobile devices
- Resolved theme switching animation issues
- Fixed markdown rendering for nested lists

## [2.0.0] - 2024-01-01

### Added
- Complete redesign with modern UI/UX
- Multi-page navigation system
- Theme color switcher
- Responsive design for all screen sizes
- Markdown content support
- Placeholder areas for banner and logo

### Changed
- Migrated from single-page to multi-page architecture
- Updated color scheme and typography
- Improved navigation structure

### Removed
- Legacy single-page layout
- Old navigation system

## [1.5.0] - 2023-12-15

### Added
- Basic theme switching functionality
- Improved mobile responsiveness
- Enhanced sidebar navigation

### Changed
- Updated CSS architecture with CSS variables
- Improved performance with optimized assets

### Fixed
- Fixed navigation highlighting issues
- Resolved mobile menu toggle problems

## [1.4.0] - 2023-12-01

### Added
- Initial theme switching implementation
- Basic responsive design
- Sidebar navigation structure

### Changed
- Updated project structure
- Improved code organization

## [1.3.0] - 2023-11-15

### Added
- Basic documentation structure
- HTML/CSS foundation
- JavaScript functionality

### Changed
- Initial project setup
- Basic styling implementation

## [1.2.0] - 2023-11-01

### Added
- Project initialization
- Basic file structure
- Initial documentation

## [1.1.0] - 2023-10-15

### Added
- Repository setup
- Basic project configuration
- Initial documentation

## [1.0.0] - 2023-10-01

### Added
- Initial release
- Basic documentation website
- HTML/CSS/JavaScript foundation
- Responsive design
- Theme switching capability
- Multi-page navigation
- Markdown content support`
        };
        
        return contentMap[page] || `# Page Not Found

The requested page "${page}" could not be found.

Please check the URL or navigate using the sidebar menu.`;
    }
    
    parseMarkdown(markdown) {
        // Configure marked options
        marked.setOptions({
            highlight: function(code, lang) {
                if (lang && Prism.languages[lang]) {
                    return Prism.highlight(code, Prism.languages[lang], lang);
                }
                return code;
            },
            breaks: true,
            gfm: true
        });
        
        return marked.parse(markdown);
    }
    
    renderContent(htmlContent) {
        this.content.innerHTML = htmlContent;
        
        // Re-run Prism syntax highlighting
        if (typeof Prism !== 'undefined') {
            Prism.highlightAll();
        }
    }
    
    showLoading() {
        this.content.innerHTML = '<div class="loading">Loading content...</div>';
    }
    
    renderError(message) {
        this.content.innerHTML = `
            <div class="error">
                <h2>Error</h2>
                <p>${message}</p>
                <button onclick="location.reload()">Retry</button>
            </div>
        `;
    }
    
    // Browser Navigation Setup
    setupBrowserNavigation() {
        // Handle browser back/forward buttons
        window.addEventListener('popstate', (event) => {
            const hash = window.location.hash.substring(1);
            if (hash && hash !== this.currentPage) {
                this.navigateToPage(hash, false);
            }
        });
        
        // Handle keyboard navigation
        document.addEventListener('keydown', (e) => {
            // Alt + Left Arrow = Back
            if (e.altKey && e.key === 'ArrowLeft') {
                e.preventDefault();
                this.goBack();
                this.showKeyboardHint();
            }
            // Alt + Right Arrow = Forward
            else if (e.altKey && e.key === 'ArrowRight') {
                e.preventDefault();
                this.goForward();
                this.showKeyboardHint();
            }
            // Escape key to close mobile menu
            else if (e.key === 'Escape') {
                const sidebar = document.querySelector('.sidebar');
                sidebar.classList.remove('open');
            }
        });
        
        // Initialize history with current page
        this.addToHistory(this.currentPage);
    }
    
    goBack() {
        if (this.historyIndex > 0) {
            this.historyIndex--;
            const page = this.history[this.historyIndex];
            this.navigateToPage(page, false);
            this.updateNavigationState();
        }
    }
    
    goForward() {
        if (this.historyIndex < this.history.length - 1) {
            this.historyIndex++;
            const page = this.history[this.historyIndex];
            this.navigateToPage(page, false);
            this.updateNavigationState();
        }
    }
    
    updateNavigationState() {
        // Update browser history state
        const state = {
            page: this.currentPage,
            historyIndex: this.historyIndex,
            history: this.history
        };
        
        // Update URL without triggering popstate
        const url = `${window.location.pathname}#${this.currentPage}`;
        window.history.replaceState(state, '', url);
    }
    
    showKeyboardHint() {
        const hint = document.getElementById('keyboard-hint');
        if (hint) {
            hint.classList.add('show');
            setTimeout(() => {
                hint.classList.remove('show');
            }, 2000);
        }
    }
    
    // Mobile Menu Setup
    setupMobileMenu() {
        // Add mobile menu toggle button
        const mobileToggle = document.createElement('button');
        mobileToggle.className = 'mobile-menu-toggle';
        mobileToggle.innerHTML = '☰';
        mobileToggle.setAttribute('aria-label', 'Toggle menu');
        document.body.appendChild(mobileToggle);
        
        const sidebar = document.querySelector('.sidebar');
        
        mobileToggle.addEventListener('click', () => {
            sidebar.classList.toggle('open');
        });
        
        // Close mobile menu when clicking on nav links inside the sidebar
        sidebar.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                const navLink = e.target.closest('.nav-link');
                if (navLink && navLink.getAttribute('data-page')) {
                    sidebar.classList.remove('open');
                }
            }
        });
        
        // Close mobile menu when clicking outside
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768 && 
                !sidebar.contains(e.target) && 
                !mobileToggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        });
        
        // Close mobile menu on window resize
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                sidebar.classList.remove('open');
            }
        });
    }
}

// Search functionality
class SearchEngine {
    constructor() {
        this.searchIndex = [];
        this.currentSuggestions = [];
        this.selectedIndex = -1;
        this.isInitialized = false;
    }
    
    async init() {
        await this.buildSearchIndex();
        this.setupSearchInput();
    }
    
    async buildSearchIndex() {
        this.searchIndex = [];
        console.log('Building search index...');
        
        // Add all navigation items to search index
        Object.entries(NAVIGATION_CONFIG).forEach(([page, config]) => {
            if (typeof config === 'string') {
                // Simple navigation item
                this.searchIndex.push({
                    id: page,
                    title: config,
                    content: config,
                    section: 'Navigation',
                    type: 'page'
                });
            } else if (config.hasDropdown) {
                // Add main heading
                this.searchIndex.push({
                    id: page,
                    title: config.title,
                    content: config.title,
                    section: 'Navigation',
                    type: 'heading'
                });
                
                // Add subheadings
                config.subitems.forEach(subitem => {
                    this.searchIndex.push({
                        id: subitem.page,
                        title: subitem.title,
                        content: subitem.title,
                        section: config.title,
                        type: 'subheading'
                    });
                });
            }
        });
        
        console.log('Navigation items indexed:', this.searchIndex.length);
        
        // Add actual content from Markdown files
        await this.indexMarkdownContent();
        
        console.log('Total search index items:', this.searchIndex.length);
    }
    
    async indexMarkdownContent() {
        const contentFiles = [
            'overview', 'links',
            'litepaper-overview', 'litepaper-disclaimer', 'litepaper-the-problem', 'litepaper-the-solution-osmi', 
            'litepaper-osmi-token', 'litepaper-token-generation-event', 'litepaper-ongoing-token-distribution', 
            'litepaper-token-utility', 'litepaper-burn-mint-equilibrium',
            'nodes-overview', 'nodes-node-license-offering', 'nodes-installation-running', 
            'nodes-node-token-distribution', 'nodes-node-nft',
            'faqs-general', 'faqs-nodes'
        ];
        
        console.log('Indexing content from', contentFiles.length, 'files...');
        
        for (const file of contentFiles) {
            try {
                const content = await this.fetchMarkdownContent(file);
                if (content) {
                    console.log(`Successfully loaded ${file}.md`);
                    this.parseAndIndexContent(file, content);
                } else {
                    console.log(`No content found for ${file}.md`);
                }
            } catch (error) {
                console.log(`Could not index ${file}:`, error);
            }
        }
        
        console.log('Content indexing complete. Total items:', this.searchIndex.length);
    }
    
    async fetchMarkdownContent(page) {
        try {
            const response = await fetch(`pages/${page}.md`);
            if (response.ok) {
                return await response.text();
            }
        } catch (error) {
            console.log(`Could not fetch ${page}.md:`, error);
        }
        return null;
    }
    
    parseAndIndexContent(page, content) {
        // Remove markdown syntax and extract clean text
        const cleanContent = this.cleanMarkdown(content);
        
        // Split content into sections based on headers
        const sections = this.extractSections(cleanContent);
        
        sections.forEach(section => {
            if (section.title && section.content) {
                this.searchIndex.push({
                    id: page,
                    title: section.title,
                    content: section.content,
                    section: this.getSectionName(page),
                    type: 'content'
                });
            }
        });
    }
    
    cleanMarkdown(content) {
        return content
            .replace(/#{1,6}\s+/g, '') // Remove headers
            .replace(/\*\*(.*?)\*\*/g, '$1') // Remove bold
            .replace(/\*(.*?)\*/g, '$1') // Remove italic
            .replace(/`(.*?)`/g, '$1') // Remove inline code
            .replace(/```[\s\S]*?```/g, '') // Remove code blocks
            .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1') // Remove links
            .replace(/^\s*[-*+]\s+/gm, '') // Remove list markers
            .replace(/^\s*\d+\.\s+/gm, '') // Remove numbered list markers
            .replace(/\n\s*\n/g, '\n') // Remove extra newlines
            .trim();
    }
    
    extractSections(content) {
        const lines = content.split('\n');
        const sections = [];
        let currentSection = { title: '', content: '' };
        
        for (const line of lines) {
            const trimmedLine = line.trim();
            if (trimmedLine && !trimmedLine.startsWith('-') && !trimmedLine.startsWith('*')) {
                if (currentSection.title && currentSection.content) {
                    sections.push({ ...currentSection });
                }
                currentSection = { title: trimmedLine, content: '' };
            } else if (trimmedLine) {
                currentSection.content += (currentSection.content ? ' ' : '') + trimmedLine;
            }
        }
        
        if (currentSection.title && currentSection.content) {
            sections.push(currentSection);
        }
        
        return sections;
    }
    
    getSectionName(page) {
        // Map page names to readable section names
        const sectionMap = {
            'overview': 'Overview',
            'links': 'Links',
            'litepaper-overview': 'Litepaper',
            'litepaper-disclaimer': 'Litepaper', 
            'litepaper-the-problem': 'Litepaper',
            'litepaper-the-solution-osmi': 'Litepaper',
            'litepaper-osmi-token': 'Litepaper',
            'litepaper-token-generation-event': 'Litepaper',
            'litepaper-ongoing-token-distribution': 'Litepaper',
            'litepaper-token-utility': 'Litepaper',
            'litepaper-burn-mint-equilibrium': 'Litepaper',
            'nodes-overview': 'Nodes',
            'nodes-node-license-offering': 'Nodes',
            'nodes-installation-running': 'Nodes',
            'nodes-node-token-distribution': 'Nodes',
            'nodes-node-nft': 'Nodes',
            'faqs-general': 'FAQs',
            'faqs-nodes': 'FAQs'
        };
        
        return sectionMap[page] || 'Documentation';
    }
    
    setupSearchInput() {
        const searchInput = document.getElementById('search-input');
        const suggestionsContainer = document.getElementById('search-suggestions');
        
        if (!searchInput || !suggestionsContainer) return;
        
        // Handle input
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            if (query.length > 0) {
                this.performSearch(query);
                suggestionsContainer.classList.add('visible');
            } else {
                this.hideSuggestions();
            }
        });
        
        // Handle keyboard navigation
        searchInput.addEventListener('keydown', (e) => {
            switch(e.key) {
                case 'ArrowDown':
                    e.preventDefault();
                    this.navigateSuggestions(1);
                    break;
                case 'ArrowUp':
                    e.preventDefault();
                    this.navigateSuggestions(-1);
                    break;
                case 'Enter':
                    e.preventDefault();
                    this.selectSuggestion();
                    break;
                case 'Escape':
                    this.hideSuggestions();
                    searchInput.blur();
                    break;
            }
        });
        
        // Hide suggestions when clicking outside
        document.addEventListener('click', (e) => {
            if (!searchInput.contains(e.target) && !suggestionsContainer.contains(e.target)) {
                this.hideSuggestions();
            }
        });
    }
    
    performSearch(query) {
        console.log(`Searching for: "${query}" in ${this.searchIndex.length} items`);
        
        const results = this.searchIndex.filter(item => {
            const searchText = `${item.title} ${item.content} ${item.section}`.toLowerCase();
            const matches = searchText.includes(query.toLowerCase());
            if (matches) {
                console.log(`Found match:`, item.title, 'in', item.section, 'content preview:', item.content.substring(0, 50) + '...');
            }
            return matches;
        });
        
        console.log(`Found ${results.length} results for "${query}"`);
        
        this.currentSuggestions = results.slice(0, 8); // Limit to 8 results
        this.selectedIndex = -1;
        this.renderSuggestions();
    }
    
    renderSuggestions() {
        const suggestionsContainer = document.getElementById('search-suggestions');
        if (!suggestionsContainer) return;
        
        if (this.currentSuggestions.length === 0) {
            suggestionsContainer.innerHTML = '<div class="search-suggestion">No results found</div>';
            return;
        }
        
        suggestionsContainer.innerHTML = this.currentSuggestions.map((item, index) => `
            <div class="search-suggestion ${index === this.selectedIndex ? 'highlighted' : ''}" 
                 data-index="${index}" 
                 data-page="${item.id}">
                <div class="search-suggestion-title">${this.highlightMatch(item.title)}</div>
                <div class="search-suggestion-content">${item.content}</div>
                <div class="search-suggestion-section">${item.section}</div>
            </div>
        `).join('');
        
        // Add click handlers
        suggestionsContainer.querySelectorAll('.search-suggestion').forEach((suggestion, index) => {
            suggestion.addEventListener('click', () => {
                this.selectedIndex = index;
                this.selectSuggestion();
            });
        });
    }
    
    navigateSuggestions(direction) {
        if (this.currentSuggestions.length === 0) return;
        
        this.selectedIndex += direction;
        
        if (this.selectedIndex < 0) {
            this.selectedIndex = this.currentSuggestions.length - 1;
        } else if (this.selectedIndex >= this.currentSuggestions.length) {
            this.selectedIndex = 0;
        }
        
        this.renderSuggestions();
    }
    
    selectSuggestion() {
        if (this.selectedIndex >= 0 && this.selectedIndex < this.currentSuggestions.length) {
            const selectedItem = this.currentSuggestions[this.selectedIndex];
            this.navigateToPage(selectedItem.id);
            this.hideSuggestions();
        }
    }
    
    navigateToPage(pageId) {
        // Use the existing navigation system
        if (window.app && typeof window.app.navigateToPage === 'function') {
            window.app.navigateToPage(pageId);
        }
    }
    
    highlightMatch(text) {
        const searchInput = document.getElementById('search-input');
        const query = searchInput.value.trim();
        if (!query) return text;
        
        const regex = new RegExp(`(${query})`, 'gi');
        return text.replace(regex, '<mark>$1</mark>');
    }
    
    hideSuggestions() {
        const suggestionsContainer = document.getElementById('search-suggestions');
        if (suggestionsContainer) {
            suggestionsContainer.classList.remove('visible');
        }
        this.selectedIndex = -1;
    }
}

// Initialize the application when DOM is ready
let app;
let searchEngine;

document.addEventListener('DOMContentLoaded', async () => {
    // Initialize the main app
    app = new DocumentationApp();
    window.app = app;
    
    // Initialize search engine
    searchEngine = new SearchEngine();
    await searchEngine.init();
    console.log('Search engine initialized with', searchEngine.searchIndex.length, 'items');
});

// Handle initial page load
window.addEventListener('load', () => {
    if (app) {
        const hash = window.location.hash.substring(1);
        if (hash && hash !== app.currentPage) {
            app.navigateToPage(hash);
        }
    }
});
