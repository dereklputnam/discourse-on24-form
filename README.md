# ON24 Form Styling - Discourse Theme Component

A Discourse theme component that automatically styles ON24 embedded forms with a clean, centered wrapper and responsive design.

## Features

- Automatically detects ON24 iframes embedded in Discourse posts
- Wraps the iframe in a styled container with rounded corners and shadow
- Responsive design with maximum width of 540px
- Centers the form on the page
- Clean, modern appearance with subtle shadow effects

## Installation

1. Go to your Discourse Admin Panel
2. Navigate to Customize > Themes
3. Click "Install" and select "From a git repository"
4. Enter the repository URL: `https://github.com/dereklputnam/discourse-on24-form`
5. Click "Install"
6. Add the component to your active theme

## Usage

Simply embed an ON24 form URL in any Discourse post. The component will automatically detect and style it.

Example:
```
https://on24.com/wcc/r/your-event-id
```

## Technical Details

The component uses Discourse's API initializer to:
- Monitor page changes
- Detect ON24 iframes by URL pattern (`on24.com/wcc/r/`)
- Apply inline styles to the iframe
- Wrap the iframe in a styled container div

## Styling

The wrapper applies the following styles:
- Width: 100% (max-width: 540px)
- Height: 500px
- Border radius: 16px
- Box shadow: 0 2px 12px rgba(0,0,0,0.08)
- Centered alignment

The iframe is set to:
- Height: 660px
- Width: 100%
- No border
- Slight negative margin-top for alignment

## License

MIT License

## Author

Derek Putnam
