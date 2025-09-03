/**
 * Green Code IT Services - Main JavaScript File
 * Handles navigation, forms, animations, and interactive features
 */

// Utility Functions
const utils = {
    // Debounce function for performance optimization
    debounce(func, wait) {
      let timeout;
      return function executedFunction(...args) {
        const later = () => {
          clearTimeout(timeout);
          func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
      };
    },
  
    // Throttle function for scroll events
    throttle(func, limit) {
      let inThrottle;
      return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
          func.apply(context, args);
          inThrottle = true;
          setTimeout(() => inThrottle = false, limit);
        }
      };
    },
  
    // Check if element is in viewport
    isInViewport(element) {
      const rect = element.getBoundingClientRect();
      return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
      );
    },
  
    // Smooth scroll to element
    scrollToElement(element, offset = 0) {
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
  
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    },
  
    // Format phone number for display
    formatPhoneNumber(phoneNumber) {
      const cleaned = ('' + phoneNumber).replace(/\D/g, '');
      const match = cleaned.match(/^(\d{1})(\d{3})(\d{3})(\d{4})$/);
      if (match) {
        return `+${match[1]} (${match[2]}) ${match[3]}-${match[4]}`;
      }
      return phoneNumber;
    },
  
    // Validate email format
    isValidEmail(email) {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    },
  
    // Validate phone number format
    isValidPhone(phone) {
      const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
      return phoneRegex.test(phone.replace(/\D/g, ''));
    }
  };
  
  // Navigation Module
  const Navigation = {
    init() {
      this.setupMobileNavigation();
      this.setupSmoothScrolling();
      this.setupActiveNavigation();
      this.setupHeaderScroll();
    },
  
    setupMobileNavigation() {
      const navToggle = document.querySelector('.nav-toggle');
      const navMenu = document.querySelector('.nav-menu');
      const navLinks = document.querySelectorAll('.nav-menu a');
  
      if (!navToggle || !navMenu) return;
  
      // Toggle mobile menu
      navToggle.addEventListener('click', () => {
        const isActive = navToggle.classList.contains('active');
        
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        navToggle.setAttribute('aria-expanded', !isActive);
        
        // Prevent body scroll when menu is open
        document.body.style.overflow = isActive ? 'auto' : 'hidden';
      });
  
      // Close menu when clicking on links
      navLinks.forEach(link => {
        link.addEventListener('click', () => {
          navToggle.classList.remove('active');
          navMenu.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = 'auto';
        });
      });
  
      // Close menu when clicking outside
      document.addEventListener('click', (e) => {
        if (!navToggle.contains(e.target) && !navMenu.contains(e.target)) {
          navToggle.classList.remove('active');
          navMenu.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = 'auto';
        }
      });
  
      // Handle escape key
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && navMenu.classList.contains('active')) {
          navToggle.classList.remove('active');
          navMenu.classList.remove('active');
          navToggle.setAttribute('aria-expanded', 'false');
          document.body.style.overflow = 'auto';
          navToggle.focus();
        }
      });
    },
  
    setupSmoothScrolling() {
      // Handle anchor links
      document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute('href'));
          if (target) {
            utils.scrollToElement(target, 100);
          }
        });
      });
    },
  
    setupActiveNavigation() {
      const currentPath = window.location.pathname;
      const navLinks = document.querySelectorAll('.nav-menu a');
      
      navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath || 
            (currentPath === '/' && link.getAttribute('href') === '/')) {
          link.setAttribute('aria-current', 'page');
        }
      });
    },
  
    setupHeaderScroll() {
      const header = document.querySelector('.header');
      if (!header) return;
  
      const handleScroll = utils.throttle(() => {
        if (window.scrollY > 100) {
          header.style.backgroundColor = 'rgba(255, 255, 255, 0.95)';
          header.style.backdropFilter = 'blur(10px)';
        } else {
          header.style.backgroundColor = '#ffffff';
          header.style.backdropFilter = 'none';
        }
      }, 16);
  
      window.addEventListener('scroll', handleScroll);
    }
  };
  
  // Breadcrumb Module
  const Breadcrumb = {
    init() {
      this.generateBreadcrumb();
    },
  
    generateBreadcrumb() {
      const breadcrumbList = document.querySelector('.breadcrumb-list');
      if (!breadcrumbList) return;
  
      const path = window.location.pathname;
      const pathSegments = path.split('/').filter(segment => segment);
      
      // Clear existing breadcrumbs except home
      const homeLink = breadcrumbList.querySelector('li:first-child');
      breadcrumbList.innerHTML = '';
      if (homeLink) {
        breadcrumbList.appendChild(homeLink);
      }
  
      // Add path segments
      let currentPath = '';
      pathSegments.forEach((segment, index) => {
        currentPath += '/' + segment;
        const li = document.createElement('li');
        
        if (index === pathSegments.length - 1) {
          // Current page - no link
          li.textContent = this.formatSegmentName(segment);
          li.setAttribute('aria-current', 'page');
        } else {
          // Intermediate pages - with link
          const a = document.createElement('a');
          a.href = currentPath;
          a.textContent = this.formatSegmentName(segment);
          li.appendChild(a);
        }
        
        breadcrumbList.appendChild(li);
      });
    },
  
    formatSegmentName(segment) {
      // Convert URL segment to readable name
      const nameMap = {
        'services': 'Services',
        'web-development': 'Web Development',
        'mobile-development': 'Mobile Development',
        'training': 'IT Training',
        'internship': 'Internship',
        'about': 'About Us',
        'contact': 'Contact',
        'portfolio': 'Portfolio'
      };
  
      return nameMap[segment] || segment.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase());
    }
  };
  
  // Form Handling Module
  const FormHandler = {
    init() {
      this.setupFormValidation();
      this.setupContactForms();
      this.setupPhoneFormatting();
    },
  
    setupFormValidation() {
      const forms = document.querySelectorAll('form');
      
      forms.forEach(form => {
        form.addEventListener('submit', (e) => {
          e.preventDefault();
          this.validateAndSubmitForm(form);
        });
  
        // Real-time validation
        const inputs = form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
          input.addEventListener('blur', () => this.validateField(input));
          input.addEventListener('input', utils.debounce(() => this.clearFieldError(input), 300));
        });
      });
    },
  
    validateField(field) {
      const value = field.value.trim();
      const fieldName = field.name;
      let isValid = true;
      let errorMessage = '';
  
      // Remove existing error
      this.clearFieldError(field);
  
      // Required field validation
      if (field.hasAttribute('required') && !value) {
        isValid = false;
        errorMessage = `${this.getFieldLabel(field)} is required.`;
      }
  
      // Email validation
      if (fieldName === 'email' && value && !utils.isValidEmail(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid email address.';
      }
  
      // Phone validation
      if (fieldName === 'phone' && value && !utils.isValidPhone(value)) {
        isValid = false;
        errorMessage = 'Please enter a valid phone number.';
      }
  
      // Minimum length validation
      if (field.hasAttribute('minlength') && value.length < field.getAttribute('minlength')) {
        isValid = false;
        errorMessage = `${this.getFieldLabel(field)} must be at least ${field.getAttribute('minlength')} characters.`;
      }
  
      if (!isValid) {
        this.showFieldError(field, errorMessage);
      }
  
      return isValid;
    },
  
    validateAndSubmitForm(form) {
      const inputs = form.querySelectorAll('input, textarea, select');
      let isFormValid = true;
  
      // Validate all fields
      inputs.forEach(input => {
        if (!this.validateField(input)) {
          isFormValid = false;
        }
      });
  
      if (isFormValid) {
        this.submitForm(form);
      } else {
        // Focus on first error field
        const firstError = form.querySelector('.form-error');
        if (firstError) {
          const errorField = firstError.previousElementSibling;
          if (errorField) {
            errorField.focus();
          }
        }
      }
    },
  
    async submitForm(form) {
      const submitButton = form.querySelector('button[type="submit"]');
      const originalText = submitButton.textContent;
      
      // Show loading state
      submitButton.disabled = true;
      submitButton.innerHTML = '<span class="spinner"></span> Sending...';
      form.classList.add('loading');
  
      try {
        // Simulate form submission (replace with actual endpoint)
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // Show success message
        this.showFormSuccess(form, 'Thank you! Your message has been sent successfully. We\'ll get back to you soon.');
        form.reset();
        
      } catch (error) {
        console.error('Form submission error:', error);
        this.showFormError(form, 'Sorry, there was an error sending your message. Please try again or call us directly.');
      } finally {
        // Reset button state
        submitButton.disabled = false;
        submitButton.textContent = originalText;
        form.classList.remove('loading');
      }
    },
  
    showFieldError(field, message) {
      field.classList.add('error');
      field.setAttribute('aria-invalid', 'true');
      
      let errorElement = field.parentNode.querySelector('.form-error');
      if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'form-error';
        errorElement.setAttribute('role', 'alert');
        field.parentNode.appendChild(errorElement);
      }
      
      errorElement.textContent = message;
      field.setAttribute('aria-describedby', errorElement.id || 'error-' + field.name);
    },
  
    clearFieldError(field) {
      field.classList.remove('error');
      field.removeAttribute('aria-invalid');
      
      const errorElement = field.parentNode.querySelector('.form-error');
      if (errorElement) {
        errorElement.remove();
      }
    },
  
    showFormSuccess(form, message) {
      let successElement = form.querySelector('.form-success-message');
      if (!successElement) {
        successElement = document.createElement('div');
        successElement.className = 'form-success-message';
        successElement.style.cssText = `
          background-color: #d4edda;
          color: #155724;
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1rem;
          border: 1px solid #c3e6cb;
        `;
        form.insertBefore(successElement, form.firstChild);
      }
      
      successElement.textContent = message;
      successElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    },
  
    showFormError(form, message) {
      let errorElement = form.querySelector('.form-error-message');
      if (!errorElement) {
        errorElement = document.createElement('div');
        errorElement.className = 'form-error-message';
        errorElement.style.cssText = `
          background-color: #f8d7da;
          color: #721c24;
          padding: 1rem;
          border-radius: 8px;
          margin-bottom: 1rem;
          border: 1px solid #f5c6cb;
        `;
        form.insertBefore(errorElement, form.firstChild);
      }
      
      errorElement.textContent = message;
      errorElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    },
  
    getFieldLabel(field) {
      const label = document.querySelector(`label[for="${field.id}"]`);
      return label ? label.textContent.replace('*', '').trim() : field.name;
    },
  
    setupContactForms() {
      // Add click-to-call functionality
      document.querySelectorAll('a[href^="tel:"]').forEach(link => {
        link.addEventListener('click', (e) => {
          // Analytics tracking could be added here
          console.log('Phone call initiated:', link.href);
        });
      });
  
      // WhatsApp integration
      document.querySelectorAll('.whatsapp-btn').forEach(btn => {
        btn.addEventListener('click', (e) => {
          const message = encodeURIComponent('Hello! I\'m interested in your IT services. Could you please provide more information?');
          const whatsappUrl = `https://wa.me/15550123?text=${message}`;
          window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
        });
      });
    },
  
    setupPhoneFormatting() {
      document.querySelectorAll('input[type="tel"]').forEach(input => {
        input.addEventListener('input', (e) => {
          let value = e.target.value.replace(/\D/g, '');
          if (value.length >= 10) {
            value = value.substring(0, 10);
            const formatted = `(${value.substring(0, 3)}) ${value.substring(3, 6)}-${value.substring(6)}`;
            e.target.value = formatted;
          }
        });
      });
    }
  };
  
  // Animation Module
  const Animations = {
    init() {
      this.setupScrollAnimations();
      this.setupCounterAnimations();
      this.setupImageLazyLoading();
    },
  
    setupScrollAnimations() {
      const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
      };
  
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('fade-in-up');
            observer.unobserve(entry.target);
          }
        });
      }, observerOptions);
  
      // Observe elements for animation
      document.querySelectorAll('.service-card, .feature-item, .team-member').forEach(el => {
        observer.observe(el);
      });
    },
  
    setupCounterAnimations() {
      const counters = document.querySelectorAll('[data-counter]');
      
      const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            this.animateCounter(entry.target);
            counterObserver.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
  
      counters.forEach(counter => {
        counterObserver.observe(counter);
      });
    },
  
    animateCounter(element) {
      const target = parseInt(element.getAttribute('data-counter'));
      const duration = 2000;
      const step = target / (duration / 16);
      let current = 0;
  
      const updateCounter = () => {
        current += step;
        if (current < target) {
          element.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          element.textContent = target;
        }
      };
  
      updateCounter();
    },
  
    setupImageLazyLoading() {
      const images = document.querySelectorAll('img[loading="lazy"]');
      
      if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              const img = entry.target;
              img.src = img.dataset.src || img.src;
              img.classList.remove('lazy');
              imageObserver.unobserve(img);
            }
          });
        });
  
        images.forEach(img => {
          imageObserver.observe(img);
        });
      }
    }
  };
  
  // Performance Module
  const Performance = {
    init() {
      this.preloadCriticalResources();
      this.setupServiceWorker();
      this.monitorPerformance();
    },
  
    preloadCriticalResources() {
      // Preload critical fonts
      const fontLink = document.createElement('link');
      fontLink.rel = 'preload';
      fontLink.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap';
      fontLink.as = 'style';
      fontLink.onload = function() { this.rel = 'stylesheet'; };
      document.head.appendChild(fontLink);
    },
  
    setupServiceWorker() {
      if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
          navigator.serviceWorker.register('/sw.js')
            .then(registration => {
              console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
              console.log('SW registration failed: ', registrationError);
            });
        });
      }
    },
  
    monitorPerformance() {
      // Monitor Core Web Vitals
      if ('web-vital' in window) {
        // This would integrate with web-vitals library if included
        // For now, we'll use basic performance monitoring
      }
  
      // Basic performance logging
      window.addEventListener('load', () => {
        setTimeout(() => {
          const perfData = performance.getEntriesByType('navigation')[0];
          console.log('Page Load Time:', perfData.loadEventEnd - perfData.loadEventStart);
        }, 0);
      });
    }
  };
  
  // Accessibility Module
  const Accessibility = {
    init() {
      this.setupKeyboardNavigation();
      this.setupFocusManagement();
      this.setupScreenReaderSupport();
    },
  
    setupKeyboardNavigation() {
      // Handle keyboard navigation for custom elements
      document.addEventListener('keydown', (e) => {
        // Handle escape key for modals/menus
        if (e.key === 'Escape') {
          const activeModal = document.querySelector('.modal.active');
          if (activeModal) {
            this.closeModal(activeModal);
          }
        }
  
        // Handle tab navigation
        if (e.key === 'Tab') {
          this.handleTabNavigation(e);
        }
      });
    },
  
    setupFocusManagement() {
      // Ensure focus is visible for keyboard users
      document.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
          document.body.classList.add('keyboard-navigation');
        }
      });
  
      document.addEventListener('mousedown', () => {
        document.body.classList.remove('keyboard-navigation');
      });
    },
  
    setupScreenReaderSupport() {
      // Add screen reader only text for better context
      const srOnlyElements = document.querySelectorAll('.sr-only');
      srOnlyElements.forEach(el => {
        el.style.cssText = `
          position: absolute;
          width: 1px;
          height: 1px;
          padding: 0;
          margin: -1px;
          overflow: hidden;
          clip: rect(0, 0, 0, 0);
          white-space: nowrap;
          border: 0;
        `;
      });
    },
  
    handleTabNavigation(e) {
      const focusableElements = document.querySelectorAll(
        'a[href], button, textarea, input[type="text"], input[type="radio"], input[type="checkbox"], select'
      );
      
      const focusableArray = Array.from(focusableElements);
      const currentIndex = focusableArray.indexOf(document.activeElement);
      
      if (e.shiftKey) {
        // Shift + Tab (backward)
        if (currentIndex === 0) {
          e.preventDefault();
          focusableArray[focusableArray.length - 1].focus();
        }
      } else {
        // Tab (forward)
        if (currentIndex === focusableArray.length - 1) {
          e.preventDefault();
          focusableArray[0].focus();
        }
      }
    }
  };
  
  // Error Handling Module
  const ErrorHandler = {
    init() {
      this.setupGlobalErrorHandling();
      this.setupUnhandledPromiseRejection();
    },
  
    setupGlobalErrorHandling() {
      window.addEventListener('error', (e) => {
        console.error('Global error:', e.error);
        this.logError('JavaScript Error', e.error.message, e.filename, e.lineno);
      });
    },
  
    setupUnhandledPromiseRejection() {
      window.addEventListener('unhandledrejection', (e) => {
        console.error('Unhandled promise rejection:', e.reason);
        this.logError('Promise Rejection', e.reason);
      });
    },
  
    logError(type, message, filename = '', lineno = '') {
      // In production, this would send errors to a logging service
      const errorData = {
        type,
        message,
        filename,
        lineno,
        userAgent: navigator.userAgent,
        timestamp: new Date().toISOString(),
        url: window.location.href
      };
      
      console.log('Error logged:', errorData);
      
      // Could send to analytics or error tracking service
      // analytics.track('error', errorData);
    }
  };
  
  // Main Application Initialization
  class GreenCodeApp {
    constructor() {
      this.modules = [
        Navigation,
        Breadcrumb,
        FormHandler,
        Animations,
        Performance,
        Accessibility,
        ErrorHandler
      ];
    }
  
    init() {
      // Wait for DOM to be ready
      if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => this.initializeModules());
      } else {
        this.initializeModules();
      }
    }
  
    initializeModules() {
      try {
        this.modules.forEach(module => {
          if (module.init && typeof module.init === 'function') {
            module.init();
          }
        });
        
        console.log('Green Code website initialized successfully');
      } catch (error) {
        console.error('Error initializing application:', error);
        ErrorHandler.logError('Initialization Error', error.message);
      }
    }
  }
  
  // Initialize the application
  const app = new GreenCodeApp();
  app.init();
  
  // Export for potential use in other scripts
  window.GreenCode = {
    app,
    utils,
    Navigation,
    FormHandler,
    Animations
  };