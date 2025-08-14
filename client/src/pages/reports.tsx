import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, ShoppingCart, TrendingUp, Users } from "lucide-react";
import { type Product } from "@shared/schema";

interface DailySalesStats {
  total: number;
  orders: number;
  averageTicket: number;
  customers: number;
}

interface TopProduct extends Product {
  salesCount: number;
  salesTotal: number;
}

export default function Reports() {
  const { data: dailyStats, isLoading: isLoadingStats } = useQuery<DailySalesStats>({
    queryKey: ["/api/analytics/daily-sales"],
  });

  const { data: topProducts, isLoading: isLoadingProducts } = useQuery<TopProduct[]>({
    queryKey: ["/api/analytics/top-products"],
  });

  if (isLoadingStats || isLoadingProducts) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando relatórios...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Relatórios de Vendas</h2>
        
        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center">
                  <DollarSign className="text-orange-600 h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Vendas Hoje</p>
                  <p className="text-2xl font-bold text-gray-800" data-testid="today-sales">
                    R$ {dailyStats?.total.toFixed(2) || "0,00"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                  <ShoppingCart className="text-green-600 h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Pedidos Hoje</p>
                  <p className="text-2xl font-bold text-gray-800" data-testid="today-orders">
                    {dailyStats?.orders || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                  <TrendingUp className="text-blue-600 h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Ticket Médio</p>
                  <p className="text-2xl font-bold text-gray-800" data-testid="average-ticket">
                    R$ {dailyStats?.averageTicket.toFixed(2) || "0,00"}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center">
                <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center">
                  <Users className="text-purple-600 h-6 w-6" />
                </div>
                <div className="ml-4">
                  <p className="text-sm text-gray-600">Clientes Hoje</p>
                  <p className="text-2xl font-bold text-gray-800" data-testid="today-customers">
                    {dailyStats?.customers || 0}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Best Selling Products */}
        <Card>
          <CardHeader>
            <CardTitle>Produtos Mais Vendidos</CardTitle>
          </CardHeader>
          <CardContent>
            {!topProducts || topProducts.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <p>Nenhuma venda registrada hoje.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {topProducts.map((product, index) => {
                  const maxSales = topProducts[0]?.salesCount || 1;
                  const percentage = (product.salesCount / maxSales) * 100;
                  
                  return (
                    <div
                      key={product.id}
                      data-testid={`top-product-${index}`}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center">
                        <div className="w-10 h-10 bg-orange-100 rounded-lg flex items-center justify-center mr-3">
                          <span className="text-orange-500 font-bold">{index + 1}</span>
                        </div>
                        <div>
                          <p className="font-medium text-gray-800">{product.name}</p>
                          <p className="text-sm text-gray-600">{product.salesCount} vendas</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-gray-800">R$ {product.salesTotal.toFixed(2)}</p>
                        <div className="w-32 bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-orange-500 h-2 rounded-full"
                            style={{ width: `${percentage}%` }}
                          ></div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
