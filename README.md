# CareBridge Surgical Specialties

A professional web application for generating surgical estimates with modern features including PDF/JPG export and WhatsApp sharing capabilities.

## Features

### Core Functionality
- **Surgical Estimate Generation**: Comprehensive form for creating detailed surgical estimates
- **Patient Management**: Complete patient information capture and display
- **Hospital Information**: Hospital details and location tracking
- **Medical Details**: Diagnosis and procedure documentation
- **Fee Breakdown**: Detailed cost analysis including:
  - Registration fees
  - Surgical shopping list items
  - Theater usage charges
  - Anesthetist fees
  - Surgeon fees
  - Automatic total calculation

### Export & Sharing
- **PDF Export**: High-quality PDF generation with full-page view
- **JPG Export**: Image format export for easy sharing
- **WhatsApp Integration**: Direct sharing to WhatsApp with formatted message
- **Print-Ready**: Optimized for printing with professional layout

### User Experience
- **Professional Design**: Green and navy blue medical theme
- **Responsive Layout**: Works seamlessly on desktop, tablet, and mobile
- **Form Validation**: Real-time validation with helpful error messages
- **Auto-calculation**: Dynamic fee calculation as you type
- **Accessibility**: WCAG compliant design for universal access

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Internet connection (for external libraries)

### Installation
1. Clone or download this repository
2. Open `index.html` in your web browser
3. Start generating surgical estimates immediately

### Usage
1. **Fill Patient Details**: Enter patient information including name, age, gender, and contact details
2. **Hospital Information**: Add hospital name, location, and estimate details
3. **Medical Information**: Document diagnosis and planned procedures
4. **Fee Breakdown**: Enter all relevant fees and charges
5. **Generate Estimate**: Click "Generate Estimate" to create a professional preview
6. **Export/Share**: Use the export buttons to save as PDF/JPG or share via WhatsApp

## Technical Details

### Built With
- **HTML5**: Semantic markup for accessibility and SEO
- **CSS3**: Modern styling with flexbox and grid layouts
- **Vanilla JavaScript**: Clean, efficient code without framework dependencies
- **jsPDF**: PDF generation library
- **html2canvas**: Screen capture for image exports

### Browser Support
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### File Structure
```
CareBridge Surgical Specialties/
├── index.html          # Main application file
├── styles.css          # Stylesheet with medical theme
├── script.js           # JavaScript functionality
├── README.md           # This file
└── .github/
    └── copilot-instructions.md  # Development guidelines
```

## Features in Detail

### Form Sections
1. **Patient Details**
   - Full name, age, gender
   - Contact information
   - Address details

2. **Hospital Information**
   - Hospital name and location
   - Estimate date and number
   - Automatic estimate numbering

3. **Medical Information**
   - Primary and secondary diagnosis
   - Planned procedures
   - Procedure complexity rating

4. **Fee Breakdown**
   - Individual cost components
   - Automatic total calculation
   - Currency formatting (Nigerian Naira)

### Export Options
- **PDF Export**: Full-page professional layout
- **JPG Export**: High-resolution image format
- **WhatsApp Sharing**: Pre-formatted message with key details

### Validation & UX
- Required field validation
- Real-time error feedback
- Success/error notifications
- Loading states for exports
- Form reset functionality

## Customization

### Styling
The application uses CSS custom properties (variables) for easy theme customization:
```css
:root {
    --primary-green: #2d5a41;
    --navy-blue: #1e3a5f;
    /* ... other variables */
}
```

### Functionality
Key functions can be extended in `script.js`:
- `generateEstimate()`: Modify estimate generation logic
- `exportToPDF()`: Customize PDF output
- `shareOnWhatsApp()`: Adjust sharing message format

## Important Notes

### Medical Disclaimer
The application includes an important disclaimer stating that the estimate does not cover:
- Admission fees (dependent on room choice and duration)
- Post-operative medication costs

### Data Privacy
- No data is stored on external servers
- All processing happens locally in the browser
- Patient information remains private and secure

## Support & Contributing

### Issues
If you encounter any issues or have suggestions:
1. Check the browser console for error messages
2. Ensure you have a stable internet connection
3. Try refreshing the page and clearing browser cache

### Development
The codebase follows modern web development best practices:
- Semantic HTML structure
- CSS Grid and Flexbox for layouts
- ES6+ JavaScript features
- Accessibility considerations
- Mobile-first responsive design

## License

This project is created for CareBridge Surgical Specialties. All rights reserved.

## Contact

For technical support or feature requests, please contact the development team.

---

**CareBridge Surgical Specialties** - Professional Surgical Estimate Generator  
Version 1.0 - November 2025