# Documentation Website

A modern, responsive documentation website built with HTML, CSS, and JavaScript featuring theme switching, multi-page navigation, and Markdown content support.

## Features

- 🎨 **Theme Switching**: Toggle between light and dark themes
- 📱 **Responsive Design**: Works on desktop and mobile devices
- 📝 **Markdown Support**: Content written in Markdown format
- 🧭 **Multi-page Navigation**: Easy navigation between sections
- 🎯 **Modern UI**: Clean and professional design
- 🔧 **Easy Customization**: Simple to modify and extend

## File Structure

```
├── index.html              # Main HTML file
├── styles.css              # CSS styles with theme support
├── script.js               # JavaScript functionality
├── content/                # Markdown content files
│   ├── home.md
│   ├── getting-started.md
│   ├── api-reference.md
│   ├── examples.md
│   ├── troubleshooting.md
│   └── changelog.md
├── logo-placeholder.png    # Logo placeholder (add your logo)
├── banner-placeholder.png  # Banner placeholder (add your banner)
└── README.md               # This file
```

## Getting Started

1. **Open the website**: Simply open `index.html` in your web browser
2. **Customize content**: Edit the Markdown files in the `content/` directory
3. **Add your assets**: Replace `logo-placeholder.png` and `banner-placeholder.png` with your own images
4. **Modify styling**: Update `styles.css` to match your brand colors and fonts

## Customization

### Adding New Pages

1. Create a new Markdown file in the `content/` directory
2. Add a navigation link in `index.html`:
   ```html
   <li><a href="#new-page" class="nav-link" data-page="new-page">New Page</a></li>
   ```
3. Add the content to the `getStaticContent()` method in `script.js`

### Changing Colors

Update the CSS variables in `styles.css`:

```css
:root {
    --bg-primary: #ffffff;
    --bg-secondary: #f8f9fa;
    --accent-color: #3498db;
    /* ... other variables */
}
```

### Adding Your Logo and Banner

1. Replace `logo-placeholder.png` with your logo (recommended size: 60x60px)
2. Replace `banner-placeholder.png` with your banner image (recommended size: 1200x200px)

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

This project is open source and available under the [MIT License](LICENSE).

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.
