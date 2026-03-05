import ProductCard from "./ProductCard";

import type { Producto } from "~/data/productos.mock";
import EmptyState from "./EmptyState";


export default function ProductList ({items}: {items: Producto[]}){
    if (!items.length) return <EmptyState text="No se encontraron productos." />;

    return(
        <div className="list list--grid">
            {items.map((p) => <ProductCard key={p.id} item={p} />)}
        </div>
    );
}
