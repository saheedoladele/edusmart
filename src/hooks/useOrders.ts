import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { orderService } from "@/services/orderService";
import { Order, PaginatedResponse } from "@/types/api";
import { useToast } from "@/hooks/use-toast";

// Query Keys
export const orderKeys = {
  all: ["orders"] as const,
  lists: () => [...orderKeys.all, "list"] as const,
  list: (page: number, limit: number, status?: string, search?: string) =>
    [...orderKeys.lists(), { page, limit, status, search }] as const,
  details: () => [...orderKeys.all, "detail"] as const,
  detail: (id: string) => [...orderKeys.details(), id] as const,
  stats: () => [...orderKeys.all, "stats"] as const,
};

// Custom hooks
export const useOrders = (
  page: number = 1,
  limit: number = 10,
  status?: string,
  search?: string
) => {
  return useQuery({
    queryKey: orderKeys.list(page, limit, status, search),
    queryFn: () => orderService.getOrders(page, limit, status, search),
    staleTime: 2 * 60 * 1000, // 2 minutes (orders change more frequently)
    gcTime: 5 * 60 * 1000, // 5 minutes
    refetchOnWindowFocus: true,
    refetchInterval: 30 * 1000, // Refetch every 30 seconds for real-time updates
    retry: 2,
  });
};

export const useOrder = (id: string) => {
  return useQuery({
    queryKey: orderKeys.detail(id),
    queryFn: () => orderService.getOrder(id),
    staleTime: 1 * 60 * 1000, // 1 minute
    gcTime: 5 * 60 * 1000,
    enabled: !!id,
  });
};

export const useOrderStats = () => {
  return useQuery({
    queryKey: orderKeys.stats(),
    queryFn: () => orderService.getOrderStats(),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
};

export const useCreateOrder = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: orderService.createOrder,
    onSuccess: (newOrder) => {
      // Invalidate order lists and stats
      queryClient.invalidateQueries({ queryKey: orderKeys.lists() });
      queryClient.invalidateQueries({ queryKey: orderKeys.stats() });

      // Add to cache
      queryClient.setQueryData(orderKeys.detail(newOrder.id), newOrder);

      toast({
        title: "Order Created",
        description: `Order #${newOrder.id} has been created successfully.`,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to create order",
        variant: "destructive",
      });
    },
  });
};

export const useUpdateOrder = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Order> }) =>
      orderService.updateOrder(id, data),
    onSuccess: (updatedOrder) => {
      // Update specific order in cache
      queryClient.setQueryData(orderKeys.detail(updatedOrder.id), updatedOrder);

      // Invalidate lists and stats
      queryClient.invalidateQueries({ queryKey: orderKeys.lists() });
      queryClient.invalidateQueries({ queryKey: orderKeys.stats() });

      toast({
        title: "Order Updated",
        description: `Order #${updatedOrder.id} has been updated successfully.`,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to update order",
        variant: "destructive",
      });
    },
  });
};

export const useDeleteOrder = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: orderService.deleteOrder,
    onSuccess: (_, deletedId) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: orderKeys.detail(deletedId) });

      // Invalidate lists and stats
      queryClient.invalidateQueries({ queryKey: orderKeys.lists() });
      queryClient.invalidateQueries({ queryKey: orderKeys.stats() });

      toast({
        title: "Order Deleted",
        description: "Order has been deleted successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to delete order",
        variant: "destructive",
      });
    },
  });
};
