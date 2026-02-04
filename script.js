// Contact Manager Application

// Initialize contacts array from localStorage
let contacts = [];

// Get modal instances
const editModal = new bootstrap.Modal(document.getElementById('editModal'));
const deleteModal = new bootstrap.Modal(document.getElementById('deleteModal'));

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    loadContactsFromStorage();
    displayContacts();
    setupEventListeners();
});

// Setup event listeners
function setupEventListeners() {
    // Add contact form submission
    document.getElementById('contactForm').addEventListener('submit', function(e) {
        e.preventDefault();
        addContact();
    });

    // Save edit form
    document.getElementById('saveEditBtn').addEventListener('click', saveEditContact);
}

// Load contacts from localStorage
function loadContactsFromStorage() {
    const storedContacts = localStorage.getItem('contacts');
    if (storedContacts) {
        contacts = JSON.parse(storedContacts);
    }
}

// Save contacts to localStorage
function saveContactsToStorage() {
    localStorage.setItem('contacts', JSON.stringify(contacts));
}

// Add a new contact
function addContact() {
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const address = document.getElementById('address').value.trim();

    // Validation
    if (!firstName || !lastName || !email || !phone) {
        alert('Please fill in all required fields!');
        return;
    }

    // Check for duplicate email
    if (contacts.some(contact => contact.email.toLowerCase() === email.toLowerCase())) {
        alert('This email address is already in use!');
        return;
    }

    // Create new contact object
    const newContact = {
        id: Date.now(),
        firstName: firstName,
        lastName: lastName,
        email: email,
        phone: phone,
        address: address
    };

    // Add to array and save
    contacts.push(newContact);
    saveContactsToStorage();

    // Clear form and refresh display
    document.getElementById('contactForm').reset();
    displayContacts();

    // Show success message
    showSuccessAlert('Contact added successfully!');
}

// Display all contacts
function displayContacts() {
    const container = document.getElementById('contactsContainer');
    const noContactsMsg = document.getElementById('noContactsMessage');
    const contactCount = document.getElementById('contactCount');

    // Update contact count
    contactCount.textContent = contacts.length;

    // Clear container
    container.innerHTML = '';

    if (contacts.length === 0) {
        noContactsMsg.style.display = 'block';
        return;
    } else {
        noContactsMsg.style.display = 'none';
    }

    // Display each contact
    contacts.forEach(contact => {
        const contactCard = createContactCard(contact);
        container.appendChild(contactCard);
    });
}

// Create a contact card element
function createContactCard(contact) {
    const card = document.createElement('div');
    card.className = 'contact-card';
    card.innerHTML = `
        <div class="contact-name">
            ${contact.firstName} ${contact.lastName}
        </div>
        <div class="contact-info">
            <strong>Email:</strong>
            <a href="mailto:${contact.email}">${contact.email}</a>
        </div>
        <div class="contact-info">
            <strong>Phone:</strong>
            <a href="tel:${contact.phone}">${contact.phone}</a>
        </div>
        ${contact.address ? `
        <div class="contact-info">
            <strong>Address:</strong>
            <span>${contact.address}</span>
        </div>
        ` : ''}
        <div class="contact-actions">
            <button class="btn btn-warning btn-sm" onclick="openEditModal(${contact.id})">
                ✎ Edit
            </button>
            <button class="btn btn-danger btn-sm" onclick="openDeleteModal(${contact.id})">
                🗑 Delete
            </button>
        </div>
    `;
    return card;
}

// Open edit modal
function openEditModal(contactId) {
    const contact = contacts.find(c => c.id === contactId);
    if (!contact) return;

    // Populate form with contact data
    document.getElementById('editId').value = contactId;
    document.getElementById('editFirstName').value = contact.firstName;
    document.getElementById('editLastName').value = contact.lastName;
    document.getElementById('editEmail').value = contact.email;
    document.getElementById('editPhone').value = contact.phone;
    document.getElementById('editAddress').value = contact.address;

    // Show modal
    editModal.show();
}

// Save edited contact
function saveEditContact() {
    const contactId = parseInt(document.getElementById('editId').value);
    const firstName = document.getElementById('editFirstName').value.trim();
    const lastName = document.getElementById('editLastName').value.trim();
    const email = document.getElementById('editEmail').value.trim();
    const phone = document.getElementById('editPhone').value.trim();
    const address = document.getElementById('editAddress').value.trim();

    // Validation
    if (!firstName || !lastName || !email || !phone) {
        alert('Please fill in all required fields!');
        return;
    }

    // Find the contact
    const contact = contacts.find(c => c.id === contactId);
    if (!contact) return;

    // Check for duplicate email (excluding current contact)
    if (contacts.some(c => c.id !== contactId && c.email.toLowerCase() === email.toLowerCase())) {
        alert('This email address is already in use by another contact!');
        return;
    }

    // Update contact
    contact.firstName = firstName;
    contact.lastName = lastName;
    contact.email = email;
    contact.phone = phone;
    contact.address = address;

    // Save and refresh
    saveContactsToStorage();
    displayContacts();
    editModal.hide();

    // Show success message
    showSuccessAlert('Contact updated successfully!');
}

// Open delete confirmation modal
function openDeleteModal(contactId) {
    const contact = contacts.find(c => c.id === contactId);
    if (!contact) return;

    // Set delete message
    const message = `Are you sure you want to delete <strong>${contact.firstName} ${contact.lastName}</strong>? This action cannot be undone.`;
    document.getElementById('deleteMessage').innerHTML = message;

    // Store contactId for deletion
    document.getElementById('confirmDeleteBtn').onclick = function() {
        deleteContact(contactId);
    };

    // Show modal
    deleteModal.show();
}

// Delete a contact
function deleteContact(contactId) {
    // Find and remove contact
    contacts = contacts.filter(c => c.id !== contactId);

    // Save and refresh
    saveContactsToStorage();
    displayContacts();
    deleteModal.hide();

    // Show success message
    showSuccessAlert('Contact deleted successfully!');
}

// Show success alert
function showSuccessAlert(message) {
    // Create a temporary alert
    const alertDiv = document.createElement('div');
    alertDiv.className = 'alert alert-success alert-dismissible fade show';
    alertDiv.setAttribute('role', 'alert');
    alertDiv.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Close"></button>
    `;

    // Insert at the top of the container
    const container = document.querySelector('.container');
    container.insertBefore(alertDiv, container.firstChild);

    // Remove alert after 3 seconds
    setTimeout(() => {
        alertDiv.remove();
    }, 3000);
}
