document.getElementById('contactForm').addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('email');
    const phone = document.getElementById('phone');
    const file = document.getElementById('file');
    const successMessage = document.getElementById('successMessage');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\+7\d{10}$/; 

    let isValid = true;

    if (!emailRegex.test(email.value)) {
        showError(email, 'emailError');
        isValid = false;
    } else {
        hideError(email, 'emailError');
    }

    if (!phoneRegex.test(phone.value)) {
        showError(phone, 'phoneError');
        isValid = false;
    } else {
        hideError(phone, 'phoneError');
    }

    if (file.files.length === 0) {
        showError(file, 'fileError');
        isValid = false;
    } else {
        const selectedFile = file.files[0];
        const allowedTypes = ['image/jpeg', 'image/jpg'];
        const fileName = selectedFile.name.toLowerCase();

        if (!allowedTypes.includes(selectedFile.type) && !fileName.endsWith('.jpg') && !fileName.endsWith('.jpeg')) {
            showError(file, 'fileError');
            isValid = false;
        } else {
            hideError(file, 'fileError');
        }
    }

    if (isValid) {
        successMessage.style.display = 'block';
        this.reset();
        setTimeout(() => successMessage.style.display = 'none', 5000);
    } else {
        successMessage.style.display = 'none';
    }
});

function showError(inputElement, errorId) {
    inputElement.classList.add('invalid');
    document.getElementById(errorId).style.display = 'block';
}

function hideError(inputElement, errorId) {
    inputElement.classList.remove('invalid');
    document.getElementById(errorId).style.display = 'none';
}
