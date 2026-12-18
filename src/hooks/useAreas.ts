import { useQuery } from "@tanstack/react-query";
import { fetchAreas } from "@/services/checkout";

/** المناطق نادراً بتتغير، فبنخزّنها 10 دقايق */
export function useAreas() {
  return useQuery({
    queryKey: ["areas"],
    queryFn: ({ signal }) => fetchAreas(signal),
    staleTime: 10 * 60 * 1000,
  });
}