export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'gestion' | 'contable' | 'resto' | 'punto_venta';
}

export interface CartItem extends Product {
  quantity: number;
}

export interface NavLink {
  label: string;
  href: string;
}