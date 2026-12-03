# Sistema web de registro y liquidación de pedidos

## Integrantes
- Integrante 1: Juan Pablo Barbosa Berrio
- Integrante 2: Daniel Alejandro Perez Rodriguez

## Flujo funcional del proyecto
1. El usuario selecciona un producto del catálogo (`P001` a `P005`) y el sistema muestra su precio unitario.
2. Al ingresar una cantidad entera mayor que cero, se calcula el subtotal previo del registro.
3. Al pulsar **Agregar al pedido**, se validan los datos; si son correctos, se crea un objeto literal con el detalle y se guarda en el arreglo `pedido`.
4. La tabla de **Detalle del pedido** se actualiza dinámicamente sin recargar la página.
5. En **Resumen del pedido** se calculan el total de unidades, el subtotal acumulado, el porcentaje y valor del descuento (0% si es menor a $50.000, 5% desde $50.000 hasta menos de $100.000, y 10% desde $100.000) y el total final a pagar.
6. Con el botón **Nuevo pedido** se limpia el arreglo y los campos para iniciar un registro nuevo.

Estructura:

<img width="300" height="300" alt="image" src="https://github.com/user-attachments/assets/59705982-7264-4283-911a-24010a5ded15" />
