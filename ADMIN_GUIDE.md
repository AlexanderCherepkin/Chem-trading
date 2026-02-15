# Chem Trading - Admin Panel Guide

## 1. Accessing the Admin Panel

1. Navigate to `https://chem-trading.com/admin/login` (or `/admin/login` locally).
2. Enter your credentials.
   - If you forgot your password, please contact the system administrator directly, as there is no automated reset for security reasons.

## 2. Dashboard Overview

Once logged in, you will see the **Dashboard**.

- **Stats**: Quick view of total products, news items, and pending requests.
- **Recent Activity**: Log of latest changes.

## 3. Managing Products

Go to the **Products** tab in the sidebar.

### Adding a Product

1. Click the **"Add Product"** button (top right).
2. Fill in the fields:
   - **Name (EN/RU)**: The product name in both languages.
   - **CAS Number**: Unique chemical identifier (e.g., `50-00-0`).
   - **Category**: Select from the list (Industrial, Food, Pharma, etc.).
   - **Description**: Brief summary.
   - **Specifications**: Key technical details.
3. Click "Save".

### Editing/Deleting

- Click the **Edit** (pencil) icon next to a product to modify it.
- Click the **Delete** (trash) icon to remove it. _Warning: This cannot be undone._

## 4. Managing News

Go to the **News** tab.

### Posting News

1. Click **"Add News"**.
2. **Title**: Enter the headline.
3. **Content**: Write the full article text.
4. **Image**: Upload an image or provide a URL (recommended aspect ratio 16:9).
5. **Publish Date**: Defaults to today, but can be backdated.

## 5. Viewing Requests

The **Requests** tab shows inquiries from the "Contact Us" form.

- **Status**: You can mark requests as "New", "In Progress", or "Completed".
- **Details**: Click to see the full message and contact info.

## 6. Updating Contact & Office Info

Currently, Office locations and addresses are managed in the code (`Geography.tsx`).
To update emails or phone numbers visible on the site, check the **Settings** tab if available, or contact the developer to update the global constants.

> [!IMPORTANT]
> Always verify that Office Addresses and Email contacts are correct after any major content update.
