import { AdminTitle } from "@/admin/components/AdminTitle"
import { CustomFullScreenLoading } from "@/components/custom/CustomFullScreenLoading"
import { CustomPagination } from "@/components/custom/CustomPagination"
import { Button } from "@/components/ui/button"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { currencyFormatter } from "@/lib/currency-formatter"
import { useProducts } from "@/shop/hooks/useProducts"
import { PencilIcon, PlusIcon } from "lucide-react"
import { Link } from "react-router"

export const AdminProductsPage = () => {
    const { data: ProductsResponse } = useProducts()

    if (!ProductsResponse) {
        return <CustomFullScreenLoading />
    }
    return (
        <>
            <div className=" flex justify-between items-center">
                <AdminTitle title="Productos" subtitle="Aqui puede ver y administrar los productos" />
                <div className="flex justify-end mb-10 gap-4">
                    <Link to='/admin/products/new'>
                        <Button>
                            <PlusIcon />
                            Nuevo Producto
                        </Button>
                    </Link>
                </div>
            </div>

            <Table className=" bg-white p-10 shadow-xs border border-gray-200 mb-10 ">
                <TableHeader>
                    <TableRow>
                        <TableHead>Imagen</TableHead>
                        <TableHead>Nombre</TableHead>
                        <TableHead>Precio</TableHead>
                        <TableHead>Categoria</TableHead>
                        <TableHead>Inventario</TableHead>
                        <TableHead>Tallas</TableHead>
                        <TableHead className="text-right">Acciones</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>

                    {ProductsResponse?.products.map((product) => (
                        <TableRow key={product.id}>
                            <TableCell><img
                                alt={product.title}
                                className=" w-20 h-20 object-cover rounded-md "
                                src={product.images[0]} />
                            </TableCell>
                            <TableCell>
                                <Link to={`/admin/products/${product.id}`}>
                                    {product.title}
                                </Link>
                            </TableCell>
                            <TableCell>{currencyFormatter(product.price)}</TableCell>
                            <TableCell>{product.gender}</TableCell>
                            <TableCell>{product.stock}</TableCell>
                            <TableCell>{product.sizes.join(', ')}</TableCell>
                            <TableCell className="text-right">
                                <Link to={`/admin/products/${product.id}`} className="flex items-center justify-end gap-2">
                                    <PencilIcon className="w-4 h-4 text-blue-500" />
                                    <span>Editar</span>
                                </Link>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>

            <CustomPagination totalPages={ProductsResponse?.pages || 0} />

        </>
    )
}
