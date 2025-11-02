# 🐾 Animal Explorer

A fun and educational static web app designed to help kids learn about amazing **obscure and unusual animals** from around the world!

## ✨ Features

- **Interactive Animal Cards**: Beautiful cards displaying animal information with photo links
- **Smart Search**: Search animals by name, scientific name, or facts
- **Filter Options**: Filter by habitat (Forest, Ocean, Desert, etc.) and animal type (Mammal, Bird, Reptile, etc.)
- **Random Discovery**: Click the "🎲 Random Animal" button to discover a surprise animal!
- **Detailed Modal Views**: Click any animal to see detailed information, scientific names, and amazing facts
 - **Pronunciation**: Click the 🔊 "Pronounce" button in the details modal to hear the scientific name spoken aloud (uses your browser's speech synthesis)
- **100 Obscure Animals**: Features fascinating creatures like axolotls, mantis shrimp, shoebills, and more!
- **Kid-Friendly Design**: Colorful, engaging interface designed specifically for children
- **Responsive Design**: Works perfectly on desktops, tablets, and mobile devices
- **Accessibility**: Keyboard navigation and screen reader friendly

## 🚀 Getting Started

### Option 1: Live Server (Recommended)
1. Open the project in VS Code
2. Use the "Serve Animal App" task from the VS Code task menu, or
3. Run `python3 -m http.server 8000` in the terminal
4. Open your browser to `http://localhost:8000`

### Option 2: File System
Simply open `index.html` in your web browser (note: some features may not work due to CORS restrictions)

## 📁 Project Structure

```
animal-app/
├── index.html              # Main HTML file
├── styles.css              # CSS styling
├── script.js               # JavaScript functionality
├── obscure_animals.json    # Animal data with 100 obscure species
├── animals.json            # Original animal data (8 common species)
├── README.md               # This file
└── .github/
    └── copilot-instructions.md
```

## 🎯 How to Use

1. **Browse Animals**: Scroll through the animal cards to discover different species
2. **Search**: Use the search bar to find specific animals
3. **Filter**: Use the dropdown menus to filter by habitat or animal type
4. **Random Discovery**: Click the "🎲 Random Animal" button for a surprise animal!
5. **Learn More**: Click on any animal card to see detailed information and fun facts

## 🔧 Customization

### Adding New Animals

The app now uses `obscure_animals.json` which contains 100 fascinating and unusual animals. Each animal in this file has this structure:

```json
{
  "id": 1,
  "name": "Animal Name",
  "scientificName": "Scientific name",
  "facts": [
    "Amazing fact 1",
    "Amazing fact 2", 
    "Amazing fact 3"
  ],
  "photoUrl": "URL to animal photo"
}
```

You can also switch back to the original `animals.json` file by changing the fetch URL in `script.js` from `obscure_animals.json` to `animals.json`.

### Modifying Appearance

- Edit `styles.css` to change colors, fonts, and layout
- The design uses a kid-friendly color scheme with greens and playful animations
- All images include fallback placeholders if photos fail to load

## 🌐 Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## 🛠 Technologies Used

- **HTML5**: Semantic markup for accessibility
- **CSS3**: Modern styling with animations and responsive design
- **Vanilla JavaScript**: No dependencies, fast loading
- **JSON**: Easy data management

## 📱 Responsive Design

The app automatically adapts to different screen sizes:
- **Desktop**: Multi-column grid layout
- **Tablet**: Responsive grid that adjusts to screen width
- **Mobile**: Single column layout with touch-friendly interactions

## ♿ Accessibility Features

- Keyboard navigation support
- Screen reader friendly
- High contrast colors
- Focus indicators
- ARIA labels and roles

## 🔒 Privacy & Safety

- No external tracking or analytics
- All data stored locally
- Safe for children to use offline
- No user data collection

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Feel free to add more animals, improve the design, or enhance functionality! The JSON structure makes it easy to add new content.

---

**Have fun exploring the animal kingdom! 🦁🐧🐼**