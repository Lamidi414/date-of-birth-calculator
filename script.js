 // @ts-nocheck
document.addEventListener('DOMContentLoaded', function() {
    const monthSelect = document.getElementById('month');
    const yearSelect = document.getElementById('year');
    const calculateBtn = document.getElementById('calculateBtn');
    const resultDiv = document.getElementById('result');

    // Populate year dropdown
    const currentYear = new Date().getFullYear();
    for (let year = currentYear; year >= 1900; year--) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    }

    // Populate day dropdown initially
    populateDays();

    // Update days when month or year changes
    monthSelect.addEventListener('change', populateDays);
    yearSelect.addEventListener('change', populateDays);

    function populateDays() {
        const month = parseInt(monthSelect.value);
        const year = parseInt(yearSelect.value);
    }

    // Calculate age
    calculateBtn.addEventListener('click', function() {
        const month = parseInt(monthSelect.value);
        const year = parseInt(yearSelect.value);

        if (!month || !year) {
            resultDiv.textContent = 'Please select a valid date of birth.';
            return;
        }

        const dob = new Date(year, month - 1);
        const now = new Date();

        if (dob > now) {
            resultDiv.textContent = 'Date of birth cannot be in the future.';
            return;
        }

        const age = calculateAge(dob, now);
        resultDiv.textContent = `You are ${age.years} years, and ${age.months} months old`;
    });

    function calculateAge(dob, now) {
        let years = now.getFullYear() - dob.getFullYear();
        let months = now.getMonth() - dob.getMonth();

        if (months < 0 ) {
            years--;
            months += 12;
        }


        return { years, months};
    }
});
