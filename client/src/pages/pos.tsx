import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import ProductCard from "@/components/pos/product-card";
import OrderSummary from "@/components/pos/order-summary";
import PaymentModal from "@/components/pos/payment-modal";
import ReceiptModal from "@/components/pos/receipt-modal";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Martini, UtensilsCrossed, Dessert, Search } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Product, type OrderItem } from "@shared/schema";

const categories = [
  { id: "Bebidas", name: "Bebidas", icon: Martini },
  { id: "Comidas", name: "Comidas", icon: UtensilsCrossed },
  { id: "Sobremesas", name: "Sobremesas", icon: Dessert },
];

export default function POS() {
  const [selectedCategory, setSelectedCategory] = useState("Bebidas");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedTable, setSelectedTable] = useState(5);
  const [orderItems, setOrderItems] = useState<Array<OrderItem & { product: Product }>>([]);
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const filteredProducts = products?.filter(product => {
    const matchesCategory = product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description?.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  }) || [];

  const addToOrder = (product: Product) => {
    setOrderItems(prev => {
      const existing = prev.find(item => item.productId === product.id);
      if (existing) {
        return prev.map(item =>
          item.productId === product.id
            ? {
                ...item,
                quantity: item.quantity + 1,
                totalPrice: (parseFloat(item.totalPrice) + parseFloat(product.price)).toFixed(2),
              }
            : item
        );
      } else {
        return [...prev, {
          id: `temp-${Date.now()}`,
          orderId: "temp",
          productId: product.id,
          quantity: 1,
          unitPrice: product.price,
          totalPrice: product.price,
          product,
        }];
      }
    });
  };

  const updateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity === 0) {
      removeFromOrder(itemId);
      return;
    }
    
    setOrderItems(prev =>
      prev.map(item =>
        item.id === itemId
          ? {
              ...item,
              quantity: newQuantity,
              totalPrice: (parseFloat(item.unitPrice) * newQuantity).toFixed(2),
            }
          : item
      )
    );
  };

  const removeFromOrder = (itemId: string) => {
    setOrderItems(prev => prev.filter(item => item.id !== itemId));
  };

  const clearOrder = () => {
    setOrderItems([]);
  };

  const subtotal = orderItems.reduce((sum, item) => sum + parseFloat(item.totalPrice), 0);
  const serviceCharge = subtotal * 0.1;
  const total = subtotal + serviceCharge;

  const handlePayment = (paymentMethod: string) => {
    // Here we would create the order and process payment
    setShowPaymentModal(false);
    setShowReceiptModal(true);
  };

  const handlePrintReceipt = () => {
    window.print();
  };

  const handleCloseReceipt = () => {
    setShowReceiptModal(false);
    clearOrder();
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando produtos...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex">
      {/* Product Catalog */}
      <div className="flex-1 p-6">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Catálogo de Produtos</h2>
          
          {/* Category Tabs */}
          <div className="flex space-x-1 bg-gray-100 rounded-lg p-1 mb-6">
            {categories.map((category) => {
              const Icon = category.icon;
              return (
                <button
                  key={category.id}
                  data-testid={`category-${category.id.toLowerCase()}`}
                  onClick={() => setSelectedCategory(category.id)}
                  className={cn(
                    "flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors flex items-center justify-center",
                    selectedCategory === category.id
                      ? "bg-white text-orange-600 shadow-sm"
                      : "text-gray-600 hover:text-gray-800"
                  )}
                >
                  <Icon className="mr-2 h-4 w-4" />
                  {category.name}
                </button>
              );
            })}
          </div>

          {/* Search */}
          <div className="relative mb-6">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              data-testid="search-products"
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToOrder={addToOrder}
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Nenhum produto encontrado.</p>
          </div>
        )}
      </div>

      {/* Order Summary Panel */}
      <OrderSummary
        orderItems={orderItems}
        selectedTable={selectedTable}
        subtotal={subtotal}
        serviceCharge={serviceCharge}
        total={total}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeFromOrder}
        onClearOrder={clearOrder}
        onOpenPayment={() => setShowPaymentModal(true)}
      />

      {/* Payment Modal */}
      <PaymentModal
        isOpen={showPaymentModal}
        onClose={() => setShowPaymentModal(false)}
        total={total}
        tableNumber={selectedTable}
        onPayment={handlePayment}
      />

      {/* Receipt Modal */}
      <ReceiptModal
        isOpen={showReceiptModal}
        onClose={handleCloseReceipt}
        orderItems={orderItems}
        subtotal={subtotal}
        serviceCharge={serviceCharge}
        total={total}
        tableNumber={selectedTable}
        onPrint={handlePrintReceipt}
      />
    </div>
  );
}
