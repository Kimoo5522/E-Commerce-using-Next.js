# Wix API V3 Migration - TODO List

## Summary

Fix CATALOG_V3_CALLING_CATALOG_V1_API error by migrating from V1 to V3 endpoints.

## Tasks

### 1. Update app/lib/wixClientServer.ts

- [x] Change import to use productsV3 from `@wix/stores`
- [x] Keep collections for backward compatibility

### 2. Update app/context/wixContext.tsx

- [x] Change import to use productsV3 from `@wix/stores`
- [x] Keep collections for backward compatibility

### 3. Update app/components/ProductList.tsx

- [x] Remove collectionIds filtering (not supported in V3 API)
- [x] Use simple product queries with V3 API
- [x] Add ESLint disable comments for type casting

### 4. Update app/list/page.tsx

- [x] Remove collection queries that fail on V3
- [x] Pass category slug directly to ProductList

### 5. Update app/components/Categories.tsx

- [x] Replace collections API calls with hardcoded categories
- [x] Add fallback data structure

### 6. Build Verification

- [x] Build completes successfully without errors
- [x] No more CATALOG_V3_CALLING_CATALOG_V1_API errors

## Notes

- V3 API doesn't support `collectionIds` filtering in queryProducts
- Collections API is still V1 only and doesn't work with V3 sites
- ProductsV3 module works correctly for product queries
- Collections need to be fetched differently or hardcoded for V3 sites
