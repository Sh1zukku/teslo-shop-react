import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { getProductBuIdActions } from "../actions/get-products-by-id.actions"
import type { Product } from "@/interfaces/product.interface"
import { createUpdateProductAction } from "../actions/create-update-product"

export const useAdminProduct = (id: string) => {
    const queryClient = useQueryClient()

    const query = useQuery({
        queryKey: ['product', { id }],
        queryFn: () => getProductBuIdActions(id),
        retry: false,
        staleTime: 1000 * 60 * 5
    })

    const mutation = useMutation({
        mutationFn: createUpdateProductAction,
        onSuccess: (product: Product) => {
            console.log('La carga fue realizada correctamente', product)
            queryClient.invalidateQueries({ queryKey: ['products'] })
            queryClient.invalidateQueries({ queryKey: ['product', { id: product.id }] })
            queryClient.setQueryData(['product', { id: product.id }], product)
        }
    })

    // const handleSubmitForm = async (data: Partial<Product>) => {

    // }

    return {
        ...query,
        mutation
    }
}
