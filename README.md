# Wander Georgia

Wander Georgia is a responsive travel guide built with semantic HTML5, CSS, and vanilla JavaScript.

## Pages

- `index.html` — home page and featured places
- `destinations.html` — destinations loaded from JSON with search and filtering
- `about.html` — project story, travel tips, and a sample itinerary
- `register.html` — registration form with JavaScript validation

## Course requirements

- Semantic HTML5 tags and hover transitions
- Responsive layouts at 1024px, 768px, 480px, and 320px
- Google Fonts
- Required form fields, regex validation, and show/hide password buttons
- Mobile burger menu
- Destination data loaded with `fetch()` and `async/await`
- Search and dropdown filtering
- Cookie choice saved in `localStorage`
- Header change on scroll and a back-to-top button

## Run locally

The destination cards use `fetch()`, so run the project with a local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.
