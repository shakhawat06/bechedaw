export const PRODUCT_CATEGORIES = [
  "Electronics",
  "Fashion",
  "Home & Living",
  "Beauty & Health",
  "Sports & Outdoors",
  "Groceries",
  "Books & Stationery",
  "Gadgets",
] as const

export type ProductCategory = (typeof PRODUCT_CATEGORIES)[number]

export const SHIPPING_TYPES = [
  "Standard Delivery",
  "Express Delivery",
  "Pickup Point",
] as const

export type ShippingType = (typeof SHIPPING_TYPES)[number]

export const APPROVAL_STATUSES = ["pending", "approved", "rejected"] as const

export type ApprovalStatus = (typeof APPROVAL_STATUSES)[number]

export type ProductDocument = {
  _id: string
  title: string
  category: ProductCategory | string
  brand?: string
  description: string
  image: string
  price: number
  originalPrice?: number | null
  stock: number
  shippingType: ShippingType | string
  location: string
  sellerName: string
  sellerEmail: string
  approvalStatus: ApprovalStatus
  isAvailable: boolean
  ratingAvg?: number
  reviewCount?: number
  createdAt: string | Date
}
