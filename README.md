# queComemosHoy
Un programa para no tener que decidir qué comer

Seguro que te pasó: estás en la tuya, trabajando, estudiando, o viendo Tik Toks y de repente tu panza suena. Le preguntás a la persona que vive con vos: gordo/a, tengo hambre, qué podemos comer? Desde otra habitación, la voz amada responde lo que tenemos escuchar: No sé, elegí vos! 
 Qué comemos hoy es un programa para evitar los conflictos con las personas con las que vivís, y los conflictos dentro de vos mismo. Tiene en cuenta: salud, sabor, reciencia de la comida (para no comer siempre lo mismo), y obvio, el costo (el sanguchazo del delivery es riquísimo, pero no nos queremos fundir tampoco).

## La app (v1)

Desde 2026 *Qué comemos hoy* es una app para el celular (una PWA): se abre en el navegador, se puede instalar en la pantalla de inicio y funciona sin conexión. Ya trae unas 80 comidas caseras y 17 acompañamientos, entre ellos una tanda de cocina mediterránea (de España, Italia, Grecia, el Líbano, el norte de África y la Provenza), así que no hay que cargar nada para empezar.

- **¿Cómo está nuestro cocinero hoy?** Una vez por día la app pregunta: con fiaca, apurado, con ganas de algo rico, de algo saludable o de algo distinto, o como siempre. Las sugerencias de ese día se acomodan a la respuesta (lo más fácil, lo más rápido, lo más rico, lo más sano, más variedad, o nada). Se cambia tocando el emoji al lado del título.
- **Una tarjeta por vez.** Deslizá a la derecha (👉) si la cocinás, a la izquierda (👈) si hoy no, o tocá 🛒 si te falta algún ingrediente. Un "no" (👈, o 🛒 → "Otra opción") vale por todo el día: esa comida no vuelve a salir hasta mañana (si la querés igual, elegila de la lista). Cuando ya pasaste por todas las que podés hacer con lo que tenés, sale 🛵 "¿Pedimos?": 👉 abre la ruleta del delivery, 👈 y la app te dice que se le acabaron las ideas, hasta que vuelva alguna comida (por ejemplo, si marcás un ingrediente que tenés) o hasta mañana.
- **Plato y acompañamiento.** La tarjeta muestra el plato con un acompañamiento sugerido ("Milanesas · Con: puré"). Tocalo para cambiarlo. Si lo que querés es el acompañamiento, fijalo con 📌 y las tarjetas siguientes son platos que van con eso.
- **O elegí vos.** "Elegir de la lista" (o 🍽️ Elegir en Comidas) te lleva a Comidas, con su buscador: tocás la comida que quieras y queda anotada, o fijás primero el acompañamiento.
- **🕘 Historial.** Abajo en Hoy: tus últimas 20 comidas, la más nueva primero, con el acompañamiento y cuándo ("hoy a las 21:10", "el lunes…"). Tocá una y ves su receta.
- **Recetas y macros.** Tocá la tarjeta (o "📝 Receta") y ves la receta del plato y la del acompañamiento, con las cantidades para las porciones que elijas, y las calorías, proteínas, hidratos, grasas y fibra aproximadas por porción. Las recetas se pueden editar en Comidas.
- **Tus favoritas.** Al empezar elegís hasta 5 comidas favoritas (⭐), que salen un poco más seguido. Se cambian en Comidas.
- **Buscar en Comidas.** Arriba de la lista hay un buscador: escribí parte del nombre ("milanesa", "pure") y quedan solo esas comidas, sin importar tildes, mayúsculas ni plurales.
- **Ruleta del delivery.** Para las noches de pedir: girás y sale una cocina (china, pizza, sushi, mediterránea…) o "¿Y si cocinamos?". Esa porción crece cuando venís pidiendo mucho y se achica si hace rato que no pedís o es fin de semana.
- **Aprende de lo que elegís.** Lo que cocinás sube, lo que rechazás baja (y no vuelve a salir ese día), y nada desaparece salvo que marques "No mostrar nunca": hasta la comida menos querida vuelve a salir cada tanto, entre las que podés hacer con lo que tenés.
- **No repite.** Baja las comidas que comiste hace poco y las que comparten ingrediente principal con lo de ayer.
- **Despensa: qué tenés.** Buscás un ingrediente y lo tocás: ✓ lo tenés, 🛒 está en la lista de compras, ✗ no lo tenés. Con "Tengo todo" o "No tengo nada" empezás de una (se puede deshacer por 20 segundos), y las sugerencias tienen en cuenta lo que falta: lo que podés hacer va primero. La peor comida que podés hacer sale al menos el doble que la mejor a la que le falta un ingrediente, y al menos 10 veces más si le falta uno clave 🔑 (el pato del pato a la naranja; se marcan en Comidas, al editar). Justo el doble y 10 veces cuando a esa mejor comida la eligieron muchos de tus amigos; si no, la diferencia es mayor. Si no tenés nada de ninguna comida, la despensa no dice nada útil y todo sale como siempre.
- **Lista de compras.** En la misma pestaña, aparte: lo que falta queda anotado hasta que toques "Comprado" (o "Compré todo").
- **Grupos de amigos 💞.** En Ajustes creás un grupo, con un nombre ("Familia", "Los del club"), y pasás su código, o te unís con el código que te pasaron. Podés estar en hasta 5 grupos, y cada grupo ve solo a sus miembros: tus amigos de un grupo no ven a los de otro. Los platos de la app que elegís se comparten con tus grupos, con tu nombre. Cuando un plato lo eligió alguien de cualquiera de tus grupos hoy o ayer, tiene un 💞, en la tarjeta y en Comidas: tocalo y ves quién (alguien que está en dos de tus grupos cuenta una vez). Esos platos salen más seguido: un amigo suma 0,75 al puntaje, y con más amigos sube hacia 2 (se ajusta en Ajustes finos). Cada grupo se puede pausar ("Compartir mis elecciones"), cambiar de nombre (para todos) y dejar, lo que borra tus platos de ese grupo. Los platos se borran solos a los 3 días, y quien no abre la app en 60 días sale del grupo.
- **Todo queda en tu dispositivo,** salvo lo que compartís con tus grupos, si te unís a alguno. No hay cuentas. En Ajustes podés exportar e importar una copia en JSON (los grupos no van en la copia).

### Cómo correrla

No hay nada que compilar ni instalar. Hace falta un servidor de archivos estáticos (abrir `index.html` con doble clic no alcanza):

```bash
python -m http.server 8000
```

y después abrí <http://localhost:8000> en el navegador.

Así anda todo menos el grupo de amigos, que necesita la función de Netlify (`/api/group`). Para probarlo está el deploy preview de cada PR, que usa sus propios datos, aparte de los grupos de verdad (los previews son privados: hay que entrar con la cuenta de Netlify). Desde `localhost` la app nunca envía lo que elegís.

### Dónde está publicada

- **La app:** GitHub Pages publica `main` en <https://tenache.github.io/queComemosHoy/>. Esa es la dirección que se instala en el teléfono, y los datos de cada teléfono quedan guardados para esa dirección.
- **La función del grupo de amigos:** en Netlify, en `https://quecomemoshoy89.netlify.app/api/group`. Netlify también publica `main` (es lo que corre la función), pero la app se usa desde GitHub Pages, que la llama ahí. La función solo acepta llamadas de páginas de `tenache.github.io` (CORS).

### Cómo instalarla

- **Chrome (computadora):** ícono de instalar en la barra de direcciones, o Ajustes → "Instalar la app" dentro de la app.
- **Android (Chrome):** menú ⋮ → "Agregar a la pantalla principal".
- **iPhone (Safari):** Compartir → "Agregar a inicio".

Fuera de `localhost` los navegadores solo dejan instalar una PWA si se sirve por HTTPS.

### Cómo probarla

Las pruebas usan el test runner que viene con Node (20 o más nuevo), sin dependencias:

```bash
node --test
```

### Ajustes finos

Los números con los que la app elige (los pesos del puntaje, la ruleta, la variedad…) se leen en tres capas, y cada una pisa a la anterior:

1. **El código** (`js/scoring.js`, `js/wheel.js`): los valores revisados.
2. **`params.json`**: valores para todos los teléfonos. Se edita en GitHub (el lápiz ✏️ sobre el archivo) y se guarda directo en `main`, **sin issue, PR ni revisión**. Es la única excepción al proceso, y solo para cambios que no tocan nada más que `params.json`. GitHub Pages lo publica en un par de minutos, y cada teléfono lo lee la próxima vez que abre la app (no hace falta cambiar `VERSION` en `sw.js`).
3. **Este teléfono**: Ajustes → Ajustes finos. Se nota al instante, con una vista previa, y vale solo en ese teléfono. "Copiar mis valores" da las líneas para pegar en `params.json`.

"Lo que tenés primero" (las dos chances, ×2 y ×10) vale igual con cualquier variedad y cualquier cantidad de comidas: el castigo se calcula con la temperatura del día. "Castigo por ingrediente que falta, sin despensa" solo cuenta cuando no tenés nada de ninguna comida.

Un ejemplo de `params.json`:

```json
{
  "WHEEL.frequencyCap": 15,
  "WEIGHTS.effort": 1.5
}
```

Las claves son las de `js/params.js`. Un valor fuera de rango se recorta, una clave desconocida o que empieza con `_` se ignora, y si el archivo no se puede leer la app sigue con la última copia que funcionó: un error de tipeo no rompe nada.

### Cómo está armada

HTML, CSS y JavaScript sin framework ni build.

| Archivo | Qué tiene |
|---|---|
| `js/scoring.js` | El puntaje de cada comida y el sorteo. Módulo puro, con todos los pesos como constantes al principio. |
| `js/wheel.js` | La ruleta del delivery: el tamaño de la porción "¿Y si cocinamos?", el sorteo y el registro de pedidos. Módulo puro, con todos los números en `WHEEL`. |
| `js/wheel-view.js` | La pantalla de la ruleta. |
| `js/params.js` | Los números que se pueden ajustar sin tocar el código: la lista, sus rangos y las tres capas (código, `params.json`, este teléfono). Módulo puro. |
| `params.json` | Valores para todos los teléfonos (ver Ajustes finos). |
| `js/state.js` | El estado (un solo objeto JSON con `schemaVersion`), la despensa y el registro de eventos. |
| `js/storage.js` | Lectura y escritura en `localStorage` (clave `qch:v1`). |
| `js/strings.js` | Todos los textos de la interfaz, para poder agregar otro idioma. |
| `js/dishes.js` | Las comidas iniciales, con sus acompañamientos. |
| `js/recipes.js` | Las recetas de las comidas iniciales. |
| `js/nutrition.js` | Calorías y macros por 100 g de unos 80 alimentos (redondeados de USDA FoodData Central), el cálculo por porción y la lectura de las líneas de una receta. Módulo puro. |
| `js/group.js` | Los grupos de amigos en el teléfono: el código, los nombres, la cola de elecciones que esperan para enviarse, y quién eligió qué en todos tus grupos. |
| `js/app.js` | La interfaz. |
| `sw.js` | El service worker: guarda la app para usarla sin conexión. |
| `netlify/functions/group.mjs` | La función del grupo de amigos (`/api/group`), con un límite de pedidos por teléfono. |
| `netlify/functions/prune.mjs` | Cada hora borra lo que no se guarda: platos de más de 3 días, platos de quien salió, y quien no abre la app hace 60 días. |
| `netlify/store.mjs` | El almacén de los grupos. Los deploy previews usan otro, así las pruebas no llegan a los grupos de verdad. |
| `netlify/group-core.mjs` | Lo que hacen las funciones: crear el grupo, unirse, salir, ponerle nombre, guardar y borrar elecciones, y la limpieza de cada hora. Todo vive en las claves de Netlify Blobs. |
| `netlify.toml`, `package.json` | La configuración de Netlify y la única dependencia, `@netlify/blobs`, solo para la función: la app sigue sin compilar nada. |
| `revisar/` | Una página aparte (no es parte de la app ni se instala) para revisar con quien cocina cuánto trabajo da cada comida inicial y con qué se acompaña. Se abre en `/revisar/`. |
| `test/` | Las pruebas. |
| `tools/sw-version.js` | Calcula y actualiza `VERSION` en `sw.js`. |
| `tools/make_icons.py` | Genera los íconos de `icons/`. |

**Después de cambiar cualquier archivo de la app** hay que actualizar `VERSION` en `sw.js`:

```bash
node tools/sw-version.js --write
```

`VERSION` termina con un hash de los archivos de la app. Ese cambio es lo que hace que los navegadores bajen la versión nueva y muestren el aviso "Hay una versión nueva". Si te olvidás, `node --test` falla y te lo recuerda.

Lo que queda para la v2: autocompletar comidas con IA y recordatorios a la hora de comer (los dos necesitan un servidor).

## La versión de 2021

El programa original en Python está en la rama [`master`](https://github.com/tenache/queComemosHoy/tree/master). Lo que sigue es su descripción original.

### Lo que hay que subir en el programa
Para funcionar, el programa necesita una lista de las comidas y una lista de las guarniciones (incluire un ejemplo de estos dos archivos). Las comidas deben tener las siguientes columnas: comidas, guarniciones, ingredientes, salud, rico, tiempo, costo. Los nombres de las columnas son bastante auto-explicativos, pero vale aclarar que en las columnas de las guarniciones debe haber una lista de las guarniciones que van con esa comida (separadas por comas, sin espacios). En la columna de los ingredientes también va una lista con las mismas características. 
 Luego, se sube otro archivo que es el de las guarniciones, que tiene las columnas: ingredientes, salud, rico, reciente, costo. 
### La idea
 Como verán viendo de los archivos que se suben, la idea es que el programa elija una comida al azar. Digamos que hayamos subido tres posibilidades: guiso, polenta y ravioles. Las garniciones (en realidad acompañamiento), para el giso: no tiene, para la polenta: salsa Bolognesa,salsa Pomarola, para los ravioles: salsa Bolognesa, salsa Pomarola, salsa Mixta, y salsa de Champigniones. El programa elegirá al azar una comida al azar (de entre los platos principales), pero favoreciendo los platos con mayores score en salud, gusto, y menor score en tiempo que nosotros mismos subimos (podemos ahorrarnos este paso, y todas tendrán los mismos scores por default), y luego elegirá una guarnición al azar de entre las posibilidades de ese plato (digamos que haya elegido ravioles, elegirá al azar entre las distintas salsas). También vale aclarar que como le subimos los ingredientes, también tendrá en cuenta la reciencia con la que comimos estos. Si bien nunca hacemos los ravioles de 0, podemos subir como ingrediente "harina"; esto evitará que comamos pastas demasiados días seguidos, por ejempolo. Ahora bien, el programa también hace el proceso inverso, eligiendo una comida a partir de la lista completa de guarniciones primero, y seleccionando entre las comidas posibles (por ejemplo, digamos que haya elegido salsa bolognesa, entonces elegir{a al azar entre ravioles y poolenta). Una vez elegidas las dos comidas mediante los dos m{etodos, las compoara teniendo en cuenta los mismos scores que mencionamos y ofrece lacomida de mayor score). Cuando se haya elegido la commida, aceptada por el usuario(este puede solicitar repetir el poroceso las veces que quiera), se modifican los scores de recienciade as comidas y los ingredientes y el programa est{alisto para elegir una comdia al dia siguiente. Eventualmente quiero que esto sea una apps con notificaciones en el momento justo para salir a comporar los ingredientes necesarios....  

