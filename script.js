// Contact Management App - JavaScript

// Get DOM Elements
const contactForm = document.getElementById('contactForm');
const contactName = document.getElementById('contactName');
const contactEmail = document.getElementById('contactEmail');
const contactPhone = document.getElementById('contactPhone');
const contactsContainer = document.getElementById('contactsContainer');
const noContacts = document.getElementById('noContacts');
const contactCount = document.getElementById('contactCount');
const formTitle = document.getElementById('formTitle');
const submitBtn = document.getElementById('submitBtn');
const cancelBtn = document.getElementById('cancelBtn');
const editModal = new bootstrap.Modal(document.getElementById('editModal'));
const editForm = document.getElementById('editForm');
const editName = document.getElementById('editName');
const editEmail = document.getElementById('editEmail');
const editPhone = document.getElementById('editPhone');
const saveEditBtn = document.getElementById('saveEditBtn');

// Data storage
let contacts = [];
let editingContactId = null;

// Load contacts from localStorage
function loadContacts() {
    const stored = localStorage.getItem('contacts');
    if (stored) {
        contacts = JSON.parse(stored);
    }
    displayContacts();
}

// Save contacts to localStorage
function saveContacts() {
    localStorage.setItem('contacts', JSON.stringify(contacts));
}

// Add or update contact
function handleFormSubmit(e) {
    e.preventDefault();

    const name = contactName.value.trim();
    const email = contactEmail.value.trim();
    const phone = contactPhone.value.trim();

    if (!name || !email || !phone) {
        alert('Please fill in all fields');
        return;
    }

    if (editingContactId !== null) {
        // Update existing contact
        const contact = contacts.find(c => c.id === editingContactId);
        if (contact) {
            contact.name = name;
            contact.email = email;
            contact.phone = phone;
        }
        resetForm();
    } else {
        // Add new contact
        const newContact = {
            id: Date.now(),
            name: name,
            email: email,
            phone: phone
        };
        contacts.push(newContact);
    }

    saveContacts();
    displayContacts();
    contactForm.reset();
}

// Display all contacts
function displayContacts() {
    contactsContainer.innerHTML = '';

    if (contacts.length === 0) {
        noContacts.style.display = 'block';
        contactCount.textContent = '0';
        return;
    }

    noContacts.style.display = 'none';
    contactCount.textContent = contacts.length;

    contacts.forEach(contact => {
        const contactCard = document.createElement('div');
        contactCard.className = 'contact-card';
        contactCard.innerHTML = `
            <h6>👤 ${escapeHtml(contact.name)}</h6>
            <div class="contact-info">
                <span>📧</span>
                <a href="mailto:${escapeHtml(contact.email)}">${escapeHtml(contact.email)}</a>
            </div>
            <div class="contact-info">
                <span>📞</span>
                <a href="tel:${escapeHtml(contact.phone)}">${escapeHtml(contact.phone)}</a>
            </div>
            <div class="contact-actions">
                <button class="btn btn-warning btn-sm" onclick="openEditModal(${contact.id})">✏️ Edit</button>
                <button class="btn btn-danger btn-sm" onclick="deleteContact(${contact.id})">🗑️ Delete</button>
            </div>
        `;
        contactsContainer.appendChild(contactCard);
    });
}

// Open edit modal
function openEditModal(id) {
    editingContactId = id;
    const contact = contacts.find(c => c.id === id);

    if (contact) {
        editName.value = contact.name;
        editEmail.value = contact.email;
        editPhone.value = contact.phone;
        editModal.show();
    }
}

// Save edited contact
function saveEditedContact() {
    const name = editName.value.trim();
    const email = editEmail.value.trim();
    const phone = editPhone.value.trim();

    if (!name || !email || !phone) {
        alert('Please fill in all fields');
        return;
    }

    const contact = contacts.find(c => c.id === editingContactId);
    if (contact) {
        contact.name = name;
        contact.email = email;
        contact.phone = phone;
    }

    saveContacts();
    displayContacts();
    editModal.hide();
    editingContactId = null;
}

// Delete contact
function deleteContact(id) {
    if (confirm('Are you sure you want to delete this contact?')) {
        contacts = contacts.filter(c => c.id !== id);
        saveContacts();
        displayContacts();
    }
}

// Reset form
function resetForm() {
    contactForm.reset();
    editingContactId = null;
    formTitle.textContent = 'Add New Contact';
    submitBtn.textContent = 'Add Contact';
    cancelBtn.style.display = 'none';
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Event Listeners
contactForm.addEventListener('submit', handleFormSubmit);
saveEditBtn.addEventListener('click', saveEditedContact);

cancelBtn.addEventListener('click', () => {
    resetForm();
});

// Load contacts on page load
document.addEventListener('DOMContentLoaded', loadContacts);

// Optional: Clear all contacts (for testing)
function clearAllContacts() {
    if (confirm('Clear all contacts? This cannot be undone.')) {
        contacts = [];
        saveContacts();
        displayContacts();
    }
}
