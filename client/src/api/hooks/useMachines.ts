import { useQuery } from '@tanstack/react-query';
import $api from '../client';
import type { VendingMachinesOverview } from '../../types/api';

export const useVendingMachinesOverview = () => {
  return useQuery<VendingMachinesOverview, Error>({
    queryKey: ['vendingMachinesOverview'],
    queryFn: async () => {
      const { data } =
        await $api.get<VendingMachinesOverview>('/machines/overview');
      return data;
    },
  });
};
