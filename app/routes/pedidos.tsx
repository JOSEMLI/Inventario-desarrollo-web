import { useState } from "react";

type Pedido = {id:number;cliente:string;producto:string;cantidad:number};

export default function Pedidos() {
    const [pedidos, setPedidos] = useState<Pedido[]>([]);
    const [form, setForm] = useState({cliente:"",producto:"",cantidad:1});

    function crearPedido() {
        if(!form.cliente || !form.producto) return;
        setPedidos((prev) => [
            ...prev,
            {id:Date.now(),cliente: form.cliente, producto: form.producto, cantidad: form.cantidad}
        ]);
        setForm({cliente:"", producto:"",cantidad:1});
    }
    return(
        <section className="pedidos">
            <h1 className="pedidos__title">Pedidos</h1>

            <div className="form form--row">
                <input className="form__input" placeholder="Cliente" value={form.cliente} onChange={(e) => setForm({...form, cliente: e.target.value})}/>
                <input className="form__input" placeholder="Producto" value={form.producto} onChange={(e) => setForm({...form, producto: e.target.value})} />
                <input className="form__input" type="number" min={1} value={form.cantidad} onChange={(e) => setForm({...form, cantidad: Number(e.target.value)})} />

                <button className="form__button" onClick={crearPedido}>Crear Pedido</button>
            </div>

            <table className="table">
                <thead>
                    <tr><th>Cliente</th><th>Producto</th><th>Cantidad</th></tr>
                </thead>
                <tbody>
                    {pedidos.map(p => (
                        <tr key={p.id}>
                            <td>{p.cliente}</td>
                            <td>{p.producto}</td>
                            <td>{p.cantidad}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

        </section>
    )
}