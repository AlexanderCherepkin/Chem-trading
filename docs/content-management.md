# Content Management Guide

Since "Chem Trading" uses a static architecture for high performance and security, content is managed directly through structured JSON files. This guide explains how to update text, products, and contact details.

## 📂 File Structure

All text content is located in: `src/locales/`

- `en.json`: English content (Source of Truth)
- `ru.json`: Russian content

## 📝 How to Edit Text

1. Open `src/locales/en.json`.
2. Find the section you want to edit (e.g., `"hero"`, `"about"`).
3. Change the value of the key (the text on the right side).

**Example:**
To change the main title:

```json
"hero": {
  "title": "New Title Here",
  ...
}
```

> [!WARNING]
> Do NOT change the keys (e.g., `"title"`, `"subtitle"`). Only change the values.

## 📦 Managing Products

Products are defined in the `"products"` section of the JSON file.

### Adding a New Product Category

Add a new key under `"products"`:

```json
"products": {
  "new_category": {
    "title": "New Category Name",
    "items": {
      "item1": "Item Name",
      "item1_desc": "Item Description"
    }
  }
}
```

_Note: You will also need to update the code in `Products.tsx` to render this new category if it's a completely new section._

### Editing Existing Products

Simply find the product description and update the text.

```json
"diesel": "Euro-5 Diesel",
"diesel_desc": "Updated description for diesel fuel."
```

## 🌍 Adding a New Language

1. Create a new file in `src/locales/` (e.g., `zh.json` for Chinese).
2. Copy the content from `en.json` to the new file.
3. Translate all values.
4. Open `src/i18n.ts` (or `main.tsx` where i18n is init) and add the new language to the resource list.

## 🚀 Deploying Changes

Once you save the files and push to the repository:

1. The site will automatically rebuild.
2. Changes will be live in 1-2 minutes.
