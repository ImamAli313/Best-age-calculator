document.getElementById('calculate-btn').addEventListener('click', calculateAge);

function calculateAge() {
    const dobInput = document.getElementById('dob').value;
    const errorMsg = document.getElementById('error-msg');
    
    // Clear previous elements/errors
    errorMsg.style.display = 'none';
    resetResults();

    if (!dobInput) {
        showError('Please select a valid date.');
        return;
    }

    const dob = new Date(dobInput);
    const today = new Date();

    // Reset timestamp milestones to accurately compute differentials
    dob.setHours(0, 0, 0, 0);
    today.setHours(0, 0, 0, 0);

    if (dob > today) {
        showError('Date of birth cannot be in the future!');
        return;
    }

    let years = today.getFullYear() - dob.getFullYear();
    let months = today.getMonth() - dob.getMonth();
    let days = today.getDate() - dob.getDate();

    // Adjust days if negative
    if (days < 0) {
        months--;
        // Get total days in the previous month
        const previousMonth = new Date(today.getFullYear(), today.getMonth(), 0).getDate();
        days += previousMonth;
    }

    // Adjust months if negative
    if (months < 0) {
        years--;
        months += 12;
    }

    // Display calculated data with smooth text injection
    animateValue('years', years);
    animateValue('months', months);
    animateValue('days', days);
}

function showError(message) {
    const errorMsg = document.getElementById('error-msg');
    errorMsg.innerText = message;
    errorMsg.style.display = 'block';
    resetResults();
}

function resetResults() {
    document.getElementById('years').innerText = '--';
    document.getElementById('months').innerText = '--';
    document.getElementById('days').innerText = '--';
}

// Simple counter animation helper for a modern touch
function animateValue(id, endValue) {
    const obj = document.getElementById(id);
    if (endValue === 0) {
        obj.innerText = 0;
        return;
    }
    
    let start = 0;
    const duration = 500; // milliseconds
    const stepTime = Math.abs(Math.floor(duration / endValue));
    
    const timer = setInterval(() => {
        start++;
        obj.innerText = start;
        if (start >= endValue) {
            clearInterval(timer);
            obj.innerText = endValue; // lock final number
        }
    }, Math.max(stepTime, 20));
}