// https://github.com/Klerith/bolt-product-editor

import { Navigate, useNavigate, useParams } from 'react-router';
import { useAdminProduct } from '@/admin/hooks/useAdminProducts';
import { CustomFullScreenLoading } from '@/components/custom/CustomFullScreenLoading';
import { ProductForm } from './ui/ProductForm';
import type { Product } from '@/interfaces/product.interface';
import { toast } from 'sonner';


export const AdminProductPage = () => {
    const { id } = useParams();
    const navigate = useNavigate()
    const { isLoading, isError, data: product, mutation } = useAdminProduct(id || '')

    const Title = id === 'new' ? 'Nuevo producto' : 'Editar producto';
    const Subtitle =
        id === 'new'
            ? 'Aquí puedes crear un nuevo producto.'
            : 'Aquí puedes editar el producto.';


    const handleSubmit = async (data: Partial<Product> & { files?: File[] }) => {
        await mutation.mutateAsync(data, {
            onSuccess: (data) => {
                toast.success('Producto cargado correctamente', {
                    position: 'top-right'
                })
                navigate(`/admin/products/${data.id}`)
            },
            onError: (error) => {
                console.log(error);
                toast.error('Error al cargar el producto')
            }
        })
    }

    if (isError) {
        return <Navigate to='/admin/products' />
    }

    if (isLoading) {
        return <CustomFullScreenLoading />
    }

    if (!product) {
        return <Navigate to='/admin/products' />
    }

    return <ProductForm
        title={Title}
        subTitle={Subtitle}
        product={product}
        onSubmit={handleSubmit}
        isPending={mutation.isPending}
    />
}