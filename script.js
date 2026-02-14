document.addEventListener('DOMContentLoaded', () => {
    const body = document.body;
    const animalContainer = document.getElementById('animal-container');

    // Array of 100 different colors
    const colors = [
        // Blues
        '#0D47A1', '#1565C0', '#1976D2', '#1E88E5', '#2196F3', 
        '#42A5F5', '#64B5F6', '#90CAF9', '#BBDEFB', '#E3F2FD',
        // Greens
        '#1B5E20', '#2E7D32', '#388E3C', '#43A047', '#4CAF50',
        '#66BB6A', '#81C784', '#A5D6A7', '#C8E6C9', '#E8F5E9',
        // Reds
        '#B71C1C', '#C62828', '#D32F2F', '#E53935', '#F44336',
        '#EF5350', '#E57373', '#EF9A9A', '#FFCDD2', '#FFEBEE',
        // Purples
        '#4A148C', '#6A1B9A', '#7B1FA2', '#8E24AA', '#9C27B0',
        '#AB47BC', '#BA68C8', '#CE93D8', '#E1BEE7', '#F3E5F5',
        // Browns
        '#3E2723', '#4E342E', '#5D4037', '#6D4C41', '#795548',
        '#8D6E63', '#A1887F', '#BCAAA4', '#D7CCC8', '#EFEBE9',
        // Greys
        '#212121', '#424242', '#616161', '#757575', '#9E9E9E',
        '#BDBDBD', '#E0E0E0', '#EEEEEE', '#F5F5F5', '#FAFAFA',
        // Cyans
        '#006064', '#00838F', '#0097A7', '#00ACC1', '#00BCD4',
        '#26C6DA', '#4DD0E1', '#80DEEA', '#B2EBF2', '#E0F7FA',
        // Ambers
        '#FF6F00', '#FF8F00', '#FFA000', '#FFB300', '#FFC107',
        '#FFCA28', '#FFD54F', '#FFE082', '#FFECB3', '#FFF8E1',
        // Teals
        '#004D40', '#00695C', '#00796B', '#00897B', '#009688',
        '#26A69A', '#4DB6AC', '#80CBC4', '#B2DFDB', '#E0F2F1',
        // Deep Oranges
        '#BF360C', '#D84315', '#E64A19', '#F4511E', '#FF5722',
        '#FF7043', '#FF8A65', '#FFAB91', '#FFCCBC', '#FBE9E7'
    ];

    // Expanded array of animal and bird images (emoji in CSS content)
    const animals = [
        // Original animals
        { type: 'animal', emoji: '🐶', name: 'dog' },
        { type: 'animal', emoji: '🐱', name: 'cat' },
        { type: 'animal', emoji: '🐭', name: 'mouse' },
        { type: 'animal', emoji: '🐹', name: 'hamster' },
        { type: 'animal', emoji: '🐰', name: 'rabbit' },
        { type: 'animal', emoji: '🦊', name: 'fox' },
        { type: 'animal', emoji: '🐻', name: 'bear' },
        { type: 'animal', emoji: '🐼', name: 'panda' },
        { type: 'animal', emoji: '🐨', name: 'koala' },
        { type: 'animal', emoji: '🐯', name: 'tiger' },
        { type: 'animal', emoji: '🦁', name: 'lion' },
        { type: 'animal', emoji: '🐮', name: 'cow' },
        { type: 'animal', emoji: '🐷', name: 'pig' },
        { type: 'animal', emoji: '🐸', name: 'frog' },
        { type: 'animal', emoji: '🐵', name: 'monkey' },
        // Original birds
        { type: 'bird', emoji: '🦅', name: 'eagle' },
        { type: 'bird', emoji: '🦆', name: 'duck' },
        { type: 'bird', emoji: '🦉', name: 'owl' },
        { type: 'bird', emoji: '🦇', name: 'bat' },
        { type: 'bird', emoji: '🐦', name: 'bird' },
        { type: 'bird', emoji: '🐧', name: 'penguin' },
        { type: 'bird', emoji: '🕊️', name: 'dove' },
        { type: 'bird', emoji: '🦃', name: 'turkey' },
        { type: 'bird', emoji: '🦚', name: 'peacock' },
        { type: 'bird', emoji: '🦜', name: 'parrot' },
        // Additional animals
        { type: 'animal', emoji: '🦓', name: 'zebra' },
        { type: 'animal', emoji: '🦒', name: 'giraffe' },
        { type: 'animal', emoji: '🦝', name: 'raccoon' },
        { type: 'animal', emoji: '🐺', name: 'wolf' },
        { type: 'animal', emoji: '🦬', name: 'buffalo' },
        { type: 'animal', emoji: '🦘', name: 'kangaroo' },
        { type: 'animal', emoji: '🦥', name: 'sloth' },
        { type: 'animal', emoji: '🦦', name: 'otter' },
        { type: 'animal', emoji: '🦨', name: 'skunk' },
        { type: 'animal', emoji: '🦡', name: 'badger' },
        { type: 'animal', emoji: '🐘', name: 'elephant' },
        { type: 'animal', emoji: '🦛', name: 'hippo' },
        { type: 'animal', emoji: '🦏', name: 'rhino' },
        { type: 'animal', emoji: '🐪', name: 'camel' },
        { type: 'animal', emoji: '🐫', name: 'camel2' },
        { type: 'animal', emoji: '🦙', name: 'llama' },
        { type: 'animal', emoji: '🦌', name: 'deer' },
        { type: 'animal', emoji: '🐴', name: 'horse' },
        { type: 'animal', emoji: '🐗', name: 'boar' },
        { type: 'animal', emoji: '🦄', name: 'unicorn' },
        // Additional birds
        { type: 'bird', emoji: '🦢', name: 'swan' },
        { type: 'bird', emoji: '🦩', name: 'flamingo' },
        { type: 'bird', emoji: '🦤', name: 'dodo' },
        { type: 'bird', emoji: '🦋', name: 'butterfly' },
        { type: 'bird', emoji: '🐝', name: 'bee' },
        { type: 'bird', emoji: '🐞', name: 'ladybug' },
        { type: 'bird', emoji: '🪰', name: 'fly' },
        { type: 'bird', emoji: '🪱', name: 'worm' },
        { type: 'bird', emoji: '🦗', name: 'cricket' },
        { type: 'bird', emoji: '🪳', name: 'cockroach' }
    ];

    // Function to create a random position at the bottom of the screen
    function getStartPosition() {
        return {
            x: Math.floor(Math.random() * 80) + 10, // 10% to 90% of screen width
            y: 95 // Start at the bottom
        };
    }

    // Function to create a new animal element
    function createAnimalElement(animal) {
        const position = getStartPosition();
        const element = document.createElement('div');
        
        element.className = `animal ${animal.type}`;
        element.innerHTML = `<span style="font-size: 100px;">${animal.emoji}</span>`;
        element.style.left = `${position.x}%`;
        element.style.top = `${position.y}%`;
        
        // Add some random rotation and scale
        const rotation = Math.random() * 20 - 10; // -10 to 10 degrees
        const scale = 0.8 + Math.random() * 0.4; // 0.8 to 1.2
        element.style.transform = `rotate(${rotation}deg) scale(${scale})`;
        
        return element;
    }

    // Function to clear all animals
    function clearAnimals() {
        animalContainer.innerHTML = '';
    }

    // Add multiple animals and make them rise
    function addMultipleAnimals() {
        // Add 3 random animals or birds at once
        for (let i = 0; i < 3; i++) {
            const randomAnimalIndex = Math.floor(Math.random() * animals.length);
            const selectedAnimal = animals[randomAnimalIndex];
            const animalElement = createAnimalElement(selectedAnimal);
            animalContainer.appendChild(animalElement);
        }
    }

    // Event listener for any key press
    document.addEventListener('keydown', () => {
        // Change background color
        const randomColorIndex = Math.floor(Math.random() * colors.length);
        body.style.backgroundColor = colors[randomColorIndex];
        
        // Clear previous animals
        clearAnimals();
        
        // Add new animals
        addMultipleAnimals();
    });
}); 