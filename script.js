// Animal data will be loaded from JSON file
let animalsData = [];
let filteredAnimals = [];

// DOM elements
const animalGrid = document.getElementById('animalGrid');
const searchInput = document.getElementById('searchInput');
const habitatFilter = document.getElementById('habitatFilter');
const typeFilter = document.getElementById('typeFilter');
const loadingSpinner = document.getElementById('loadingSpinner');
const modal = document.getElementById('animalModal');
const closeModal = document.querySelector('.close');
const randomAnimalBtn = document.getElementById('randomAnimalBtn');

// Initialize the app
document.addEventListener('DOMContentLoaded', function() {
    loadAnimalsData();
    setupEventListeners();
});

// Load animals data from JSON file
async function loadAnimalsData() {
    try {
        showLoading(true);
        const response = await fetch('obscure_animals.json');
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        animalsData = data.animals; // Extract animals array from the JSON structure
        filteredAnimals = [...animalsData];
        
        populateFilters();
        displayAnimals();
        showLoading(false);
    } catch (error) {
        console.error('Error loading animals data:', error);
        showError('Unable to load animal data. Please check if obscure_animals.json file exists.');
        showLoading(false);
    }
}

// Setup event listeners
function setupEventListeners() {
    searchInput.addEventListener('input', debounce(handleSearch, 300));
    habitatFilter.addEventListener('change', applyFilters);
    typeFilter.addEventListener('change', applyFilters);
    randomAnimalBtn.addEventListener('click', showRandomAnimal);
    closeModal.addEventListener('click', closeAnimalModal);
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            closeAnimalModal();
        }
    });
    
    // Keyboard accessibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeAnimalModal();
        }
    });
}

// Debounce function for search input
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Handle search functionality
function handleSearch() {
    applyFilters();
}

// Apply filters (search, habitat, type)
function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase().trim();
    const selectedHabitat = habitatFilter.value;
    const selectedType = typeFilter.value;

    filteredAnimals = animalsData.filter(animal => {
        const matchesSearch = !searchTerm || 
            animal.name.toLowerCase().includes(searchTerm) ||
            animal.scientificName.toLowerCase().includes(searchTerm) ||
            animal.facts.some(fact => fact.toLowerCase().includes(searchTerm));

        // Simple categorization based on animal names and characteristics
        const animalType = getAnimalType(animal);
        const animalHabitat = getAnimalHabitat(animal);

        const matchesHabitat = !selectedHabitat || animalHabitat === selectedHabitat;
        const matchesType = !selectedType || animalType === selectedType;

        return matchesSearch && matchesHabitat && matchesType;
    });

    displayAnimals();
}

// Helper function to determine animal type based on name and characteristics
function getAnimalType(animal) {
    const name = animal.name.toLowerCase();
    const scientific = animal.scientificName.toLowerCase();
    
    if (name.includes('frog') || name.includes('salamander') || name.includes('axolotl')) return 'Amphibian';
    if (name.includes('bird') || name.includes('eagle') || name.includes('stork') || name.includes('penguin') || 
        name.includes('cassowary') || name.includes('kakapo') || name.includes('shoebill') || 
        name.includes('lyrebird') || name.includes('hoatzin') || name.includes('secretary')) return 'Bird';
    if (name.includes('shark') || name.includes('fish') || name.includes('eel') || name.includes('seahorse') || 
        name.includes('sunfish') || name.includes('lamprey') || name.includes('hagfish')) return 'Fish';
    if (name.includes('lizard') || name.includes('gecko') || name.includes('dragon') || name.includes('crocodile') || 
        name.includes('gharial') || name.includes('turtle')) return 'Reptile';
    if (name.includes('shrimp') || name.includes('crab') || name.includes('spider') || name.includes('beetle') || 
        name.includes('mantis')) return 'Arthropod';
    if (name.includes('squid') || name.includes('octopus') || name.includes('slug')) return 'Other';
    
    return 'Mammal'; // Default for most animals
}

// Helper function to determine animal habitat based on name and characteristics
function getAnimalHabitat(animal) {
    const name = animal.name.toLowerCase();
    const facts = animal.facts.join(' ').toLowerCase();
    
    if (name.includes('sea') || name.includes('ocean') || name.includes('marine') || 
        name.includes('whale') || name.includes('dolphin') || name.includes('shark') || 
        name.includes('fish') || facts.includes('ocean') || facts.includes('underwater') ||
        facts.includes('sea')) return 'Ocean';
    if (name.includes('desert') || facts.includes('desert') || facts.includes('sahara')) return 'Desert';
    if (name.includes('mountain') || facts.includes('mountain') || facts.includes('cliff')) return 'Mountain';
    if (name.includes('arctic') || name.includes('polar') || facts.includes('arctic') || 
        facts.includes('ice') || facts.includes('cold')) return 'Arctic';
    if (facts.includes('rainforest') || facts.includes('tropical')) return 'Rainforest';
    if (facts.includes('wetland') || facts.includes('marsh') || facts.includes('swamp')) return 'Wetland';
    if (facts.includes('savanna') || facts.includes('grassland')) return 'Savanna';
    
    return 'Forest'; // Default habitat
}

// Populate filter dropdowns
function populateFilters() {
    // Since the obscure animals don't have habitat and type fields,
    // we'll create categories based on animal names and characteristics
    const habitats = ['Forest', 'Ocean', 'Desert', 'Savanna', 'Mountain', 'Rainforest', 'Wetland', 'Arctic'];
    const types = ['Mammal', 'Bird', 'Reptile', 'Amphibian', 'Fish', 'Arthropod', 'Other'];

    populateSelect(habitatFilter, habitats);
    populateSelect(typeFilter, types);
}

// Helper function to populate select elements
function populateSelect(selectElement, options) {
    // Clear existing options except the first one
    while (selectElement.children.length > 1) {
        selectElement.removeChild(selectElement.lastChild);
    }

    options.forEach(option => {
        const optionElement = document.createElement('option');
        optionElement.value = option;
        optionElement.textContent = option;
        selectElement.appendChild(optionElement);
    });
}

// Display animals in grid
function displayAnimals() {
    animalGrid.innerHTML = '';

    if (filteredAnimals.length === 0) {
        showNoResults();
        return;
    }

    filteredAnimals.forEach((animal, index) => {
        const animalCard = createAnimalCard(animal, index);
        animalGrid.appendChild(animalCard);
    });

    // Add scroll animation
    animateCards();
}

// Create individual animal card
function createAnimalCard(animal, index) {
    const card = document.createElement('div');
    card.className = 'animal-card';
    card.setAttribute('data-index', index);
    
    const animalType = getAnimalType(animal);
    const animalHabitat = getAnimalHabitat(animal);
    const shortDescription = animal.facts[0] || 'An amazing and unique animal!';
    
    card.innerHTML = `
        <div class="image-placeholder">
            <div class="image-icon">📷</div>
            <a href="${animal.photoUrl}" target="_blank" rel="noopener noreferrer" class="image-link">
                View Photo
            </a>
        </div>
        <div class="animal-info">
            <h3 class="animal-name">${animal.name}</h3>
            <span class="animal-type">${animalType}</span>
            <p class="animal-habitat">🏠 ${animalHabitat}</p>
            <p class="animal-description">${shortDescription}</p>
        </div>
    `;

    card.addEventListener('click', () => showAnimalDetails(animal));
    
    return card;
}

// Show animal details in modal
function showAnimalDetails(animal, isRandom = false) {
    const animalDetails = document.getElementById('animalDetails');
    const animalType = getAnimalType(animal);
    const animalHabitat = getAnimalHabitat(animal);
    
    animalDetails.innerHTML = `
        ${isRandom ? '<div class="random-indicator">🎲 Random Discovery!</div>' : ''}
        <div class="image-placeholder modal-image">
            <div class="image-icon">📷</div>
            <a href="${animal.photoUrl}" target="_blank" rel="noopener noreferrer" class="image-link">
                View Full Photo
            </a>
        </div>
        <h2 class="animal-name">${animal.name}</h2>
        <p>
            <strong>🔬 Scientific Name:</strong>
            <em id="sciName">${animal.scientificName}</em>
            <button id="pronounceBtn" class="pronounce-btn" title="Pronounce scientific name">🔊 Pronounce</button>
        </p>
        <span class="animal-type">${animalType}</span>
        <p class="animal-habitat">🏠 Habitat: ${animalHabitat}</p>
        
        <div class="animal-facts">
            <h3>🧠 Amazing Facts:</h3>
            ${animal.facts.map(fact => `<div class="fact-item">${fact}</div>`).join('')}
        </div>
    `;

    // Attach pronunciation handler
    const pronounceBtn = document.getElementById('pronounceBtn');
    if (pronounceBtn) {
        pronounceBtn.addEventListener('click', () => pronounceScientificName(animal.scientificName));
    }

    modal.style.display = 'block';
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

// Pronounce a scientific name using Web Speech API
function pronounceScientificName(name) {
    if (!window.speechSynthesis) {
        alert('Sorry, your browser does not support speech synthesis.');
        return;
    }

    // Cancel any ongoing speech
    try { window.speechSynthesis.cancel(); } catch (e) {}

    const utter = new SpeechSynthesisUtterance(name);
    // Latin might not be supported; prefer an English voice but slower and clearer
    utter.lang = 'en-US';
    utter.rate = 0.9;
    utter.pitch = 1.0;

    // Try to pick a clear voice if available
    const voices = window.speechSynthesis.getVoices();
    if (voices && voices.length) {
        // Prefer an English voice
        const preferred = voices.find(v => /en-US|en-GB|en/i.test(v.lang));
        if (preferred) utter.voice = preferred;
    }

    const btn = document.getElementById('pronounceBtn');
    const onStart = () => btn && btn.classList.add('speaking');
    const onEnd = () => {
        if (btn) btn.classList.remove('speaking');
        utter.removeEventListener('end', onEnd);
        utter.removeEventListener('start', onStart);
    };

    utter.addEventListener('start', onStart);
    utter.addEventListener('end', onEnd);

    // SpeechSynthesis sometimes has voices loaded asynchronously
    if (!voices || voices.length === 0) {
        // wait for voices to be loaded
        window.speechSynthesis.onvoiceschanged = () => {
            const vs = window.speechSynthesis.getVoices();
            const preferred = vs.find(v => /en-US|en-GB|en/i.test(v.lang));
            if (preferred) utter.voice = preferred;
            window.speechSynthesis.speak(utter);
        };
    } else {
        window.speechSynthesis.speak(utter);
    }
}

// Show random animal
// Show random animal
function showRandomAnimal() {
    if (!animalsData || animalsData.length === 0) {
        return; // No animals loaded yet
    }

    // Reset and start the shake animation class so it restarts each click
    randomAnimalBtn.classList.remove('shake');
    // Force reflow to allow re-adding the class to restart animation
    // eslint-disable-next-line no-unused-expressions
    void randomAnimalBtn.offsetWidth;
    randomAnimalBtn.classList.add('shake');

    // Pick a random animal
    const randomIndex = Math.floor(Math.random() * animalsData.length);
    const randomAnimal = animalsData[randomIndex];

    // After the shake animation finishes, show the animal modal
    const onAnimationEnd = () => {
        randomAnimalBtn.classList.remove('shake');
        randomAnimalBtn.removeEventListener('animationend', onAnimationEnd);

        // Shuffle the top three cards visually, then show the modal
        shuffleTopThree().then(() => {
            showAnimalDetails(randomAnimal, true);
        }).catch(() => {
            // Fallback: show immediately if shuffle fails
            showAnimalDetails(randomAnimal, true);
        });
    };

    randomAnimalBtn.addEventListener('animationend', onAnimationEnd);
}

// Shuffle the top three cards visually and reorder DOM nodes afterwards
function shuffleTopThree() {
    return new Promise((resolve) => {
        const cards = Array.from(document.querySelectorAll('.animal-grid .animal-card'));
        if (!cards || cards.length < 3) {
            resolve();
            return;
        }

        const top = cards.slice(0, 3);

        // Generate a random permutation of [0,1,2]
        const perm = [0, 1, 2].sort(() => Math.random() - 0.5);

        // Add shuffling class and stagger delays for visual effect
        top.forEach((card, i) => {
            card.classList.add('shuffling');
            card.style.animationDelay = `${i * 0.06}s`;
        });

        let finished = 0;
        const onEnd = () => {
            finished += 1;
            if (finished < 3) return;

            // Cleanup animation classes and delays
            top.forEach((card) => {
                card.classList.remove('shuffling');
                card.style.animationDelay = '';
                card.removeEventListener('animationend', onEnd);
            });

            // Reorder DOM: remove the original top three, then re-insert in permuted order
            const parent = document.querySelector('.animal-grid');
            if (!parent) {
                resolve();
                return;
            }

            // Remove original top elements
            top.forEach((card) => parent.removeChild(card));

            // Insert cards back in permuted order at the start
            const nodesInOrder = perm.map(i => top[i]);
            let ref = parent.children[0] || null;
            nodesInOrder.forEach((node) => {
                parent.insertBefore(node, ref);
            });

            resolve();
        };

        top.forEach((card) => card.addEventListener('animationend', onEnd));
    });
}

// Close animal modal
function closeAnimalModal() {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto'; // Restore scrolling
}

// Show loading spinner
function showLoading(show) {
    if (show) {
        loadingSpinner.classList.add('active');
        animalGrid.style.display = 'none';
    } else {
        loadingSpinner.classList.remove('active');
        animalGrid.style.display = 'grid';
    }
}

// Show error message
function showError(message) {
    animalGrid.innerHTML = `
        <div class="no-results">
            <h3>⚠️ Oops!</h3>
            <p>${message}</p>
            <p>Please make sure the obscure_animals.json file is in the same folder as this page.</p>
        </div>
    `;
}

// Show no results message
function showNoResults() {
    animalGrid.innerHTML = `
        <div class="no-results">
            <h3>🔍 No animals found</h3>
            <p>Try adjusting your search or filters to find more animals.</p>
        </div>
    `;
}

// Animate cards on display
function animateCards() {
    const cards = document.querySelectorAll('.animal-card');
    cards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        
        setTimeout(() => {
            card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Keyboard navigation for accessibility
document.addEventListener('keydown', function(e) {
    if (e.key === 'Enter' && e.target.classList.contains('animal-card')) {
        e.target.click();
    }
});

// Make cards focusable for keyboard navigation
document.addEventListener('DOMContentLoaded', function() {
    const observer = new MutationObserver(function(mutations) {
        mutations.forEach(function(mutation) {
            if (mutation.type === 'childList') {
                const cards = document.querySelectorAll('.animal-card');
                cards.forEach(card => {
                    card.setAttribute('tabindex', '0');
                    card.setAttribute('role', 'button');
                    card.setAttribute('aria-label', `View details for ${card.querySelector('.animal-name').textContent}`);
                });
            }
        });
    });

    observer.observe(animalGrid, { childList: true });
});