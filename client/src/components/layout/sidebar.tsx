import { Link, useLocation } from "wouter";
import {
  ShoppingCart,
  Package,
  Table,
  BarChart3,
  History,
  ScanBarcode,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

const navigation = [
  { name: "Ponto de Venda", href: "/pos", icon: ShoppingCart },
  { name: "Produtos", href: "/products", icon: Package },
  { name: "Mesas", href: "/tables", icon: Table },
  { name: "Relatórios", href: "/reports", icon: BarChart3 },
  { name: "Histórico", href: "/history", icon: History },
];

export default function Sidebar() {
  const [location] = useLocation();

  return (
    <div className="w-64 bg-white shadow-lg border-r border-gray-200">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center">
          <ScanBarcode className="text-orange-500 mr-2 h-7 w-7" />
          Lima's Bar
        </h1>
        <p className="text-sm text-gray-600 mt-1">Sistema de Caixa</p>
      </div>

      <nav className="mt-6">
        <div className="px-6">
          {navigation.map((item) => {
            const isActive =
              location === item.href ||
              (item.href === "/pos" && location === "/");
            const Icon = item.icon;

            return (
              <Link key={item.name} href={item.href}>
                <button
                  data-testid={`nav-${item.name.toLowerCase().replace(/\s+/g, "-")}`}
                  className={cn(
                    "w-full flex items-center px-4 py-3 text-left rounded-lg mb-2 transition-colors",
                    isActive
                      ? "bg-orange-50 text-orange-600"
                      : "text-gray-700 hover:bg-gray-50",
                  )}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.name}
                </button>
              </Link>
            );
          })}
        </div>
      </nav>

      <div className="absolute bottom-0 w-64 p-6 bg-gray-50 border-t border-gray-200">
        <div className="flex items-center">
          <div className="w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center">
            <User className="text-white h-4 w-4" />
          </div>
          <div className="ml-3">
            <p className="text-sm font-medium text-gray-700">Lima</p>
            <p className="text-xs text-gray-500">Operador</p>
          </div>
        </div>
      </div>
    </div>
  );
}
