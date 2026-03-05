import type { Producto } from "~/data/productos.mock";

export default function ProductCard({ item} : {item:Producto})
{
    return(
        <article className="card">
            <div className="card__header">
                <h3 className="card__title">{item.nombre} </h3>
                <span className="card__badge">{item.categoria} </span>
            </div>
            <div className="card__meta">
                <span className="card__maker">{item.fabricante} </span>
                <span className="card__price">S/. {item.precio.toFixed(2)}</span>
                <span className={`card__stock ${item.stock} ? "card__stock--in" : "card__stock--out"}`}> {item.stock ? `Stock: ${item.stock}` : "Sin Stock" }</span>
                
            </div>
        </article>
    )
}


