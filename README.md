# Happy Birthday Website

A beautiful, premium, fully responsive digital birthday scrapbook built with HTML, CSS, and JavaScript. Designed to be an emotional, interactive, and unforgettable experience celebrating someone special.

## Features

- **Loading Screen** - Animated birthday cake with progress indicator
- **Hero Section** - Full-screen greeting with floating elements
- **Emotional Letter** - Typewriter effect heartfelt message
- **Memory Timeline** - Interactive vertical timeline with alternating layout
- **Photo Gallery** - 3D carousel + masonry grid with lightbox and filters
- **Flip Cards** - "Why You Are Special" interactive cards
- **Memory Jar** - Click to reveal random memories
- **Video Memories** - Responsive video carousel
- **Stories Section** - Beautiful blog-style story cards
- **Music Player** - Sticky mini player with playlist
- **Fun Quiz** - "How Well Do You Know Me?" interactive quiz
- **Guest Wishes Wall** - LocalStorage-based message board
- **Surprise Gift** - Animated gift box with confetti
- **Future Dreams** - Goals and wishes cards
- **Dark/Light Mode** - Theme toggle with saved preference
- **Fully Responsive** - Mobile-first design for all devices
- **PWA Ready** - Service worker for offline support
- **SEO Optimized** - Meta tags, Open Graph, structured data
- **Accessible** - ARIA labels, keyboard navigation, focus styles

## File Structure

```
birthday-website/
|   index.html          # Home page (all sections)
|   about.html          # Letter, flip cards, dreams, surprise
|   gallery.html        # 3D carousel + masonry grid
|   memories.html       # Full timeline + memory jar
|   stories.html        # Blog-style story cards
|   wishes.html         # Guest wishes + quiz
|   404.html            # Custom error page
|   manifest.json       # PWA manifest
|   sw.js               # Service worker
|   README.md           # This file
|
+---css/
|       style.css        # Main stylesheet
|       themes.css       # Dark/light mode + seasonal themes
|       animations.css   # Scroll animations + effects
|       responsive.css   # Mobile-first responsive styles
|
+---js/
|       config.js        # Configuration (name, colors, etc.)
|       main.js          # Core functionality
|       animations.js    # Scroll-triggered animations
|       gallery.js       # 3D carousel + lightbox
|       music.js         # Music player
|       quiz.js          # Quiz functionality
|
+---assets/
|   +---images/
|   |   +---gallery/     # Gallery photos
|   |   +---hero/        # Hero background images
|   |   +---memories/    # Memory timeline images
|   |   +---icons/       # Favicon, app icons
|   +---audio/           # Music files
|   +---videos/          # Video files
|   +---fonts/           # Custom fonts
|
+---data/
|       memories.json    # Memory data
```

## Customization

### Change the Name

Edit `js/config.js`:

```javascript
const BIRTHDAY_CONFIG = {
  name: "Birthday Star",        // Change this
  nickname: "Star",             // Change this
  // ... rest of config
};
```

### Change Colors

Edit the CSS variables in `css/style.css`:

```css
:root {
  --primary: #FF6B9D;       /* Main pink color */
  --secondary: #FFD6E8;     /* Light pink */
  --accent: #FFF4B8;        /* Yellow accent */
  --background: #FFF9FB;    /* Page background */
  --text: #333333;          /* Text color */
}
```

### Add Your Photos

1. Place your images in `assets/images/gallery/`
2. Update the image references in the HTML files
3. Recommended: Use JPEG format, optimize for web (under 500KB each)

### Add Music

1. Place audio files in `assets/audio/`
2. Update the playlist in `js/config.js`:

```javascript
music: {
  enabled: true,
  playlist: [
    { title: "Your Song", artist: "Artist", src: "assets/audio/your-song.mp3" }
  ]
}
```

## Deployment

### GitHub Pages

1. Push this folder to a GitHub repository
2. Go to repository Settings > Pages
3. Select branch (main) and folder (root)
4. Your site will be live at `https://yourusername.github.io/birthday-website/`

### Blogger Embedding

1. Upload all files to a web host or GitHub Pages
2. In Blogger, create a new page/post
3. Switch to HTML view
4. Add this iframe code:

```html
<iframe src="https://susnatacodes.github.io/birthday-website/"
        width="100%" height="800px"
        frameborder="0" scrolling="yes">
</iframe>
```

## Browser Support

- Chrome 80+
- Firefox 75+
- Safari 13+
- Edge 80+
- iOS Safari 13+
- Chrome Android 80+

## Performance

- Lazy loading images
- Optimized animations (reduced motion support)
- Service worker caching
- Minimal external dependencies
- Efficient CSS with CSS variables

## Credits

Customize the footer in each HTML file to add your own credits.

## License

This project is free to use and modify for personal use.
