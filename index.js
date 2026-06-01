require("dotenv").config();
const express = require("express");
const app = express();

const PORT = process.env.PORT || 8080;
const NODE_ENV = process.env.NODE_ENV || "dev";
const API_KEY = process.env.API_KEY || "GT-Granderous_2026";

if (NODE_ENV === "production" && !API_KEY) {
  process.exit(1);
}

const usuariosAutorizados = [
  { usuario: "francisco", clave: "Fran_Grand2026" },
  { usuario: "santiago", clave: "Santi_Editor99" },
  { usuario: "alejandro", clave: "Alej_Logistica" },
  { usuario: "valentina", clave: "Vale_Diseno77" },
  { usuario: "carlos", clave: "Carl_Finanzas" },
];

app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Granderous S.A.</title>
      <style>
        body { background-color: #121212; color: #00ff66; font-family: 'Courier New', Courier, monospace; padding: 40px; margin: 0; }
        pre { margin: 0; line-height: 1.6; font-size: 15px; white-space: pre-wrap; font-family: inherit; }
        .titulo { font-size: 20px; font-weight: bold; margin-bottom: 20px; }
        .btn-enlace { background: #00ff66; color: #121212; border: none; padding: 8px 16px; font-weight: bold; cursor: pointer; font-family: monospace; text-decoration: none; display: inline-block; border-radius: 4px; }
        .btn-enlace:hover { background: #00cc55; }
      </style>
    </head>
    <body>
      <div class="titulo">GRANDEROUS S.A.</div>
<pre>
"Donde hacemos el máximo esfuerzo por hacer de tu obra favorita la mejor de todas."
</pre>
      <div style="margin-top: 30px;">
        <a href="/panel" class="btn-enlace">Ingresar al Sistema</a>
      </div>
    </body>
    </html>
  `);
});

app.get("/panel", (req, res) => {
  const estadoSeguridad = API_KEY
    ? "CONFIGURADA Y OPERATIVA"
    : "NO CONFIGURADA";

  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Granderous S.A.</title>
      <style>
        body { background-color: #121212; color: #00ff66; font-family: 'Courier New', Courier, monospace; padding: 40px; margin: 0; }
        pre { margin: 0; line-height: 1.6; font-size: 15px; white-space: pre-wrap; font-family: inherit; }
        .titulo { font-size: 20px; font-weight: bold; margin-bottom: 25px; }
        .formulario-bloque { margin-top: 40px; font-size: 15px; }
        input { background: #1a1a1a; border: 1px solid #00ff66; color: #00ff66; padding: 8px; font-family: monospace; margin-right: 10px; border-radius: 4px; }
        input:focus { outline: none; background: #222; }
        button, .btn-enlace { background: #00ff66; color: #121212; border: none; padding: 8px 16px; font-weight: bold; cursor: pointer; font-family: monospace; text-decoration: none; display: inline-block; border-radius: 4px; }
        button:hover, .btn-enlace:hover { background: #00cc55; }
      </style>
    </head>
    <body>
      <div class="titulo">ESTADO ACTUAL DEL SISTEMA</div>
<pre>
• Puerto de Red Mapeado : ${PORT}
• Entorno de Operación  : [${NODE_ENV.toUpperCase()}]
• Estado de la API_KEY  : 🔒 ${estadoSeguridad}
</pre>
      
      <div class="formulario-bloque">
        <p style="color: #ffffff; margin-bottom: 15px;">VER INFORMACIÓN CONFIDENCIAL:</p>
        <form action="/confidencial" method="GET">
          <input type="text" name="usuario" placeholder="Usuario" required>
          <input type="password" name="clave" placeholder="Contraseña" required>
          <button type="submit">Validar e Ingresar</button>
        </form>
      </div>
    </body>
    </html>
  `);
});

app.get("/confidencial", (req, res) => {
  // Limpiamos y decodificamos el texto que llega desde la URL
  const usuarioIngresado = decodeURIComponent(req.query.usuario || "")
    .trim()
    .toLowerCase();
  const claveIngresada = decodeURIComponent(req.query.clave || "").trim();

  const credencialesValidas = usuariosAutorizados.find(
    (u) => u.usuario === usuarioIngresado && u.clave === claveIngresada
  );

  if (!credencialesValidas) {
    return res.status(403).send(`
      <!DOCTYPE html>
      <html lang="es">
      <head>
        <meta charset="UTF-8">
        <title>Acceso Denegado</title>
        <style>
          body { background-color: #121212; color: #ff3333; font-family: 'Courier New', Courier, monospace; padding: 40px; margin: 0; text-align: center; }
          pre { margin: 0; line-height: 1.6; font-size: 15px; font-family: inherit; }
          .btn-enlace { background: #ff3333; color: white; border: none; padding: 8px 16px; font-weight: bold; cursor: pointer; font-family: monospace; text-decoration: none; display: inline-block; border-radius: 4px; margin-top: 20px; }
          .error-contenedor { border: 1px solid #ff3333; background: #1a1313; padding: 30px; display: inline-block; border-radius: 4px; margin-top: 50px; }
        </style>
      </head>
      <body>
        <div class="error-contenedor">
          <pre>Error: No haces parte del personal autorizado.</pre>
          <a href="/" class="btn-enlace">Volver al inicio</a>
        </div>
      </body>
      </html>
    `);
  }

  const n1 = Number(process.env.X_1) || 0;
  const n2 = Number(process.env.X_2) || 0;
  const n3 = Number(process.env.X_3) || 0;
  const n4 = Number(process.env.X_4) || 0;
  const n5 = Number(process.env.X_5) || 0;
  const n6 = Number(process.env.X_6) || 0;
  const n7 = Number(process.env.X_7) || 0;
  const n8 = Number(process.env.X_8) || 0;
  const n9 = Number(process.env.X_9) || 0;
  const n10 = Number(process.env.X_10) || 0;
  const n11 = Number(process.env.X_11) || 0;
  const n12 = Number(process.env.X_12) || 0;

  const unidadesVendidas = Number(process.env.UNIDADES_VENDIDAS) || 0;
  const paisesDistribucion = Number(process.env.PAISES_DISTRIBUCION) || 1;

  const costoOperativoTotal =
    n1 + n2 + n3 + n4 + n5 + n6 + n7 + n8 + n9 + n10 + n11 + n12;
  const balanceInventario = n5 - n1;
  const volumenLogistico = n2 * n3 * n4;
  const rendimientoProyectado = (n6 + n7) * n8 - n9;

  const promedioVentasPorPais = Math.round(
    unidadesVendidas / paisesDistribucion
  );

  res.send(`
    <!DOCTYPE html>
    <html lang="es">
    <head>
      <meta charset="UTF-8">
      <title>Granderous S.A.</title>
      <style>
        body { background-color: #121212; color: #00ff66; font-family: 'Courier New', Courier, monospace; padding: 40px; margin: 0; }
        pre { margin: 0; line-height: 1.6; font-size: 15px; white-space: pre-wrap; font-family: inherit; }
        .titulo { font-size: 20px; font-weight: bold; color: #00ff66; margin-bottom: 25px; }
        .btn-enlace { background: #333; color: #00ff66; border: 1px solid #00ff66; padding: 8px 16px; font-weight: bold; cursor: pointer; font-family: monospace; text-decoration: none; display: inline-block; border-radius: 4px; }
      </style>
    </head>
    <body>
      <div class="titulo">PANEL DE CONTROL INTERNO</div>
<pre>
USUARIO: ${usuarioIngresado.toUpperCase()}

Muestra Presupuestal  : [${n1}, ${n2}, ${n3}, ${n4}, ${n5}, ${n6}, ${n7}, ${n8}, ${n9}, ${n10}, ${n11}, ${n12}]

> Costo Operativo Total (Suma)      : $${costoOperativoTotal.toLocaleString()} USD
> Balance de Inventario Neto        : ${balanceInventario.toLocaleString()} unidades
> Volumen Logístico Estimado        : ${volumenLogistico.toLocaleString()} lotes
> Indicador de Rendimiento          : ${rendimientoProyectado} pts

Unidades Vendidas Totales        : ${unidadesVendidas.toLocaleString()} copias
Cobertura Internacional          : ${paisesDistribucion} países autorizados
Promedio de Ventas por País       : ${promedioVentasPorPais.toLocaleString()} copias/país
</pre>
      <div style="margin-top: 30px;">
        <a href="/" class="btn-enlace">Cerrar Sesión</a>
      </div>
    </body>
    </html>
  `);
});

app.use((req, res) => {
  res.redirect("/");
});

app.listen(PORT, () => {
  console.log("🚀 Servidor listo. Variables cargadas.");
});
