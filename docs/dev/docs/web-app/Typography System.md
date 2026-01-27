# Typography System Documentation

This document describes the typography system used in the application, its categories, and the design decisions behind it.

---

## Typography Categories

Material UI typography styles are designed to cover the following categories:

### Headings

- `h1` – Page titles / primary views
- `h2` – Major sections
- `h3` – Subsections
- `h4` – Card titles / panel headers
- `h5` – Minor section headers
- `h6` – Small headers / UI grouping labels

### Body Text

- `body1` – Primary readable content
- `body2` – Secondary text, metadata, helper text

### UI Text

- `button` – Button labels and actionable UI text
- (Optional, default MUI)
  - `caption` – Very small annotations
  - `overline` – Section labels / categorization text

---

## Design Goals

The typography system is designed for:

- **Web application UI (dashboard-oriented)**
- **Data-heavy layouts**
- **High readability and clear hierarchy**
- **Minimal visual noise**
- **Consistency across components**

---

## Design Decisions

### Font Scale

A modular scale is used to maintain visual hierarchy without excessive size jumps.

- Large headings are strong but not oversized
- Smaller headings remain visually distinct from body text
- Body text prioritizes readability over density

### Line Height

Line heights are intentionally tuned:

- Tighter for large headings to avoid vertical bloat
- More generous for body text to improve scanning and readability

### Font Weight

Font weights emphasize hierarchy instead of relying only on size:

- Headings use `500–600` for clarity without heaviness
- Body text uses regular weight for long-form reading
- Buttons use medium weight for emphasis

### Buttons

Button text:

- Uses sentence case (`textTransform: none`)
- Avoids all-caps for a modern UI feel
- Slight letter spacing improves clarity at smaller sizes

### Accessibility

- All text sizes are based on `rem`
- Supports browser zoom and user font scaling
- Compatible with responsive typography scaling

---

## Typography Configuration

```ts
import { createTheme, responsiveFontSizes } from '@mui/material';

let theme = createTheme({
  ...
  typography: {
    fontWeightLight: 300,
    fontWeightRegular: 400,
    fontWeightMedium: 500,
    fontWeightBold: 600,
    h1: { fontSize: '2.5rem', lineHeight: 1.2, fontWeight: 600, letterSpacing: '-0.02em' },
    h2: { fontSize: '2rem', lineHeight: 1.25, fontWeight: 600, letterSpacing: '-0.015em' },
    h3: { fontSize: '1.75rem', lineHeight: 1.3, fontWeight: 600, letterSpacing: '-0.01em' },
    h4: { fontSize: '1.5rem', lineHeight: 1.35, fontWeight: 500 },
    h5: { fontSize: '1.25rem', lineHeight: 1.4, fontWeight: 500 },
    h6: { fontSize: '1.125rem', lineHeight: 1.4, fontWeight: 500 },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.5,
    },
    button: {
      textTransform: 'none',
      fontWeight: 500,
      fontSize: '0.875rem',
      letterSpacing: '0.02em',
    }
  },
  ...
});

theme = responsiveFontSizes(baseTheme);

export theme;
```
