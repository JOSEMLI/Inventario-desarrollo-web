import SearchBar from "~/components/searchBar";
import { useSearch } from "~/hooks/useSearch";
import { productosMock, type Producto } from "~/data/productos.mock";
import ProductList from "~/components/ProductList";

export default function Productos() {
    const {query, setQuery, results} = useSearch<Producto>(productosMock, (p, q) => 
    p.nombre.toLocaleLowerCase().includes(q) ||
    p.categoria.toLocaleLowerCase().includes(q) ||
    p.fabricante.toLocaleLowerCase().includes(q) 

    );

    return(
        <section className="productos">
            <h1 className="productos_title">Productos</h1>
            <p className="productos__subtitle">Aqui se listan los productos de la tienda</p>

            <SearchBar value={query} onChange={setQuery} placeholder="Buscar por nombre, categoria o fabricante"/>
            <ProductList items={results} />
        </section>
    )
};



