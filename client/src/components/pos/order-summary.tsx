import { Button } from "@/components/ui/button";
import { Save, Trash2, CreditCard, Plus, Minus } from "lucide-react";
import { type Product, type OrderItem } from "@shared/schema";

interface OrderSummaryProps {
  orderItems: Array<OrderItem & { product: Product }>;
  selectedTable: number;
  subtotal: number;
  serviceCharge: number;
  total: number;
  onUpdateQuantity: (itemId: string, quantity: number) => void;
  onRemoveItem: (itemId: string) => void;
  onClearOrder: () => void;
  onOpenPayment: () => void;
}

export default function OrderSummary({
  orderItems,
  selectedTable,
  subtotal,
  serviceCharge,
  total,
  onUpdateQuantity,
  onRemoveItem,
  onClearOrder,
  onOpenPayment,
}: OrderSummaryProps) {
  return (
    <div className="w-96 bg-white border-l border-gray-200 p-6">
      <div className="mb-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-800">Pedido Atual</h3>
          <span className="text-sm text-gray-500">Mesa #{selectedTable}</span>
        </div>
        
        {/* Order Items */}
        <div className="space-y-3 mb-6 max-h-80 overflow-y-auto" data-testid="order-items">
          {orderItems.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <p>Nenhum item no pedido</p>
            </div>
          ) : (
            orderItems.map((item) => (
              <div
                key={item.id}
                data-testid={`order-item-${item.product.id}`}
                className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
              >
                <div className="flex-1">
                  <h4 className="font-medium text-gray-800">{item.product.name}</h4>
                  <p className="text-sm text-gray-600">
                    R$ {item.unitPrice} x {item.quantity}
                  </p>
                </div>
                <div className="flex items-center space-x-2">
                  <Button
                    data-testid={`decrease-quantity-${item.product.id}`}
                    size="sm"
                    variant="outline"
                    className="h-8 w-8 p-0 bg-orange-100 text-orange-600 hover:bg-orange-200 border-orange-200"
                    onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                  >
                    <Minus className="h-3 w-3" />
                  </Button>
                  <span className="w-8 text-center font-semibold">{item.quantity}</span>
                  <Button
                    data-testid={`increase-quantity-${item.product.id}`}
                    size="sm"
                    variant="outline"
                    className="h-8 w-8 p-0 bg-orange-100 text-orange-600 hover:bg-orange-200 border-orange-200"
                    onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                  >
                    <Plus className="h-3 w-3" />
                  </Button>
                  <Button
                    data-testid={`remove-item-${item.product.id}`}
                    size="sm"
                    variant="outline"
                    className="h-8 w-8 p-0 bg-red-100 text-red-600 hover:bg-red-200 border-red-200 ml-2"
                    onClick={() => onRemoveItem(item.id)}
                  >
                    <Trash2 className="h-3 w-3" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Order Summary */}
        {orderItems.length > 0 && (
          <div className="border-t border-gray-200 pt-4 space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Subtotal:</span>
              <span className="font-medium" data-testid="subtotal">R$ {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-gray-600">Taxa de Serviço (10%):</span>
              <span className="font-medium" data-testid="service-charge">R$ {serviceCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-lg font-bold text-gray-800 border-t border-gray-200 pt-2">
              <span>Total:</span>
              <span data-testid="total">R$ {total.toFixed(2)}</span>
            </div>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        <Button
          data-testid="clear-order"
          variant="outline"
          className="w-full"
          onClick={onClearOrder}
          disabled={orderItems.length === 0}
        >
          <Trash2 className="mr-2 h-4 w-4" />
          Limpar Pedido
        </Button>
        
        <Button
          data-testid="save-order"
          variant="outline"
          className="w-full bg-orange-100 text-orange-700 hover:bg-orange-200 border-orange-200"
          disabled={orderItems.length === 0}
        >
          <Save className="mr-2 h-4 w-4" />
          Salvar Comanda
        </Button>
        
        <Button
          data-testid="open-payment"
          className="w-full bg-orange-500 hover:bg-orange-600"
          onClick={onOpenPayment}
          disabled={orderItems.length === 0}
        >
          <CreditCard className="mr-2 h-4 w-4" />
          Finalizar Pagamento
        </Button>
      </div>
    </div>
  );
}
