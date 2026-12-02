3. TIENDA DE VIDEOJUEGOS DIGITALES Y LICENCIAS
El módulo de facturación de una plataforma de distribución de videojuegos procesa las compras del carrito de un jugador. De cada ítem se registra su
identificador, nombre y precio base en tienda. Los productos pertenecen exclusivamente a dos categorías:
Juego Completo / DLC: aplica un impuesto digital del 8% sobre el precio base. Si el usuario posee suscripción GamePass activa, recibe un 20% de
descuento sobre el precio con impuesto incluido.
Paquete de Monedas Virtuales (In-Game): no paga impuesto digital, pero cobra $1.20 fijo por pasarela de recarga rápida; si el paquete supera los
$20 de precio base, otorga un bono del 15% en créditos extra valorados en dinero para la billetera del jugador.
El sistema también calcula el peso en la nube (GB) respaldado por compra: los Juegos/DLC reservan 
deluxe), mientras que los paquetes de monedas reservan 
45 GB base (más 
15 GB si incluye DLC/edición
0.5 GB de respaldo de historial. Se pide mostrar el monto final a pagar y espacio en nube de
cada ítem, el total facturado, el total de créditos de bono otorgados y el espacio total reservado en la nube.
Datos de entrada:
ID: 
G01 , Nombre: 
Elden Shadow , Precio: 
50 , Tipo: 
ID: 
M01 , Nombre: 
2800 V-Bucks , Precio: 
Juego , GamePass: 
Sí , Edición Deluxe: 
Sí
25 , Tipo: 
Monedas
ID: 
G02 , Nombre: 
Cyber Drift , Precio: 
ID: 
M02 , Nombre: 
30 , Tipo: 
Juego , GamePass: 
500 Riot Points , Precio: 
10 , Tipo: 
Monedas
Salida esperada por pantalla:
G01 (Elden Shadow) -> Total: $43.20 | Nube: 60.0 GB
M01 (2800 V-Bucks) -> Total: $26.20 | Nube: 0.5 GB
G02 (Cyber Drift) -> Total: $32.40 | Nube: 45.0 GB
M02 (500 Riot Points) -> Total: $11.20 | Nube: 0.5 GB
No , Edición Deluxe: 
No
Total facturado en tienda: $113.00
Total en créditos de bono otorgados: $3.75
Espacio total reservado en la nube: 106.0 GB