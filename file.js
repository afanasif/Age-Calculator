let tickerInterval = null;

function startAgeCalculation() {
    const dayInput = document.getElementById('day');
    const monthInput = document.getElementById('month');
    const yearInput = document.getElementById('year');
    const generalError = document.getElementById('general-error');
    const resultsDashboard = document.getElementById('results-dashboard');

    const day = parseInt(dayInput.value);
    const month = parseInt(monthInput.value);
    const year = parseInt(yearInput.value);

    // Clear previous errors
    resetValidationStates();
    generalError.textContent = '';
    
    // Stop any existing tickers
    if (tickerInterval) {
        clearInterval(tickerInterval);
    }

    // --- INPUT VALIDATIONS ---
    let isValid = true;
    const today = new Date();

    if (isNaN(year) || year < 1900 || year > today.getFullYear()) {
        invalidateField(yearInput, 'year-error', 'Enter valid year');
        isValid = false;
    }

    if (isNaN(month) || month < 1 || month > 12) {
        invalidateField(monthInput, 'month-error', 'Enter valid month');
        isValid = false;
    }

    // Compute max days for the month
    if (isValid) {
        const daysInMonth = new Date(year, month, 0).getDate();
        if (isNaN(day) || day < 1 || day > daysInMonth) {
            invalidateField(dayInput, 'day-error', `Must be 1-${daysInMonth}`);
            isValid = false;
        }
    } else {
        if (isNaN(day) || day < 1 || day > 31) {
            invalidateField(dayInput, 'day-error', 'Enter valid day');
            isValid = false;
        }
    }

    if (!isValid) return;

    // Check if birthdate is in the future
    const birthDate = new Date(year, month - 1, day);
    if (birthDate > today) {
        generalError.textContent = "Date of birth cannot be in the future!";
        return;
    }

    // --- SUCCESS: START DYNAMIC TICKER ---
    resultsDashboard.style.display = 'flex';
    
    updateAge(birthDate);
    tickerInterval = setInterval(() => updateAge(birthDate), 1000);
}

function updateAge(birthDate) {
    const now = new Date();
    
    // --- 1. YEARS, MONTHS, DAYS CALCULATION ---
    let years = now.getFullYear() - birthDate.getFullYear();
    let months = now.getMonth() - birthDate.getMonth();
    let days = now.getDate() - birthDate.getDate();

    if (days < 0) {
        months--;
        // Get number of days in the previous month
        const prevMonth = new Date(now.getFullYear(), now.getMonth(), 0);
        days += prevMonth.getDate();
    }

    if (months < 0) {
        years--;
        months += 12;
    }

    // --- 2. HOURS, MINUTES, SECONDS FOR TICKER ---
    let hours = now.getHours() - birthDate.getHours();
    let minutes = now.getMinutes() - birthDate.getMinutes();
    let seconds = now.getSeconds() - birthDate.getSeconds();

    if (seconds < 0) {
        seconds += 60;
        minutes--;
    }
    
    if (minutes < 0) {
        minutes += 60;
        hours--;
    }

    if (hours < 0) {
        hours += 24;
    }

    // --- 3. TOTAL DAYS LIVED ---
    const diffTime = Math.abs(now - birthDate);
    const totalDaysLived = Math.floor(diffTime / (1000 * 60 * 60 * 24));

    // --- 4. RENDER UI ---
    document.getElementById('result-years').textContent = padZero(years);
    document.getElementById('result-months').textContent = padZero(months);
    document.getElementById('result-days').textContent = padZero(days);
    
    document.getElementById('ticker-hours').textContent = padZero(hours);
    document.getElementById('ticker-minutes').textContent = padZero(minutes);
    document.getElementById('ticker-seconds').textContent = padZero(seconds);
    
    document.getElementById('total-days-lived').textContent = totalDaysLived.toLocaleString();
}

function invalidateField(inputElement, errorId, message) {
    const parent = inputElement.closest('.form-group');
    parent.classList.add('invalid');
    document.getElementById(errorId).textContent = message;
}

function resetValidationStates() {
    const groups = document.querySelectorAll('.form-group');
    groups.forEach(g => g.classList.remove('invalid'));
}

function padZero(num) {
    return num < 10 ? '0' + num : num;
}
