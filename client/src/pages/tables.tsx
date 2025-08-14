import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import TableCard from "@/components/tables/table-card";
import { type Table } from "@shared/schema";

export default function Tables() {
  const { data: tables, isLoading } = useQuery<Table[]>({
    queryKey: ["/api/tables"],
  });

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-orange-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Carregando mesas...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 p-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Gerenciar Mesas</h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {tables?.map((table) => (
            <TableCard key={table.id} table={table} />
          ))}
        </div>

        {tables?.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-500">Nenhuma mesa encontrada.</p>
          </div>
        )}
      </div>
    </div>
  );
}
