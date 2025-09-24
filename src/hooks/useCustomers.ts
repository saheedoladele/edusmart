import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { customerService } from "@/services/customerService";
import { Customer, PaginatedResponse } from "@/types/api";
import { useToast } from "@/hooks/use-toast";

// Query Keys
export const customerKeys = {
  all: ["customers"] as const,
  lists: () => [...customerKeys.all, "list"] as const,
  list: (page: number, limit: number, search?: string, status?: string) =>
    [...customerKeys.lists(), { page, limit, search, status }] as const,
  details: () => [...customerKeys.all, "detail"] as const,
  detail: (id: string) => [...customerKeys.details(), id] as const,
};

// Custom hooks
export const useCustomers = (
  page: number = 1,
  limit: number = 10,
  search?: string,
  status?: string
) => {
  return useQuery({
    queryKey: customerKeys.list(page, limit, search, status),
    queryFn: () => customerService.getCustomers(page, limit, search, status),
    staleTime: 5 * 60 * 1000, // 5 minutes
    gcTime: 10 * 60 * 1000, // 10 minutes
    refetchOnWindowFocus: false,
    retry: 2,
  });
};

export const useCustomer = (id: string) => {
  return useQuery({
    queryKey: customerKeys.detail(id),
    queryFn: () => customerService.getCustomer(id),
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    enabled: !!id,
  });
};

export const useCreateCustomer = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: customerService.createCustomer,
    onSuccess: (newCustomer) => {
      // Invalidate and refetch customer lists
      queryClient.invalidateQueries({ queryKey: customerKeys.lists() });

      // Optimistically add to cache
      queryClient.setQueryData(
        customerKeys.detail(newCustomer.id),
        newCustomer
      );

      toast({
        title: "Customer Created",
        description: `${newCustomer.firstName} ${newCustomer.lastName} has been added successfully.`,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to create customer",
        variant: "destructive",
      });
    },
  });
};

export const useUpdateCustomer = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<Customer> }) =>
      customerService.updateCustomer(id, data),
    onSuccess: (updatedCustomer) => {
      // Update specific customer in cache
      queryClient.setQueryData(
        customerKeys.detail(updatedCustomer.id),
        updatedCustomer
      );

      // Invalidate lists to reflect changes
      queryClient.invalidateQueries({ queryKey: customerKeys.lists() });

      toast({
        title: "Customer Updated",
        description: `${updatedCustomer.firstName} ${updatedCustomer.lastName} has been updated successfully.`,
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to update customer",
        variant: "destructive",
      });
    },
  });
};

export const useDeleteCustomer = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation({
    mutationFn: customerService.deleteCustomer,
    onSuccess: (_, deletedId) => {
      // Remove from cache
      queryClient.removeQueries({ queryKey: customerKeys.detail(deletedId) });

      // Invalidate lists
      queryClient.invalidateQueries({ queryKey: customerKeys.lists() });

      toast({
        title: "Customer Deleted",
        description: "Customer has been deleted successfully.",
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description:
          error instanceof Error ? error.message : "Failed to delete customer",
        variant: "destructive",
      });
    },
  });
};
