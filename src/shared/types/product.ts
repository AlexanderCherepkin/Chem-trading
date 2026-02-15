export interface Product {
  id: string;
  created_at?: string;
  name: string;
  description: string;
  category: string;
  image_url: string;

  // i18n fields
  name_en?: string;
  description_en?: string;
  category_en?: string;
  specs?: Record<string, string>;
  specs_en?: Record<string, string>;
}
