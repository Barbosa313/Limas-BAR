import { type Product, type InsertProduct, type Table, type InsertTable, type Order, type InsertOrder, type OrderItem, type InsertOrderItem, type OrderWithItems } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Products
  getProducts(): Promise<Product[]>;
  getProduct(id: string): Promise<Product | undefined>;
  createProduct(product: InsertProduct): Promise<Product>;
  updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined>;
  deleteProduct(id: string): Promise<boolean>;

  // Tables
  getTables(): Promise<Table[]>;
  getTable(id: string): Promise<Table | undefined>;
  createTable(table: InsertTable): Promise<Table>;
  updateTable(id: string, table: Partial<InsertTable>): Promise<Table | undefined>;

  // Orders
  getOrders(): Promise<OrderWithItems[]>;
  getOrder(id: string): Promise<OrderWithItems | undefined>;
  createOrder(order: InsertOrder): Promise<Order>;
  updateOrder(id: string, order: Partial<InsertOrder>): Promise<Order | undefined>;
  
  // Order Items
  getOrderItems(orderId: string): Promise<(OrderItem & { product: Product })[]>;
  addOrderItem(item: InsertOrderItem): Promise<OrderItem>;
  updateOrderItem(id: string, item: Partial<InsertOrderItem>): Promise<OrderItem | undefined>;
  removeOrderItem(id: string): Promise<boolean>;

  // Analytics
  getDailySales(date?: string): Promise<{ total: number; orders: number; averageTicket: number; customers: number }>;
  getTopProducts(limit?: number): Promise<Array<Product & { salesCount: number; salesTotal: number }>>;
}

export class MemStorage implements IStorage {
  private products: Map<string, Product>;
  private tables: Map<string, Table>;
  private orders: Map<string, Order>;
  private orderItems: Map<string, OrderItem>;

  constructor() {
    this.products = new Map();
    this.tables = new Map();
    this.orders = new Map();
    this.orderItems = new Map();
    
    // Initialize with sample data
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Sample products
    const sampleProducts: Product[] = [
      { id: "1", name: "Cerveja Pilsen", description: "Long Neck 355ml", price: "8.50", category: "Bebidas", stock: 48, active: true, icon: "beer" },
      { id: "2", name: "Caipirinha", description: "Dose Tradicional", price: "12.00", category: "Bebidas", stock: null, active: true, icon: "wine-glass" },
      { id: "3", name: "Whisky Sour", description: "Premium", price: "18.00", category: "Bebidas", stock: null, active: true, icon: "cocktail" },
      { id: "4", name: "Espresso", description: "Café Premium", price: "4.50", category: "Bebidas", stock: null, active: true, icon: "coffee" },
      { id: "5", name: "Água Mineral", description: "500ml", price: "3.00", category: "Bebidas", stock: 30, active: true, icon: "glass-water" },
      { id: "6", name: "Vinho Tinto", description: "Taça 150ml", price: "15.00", category: "Bebidas", stock: null, active: true, icon: "wine-bottle" },
    ];

    sampleProducts.forEach(product => this.products.set(product.id, product));

    // Sample tables
    const sampleTables: Table[] = [
      { id: "1", number: 1, status: "available", currentOrderId: null },
      { id: "2", number: 2, status: "occupied", currentOrderId: "order-1" },
      { id: "3", number: 3, status: "available", currentOrderId: null },
      { id: "4", number: 4, status: "reserved", currentOrderId: null },
      { id: "5", number: 5, status: "occupied", currentOrderId: "order-2" },
      { id: "6", number: 6, status: "available", currentOrderId: null },
    ];

    sampleTables.forEach(table => this.tables.set(table.id, table));

    // Sample orders
    const now = new Date();
    const sampleOrders: Order[] = [
      {
        id: "order-1",
        tableId: "2",
        status: "pending",
        subtotal: "67.80",
        serviceCharge: "6.78",
        total: "74.58",
        paymentMethod: null,
        createdAt: new Date(now.getTime() - 3600000), // 1 hour ago
        paidAt: null,
      },
      {
        id: "order-2",
        tableId: "5",
        status: "pending",
        subtotal: "29.00",
        serviceCharge: "2.90",
        total: "31.90",
        paymentMethod: null,
        createdAt: new Date(now.getTime() - 1800000), // 30 minutes ago
        paidAt: null,
      },
    ];

    sampleOrders.forEach(order => this.orders.set(order.id, order));

    // Sample order items
    const sampleOrderItems: OrderItem[] = [
      { id: "item-1", orderId: "order-1", productId: "1", quantity: 3, unitPrice: "8.50", totalPrice: "25.50" },
      { id: "item-2", orderId: "order-1", productId: "2", quantity: 2, unitPrice: "12.00", totalPrice: "24.00" },
      { id: "item-3", orderId: "order-1", productId: "6", quantity: 1, unitPrice: "15.00", totalPrice: "15.00" },
      { id: "item-4", orderId: "order-2", productId: "1", quantity: 2, unitPrice: "8.50", totalPrice: "17.00" },
      { id: "item-5", orderId: "order-2", productId: "2", quantity: 1, unitPrice: "12.00", totalPrice: "12.00" },
    ];

    sampleOrderItems.forEach(item => this.orderItems.set(item.id, item));
  }

  // Products
  async getProducts(): Promise<Product[]> {
    return Array.from(this.products.values()).filter(p => p.active);
  }

  async getProduct(id: string): Promise<Product | undefined> {
    return this.products.get(id);
  }

  async createProduct(product: InsertProduct): Promise<Product> {
    const id = randomUUID();
    const newProduct: Product = { ...product, id };
    this.products.set(id, newProduct);
    return newProduct;
  }

  async updateProduct(id: string, product: Partial<InsertProduct>): Promise<Product | undefined> {
    const existing = this.products.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...product };
    this.products.set(id, updated);
    return updated;
  }

  async deleteProduct(id: string): Promise<boolean> {
    const product = this.products.get(id);
    if (!product) return false;
    
    // Soft delete by setting active to false
    product.active = false;
    this.products.set(id, product);
    return true;
  }

  // Tables
  async getTables(): Promise<Table[]> {
    return Array.from(this.tables.values()).sort((a, b) => a.number - b.number);
  }

  async getTable(id: string): Promise<Table | undefined> {
    return this.tables.get(id);
  }

  async createTable(table: InsertTable): Promise<Table> {
    const id = randomUUID();
    const newTable: Table = { ...table, id };
    this.tables.set(id, newTable);
    return newTable;
  }

  async updateTable(id: string, table: Partial<InsertTable>): Promise<Table | undefined> {
    const existing = this.tables.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...table };
    this.tables.set(id, updated);
    return updated;
  }

  // Orders
  async getOrders(): Promise<OrderWithItems[]> {
    const ordersArray = Array.from(this.orders.values());
    const result: OrderWithItems[] = [];

    for (const order of ordersArray) {
      const items = await this.getOrderItems(order.id);
      const table = order.tableId ? await this.getTable(order.tableId) : undefined;
      result.push({ ...order, items, table });
    }

    return result.sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async getOrder(id: string): Promise<OrderWithItems | undefined> {
    const order = this.orders.get(id);
    if (!order) return undefined;

    const items = await this.getOrderItems(order.id);
    const table = order.tableId ? await this.getTable(order.tableId) : undefined;
    return { ...order, items, table };
  }

  async createOrder(order: InsertOrder): Promise<Order> {
    const id = randomUUID();
    const now = new Date();
    const newOrder: Order = { ...order, id, createdAt: now, paidAt: null };
    this.orders.set(id, newOrder);
    return newOrder;
  }

  async updateOrder(id: string, order: Partial<InsertOrder>): Promise<Order | undefined> {
    const existing = this.orders.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...order };
    if (order.status === "paid" && !updated.paidAt) {
      updated.paidAt = new Date();
    }
    this.orders.set(id, updated);
    return updated;
  }

  // Order Items
  async getOrderItems(orderId: string): Promise<(OrderItem & { product: Product })[]> {
    const items = Array.from(this.orderItems.values()).filter(item => item.orderId === orderId);
    const result: (OrderItem & { product: Product })[] = [];

    for (const item of items) {
      const product = await this.getProduct(item.productId);
      if (product) {
        result.push({ ...item, product });
      }
    }

    return result;
  }

  async addOrderItem(item: InsertOrderItem): Promise<OrderItem> {
    const id = randomUUID();
    const newItem: OrderItem = { ...item, id };
    this.orderItems.set(id, newItem);
    return newItem;
  }

  async updateOrderItem(id: string, item: Partial<InsertOrderItem>): Promise<OrderItem | undefined> {
    const existing = this.orderItems.get(id);
    if (!existing) return undefined;
    
    const updated = { ...existing, ...item };
    this.orderItems.set(id, updated);
    return updated;
  }

  async removeOrderItem(id: string): Promise<boolean> {
    return this.orderItems.delete(id);
  }

  // Analytics
  async getDailySales(date?: string): Promise<{ total: number; orders: number; averageTicket: number; customers: number }> {
    const today = date ? new Date(date) : new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    const todayOrders = Array.from(this.orders.values()).filter(order => {
      if (!order.paidAt) return false;
      const orderDate = new Date(order.paidAt);
      return orderDate >= today && orderDate < tomorrow;
    });

    const total = todayOrders.reduce((sum, order) => sum + parseFloat(order.total), 0);
    const orders = todayOrders.length;
    const averageTicket = orders > 0 ? total / orders : 0;
    const customers = orders; // Assuming 1 customer per order

    return { total, orders, averageTicket, customers };
  }

  async getTopProducts(limit = 10): Promise<Array<Product & { salesCount: number; salesTotal: number }>> {
    const productSales = new Map<string, { count: number; total: number }>();

    // Count sales from paid orders
    const paidOrders = Array.from(this.orders.values()).filter(order => order.status === "paid");
    
    for (const order of paidOrders) {
      const items = await this.getOrderItems(order.id);
      for (const item of items) {
        const existing = productSales.get(item.productId) || { count: 0, total: 0 };
        productSales.set(item.productId, {
          count: existing.count + item.quantity,
          total: existing.total + parseFloat(item.totalPrice),
        });
      }
    }

    const result: Array<Product & { salesCount: number; salesTotal: number }> = [];
    
    for (const [productId, sales] of productSales.entries()) {
      const product = await this.getProduct(productId);
      if (product) {
        result.push({
          ...product,
          salesCount: sales.count,
          salesTotal: sales.total,
        });
      }
    }

    return result
      .sort((a, b) => b.salesCount - a.salesCount)
      .slice(0, limit);
  }
}

export const storage = new MemStorage();
