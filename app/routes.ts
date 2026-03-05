import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    route("/inventario" , "routes/inventario.tsx"),
    route("/productos" , "routes/productos.tsx"),
    route("/proveedores" , "routes/proveedores.tsx"),
    route("/pedidos" , "routes/pedidos.tsx"),
] satisfies RouteConfig;
