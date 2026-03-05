import { useState } from "react";

type Solicitud = {id: number; proveedor: string; producto: string; cantidad:number};

export default function Proveedores() {
    const [solicitudes, setSolicitudes] = useState<Solicitud[]>([]);
    const [form, setForm] = useState ({proveedor: "", producto: "", cantidad:1});

function agregarSolicitud() {
    if(!form.proveedor || !form.producto) return;

    setSolicitudes((prev) => [
        ...prev,
        {id:Date.now(), proveedor:form.proveedor, producto: form.producto, cantidad: form.cantidad}
    ]);
    setForm({proveedor:"",producto:"",cantidad:1});
}
return(
    <section className="proveedores">
        <h1 className="proveedores__title">Proveedores</h1>
        <div className="form form--row">
            <input className="form__input" placeholder="Proveedor" value={form.proveedor} onChange={(e) => setForm({...form, proveedor: e.target.value})} />
            <input className="form__input" placeholder="Producto" value={form.producto} onChange={(e) => setForm({...form, producto: e.target.value})} />
            <input className="form__input" type="number" min={1} value={form.cantidad} onChange={(e) => setForm({...form, cantidad: Number(e.target.value)})} />

            <button className="form__button" onClick={agregarSolicitud}>Solicitar stock</button>
        </div>

        <ul className="list">
            {solicitudes.map(s => (
                <li key={s.id} className="list__item">
                    {s.proveedor} - {s.producto} x {s.cantidad}
                </li>
            ))}
        </ul>
    </section>
);

}

