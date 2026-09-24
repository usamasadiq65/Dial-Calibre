# Wishlist Backend Implementation Plan (Medusa v2 Hybrid Model)

## Executive Summary
This document outlines the architectural plan for transitioning the current client-side (`localStorage`) Wishlist implementation into a **Hybrid Wishlist System** using a custom Medusa v2 Backend Module. This architecture ensures instant responsiveness for guest visitors while providing cross-device database synchronization for registered customer accounts.

---

## 1. Architectural Strategy: The Hybrid Model

```
+-------------------------------------------------------------------+
|                        VISITOR TYPE                               |
+---------------------------------+---------------------------------+
| GUEST VISITOR (Not Logged In)   | REGISTERED CUSTOMER (Logged In) |
+---------------------------------+---------------------------------+
| - Stores items in localStorage  | - Stores items in PostgreSQL    |
| - Instant zero-latency saves    | - Synchronized across devices   |
| - Key: "dc_wishlist"            | - Endpoint: /store/wishlists    |
+---------------------------------+---------------------------------+
                                  |
                                  v
                  +-------------------------------+
                  | LOGIN / REGISTER MERGE STEP   |
                  | Syncs localStorage wishlist   |
                  | into backend customer DB row  |
                  +-------------------------------+
```

---

## 2. Backend Architecture (Medusa v2 Custom Module)

### A. Data Schema (`Wishlist` & `WishlistItem` Entities)
Created Medusa v2 Custom Module at `src/modules/wishlist`:

- **`Wishlist` Entity**:
  - `id`: string (Primary Key)
  - `customer_id`: string (Foreign Key to `Customer`)
  - `created_at` / `updated_at`: timestamp

- **`WishlistItem` Entity**:
  - `id`: string (Primary Key)
  - `wishlist_id`: string (Foreign Key to `Wishlist`)
  - `product_id`: string (Foreign Key to `Product`)
  - `variant_id`: string (Optional)
  - `created_at`: timestamp

### B. Custom API Routes (`/store/wishlists`)

1. **`GET /store/wishlists/me`**:
   - Authentication: Required (`authenticate("customer")`)
   - Action: Retrieves the current customer's saved wishlist items.

2. **`POST /store/wishlists/me/items`**:
   - Body: `{ product_id: string, variant_id?: string }`
   - Action: Adds a product reference to the customer's database wishlist.

3. **`DELETE /store/wishlists/me/items/:id`**:
   - Action: Removes a product item from the database wishlist.

4. **`POST /store/wishlists/me/sync`**:
   - Body: `{ items: WishlistItemInput[] }` (from `localStorage`)
   - Action: Merges local guest items into the database upon login.

---

## 3. Storefront Integration Flow

### A. Automatic Login Synchronization
When a customer logs in (`POST /auth/user/emailpass` or account page):
1. Extract items currently stored in `localStorage`.
2. Dispatch a `POST /store/wishlists/me/sync` request with local item IDs.
3. Replace local state with the unified backend database list.

### B. Client Utility Enhancement (`src/lib/util/wishlist.ts`)
Upgraded helper functions (`getWishlist`, `toggleWishlistItem`) to:
- Dispatch background API calls (`POST/DELETE /store/wishlists/me/items`) when authenticated.
- Maintain instant zero-latency `localStorage` state for guest visitors.

---

## 4. Implementation Checklist

- [x] **Phase 1: Medusa v2 Module Creation**
  - Created `src/modules/wishlist/models/wishlist.ts`
  - Created `src/modules/wishlist/service.ts` & `src/modules/wishlist/index.ts`
  - Registered module in `medusa-config.ts`
- [x] **Phase 2: API Endpoints**
  - Created `/store/wishlists/me` GET route
  - Created `/store/wishlists/me/items` POST & DELETE routes
  - Created `/store/wishlists/me/sync` POST route
- [x] **Phase 3: Storefront Hydration & Sync**
  - Created `src/lib/data/wishlist.ts` storefront SDK fetchers
  - Integrated background sync in `src/lib/util/wishlist.ts`
