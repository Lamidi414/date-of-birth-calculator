# Age Calculator

A simple web-based Age Calculator that calculates a user's age in years and months based on their date of birth.

## Features

- **Month Selection**: Dropdown to select the birth month (January - December)
- **Year Selection**: Dynamically populated dropdown with years from 1900 to the current year
- **Age Calculation**: Calculates precise age in years and months
- **Input Validation**: Prevents future dates of birth
- **Responsive Design**: Clean, centered UI that works on all screen sizes

## How It Works

1. User selects a birth month from the dropdown
2. User selects a birth year from the dropdown
3. User clicks the "Calculate Age" button
4. The application calculates and displays the age in the format: "You are X years, and Y months old"

## Project Structure

```
DOB_Calculator/
├── index.html    # Main HTML structure
├── script.js     # JavaScript logic for age calculation
├── styles.css    # Styling for the calculator UI
└── README.md     # This documentation file
```

## Technical Details

### HTML (`index.html`)
- Contains a form with month and year select dropdowns
- Includes a calculate button
- Displays results in a dedicated result div

### JavaScript (`script.js`)
- Dynamically populates the year dropdown (1900 - current year)
- Validates user input (ensures both month and year are selected)
- Prevents calculation for future dates
- Calculates age using date difference logic:
  - Subtracts birth year from current year
  - Adjusts for months if birth month hasn't occurred yet in the current year

### CSS (`styles.css`)
- Flexbox-based centering for the calculator
- Clean white card design with subtle shadow
- Green action button with hover effect
- Responsive layout that adapts to screen size

## Usage

Simply open `index.html` in any modern web browser. No server or installation required.

## Browser Compatibility

- Chrome
- Firefox
- Safari
- Edge
- Any modern browser with JavaScript enabled
