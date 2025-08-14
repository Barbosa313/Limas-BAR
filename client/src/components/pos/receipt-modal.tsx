import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { CheckCircle, Printer } from "lucide-react";
import { type Product, type OrderItem } from "@shared/schema";

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  orderItems: Array<OrderItem & { product: Product }>;
  subtotal: number;
  serviceCharge: number;
  total: number;
  tableNumber: number;
  onPrint: () => void;
}

export default function ReceiptModal({
  isOpen,
  onClose,
  orderItems,
  subtotal,
  serviceCharge,
  total,
  tableNumber,
  onPrint,
}: ReceiptModalProps) {
  const currentDateTime = new Date().toLocaleString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });

  const orderNumber = `#${String(Date.now()).slice(-6)}`;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-sm">
        <DialogHeader>
          <div className="text-center mb-6">
            <CheckCircle className="text-green-500 h-12 w-12 mx-auto mb-3" />
            <DialogTitle className="text-xl font-bold text-gray-800 mb-2">
              Pagamento Realizado!
            </DialogTitle>
            <p className="text-gray-600">Comprovante gerado com sucesso</p>
          </div>
        </DialogHeader>

        {/* Receipt Preview */}
        <div
          data-testid="receipt-preview"
          className="bg-gray-50 p-4 rounded-lg mb-6 text-sm"
          id="receipt-preview"
        >
          <div className="text-center border-b border-gray-300 pb-2 mb-2">
            <h4 className="font-bold">BAR SISTEMA POS</h4>
            <p className="text-xs text-gray-600">Cupom Fiscal</p>
          </div>
          
          <div className="space-y-1 border-b border-gray-300 pb-2 mb-2">
            {orderItems.map((item) => (
              <div key={item.id} className="flex justify-between">
                <span>{item.quantity}x {item.product.name}</span>
                <span>R$ {item.totalPrice}</span>
              </div>
            ))}
          </div>
          
          <div className="space-y-1">
            <div className="flex justify-between">
              <span>Subtotal:</span>
              <span>R$ {subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Taxa Serviço:</span>
              <span>R$ {serviceCharge.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold border-t border-gray-300 pt-1">
              <span>Total:</span>
              <span>R$ {total.toFixed(2)}</span>
            </div>
          </div>
          
          <div className="text-center text-xs text-gray-600 mt-3">
            <p>Mesa: {tableNumber} | Pedido: {orderNumber}</p>
            <p data-testid="receipt-datetime">{currentDateTime}</p>
          </div>
        </div>

        <div className="flex space-x-3">
          <Button
            data-testid="print-receipt"
            variant="outline"
            className="flex-1"
            onClick={onPrint}
          >
            <Printer className="mr-2 h-4 w-4" />
            Imprimir
          </Button>
          <Button
            data-testid="close-receipt"
            className="flex-1 bg-orange-500 hover:bg-orange-600"
            onClick={onClose}
          >
            Fechar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
