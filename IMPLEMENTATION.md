# KAIRO — Implementation Specification

## 1. Technical Objective

Build KAIRO as a frontend-only React application.

The implementation should be simple, readable, maintainable, and easy for the developer to explain during a technical follow-up.

The visual result should be sophisticated while the underlying architecture remains intentionally lightweight.

---

## 2. Technology

Use:

- React
- Vite
- Tailwind CSS
- JavaScript or JSX

Use the existing project setup where possible.

Do not replace the project's framework or tooling unnecessarily.

---

## 3. Architecture

Keep the application component-based but small.

Recommended structure:

```text
src/
├── components/
│   ├── Navbar.jsx
│   ├── Hero.jsx
│   ├── AnimeCard.jsx
│   ├── ContentRow.jsx
│   ├── GenreFilter.jsx
│   ├── Search.jsx
│   ├── PreviewModal.jsx
│   └── ComingSoon.jsx
│
├── data/
│   └── anime.js
│
├── App.jsx
├── main.jsx
└── index.css
```

The exact structure may be adjusted if a simpler structure is clearly better.

Do not create components purely for the sake of creating more files.

## 4. Frontend-Only Constraint

This is a static frontend project.

DO NOT add:

- Backend servers
- API routes
- Databases
- Authentication providers
- Firebase
- Supabase
- External CMS
- Server actions
- REST APIs
- GraphQL
- WebSockets
- Cloud functions
- User account systems

All required demonstration data should live locally in the frontend.

## 5. Data

Create a local anime dataset.

Example shape:

```
{
  id: 1,
  title: "Example Title",
  description: "Short description.",
  genre: "Fantasy",
  year: 2026,
  language: "Japanese",
  image: "/images/example.jpg",
  episode: 8,
  progress: 62,
  featured: true,
  trending: true
}
```

Only include fields that are actually needed.

Target approximately 12–20 titles.

Use fictional demonstration titles or appropriately licensed assets.

Do not claim that fictional titles are real anime.

## 6. State Management

Use React's built-in state management.

Preferred tools:

- useState
- useMemo when useful
- useEffect only when genuinely necessary

Do NOT introduce:

- Redux
- Zustand
- MobX
- Recoil
- Global state libraries

The application is too small to justify them.

## 7. Search

Search must operate entirely on local data.

Requirements:

- Case-insensitive matching
- Partial title matching
- Immediate filtering
- Empty query restores the normal catalogue
- No-result state
- Search should work on mobile and desktop

Example logic:

```
const filteredAnime = anime.filter((item) =>
  item.title.toLowerCase().includes(searchQuery.toLowerCase())
);
```

Keep the implementation straightforward.

## 8. Genre Filtering

Use the active genre to filter the local catalogue.

Genres:

- All
- Action
- Fantasy
- Romance
- Drama
- Sci-Fi

Requirements:

- Active state is visually clear
- Filtering is immediate
- No page reload
- Search and genre filtering should work together where practical

## 9. My List

Implement a simple frontend-only My List interaction.

Requirements:

- Add/remove titles
- Visual state changes immediately
- No database
- No authentication
- No server persistence required

Use local React state.

Do not imply that the list belongs to a real user account.

## 10. Watch / Preview Interaction

The Start Watching / Play action should not attempt to implement actual video streaming.

Instead:

- User selects a title.
- Open a polished preview modal or overlay.
- Show title artwork and metadata.
- Show a clear Coming Soon / preview state.
- Allow the user to close the modal.

The interaction should feel intentional and finished.

Avoid browser alerts.

Do not use:

```
alert("Coming soon");
```

Create a real UI state.

## 11. Hero

The hero should use locally defined featured content.

Requirements:

- Featured artwork
- Title
- Description
- Metadata
- Primary CTA
- Responsive composition

The hero may use one featured title or a small rotating set.

Do not build a complicated carousel unless it clearly improves the design.

Prefer a single exceptional hero over a complicated one.

## 12. Content Sections

Implement:

**Continue Watching**
Display a small number of titles with fictional progress values.

**Trending Now**
Display visually prominent anime cards.

**Explore by Genre**
Provide working genre filters.

**Coming Soon**
Communicate future catalogue expansion without fabricated claims.

Keep the number of sections limited.

## 13. Anime Cards

Create one reusable AnimeCard component.

The component should support the states required by the page.

Possible features:

- Artwork
- Title
- Genre
- Year
- Episode
- Progress
- Play button
- My List button

Do not overload the card with every possible piece of information.

Each card should remain visually clean.

## 14. Responsive Behavior

The page must work at:

- 390px
- 768px
- 1024px
- 1440px

Primary acceptance targets:

**390px**

- No horizontal page scrolling
- No clipped text
- No overlapping controls
- Navigation remains usable
- Hero remains visually strong
- Cards remain readable
- Buttons remain tappable

**1440px**

- Content has an intentional maximum width
- Hero uses the available space effectively
- Content does not become excessively stretched
- Typography remains balanced
- Content rails feel spacious

Do not solve responsiveness by simply shrinking everything.

## 15. Navigation

Desktop:

- KAIRO
- Browse
- Discover
- Genres
- Search
- My List

Mobile:

- KAIRO
- Compact menu control
- Search access

The mobile navigation should be intentionally designed.

Do not allow desktop navigation to overflow on small screens.

## 16. Motion

Use CSS transitions and lightweight animation where possible.

Prioritize:

- Card hover
- Button hover
- Search opening
- Modal entrance/exit
- Hero/content entrance

Motion should be subtle.

Avoid adding a dedicated animation library unless the existing implementation genuinely requires it.

Do not animate every section.

## 17. Performance

Keep the page lightweight.

Avoid:

- Huge JavaScript bundles
- Unnecessary libraries
- Excessive animation
- Large unoptimized assets
- Repeated expensive calculations

Use lazy loading for non-critical images where appropriate.

Do not optimize prematurely.

## 18. Accessibility

Use:

- Semantic HTML
- Button elements for buttons
- Proper labels
- Keyboard-accessible interactions
- Focus states
- Meaningful alt text
- Appropriate ARIA attributes where needed

Do not use clickable div elements when a button or link is appropriate.

## 19. Code Quality

Code should be:

- Readable
- Direct
- Componentized where useful
- Consistent
- Easy to explain

Prefer simple code over clever code.

Avoid unnecessary abstraction.

Do not create generic utility layers unless they solve a real problem.

Avoid deeply nested components.

## 20. Dependencies

Use the minimum dependencies required.

Before adding a package, ask:

Does this package provide meaningful value that cannot be achieved simply with React, CSS, or the existing stack?

If not, do not add it.

Do not add libraries merely because they are popular.

## 21. No Overengineering Rule

If a feature can be implemented cleanly with approximately 20 lines of straightforward React, do not introduce an architecture that requires 5 additional files and a state-management library.

This project is a premium frontend demonstration, not a production streaming backend.

The implementation should remain proportional to the scope.

## 22. Visual Fidelity Has Priority

When there is a conflict between:

- adding another feature
- polishing an existing visual element

prefer polishing the existing visual element.

Priority order:

1. Hero quality
2. Typography
3. Spacing
4. Responsive behavior
5. Product showcase
6. Card quality
7. Core interactions
8. Motion
9. Secondary details

Do not sacrifice visual quality for feature quantity.

## 23. Validation

Before considering the implementation complete, verify:

**Desktop**
1440px viewport

- No horizontal overflow
- Hero composition
- Navigation
- Cards
- Search
- Genre filters
- My List
- Preview modal
- Hover states

**Mobile**
390px viewport

- No horizontal overflow
- Navigation
- Hero
- CTA
- Search
- Genre filters
- Cards
- Modal/preview
- Touch-friendly controls

**Functional**
Verify:

- Search works
- Genre filtering works
- Search + filtering behave correctly
- My List toggles correctly
- Preview opens and closes
- Buttons do not lead to broken routes
- No console errors
- No missing images
- No broken assets

## 24. Cursor Agent Rules

When working on this project:

- Read README.md, PRODUCT.md, DESIGN.md, and IMPLEMENTATION.md before making major changes.
- Treat these files as the source of truth.
- Do not invent backend requirements.
- Do not add features outside the defined scope without explicit approval.
- Do not replace the visual direction with a generic AI-generated aesthetic.
- Prefer incremental changes.
- After major visual changes, inspect the result in the browser.
- Fix responsive issues before adding new features.
- Keep the code explainable.
- Do not modify the assessment direction simply because a different implementation seems more sophisticated.

## 25. Definition of Done

The project is ready for submission when:

- The homepage feels premium and cohesive.
- The hero immediately communicates the product.
- The product is visually demonstrated.
- Search works.
- Genre filtering works.
- My List interaction works.
- Preview interaction works.
- The page works at 390px and 1440px.
- There is no horizontal page overflow.
- Motion is restrained and purposeful.
- There are no fabricated claims.
- There are no console errors.
- The code is understandable.
- The application is deployed successfully.
- The GitHub repository is clean.
- DECISIONS.md accurately describes the final implementation.
