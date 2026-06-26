/**
 * Prodigy InfoTech Internship Task-03
 * Password Complexity Checker Logic
 * 
 * This script analyzes password strength in real-time based on 5 core security rules:
 * 1. Minimum 8 characters
 * 2. At least one uppercase letter
 * 3. At least one lowercase letter
 * 4. At least one number
 * 5. At least one special character
 */

document.addEventListener('DOMContentLoaded', () => {
    // ----------------------------------------
    // DOM Element Selections
    // ----------------------------------------
    const passwordInput = document.getElementById('passwordInput');
    const toggleVisibilityBtn = document.getElementById('toggleVisibility');
    
    // SVG icons inside the toggle button
    const eyeOpenIcon = toggleVisibilityBtn.querySelector('.eye-open');
    const eyeClosedIcon = toggleVisibilityBtn.querySelector('.eye-closed');
    
    // Strength Meter elements
    const strengthLabel = document.getElementById('strengthLabel');
    const strengthBar = document.getElementById('strengthBar');
    
    // Checklist DOM elements
    const ruleLength = document.getElementById('rule-length');
    const ruleUppercase = document.getElementById('rule-uppercase');
    const ruleLowercase = document.getElementById('rule-lowercase');
    const ruleNumber = document.getElementById('rule-number');
    const ruleSpecial = document.getElementById('rule-special');
    
    // Suggestions Container
    const suggestionsWrapper = document.getElementById('suggestionsWrapper');
    const suggestionsList = document.getElementById('suggestionsList');

    // ----------------------------------------
    // Password Visibility Toggle Logic
    // ----------------------------------------
    toggleVisibilityBtn.addEventListener('click', () => {
        // Toggle input type attribute
        const isPassword = passwordInput.getAttribute('type') === 'password';
        passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
        
        // Toggle corresponding SVG visual state
        if (isPassword) {
            eyeOpenIcon.classList.add('hidden');
            eyeClosedIcon.classList.remove('hidden');
            toggleVisibilityBtn.setAttribute('aria-label', 'Hide password');
        } else {
            eyeOpenIcon.classList.remove('hidden');
            eyeClosedIcon.classList.add('hidden');
            toggleVisibilityBtn.setAttribute('aria-label', 'Show password');
        }
    });

    // ----------------------------------------
    // Password Evaluation Logic
    // ----------------------------------------
    passwordInput.addEventListener('input', () => {
        const passwordValue = passwordInput.value;
        evaluatePassword(passwordValue);
    });

    /**
     * Assesses the password's strength, updates checklist items, progress indicator, and recommendations list.
     * @param {string} password 
     */
    function evaluatePassword(password) {
        // If the password field is completely empty
        if (!password) {
            resetUI();
            return;
        }

        // 1. Evaluate individual criteria
        const criteria = {
            hasMinLength: password.length >= 8,
            hasUppercase: /[A-Z]/.test(password),
            hasLowercase: /[a-z]/.test(password),
            hasNumber: /[0-9]/.test(password),
            hasSpecial: /[^A-Za-z0-9]/.test(password) // Any character that is NOT alpha-numeric
        };

        // 2. Update Checklist indicators
        updateChecklistItem(ruleLength, criteria.hasMinLength);
        updateChecklistItem(ruleUppercase, criteria.hasUppercase);
        updateChecklistItem(ruleLowercase, criteria.hasLowercase);
        updateChecklistItem(ruleNumber, criteria.hasNumber);
        updateChecklistItem(ruleSpecial, criteria.hasSpecial);

        // 3. Count satisfied conditions (Score out of 5)
        let satisfiedCount = 0;
        if (criteria.hasMinLength) satisfiedCount++;
        if (criteria.hasUppercase) satisfiedCount++;
        if (criteria.hasLowercase) satisfiedCount++;
        if (criteria.hasNumber) satisfiedCount++;
        if (criteria.hasSpecial) satisfiedCount++;

        // 4. Update Strength Meter UI
        updateStrengthMeter(satisfiedCount);

        // 5. Update Actionable Suggestions
        updateSuggestions(password, criteria);
    }

    /**
     * Updates CSS classes and icon visibility for a single checklist item.
     * @param {HTMLElement} element - The list item element
     * @param {boolean} isValid - The status of the validation rule
     */
    function updateChecklistItem(element, isValid) {
        const checkIcon = element.querySelector('.icon-check');
        const crossIcon = element.querySelector('.icon-cross');

        if (isValid) {
            element.classList.add('valid');
            checkIcon.classList.remove('hidden');
            crossIcon.classList.add('hidden');
        } else {
            element.classList.remove('valid');
            checkIcon.classList.add('hidden');
            crossIcon.classList.remove('hidden');
        }
    }

    /**
     * Configures the strength label badge and multi-segment color styling.
     * @param {number} score - Current score from 0 to 5
     */
    function updateStrengthMeter(score) {
        // Remove existing state classes
        strengthLabel.className = 'strength-badge';
        strengthBar.className = 'progress-bar';

        if (score <= 2) {
            // Weak password state
            strengthLabel.textContent = 'Weak';
            strengthLabel.classList.add('weak');
            strengthBar.classList.add('weak');
        } else if (score === 3 || score === 4) {
            // Moderate password state
            strengthLabel.textContent = 'Moderate';
            strengthLabel.classList.add('moderate');
            strengthBar.classList.add('moderate');
        } else if (score === 5) {
            // Strong password state
            strengthLabel.textContent = 'Strong';
            strengthLabel.classList.add('strong');
            strengthBar.classList.add('strong');
        }
    }

    /**
     * Populates suggestions based on unsatisfied security criteria.
     * @param {string} password 
     * @param {object} criteria 
     */
    function updateSuggestions(password, criteria) {
        const suggestions = [];

        if (!criteria.hasMinLength) {
            const charactersNeeded = 8 - password.length;
            suggestions.push(`Increase password length (need ${charactersNeeded} more character${charactersNeeded > 1 ? 's' : ''})`);
        }
        if (!criteria.hasUppercase) {
            suggestions.push('Add at least one uppercase letter (A-Z)');
        }
        if (!criteria.hasLowercase) {
            suggestions.push('Add at least one lowercase letter (a-z)');
        }
        if (!criteria.hasNumber) {
            suggestions.push('Add at least one number (0-9)');
        }
        if (!criteria.hasSpecial) {
            suggestions.push('Add at least one special character (e.g. @, #, $, %, etc.)');
        }

        // Render checklist UI
        if (suggestions.length > 0 && suggestions.length < 5) {
            // Render specific suggestions if the user has started typing but missed some criteria
            suggestionsList.innerHTML = suggestions.map(text => `<li>${text}</li>`).join('');
            suggestionsWrapper.classList.remove('hidden');
        } else if (suggestions.length === 5) {
            // If the user has typed nothing, or everything is empty, don't overwhelm with 5 suggestions immediately
            suggestionsList.innerHTML = '<li>Start typing to see suggestions...</li>';
            suggestionsWrapper.classList.remove('hidden');
        } else {
            // When all 5 criteria are met successfully
            suggestionsList.innerHTML = '';
            suggestionsWrapper.classList.add('hidden');
        }
    }

    /**
     * Resets the entire interface UI elements to their baseline empty states.
     */
    function resetUI() {
        // Reset checklist items to default unsatisfied state
        const listItems = [ruleLength, ruleUppercase, ruleLowercase, ruleNumber, ruleSpecial];
        listItems.forEach(item => {
            item.classList.remove('valid');
            item.querySelector('.icon-check').classList.add('hidden');
            item.querySelector('.icon-cross').classList.remove('hidden');
        });

        // Reset strength indicator
        strengthLabel.className = 'strength-badge empty';
        strengthLabel.textContent = 'Too Short / Empty';
        strengthBar.className = 'progress-bar';

        // Hide suggestions wrapper
        suggestionsList.innerHTML = '';
        suggestionsWrapper.classList.add('hidden');
    }

    // Call reset UI initially to clean any state cached by browser reloads
    resetUI();
});
