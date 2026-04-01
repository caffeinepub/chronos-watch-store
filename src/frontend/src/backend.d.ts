import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface Product {
    id: bigint;
    name: string;
    description: string;
    stock: bigint;
    category: WatchCategory;
    price: number;
}
export interface OrderItem {
    productId: bigint;
    quantity: bigint;
}
export enum OrderStatus {
    shipped = "shipped",
    cancelled = "cancelled",
    pending = "pending",
    delivered = "delivered",
    processing = "processing"
}
export enum WatchCategory {
    limitedEdition = "limitedEdition",
    classic = "classic",
    sport = "sport",
    luxury = "luxury"
}
export interface backendInterface {
    checkOrderStatus(orderId: bigint): Promise<OrderStatus>;
    getAllProducts(): Promise<Array<Product>>;
    getProductsByCategory(category: WatchCategory): Promise<Array<Product>>;
    placeOrder(customerName: string, email: string, address: string, items: Array<OrderItem>): Promise<bigint>;
}
