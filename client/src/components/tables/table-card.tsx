import { Card } from "@/components/ui/card";
import { Table as TableIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { type Table } from "@shared/schema";

interface TableCardProps {
  table: Table;
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "available":
      return {
        bg: "bg-green-100",
        icon: "text-green-600",
        text: "text-green-600",
        label: "Disponível",
      };
    case "occupied":
      return {
        bg: "bg-orange-100",
        icon: "text-orange-600",
        text: "text-orange-600",
        label: "Ocupada",
      };
    case "reserved":
      return {
        bg: "bg-red-100",
        icon: "text-red-600",
        text: "text-red-600",
        label: "Reservada",
      };
    default:
      return {
        bg: "bg-gray-100",
        icon: "text-gray-600",
        text: "text-gray-600",
        label: "Desconhecido",
      };
  }
};

export default function TableCard({ table }: TableCardProps) {
  const statusConfig = getStatusColor(table.status);

  return (
    <Card
      data-testid={`table-card-${table.number}`}
      className="p-4 text-center cursor-pointer hover:shadow-md transition-shadow"
    >
      <div className={cn("w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-3", statusConfig.bg)}>
        <TableIcon className={cn("h-6 w-6", statusConfig.icon)} />
      </div>
      <h3 className="font-semibold text-gray-800 mb-1">Mesa {table.number}</h3>
      <p className={cn("text-sm font-medium", statusConfig.text)}>
        {statusConfig.label}
      </p>
      {table.status === "occupied" && (
        <p className="text-xs text-gray-500 mt-1">Em uso</p>
      )}
      {table.status === "reserved" && (
        <p className="text-xs text-gray-500 mt-1">20:00</p>
      )}
    </Card>
  );
}
