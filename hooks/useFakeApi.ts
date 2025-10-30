import { useQuery } from "@tanstack/react-query";

export function useFakeApi(key: string, data: any) {
  return useQuery({
    queryKey: [key],
    queryFn: async () => {
      await new Promise((res) => setTimeout(res, 500)); // fake delay
      return data;
    },
  });
}
