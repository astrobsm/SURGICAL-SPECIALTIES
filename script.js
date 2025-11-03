// CareBridge Surgical Specialties - JavaScript Functionality

class SurgicalEstimateGenerator {
    constructor() {
        this.initializeEventListeners();
        this.setupFormValidation();
        this.setupAutoCalculation();
        this.generateEstimateNumber();
    }

    initializeEventListeners() {
        // Button event listeners
        document.getElementById('generateEstimate').addEventListener('click', () => this.generateEstimate());
        document.getElementById('exportPDF').addEventListener('click', () => this.exportToPDF());
        document.getElementById('exportJPG').addEventListener('click', () => this.exportToJPG());
        document.getElementById('shareWhatsApp').addEventListener('click', () => this.shareOnWhatsApp());
        
        // Form reset listener
        document.getElementById('surgicalEstimateForm').addEventListener('reset', () => this.resetForm());
        
        // Set today's date as default
        document.getElementById('estimateDate').value = new Date().toISOString().split('T')[0];
    }

    setupFormValidation() {
        const form = document.getElementById('surgicalEstimateForm');
        const inputs = form.querySelectorAll('input[required], select[required]');
        
        inputs.forEach(input => {
            input.addEventListener('blur', () => this.validateField(input));
            input.addEventListener('input', () => this.clearFieldError(input));
        });
    }

    setupAutoCalculation() {
        const feeInputs = [
            'registrationFee',
            'surgicalShoppingList',
            'theaterUsage',
            'anesthetistFee',
            'surgeonFee'
        ];

        feeInputs.forEach(id => {
            const input = document.getElementById(id);
            input.addEventListener('input', () => this.calculateTotal());
        });
    }

    generateEstimateNumber() {
        const date = new Date();
        const year = date.getFullYear();
        const month = String(date.getMonth() + 1).padStart(2, '0');
        const day = String(date.getDate()).padStart(2, '0');
        const random = Math.floor(Math.random() * 1000).toString().padStart(3, '0');
        
        const estimateNumber = `CBS-${year}${month}${day}-${random}`;
        document.getElementById('estimateNumber').value = estimateNumber;
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = true;

        // Remove existing error styling
        field.classList.remove('error');
        this.removeErrorMessage(field);

        // Check if required field is empty
        if (field.hasAttribute('required') && !value) {
            this.showFieldError(field, 'This field is required');
            isValid = false;
        }

        // Additional validation based on field type
        if (value && field.type === 'email' && !this.isValidEmail(value)) {
            this.showFieldError(field, 'Please enter a valid email address');
            isValid = false;
        }

        if (value && field.type === 'tel' && !this.isValidPhone(value)) {
            this.showFieldError(field, 'Please enter a valid phone number');
            isValid = false;
        }

        if (value && field.type === 'number' && parseFloat(value) < 0) {
            this.showFieldError(field, 'Amount must be greater than or equal to 0');
            isValid = false;
        }

        return isValid;
    }

    showFieldError(field, message) {
        field.classList.add('error');
        
        // Create error message element
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        errorDiv.style.color = 'var(--error-red)';
        errorDiv.style.fontSize = '0.875rem';
        errorDiv.style.marginTop = '5px';
        
        field.parentNode.appendChild(errorDiv);
    }

    removeErrorMessage(field) {
        const errorMessage = field.parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }

    clearFieldError(field) {
        field.classList.remove('error');
        this.removeErrorMessage(field);
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    isValidPhone(phone) {
        const phoneRegex = /^[\+]?[0-9\s\-\(\)]{10,}$/;
        return phoneRegex.test(phone);
    }

    calculateTotal() {
        const feeInputs = [
            'registrationFee',
            'surgicalShoppingList',
            'theaterUsage',
            'anesthetistFee',
            'surgeonFee'
        ];

        let total = 0;
        feeInputs.forEach(id => {
            const value = parseFloat(document.getElementById(id).value) || 0;
            total += value;
        });

        document.getElementById('totalAmount').value = total.toFixed(2);
    }

    validateForm() {
        const form = document.getElementById('surgicalEstimateForm');
        const requiredFields = form.querySelectorAll('input[required], select[required]');
        let isValid = true;

        requiredFields.forEach(field => {
            if (!this.validateField(field)) {
                isValid = false;
            }
        });

        return isValid;
    }

    generateEstimate() {
        if (!this.validateForm()) {
            this.showNotification('Please fill in all required fields correctly.', 'error');
            return;
        }

        // Collect form data
        const formData = this.collectFormData();
        
        // Populate preview section
        this.populatePreview(formData);
        
        // Show preview section
        const previewSection = document.getElementById('estimatePreview');
        previewSection.classList.add('show');
        
        // Scroll to preview
        document.getElementById('estimatePreview').scrollIntoView({ 
            behavior: 'smooth',
            block: 'start'
        });

        this.showNotification('Estimate generated successfully!', 'success');
    }

    collectFormData() {
        const form = document.getElementById('surgicalEstimateForm');
        const formData = new FormData(form);
        const data = {};

        for (let [key, value] of formData.entries()) {
            data[key] = value;
        }

        return data;
    }

    populatePreview(data) {
        // Patient information
        document.getElementById('previewPatientName').textContent = data.patientName || '';
        document.getElementById('previewPatientAge').textContent = data.patientAge || '';
        document.getElementById('previewPatientGender').textContent = data.patientGender || '';
        document.getElementById('previewPatientPhone').textContent = data.patientPhone || '';
        document.getElementById('previewPatientAddress').textContent = data.patientAddress || '';

        // Hospital information
        document.getElementById('previewHospitalName').textContent = data.hospitalName || '';
        document.getElementById('previewHospitalLocation').textContent = data.hospitalLocation || '';

        // Diagnosis
        document.getElementById('previewPrimaryDiagnosis').textContent = data.primaryDiagnosis || '';
        document.getElementById('previewSecondaryDiagnosis').textContent = data.secondaryDiagnosis || '';

        // Procedures
        document.getElementById('previewPrimaryProcedure').textContent = data.primaryProcedure || '';
        document.getElementById('previewAdditionalProcedures').textContent = data.additionalProcedures || '';
        document.getElementById('previewProcedureComplexity').textContent = data.procedureComplexity || '';

        // Fee breakdown
        document.getElementById('previewRegistrationFee').textContent = this.formatCurrency(data.registrationFee || 0);
        document.getElementById('previewSurgicalShoppingList').textContent = this.formatCurrency(data.surgicalShoppingList || 0);
        document.getElementById('previewTheaterUsage').textContent = this.formatCurrency(data.theaterUsage || 0);
        document.getElementById('previewAnesthetistFee').textContent = this.formatCurrency(data.anesthetistFee || 0);
        document.getElementById('previewSurgeonFee').textContent = this.formatCurrency(data.surgeonFee || 0);
        document.getElementById('previewTotalAmount').textContent = this.formatCurrency(data.totalAmount || 0);

        // Meta information
        document.getElementById('previewEstimateNumber').textContent = data.estimateNumber || '';
        document.getElementById('previewDate').textContent = this.formatDate(data.estimateDate);
        document.getElementById('generatedDate').textContent = this.formatDate(new Date().toISOString().split('T')[0]);
    }

    formatCurrency(amount) {
        return parseFloat(amount || 0).toLocaleString('en-NG', {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2
        });
    }

    formatDate(dateString) {
        if (!dateString) return '';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }

    async exportToPDF() {
        const previewElement = document.getElementById('estimatePreview');
        
        if (!previewElement.classList.contains('show')) {
            this.showNotification('Please generate an estimate first.', 'error');
            return;
        }

        try {
            this.showLoading('exportPDF');
            
            // Use html2canvas to capture the estimate preview
            const canvas = await html2canvas(previewElement, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff',
                height: previewElement.scrollHeight,
                width: previewElement.scrollWidth
            });

            // Create PDF using jsPDF
            const { jsPDF } = window.jspdf;
            const pdf = new jsPDF({
                orientation: 'portrait',
                unit: 'mm',
                format: 'a4'
            });

            const imgData = canvas.toDataURL('image/png');
            const imgWidth = 210; // A4 width in mm
            const pageHeight = 297; // A4 height in mm
            const imgHeight = (canvas.height * imgWidth) / canvas.width;
            let heightLeft = imgHeight;

            let position = 0;

            // Add first page
            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            // Add additional pages if needed
            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            // Generate filename
            const patientName = document.getElementById('patientName').value || 'Patient';
            const estimateNumber = document.getElementById('estimateNumber').value || 'Estimate';
            const filename = `CareBridge_Estimate_${patientName.replace(/\s+/g, '_')}_${estimateNumber}.pdf`;

            // Save the PDF
            pdf.save(filename);
            
            this.showNotification('PDF exported successfully!', 'success');
        } catch (error) {
            console.error('PDF export error:', error);
            this.showNotification('Error exporting PDF. Please try again.', 'error');
        } finally {
            this.hideLoading('exportPDF');
        }
    }

    async exportToJPG() {
        const previewElement = document.getElementById('estimatePreview');
        
        if (!previewElement.classList.contains('show')) {
            this.showNotification('Please generate an estimate first.', 'error');
            return;
        }

        try {
            this.showLoading('exportJPG');
            
            // Use html2canvas to capture the estimate preview
            const canvas = await html2canvas(previewElement, {
                scale: 2,
                useCORS: true,
                allowTaint: true,
                backgroundColor: '#ffffff'
            });

            // Convert to JPG and download
            const link = document.createElement('a');
            link.download = `CareBridge_Estimate_${document.getElementById('patientName').value || 'Patient'}_${document.getElementById('estimateNumber').value || 'Estimate'}.jpg`;
            link.href = canvas.toDataURL('image/jpeg', 0.9);
            link.click();
            
            this.showNotification('JPG exported successfully!', 'success');
        } catch (error) {
            console.error('JPG export error:', error);
            this.showNotification('Error exporting JPG. Please try again.', 'error');
        } finally {
            this.hideLoading('exportJPG');
        }
    }

    shareOnWhatsApp() {
        const previewElement = document.getElementById('estimatePreview');
        
        if (!previewElement.classList.contains('show')) {
            this.showNotification('Please generate an estimate first.', 'error');
            return;
        }

        // Collect key information for WhatsApp message
        const patientName = document.getElementById('patientName').value || '';
        const hospitalName = document.getElementById('hospitalName').value || '';
        const primaryProcedure = document.getElementById('primaryProcedure').value || '';
        const totalAmount = document.getElementById('totalAmount').value || '0';
        const estimateNumber = document.getElementById('estimateNumber').value || '';

        // Create WhatsApp message
        const message = `🏥 *CareBridge Surgical Specialties*
📋 *Surgical Estimate*

👤 *Patient:* ${patientName}
🏥 *Hospital:* ${hospitalName}
🔬 *Procedure:* ${primaryProcedure}
💰 *Total Amount:* ₦${this.formatCurrency(totalAmount)}
📄 *Estimate #:* ${estimateNumber}

⚠️ *Note:* This amount does not cover admission fees and post-operative medication.

Generated by CareBridge Surgical Specialties`;

        // Encode message for URL
        const encodedMessage = encodeURIComponent(message);
        
        // Open WhatsApp with pre-filled message
        const whatsappURL = `https://wa.me/?text=${encodedMessage}`;
        window.open(whatsappURL, '_blank');
        
        this.showNotification('WhatsApp sharing opened!', 'success');
    }

    resetForm() {
        // Clear preview
        const previewElement = document.getElementById('estimatePreview');
        previewElement.classList.remove('show');
        
        // Clear all error messages
        const errorMessages = document.querySelectorAll('.error-message');
        errorMessages.forEach(msg => msg.remove());
        
        // Clear error styling
        const errorFields = document.querySelectorAll('.error');
        errorFields.forEach(field => field.classList.remove('error'));
        
        // Reset total amount
        document.getElementById('totalAmount').value = '';
        
        // Generate new estimate number
        setTimeout(() => {
            this.generateEstimateNumber();
            document.getElementById('estimateDate').value = new Date().toISOString().split('T')[0];
        }, 100);
        
        this.showNotification('Form reset successfully!', 'info');
    }

    showLoading(buttonId) {
        const button = document.getElementById(buttonId);
        button.classList.add('loading');
        button.disabled = true;
        button.textContent = 'Processing...';
    }

    hideLoading(buttonId) {
        const button = document.getElementById(buttonId);
        button.classList.remove('loading');
        button.disabled = false;
        
        // Restore original button text
        const buttonTexts = {
            'exportPDF': 'Export as PDF',
            'exportJPG': 'Export as JPG',
            'generateEstimate': 'Generate Estimate'
        };
        
        button.textContent = buttonTexts[buttonId] || button.textContent;
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());

        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        // Add notification styles
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '15px 20px',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '600',
            zIndex: '10000',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            minWidth: '300px',
            boxShadow: '0 4px 15px rgba(0, 0, 0, 0.2)',
            opacity: '0',
            transform: 'translateX(100%)',
            transition: 'all 0.3s ease'
        });

        // Set background color based on type
        const colors = {
            success: '#28a745',
            error: '#dc3545',
            warning: '#fd7e14',
            info: '#17a2b8'
        };
        notification.style.backgroundColor = colors[type] || colors.info;

        // Close button styles
        const closeButton = notification.querySelector('.notification-close');
        Object.assign(closeButton.style, {
            background: 'none',
            border: 'none',
            color: 'white',
            fontSize: '20px',
            cursor: 'pointer',
            marginLeft: '15px',
            padding: '0',
            lineHeight: '1'
        });

        // Add to page
        document.body.appendChild(notification);

        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);

        // Auto hide after 5 seconds
        const autoHideTimeout = setTimeout(() => {
            this.hideNotification(notification);
        }, 5000);

        // Close button functionality
        closeButton.addEventListener('click', () => {
            clearTimeout(autoHideTimeout);
            this.hideNotification(notification);
        });
    }

    hideNotification(notification) {
        notification.style.opacity = '0';
        notification.style.transform = 'translateX(100%)';
        
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }
}

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SurgicalEstimateGenerator();
});

// Add custom styles for error states
const style = document.createElement('style');
style.textContent = `
    .error {
        border-color: var(--error-red) !important;
        box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.1) !important;
    }
    
    .error-message {
        color: var(--error-red);
        font-size: 0.875rem;
        margin-top: 5px;
        font-weight: 500;
    }
`;
document.head.appendChild(style);