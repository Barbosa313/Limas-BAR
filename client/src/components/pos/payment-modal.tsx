import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { DollarSign, CreditCard, QrCode } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  total: number;
  tableNumber: number;
  onPayment: (paymentMethod: string) => void;
}

const paymentMethods = [
  { id: "cash", name: "Dinheiro", icon: DollarSign, color: "green" },
  { id: "card", name: "Cartão", icon: CreditCard, color: "blue" },
  { id: "pix", name: "PIX", icon: QrCode, color: "purple" },
];

export default function PaymentModal({
  isOpen,
  onClose,
  total,
  tableNumber,
  onPayment,
}: PaymentModalProps) {
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);

  const handlePayment = () => {
    if (selectedMethod) {
      onPayment(selectedMethod);
      setSelectedMethod(null);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl font-bold text-gray-800 mb-2">
            Finalizar Pagamento
          </DialogTitle>
          <p className="text-center text-gray-600">Mesa #{tableNumber}</p>
        </DialogHeader>

        <div className="mb-6">
          <div className="flex justify-between text-lg font-bold text-gray-800 bg-gray-50 p-4 rounded-lg">
            <span>Total a Pagar:</span>
            <span data-testid="payment-total">R$ {total.toFixed(2)}</span>
          </div>
        </div>

        <div className="space-y-3 mb-6">
          {paymentMethods.map((method) => {
            const Icon = method.icon;
            return (
              <button
                key={method.id}
                data-testid={`payment-method-${method.id}`}
                onClick={() => setSelectedMethod(method.id)}
                className={cn(
                  "w-full p-4 border-2 rounded-lg transition-colors flex items-center justify-center",
                  selectedMethod === method.id
                    ? "border-orange-500 bg-orange-50"
                    : "border-gray-200 hover:border-orange-500"
                )}
              >
                <Icon
                  className={cn(
                    "mr-3 h-5 w-5",
                    method.color === "green" && "text-green-600",
                    method.color === "blue" && "text-blue-600",
                    method.color === "purple" && "text-purple-600"
                  )}
                />
                <span className="font-medium">{method.name}</span>
              </button>
            );
          })}
        </div>

        <div className="flex space-x-3">
          <Button
            data-testid="cancel-payment"
            variant="outline"
            className="flex-1"
            onClick={onClose}
          >
            Cancelar
          </Button>
          <Button
            data-testid="confirm-payment"
            className="flex-1 bg-orange-500 hover:bg-orange-600"
            onClick={handlePayment}
            disabled={!selectedMethod}
          >
            Confirmar
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
