class Producto{
    private id: number | undefined;    
    private nombre: string;
    private precio: number;

    constructor(nombre: string, precio: number, id?: number){
        this.nombre = nombre;
        this.precio = precio;
        this.id = id;
    }

    public getNombre(): string {
        return this.nombre
    }

    public getPrecio(): number {
        return this.precio
    }

    public getId(): number | undefined {
        return this.id
    }
    
}

export default Producto