# Holidaze - Project Exam 2

## Description

Holidaze is a modern accommodation booking application. It allows users to browse and book venues for their holidays, while also enabling venue managers to list and manage their own properties.

## Built with

- React (v19)
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Noroff Holidaze API v2
- Date-fns & React-datepicker (for booking dates)
- Lucide React (for icons)

## Features

- **Visitor:** Browse all available venues and search for specific ones.
- **Visitor:** View detailed information about a specific venue, including a calendar with availability.
- **Authentication:** Register a new account as a Customer or Venue Manager, and log in/out.
- **Customer:** Book available dates at a venue.
- **Customer:** View upcoming bookings on the profile page.
- **Venue Manager:** Create, edit, and delete venue listings.
- **Venue Manager:** View all bookings made for their own venues.
- **General:** Fully responsive layout for mobile, tablet, and desktop screens.

## Getting started

To run this project locally, follow these steps:

1. Clone the repository:
   ```bash
   git clone https://github.com/tedy-abr/Holidaze-PE2.git
   ```
2. Navigate into the project folder:
   ```bash
   cd Holidaze-PE2
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

To build for production and preview the build:

```bash
npm run build
npm run preview
```

## Environment variables

No `.env` file is strictly required to run the project. The application defaults to the Noroff API v2.
If you need to change the API base URL, you can optionally create a `.env` file in the root folder with:

```
VITE_API_BASE_URL=https://v2.api.noroff.dev
```

## Project structure

- `src/api` - Contains the logic for communicating with the Noroff Holidaze API (authentication, venues, profiles, bookings).
- `src/components` - Reusable UI components like the layout, headers, buttons, and modals.
- `src/hooks` - Custom React hooks for data fetching and state management (e.g., `useVenueForm`, `useProfileDashboard`).
- `src/pages` - The main page views for the application (Home, Auth, Profile, VenueDetails).
- `src/utils` - Helper functions, such as payload formatting for the API.

## Testing

Manual testing checklist:

- [ ] **Visitor flow:** Can view venues and search without logging in.
- [ ] **Customer flow:** Can view profile and see upcoming bookings.
- [ ] **Venue manager flow:** Can view own venues, bookings, and create new ones.
- [ ] **Register/login/logout:** Forms work, errors show properly, and sessions persist.
- [ ] **Venue browsing/search:** Search filters correctly update the venue list.
- [ ] **Venue details:** Shows images, descriptions, price, and amenities correctly.
- [ ] **Booking flow:** Date picker works and prevents double bookings.
- [ ] **Venue management flow:** Creating, editing, and deleting venues update the list instantly.
- [ ] **Responsive layout:** The site looks good on mobile phones and desktop monitors.

## Deployment

This project is built with Vite and can be easily deployed on platforms like Netlify or Vercel.
Simply link your GitHub repository and set the build command and output directory:

- **Build command:** `npm run build`
- **Output directory:** `dist`
