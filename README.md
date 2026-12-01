# API de incidencias del aula

Implementación del ejercicio sobre el template [template-node-ts-api-mongo](https://github.com/oriolcortes/template-node-ts-api-mongo).

## Instalación y ejecución

```bash
pnpm install
cp .env.example .env
pnpm dev
```

En `.env` basta con configurar:

```env
PORT=3000
```

Para compilar y ejecutar la versión compilada:

```bash
pnpm build
pnpm start:local
```

Detén antes el servidor de desarrollo para evitar conflictos de puerto.

## Carpetas

- **routes:** asocia métodos y URLs HTTP con las funciones del controlador.
- **controllers:** recibe `Request` y `Response`, valida los datos de entrada y decide el código HTTP.
- **services:** contiene las reglas de negocio, como comprobar que no haya títulos duplicados o que exista una incidencia.
- **repositories:** es la única capa que accede y modifica el array de incidencias.
- **interfaces:** define los tipos e interfaces del dominio y de los datos de entrada.

También se utilizan `errors/` para el error HTTP de la aplicación y `middlewares/` para centralizar las respuestas de error.

## Endpoints

| Método | URL                     | Éxito |
| ------ | ----------------------- | ----- |
| GET    | `/health`               | 200   |
| GET    | `/api/v1/incidents`     | 200   |
| GET    | `/api/v1/incidents/:id` | 200   |
| POST   | `/api/v1/incidents`     | 201   |
| PATCH  | `/api/v1/incidents/:id` | 200   |
| DELETE | `/api/v1/incidents/:id` | 200   |

### Ejemplo de listado

```json
{
  "data": [
    {
      "id": 1,
      "title": "Proyector sin señal",
      "priority": "high",
      "resolved": false
    },
    {
      "id": 2,
      "title": "Ratón sustituido",
      "priority": "low",
      "resolved": true
    }
  ]
}
```

### Ejemplo de alta

Petición:

```json
{
  "title": "Teclado del puesto 7",
  "priority": "high"
}
```

Respuesta (201):

```json
{
  "data": {
    "id": 3,
    "title": "Teclado del puesto 7",
    "priority": "high",
    "resolved": false
  }
}
```

### Ejemplo de actualizar

Petición:

```json
{
  "resolved": true
}
```

Respuesta (200):

```json
{
  "data": {
    "id": 1,
    "title": "Proyector sin señal",
    "priority": "high",
    "resolved": true
  }
}
```

### Ejemplo de eliminar

Respuesta (200):

```json
{
  "data": null
}
```

### Errores

Todos los errores siguen este formato:

```json
{
  "error": "Mensaje descriptivo"
}
```

- **400:** ID o datos de entrada no válidos.
- **404:** no existe una incidencia con el ID solicitado.
- **409:** ya existe una incidencia con el mismo título, ignorando mayúsculas y espacios externos.
- **500:** error interno no controlado.

## Recorrido de una petición POST

1. La ruta recibe `POST /api/v1/incidents` y llama al controlador.
2. El controlador comprueba que el body sea un objeto, que `title` sea texto no vacío y que `priority` sea `low` o `high`.
3. El controlador crea un DTO con únicamente `title` y `priority`, sin aceptar `id` ni `resolved` del cliente.
4. El servicio consulta al repositorio para comprobar si ya existe un título equivalente.
5. Si existe, el servicio lanza un error 409 y no se modifica el array. Si no existe, solicita la creación.
6. El repositorio genera el ID, fija `resolved: false`, guarda la incidencia y la devuelve.
7. El controlador responde con HTTP 201 y `{ "data": incidencia }`.

## Sustituir el array por MongoDB

Cambiaría la capa **repositories** para que obtuviera y guardara las incidencias en MongoDB en lugar de utilizar el array. El servicio mantendría las reglas de negocio y no necesitaría conocer los detalles de la base de datos.

## Pruebas

Utiliza `comprobar-api.http` con la extensión REST Client o reproduce las peticiones en Postman/Thunder Client. Las altas se guardan en memoria: al reiniciar el proceso vuelven a aparecer únicamente las dos incidencias iniciales.
