export type Producto = {
    id: string;
    nombre: string;
    categoria: string;
    fabricante: string;
    precio: number;
    stock: number;
};

export const productosMock: Producto[] = [
    {id:"P-001", nombre:"Filtro de aceite", categoria:"Repuestos", fabricante:"Bosch", precio: 35.5, stock:12},
    {id:"P-002", nombre:"Aceite 15W4", categoria:"Lubricantes", fabricante:"Shell", precio: 89.90, stock:12},
    {id:"P-003", nombre:"Pastillas de Frenos", categoria:"Frenos", fabricante:"Brembo", precio: 120, stock:12},
    {id:"P-004", nombre:"Batería Automotriz 12V", categoria:"Eléctrico", fabricante:"Varta", precio: 310, stock:12},
    {id:"P-005", nombre:"Filtro de Aire", categoria:"Repuestos", fabricante:"Mann Filter", precio: 48, stock:12},
    {id:"P-006", nombre:"Coolant Verde", categoria:"Refrigerantes", fabricante:"Prestone", precio: 55, stock:12},
    {id:"P-007", nombre:"Coolant Verde", categoria:"Refrigerantes", fabricante:"Prestones", precio: 56, stock:12},
]