// DOM Elements
const dataDisplay = document.getElementById('data-display');
const loadingIndicator = document.getElementById('loading');
const userInput = document.getElementById('userInput');
const saveButton = document.getElementById('saveButton');
const loadButton = document.getElementById('loadButton');
const clearButton = document.getElementById('clearButton');
const storedData = document.getElementById('storedData');

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    fetchAPIData();
    loadStoredData();
});

// Fetch data from third-party API with error handling
async function fetchAPIData() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        
        // Hide loading indicator
        loadingIndicator.style.display = 'none';
        
        // Display the fetched data
        dataDisplay.innerHTML = `
            <div class="api-data">
                <h3 class="data-title">${data.title}</h3>
                <p class="data-body">${data.body}</p>
                <div class="data-meta">
                    <span class="meta-item">Post ID: ${data.id}</span>
                    <span class="meta-item">User ID: ${data.userId}</span>
                </div>
            </div>
        `;
        
    } catch (error) {
        loadingIndicator.style.display = 'none';
        dataDisplay.innerHTML = `
            <div class="error-message">
                <span class="error-icon">⚠️</span>
                <p>Failed to load data: ${error.message}</p>
            </div>
        `;
    }
}

// Save data to localStorage
saveButton.addEventListener('click', () => {
    const userText = userInput.value.trim();
    
    if (userText) {
        const timestamp = new Date().toLocaleString();
        const dataToStore = {
            text: userText,
            savedAt: timestamp
        };
        
        localStorage.setItem('userData', JSON.stringify(dataToStore));
        userInput.value = '';
        loadStoredData();
        
        // Show success feedback
        showNotification('Data saved successfully!', 'success');
    } else {
        showNotification('Please enter some text first!', 'warning');
    }
});

// Load data from localStorage
loadButton.addEventListener('click', () => {
    loadStoredData();
});

// Clear stored data
clearButton.addEventListener('click', () => {
    localStorage.removeItem('userData');
    storedData.innerHTML = '<p class="no-data">No stored data available</p>';
    showNotification('Stored data cleared!', 'info');
});

// Load and display stored data
function loadStoredData() {
    const stored = localStorage.getItem('userData');
    
    if (stored) {
        try {
            const parsedData = JSON.parse(stored);
            storedData.innerHTML = `
                <div class="stored-item">
                    <p class="stored-text">"${parsedData.text}"</p>
                    <p class="stored-time">Saved: ${parsedData.savedAt}</p>
                </div>
            `;
        } catch (error) {
            storedData.innerHTML = '<p class="error">Error reading stored data</p>';
        }
    } else {
        storedData.innerHTML = '<p class="no-data">No stored data available</p>';
    }
}

// Show notification messages
function showNotification(message, type) {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Handle Enter key press in input field
userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        saveButton.click();
    }
});
