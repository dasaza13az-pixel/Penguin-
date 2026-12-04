CLUB PENGUIN 3D - ISLA BOREAL
Proyecto académico: prototipo 3D desarrollado con JavaScript y Three.js.

FUNCIONES
- Explorar la isla 3D con un pingüino controlado por WASD o flechas.
- Recoger monedas que giran en el escenario.
- Chat local de demostración con filtro de palabras.
- Personalizar nombre y color del pingüino.
- Comprar tres objetos y consultar el inventario.
- Resolver un minijuego de pregunta y obtener monedas.
- Añadir palabras al filtro desde el panel de moderación.

ARQUITECTURA MVC Y ORGANIZACIÓN
- model/: entidades, reglas y componentes del dominio (Penguin, Coin, World,
  EventBus, políticas, estrategias y fábrica).
- view/: interfaz gráfica y presentación (HUDView y styles.css).
- controller/: controladores separados por responsabilidad/caso de uso.
  GameController coordina los controladores especializados; no contiene toda
  la lógica de chat, tienda, personalización y minijuego.
- Cada clase está en su propio archivo.

CLASE ABSTRACTA
Entity es una clase abstracta: impide crear directamente una instancia de Entity
y define update(dt) como operación que las subclases deben implementar.
Penguin y Coin heredan de Entity e implementan update(dt).

CONTRATOS DE INTERFAZ
JavaScript no incluye interfaces nativas. Para hacer explícitos los contratos,
Contracts.js define IChatPolicy e IRewardStrategy como clases contrato cuyos
métodos deben sobrescribirse. WordFilterPolicy implementa IChatPolicy;
CorrectAnswerReward y NoReward implementan IRewardStrategy. Si una implementación
no sobrescribe el método, se lanza un error.

PATRONES DE DISEÑO IMPLEMENTADOS
1. Observer: EventBus permite suscribirse a eventos. PlayerController publica
   coins:changed y coin:collected; GameController se suscribe y actualiza la
   interfaz mediante HUDView. Los controladores también publican cambios de
   monedas e inventario.
2. Strategy: MiniGameController usa estrategias intercambiables de recompensa
   (CorrectAnswerReward y NoReward), sin incluir la regla de recompensa dentro
   de la lógica de presentación del minijuego.
3. Factory Method: ItemFactory.createItems() centraliza la creación y
   definición del catálogo de objetos que utiliza ShopController.

WEBGL
World crea una escena Three.js y un WebGLRenderer para dibujar el mundo 3D.
Se requiere un navegador compatible con WebGL e internet para descargar Three.js
desde jsDelivr.

CÓMO EJECUTAR
1. Descomprime el ZIP.
2. Abre la carpeta del proyecto en VS Code.
3. Ejecuta index.html con Live Server.
4. Se requiere conexión a internet para cargar Three.js desde jsDelivr.
También se puede publicar el contenido de la carpeta raíz en GitHub Pages.

PUBLICACIÓN
Repositorio: https://github.com/dasaza13az-pixel/Club-Penguin-3D_game
GitHub Pages: https://dasaza13az-pixel.github.io/Club-Penguin-3D_game/

LIMITACIONES
- El chat y la moderación son locales; no conectan jugadores reales.
- No hay cuentas, base de datos ni servidor.
- El iglú es decorativo y no tiene editor de muebles.
- La tienda y el inventario funcionan durante la sesión del navegador.

DIAGRAMAS
La carpeta diagramas contiene el diagrama de casos de uso (cinco casos) y el
diagrama de clases. Ambos están en formato Mermaid (.mmd) y pueden abrirse
con un visor/editor compatible con Mermaid.
