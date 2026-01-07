export interface Mascota {
    id? : number;
    nombre : string;
    especie : string;
    raza: string;
    edad: number;
}

// En Angular, también necesitamos definir qué es una "Mascota" para que el código sepa qué datos esperar.