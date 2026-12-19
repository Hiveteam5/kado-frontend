import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useEffect, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/useAuth";
import { savePendingFavorite, takePendingFavorite } from "@/lib/pendingFavorite";
import { addFavorite, fetchFavorites, removeFavorite } from "@/services/favorites";
import type { Product } from "@/types/product";

/** اللي بنحتاجه من المنتج حتى نضيفه للقائمة فوراً قبل ما يرد السيرفر */
export type FavoriteTarget = Omit<Product, "is_favorite">;

interface ToggleVars {
  target: FavoriteTarget;
  add: boolean;
}

export function useFavorites() {
  const { token, isLoading: authLoading } = useAuth();
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const location = useLocation();

  const queryKey = ["favorites", token] as const;

  const query = useQuery({
    queryKey,
    queryFn: ({ signal }) => fetchFavorites(token as string, signal),
    enabled: Boolean(token),
  });

  const favorites = useMemo(() => query.data ?? [], [query.data]);
  const favoriteIds = useMemo(
    () => new Set(favorites.map((product) => product.id)),
    [favorites],
  );

  /* رجعت من تسجيل الدخول: بنضيف المنتج اللي ضغطت عليه قبل */
  useEffect(() => {
    if (!token) return;
    const productId = takePendingFavorite();
    if (productId === null) return;

    addFavorite(productId, token)
      .catch(() => undefined)
      .finally(() =>
        queryClient.invalidateQueries({ queryKey: ["favorites"] }),
      );
  }, [token, queryClient]);

  const mutation = useMutation({
    mutationFn: ({ target, add }: ToggleVars) =>
      add
        ? addFavorite(target.id, token as string)
        : removeFavorite(target.id, token as string),

    /* القلب بيتغيّر فوراً، وبيرجع لو فشل الطلب */
    onMutate: async ({ target, add }) => {
      await queryClient.cancelQueries({ queryKey });
      const previous = queryClient.getQueryData<Product[]>(queryKey);

      queryClient.setQueryData<Product[]>(queryKey, (old = []) => {
        const rest = old.filter((product) => product.id !== target.id);
        return add ? [{ ...target, is_favorite: true }, ...rest] : rest;
      });

      return { previous };
    },
    onError: (_error, _vars, context) => {
      queryClient.setQueryData(queryKey, context?.previous);
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey }),
  });

  const toggle = (target: FavoriteTarget) => {
    if (authLoading) return;

    if (!token) {
      savePendingFavorite(target.id);
      const next = encodeURIComponent(location.pathname + location.search);
      navigate(`/login?next=${next}`);
      return;
    }

    mutation.mutate({ target, add: !favoriteIds.has(target.id) });
  };

  /* بنطبّق حالة القلب الحقيقية على أي قائمة منتجات */
  const markFavorites = <T extends { id: number }>(items: T[]) =>
    items.map((item) => ({ ...item, is_favorite: favoriteIds.has(item.id) }));

  return {
    favorites,
    favoriteIds,
    isLoading: Boolean(token) && query.isPending,
    isError: query.isError,
    refetch: query.refetch,
    toggle,
    markFavorites,
  };
}