import { Injectable } from '@angular/core';
import { Producto } from '../modelos/producto';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class Productos {
    constructor(private http: HttpClient) {}

    async getProductos(): Promise<Producto[]> {
        const xmlText = await this.http.get('assets/catalogo.xml', { responseType: 'text' }).toPromise();
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText ?? '', 'application/xml');
        const productos: Producto[] = [];
        const nodes = xmlDoc.getElementsByTagName('producto');
        for (let i = 0; i < nodes.length; i++) {
            const node = nodes[i];
            productos.push({
                id: Number(node.getElementsByTagName('id')[0].textContent),
                nombre: node.getElementsByTagName('nombre')[0].textContent || '',
                precio: Number(node.getElementsByTagName('precio')[0].textContent),
                descripcion: node.getElementsByTagName('descripcion')[0].textContent || ''
            });
        }
        return productos;
    }
}