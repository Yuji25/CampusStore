# CampusStore

A mobile campus-essentials browsing app built with **Expo**, **React Native**, **TypeScript**, **Expo Router**, and **Supabase** across progressive milestones.

Students can browse everyday campus essentials across categories such as Stationery, Hostel Snacks, Bottles & Flasks, Study Gear, Room Essentials, and Coffee & Tea.

---

## Navigation Flow

```text
Root Stack (_layout.tsx)
├── (tabs)/_layout.tsx (Bottom Tab Navigator)
│   ├── index.tsx        → Home Screen (Header, Controlled Search Preview, Category Grid)
│   └── explore.tsx      → Explore Tab (Placeholder)
└── category/[id].tsx    → Dynamic Category Detail Screen
                           ├── Valid category with products → 2-column FlatList of ProductCards
                           ├── Valid category with 0 items  → ListEmptyComponent ("No products yet")
                           └── Invalid category ID          → "Category not found" + Back to Home
```

---

## Folder Tree

```text
CampusStore/
├── app.json
├── package.json
├── tsconfig.json
├── README.md
├── database/
│   ├── schema.sql               # PostgreSQL tables, constraints & RLS setup (A6)
│   ├── seed.sql                 # Original 6 categories & 18 products seed (A7)
│   ├── queries.sql              # SQL filtering, JOIN, aggregate & UPDATE queries (A7)
│   └── permissions.sql          # Read-only grants, RLS policies & checks (A8)
└── src/
    ├── app/
    │   ├── _layout.tsx          # Root Stack navigator
    │   ├── (tabs)/
    │   │   ├── _layout.tsx      # Bottom Tabs (Home & Explore with Ionicons)
    │   │   ├── index.tsx        # Home screen (Header, Search, Category Grid)
    │   │   └── explore.tsx      # Explore tab
    │   └── category/
    │       └── [id].tsx         # Dynamic category detail (FlatList + empty/invalid states)
    ├── components/
    │   ├── CategoryCard.tsx     # Reusable category tile
    │   └── ProductCard.tsx      # Reusable product card with ADD alert
    └── data/
        ├── categories.ts        # Category type + campus categories array
        └── products.ts          # Product type + campus products array
```

---

## TypeScript Models

### `Category` (`src/data/categories.ts`)
```ts
export type Category = {
  id: string;
  name: string;
  image: string;
};
```

### `Product` (`src/data/products.ts`)
```ts
export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};
```

---

## Milestone Summary

- **Assignment 1 (`assignment-1`)**: Static Home shell (`SafeAreaView`, Flexbox header, uncontrolled `TextInput`, `ScrollView`, `StyleSheet.create`).
- **Assignment 2 (`assignment-2`)**: Controlled search (`useState`), conditional Clear & `"Searching for: ..."` preview, `categories.ts`, reusable `CategoryCard`, 2-column `flexWrap` grid.
- **Assignment 3 (`assignment-3`)**: Expo Router Root `Stack` + `(tabs)`, dynamic `category/[id].tsx` route, `useRouter`, `useLocalSearchParams`, `find`, optional chaining & nullish fallback, bottom tab icons.
- **Assignment 4 (`assignment-4`)**: `products.ts` typed catalog, `products.filter(...)` by `categoryId`, reusable `ProductCard`, product-specific `ADD` placeholder alert.
- **Assignment 5 (`assignment-5`)**: 2-column `FlatList` (`renderItem`, `keyExtractor`, `numColumns={2}`, `columnWrapperStyle`, `ListHeaderComponent`, `ListEmptyComponent`), distinct invalid-category state, and final documentation.
- **Assignment 6 (`assignment-6`)**: Supabase PostgreSQL relational schema (`public.category` and `public.products`), primary/foreign keys, `CHECK`/`NOT NULL`/`UNIQUE` constraints, and RLS enabled on both tables (`database/schema.sql`).
- **Assignment 7 (`assignment-7`)**: Seeded 6 original campus categories and 18 products (counts: `4, 3, 3, 3, 3, 2` with odd-count categories for grid testing) using dynamic category ID lookups (`database/seed.sql`), plus SQL filter/search/JOIN/aggregate/targeted-UPDATE exercises (`database/queries.sql`).
- **Assignment 8 (`assignment-8`)**: Configured read-only Data API access (`SELECT` grants only for `anon` and `authenticated`, RLS policies for public categories and available products in `database/permissions.sql`) and verified read/denied-write behavior in Postman using the publishable key.

---

## Database Schema & Relationship (Week 3)

CampusStore uses a **one-to-many (1:N)** relational model in Supabase PostgreSQL (`public` schema):

- **One `category` → Many `products`**: Each row in `public.category` represents a campus category (`id`, `name`, `image`, `created_at`), and each row in `public.products` references its parent via `category_id` (`REFERENCES public.category(id)`).
- **Referential integrity**: `ON UPDATE CASCADE` keeps references consistent if a category ID changes, and `ON DELETE RESTRICT` prevents deleting a category that still has products.
- **Data validation**: `price >= 0` and `stock >= 0` (`CHECK` constraints), unique non-null category `name`, required `NOT NULL` fields, and `GENERATED BY DEFAULT AS IDENTITY` primary keys.
- **Security baseline**: Row Level Security (RLS) is enabled on both `public.category` and `public.products` with no broad client write policies.

### Security Model (3 Layers)
1. **Table exposure (Data API)**: Controls which tables are reachable over HTTPS (`/rest/v1/category`, `/rest/v1/products`).
2. **Operation privileges (`GRANT` / `REVOKE`)**: Both `anon` and `authenticated` have `SELECT` only; `INSERT`, `UPDATE`, and `DELETE` are revoked.
3. **Row Level Security (`RLS` policies)**: Categories are publicly readable (`USING (true)`), while products expose only rows where `is_available = true`.

The client app and Postman tests use only the **publishable key** (`EXPO_PUBLIC_SUPABASE_KEY`). The database password and `sb_secret_...` / `service_role` keys stay strictly private and are never committed or shipped in the mobile app.

---

## Test Scenarios

1. **Home Screen & Search Preview**: Type in the Home search bar → `"Searching for: <query>"` and the **Clear** button appear; tapping **Clear** resets the input and hides both.
2. **Category Navigation**: Tap any of the 6 category cards on Home → navigates to `/category/[id]` with the category's name in the header and only products matching `product.categoryId === id`.
3. **Two-Column Product Grid & ADD Alert**: Products render 2 per row in `FlatList`. Tapping **ADD** opens an alert with that specific product's name and `₹` price.
4. **Empty Category State**: Temporarily filter `categoryProducts` to `[]` (or add a category with 0 products) → `ListEmptyComponent` renders `"No products in <Category> yet"` while keeping the category header intact.
5. **Invalid Category State**: Navigating to an unknown route like `/category/999` renders `"Category not found"` with a **Back to Home** button.
6. **Tab & Back Navigation**: Back button returns from category detail to Home; switching between **Home** and **Explore** tabs works smoothly.

---

## Running Locally

```powershell
npm install
npx expo start
```

Scan the QR code with **Expo Go** on your phone.

---

## Evidence & Screenshots

All milestone screenshots are stored in `docs/` and indexed below:

| Assignment | Evidence 1 | Evidence 2 |
|---|---|---|
| A5 — Local Catalogue UI | [Home screen & category grid](docs/home.jpeg) | [Category detail & ADD alert](docs/category.jpeg) |
| A6 — Schema & RLS | [Tables created (`category` & `products`)](docs/A6-1.png) | [Negative price rejected by `CHECK`](docs/A6-2.png) |
| A7 — Seed & Queries | [Total products count](docs/A7-1.png) | [Targeted `UPDATE` on Pastel Highlighters](docs/A7-2.png) |
| A8 — Data API & Security | [Postman `GET` filtered by `category_id=2`](docs/A8-1.png) | [Postman denied `PATCH` (`401`)](docs/A8-2.png) |
