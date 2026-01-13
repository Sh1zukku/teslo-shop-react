import { useQuery } from "@tanstack/react-query"
import { getProductsActions } from "../actions/get-product.actions"
import { useParams, useSearchParams } from "react-router"

export const useProducts = () => {
    //logica
    const [searParams] = useSearchParams()
    let params = useParams()
    const gender = params.gender

    const query = searParams.get('query') || undefined;
    const limit = searParams.get('limit') || 9;
    const page = searParams.get('page') || 1;
    const sizes = searParams.get('sizes') || undefined;

    const offset = (Number(page) - 1) * Number(limit)

    const price = searParams.get('price') || 'any';
    let minPrice = undefined;
    let maxPrice = undefined;

    switch (price) {
        case 'any': break;
        case '0-50': minPrice = 0; maxPrice = 50; break;
        case '50-100': minPrice = 50; maxPrice = 100; break;
        case '100-200': minPrice = 100; maxPrice = 200; break;
        case '200+': minPrice = 200; break;
    }

    return useQuery({
        queryKey: ['products', { query, offset, limit, sizes, gender, minPrice, maxPrice }],
        queryFn: () => getProductsActions({
            q: query,
            limit: isNaN(+limit) ? 9 : limit,
            offset: isNaN(offset) ? 0 : offset,
            sizes: sizes,
            gender: gender,
            minPrice,
            maxPrice
        }),
        staleTime: 1000 * 60 * 5
    })
}
