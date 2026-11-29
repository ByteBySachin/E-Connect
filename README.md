# MarketConnect — Online Classifieds Portal for Buying and Selling

> **Tagline:** *"Discover. Compare. Connect."*

**MarketConnect** is a modern classifieds marketplace platform built with React.js, Vite, and Tailwind CSS. It is specifically engineered to allow users to seamlessly act as **both buyers and sellers** through a single unified account.

The platform's standout differentiator is its **Side-by-Side Product Comparison Matrix**, enabling buyers to contrast 2 to 4 classified advertisements with lowest-price highlights, specification differences, and seller transparency.

---

## 📸 Key Features

### 1. Dual Buyer & Seller Experience
- Registered users can browse listings and send enquiries as buyers, while simultaneously listing products and managing inquiries as sellers—all from a single profile without switching accounts.

### 2. Side-by-Side Product Comparison Matrix
- **Compare 2 to 4 products** concurrently.
- **Lowest Price Highlight:** Automatically identifies and highlights the best price with a badge.
- **Highlight Differences Toggle:** Instantly illuminates contrasting technical specifications across compared items.
- **Horizontally Scrollable:** Mobile and tablet optimized responsive comparison table with sticky feature columns.
- **Persistent Selection:** Comparison state is maintained across page refreshes via `localStorage`.

### 3. Dynamic Category Specifications
- Form fields dynamically adapt according to the selected category:
  - **Mobiles:** Brand, Model, RAM, Internal Storage, Battery Health, Color, Display Size.
  - **Electronics:** Brand, Model, Processor, RAM, Storage, Warranty Status.
  - **Vehicles:** Make, Model, Manufacturing Year, Mileage/Kilometers, Fuel Type, Transmission.
  - **Furniture:** Material, Dimensions, Color/Finish, Age, Assembly Required.
  - **Fashion:** Brand, Size, Material, Department, Authenticity.
  - **Real Estate:** Property Type, Bedrooms, Bathrooms, Total Area, Furnishing, Parking.
  - **Books:** Author, Edition, Binding, Language, Year.
  - **Services:** Category, Experience, Availability, Licensing.

### 4. Direct Buyer-Seller Enquiries
- Send direct enquiries on any classified ad without middleman transaction fees.
- Dedicated **Enquiry Management** screen with "Received Enquiries" (seller view) and "Sent Enquiries" (buyer view) tabs.
- Interactive response modal allows sellers to reply directly to prospective buyers.

### 5. Discovery & Advanced Filtering
- Search keyword matching on title, description, category, and location.
- Category filters with real-time listing counts.
- Min & Max price range filter with quick price pills.
- Multi-select product condition filter (*Brand New*, *Like New*, *Used - Excellent*, etc.).
- Location selector.
- Date posted filter (*Past 24h*, *Past 7d*, *Past 30d*).
- Sorting options (*Newest First*, *Price: Low to High*, *Price: High to Low*, *Most Popular*).
- Active filter chips with one-click dismiss and "Reset All".
- Grid & List view layout toggles.

### 6. User & Admin Dashboards
- **User Dashboard:** High-level KPI cards (Total Ads, Active Ads, Sold/Closed, Enquiries), Recent Ads list, Recent Enquiries list.
- **My Listings:** Tabbed interface (*All*, *Active*, *Sold*), status toggling (Active ⇄ Sold), in-place editing, and deletion with confirmation dialogs.
- **Admin Control Center:** Supervisor moderation panel covering user directory, advertisement moderation, category/spec models inspection, and safety report resolution.
- **Reviewer Quick Switcher:** Built-in demo role switcher in the top navigation bar to toggle between Buyer/Seller (`Sachin Verma`) and Admin (`Supervisor`) in one click.

---

## 🛠️ Technology Stack

- **Framework:** React.js 18 (Functional Components, Hooks)
- **Bundler & Dev Server:** Vite 5
- **Styling:** Tailwind CSS 3 with custom brand tokens:
  - Primary: `#2563EB` (Blue)
  - Secondary: `#0F172A` (Dark Navy)
  - Background: `#F8FAFC`
  - Text: `#1E293B`
- **Routing:** React Router DOM 6
- **Icons:** Lucide React
- **Notifications:** React Hot Toast
- **HTTP Client:** Axios (structured for future Node.js + Express.js + MongoDB backend)
- **Global State:** React Context API (`AuthContext`, `ListingContext`, `ComparisonContext`)

---

## 📂 Project Architecture

```
E-Connect/
├── package.json               # Root scripts
├── README.md                  # Complete platform documentation
└── client/
    ├── package.json
    ├── vite.config.js         # Vite configuration with chunk splitting
    ├── tailwind.config.js     # Custom design system tokens
    ├── postcss.config.js
    ├── index.html
    └── src/
        ├── assets/
        ├── components/
        │   ├── common/
        │   │   ├── AdminRoute.jsx        # Protected admin route guard
        │   │   ├── ConfirmDialog.jsx     # Reusable action confirmation dialog
        │   │   ├── EmptyState.jsx        # Standardized empty results display
        │   │   ├── LoadingSpinner.jsx    # Async loading indicator
        │   │   ├── Modal.jsx             # Accessible backdrop-blurred modal
        │   │   ├── Pagination.jsx        # Reusable pagination bar
        │   │   ├── ProtectedRoute.jsx    # User authentication route guard
        │   │   └── SearchBar.jsx         # Hero & compact multi-input search
        │   ├── layout/
        │   │   ├── DashboardLayout.jsx   # User dashboard sidebar & shell
        │   │   ├── Footer.jsx            # Multi-column classifieds footer
        │   │   └── Navbar.jsx            # Sticky navbar with counter badge & role pill
        │   ├── listings/
        │   │   ├── CategoryCard.jsx      # Visual category showcase card
        │   │   ├── FilterSidebar.jsx     # Comprehensive discovery filters
        │   │   ├── ListingForm.jsx       # Dynamic spec listing creation & edit
        │   │   ├── PriceRangeFilter.jsx  # Min/Max range with quick presets
        │   │   ├── ProductCard.jsx       # Grid & list view product card
        │   │   ├── ProductGallery.jsx    # Photo carousel & lightbox zoom
        │   │   └── SellerCard.jsx        # Verified seller metrics & phone reveal
        │   └── comparison/
        │       └── ComparisonTable.jsx   # Horizontally scrollable comparison table
        ├── context/
        │   ├── AuthContext.jsx           # User state & demo role switching
        │   ├── ComparisonContext.jsx     # Side-by-side comparison state (max 4)
        │   └── ListingContext.jsx        # Favorites & global listings state
        ├── data/
        │   └── mockData.js               # 22+ realistic multi-category sample ads
        ├── pages/
        │   ├── Home.jsx                  # Hero, categories, featured, how it works
        │   ├── ExploreListings.jsx       # Discovery, filters, sorting, grid/list
        │   ├── ListingDetails.jsx        # Image gallery, specs, seller card, enquiry
        │   ├── CompareProducts.jsx       # Side-by-side comparison page
        │   ├── CreateListing.jsx         # Ad creation with dynamic specifications
        │   ├── Dashboard.jsx             # User overview metrics & recent activity
        │   ├── MyListings.jsx            # Manage listings, toggle status, edit/delete
        │   ├── Enquiries.jsx             # Received & sent buyer-seller messaging
        │   ├── Favorites.jsx             # Saved bookmarked listings
        │   ├── Profile.jsx               # User profile info & active listings
        │   ├── Login.jsx                 # Login with 1-click test credentials
        │   ├── Register.jsx              # Account registration
        │   ├── ForgotPassword.jsx        # Password reset request
        │   └── admin/
        │       └── AdminDashboard.jsx    # Users, listings, categories, reports
        ├── services/
        │   ├── api.js                    # Axios instance with JWT interceptor
        │   ├── authService.js            # Auth API client with mock fallback
        │   ├── listingService.js         # Listings CRUD client with mock fallback
        │   └── enquiryService.js         # Enquiries client with mock fallback
        ├── utils/
        │   └── formatters.js             # Currency, relative time, badges
        ├── App.jsx                       # Application router & toast setup
        ├── main.jsx                      # App root mount
        └── index.css                     # Tailwind base & custom scrollbars
```

---

## 🚀 Getting Started

### Prerequisites
- **Node.js**: v18.x or higher (tested on Node v22.x)
- **npm**: v9.x or higher

### Installation & Launch

1. **Clone or navigate to the workspace directory:**
   ```bash
   cd E-Connect
   ```

2. **Navigate into `client` and start the Vite development server:**
   ```bash
   cd client
   npm run dev
   ```
   Or from the root directory:
   ```bash
   npm run dev
   ```

3. Open your browser and visit:
   ```
   http://localhost:5173
   ```

### Building for Production
To generate an optimized production bundle:
```bash
cd client
npm run build
```
To preview the production build locally:
```bash
npm run preview
```

---

## 🔑 Demo Credentials

For quick evaluation, pre-configured accounts can be accessed using the 1-click buttons on the Login page or using the "Current View" switcher in the top banner:

| Role | Email | Password | Scope |
| :--- | :--- | :--- | :--- |
| **Buyer & Seller User** | `user@marketconnect.com` | `password123` | Create ads, edit listings, send/receive enquiries, bookmark favorites, compare items |
| **Admin Supervisor** | `admin@marketconnect.com` | `adminpass123` | Platform oversight, user management, advertisement moderation, safety reports |

---

## 🔌 Future MERN Stack Integration Blueprint

The frontend is architected for connection to a Node.js + Express.js + MongoDB backend:

1. **Axios Centralized Client (`src/services/api.js`):**
   - Configured with `VITE_API_URL` environment variable support.
   - Automatically attaches JWT Bearer token via request interceptors.

2. **Service Layer Separation (`src/services/`):**
   - `authService.js`, `listingService.js`, and `enquiryService.js` feature real API calls that switch when `VITE_USE_REAL_BACKEND=true`.
   - When the backend is offline or during frontend-only review, the service layer transparently falls back to `localStorage` without modifying components.

3. **Backend Route Specifications:**
   - `POST /api/auth/login`, `POST /api/auth/register`, `GET /api/auth/me`
   - `GET /api/listings`, `GET /api/listings/:id`, `POST /api/listings`, `PUT /api/listings/:id`, `DELETE /api/listings/:id`
   - `GET /api/enquiries`, `POST /api/enquiries`, `PUT /api/enquiries/:id/respond`
