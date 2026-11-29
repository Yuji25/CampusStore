# CampusStore

A mobile campus-essentials browsing app built with **Expo**, **React Native**, **TypeScript**, and **Expo Router** across 5 progressive milestones.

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

## Screenshots

### 1. Home screen with search & category grid
<img src="docs/home.jpeg" alt="home-screen" width="40%">

### 2. Category detail screen with 2-column FlatList & ADD alert
<img src="docs/category.jpeg" alt="home-screen" width="40%">
