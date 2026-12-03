# 📰 NewsScrapper

¡Bienvenido a **NewsScrapper**! 🚀 Una herramienta potente y moderna para el scraping de noticias de los principales medios de Argentina, optimizada para la velocidad, la seguridad, la facilidad de uso y la accesibilidad.

<p align="center">
  <img src="public/img/No-Image-Placeholder.svg" alt="NewsScrapper Logo" width="200">
</p>

---

## ✨ Características Destacadas

- 🕷️ **Scraping On-Demand:** Actualización dinámica de noticias en tiempo real para más de 15 medios nacionales e internacionales.
- ✨ **Resumen Consolidado de Portadas:** Panel interactivo que realiza scraping progresivo y concurrente directamente desde la web al solicitarlo.
- 🎨 **Paleta de Colores Personalizada:** Integración completa de la biblioteca de estilos `bootstrap-color-extension.css` para un diseño visual de alta fidelidad basado en el tono "night" (azul oblivion).
- 🔊 **Lectura Inmersiva con Kokoro 82M (IA):** Voces hiperrealistas en español gracias a la integración del modelo de texto a voz (TTS) ultraligero **Kokoro 82M** ejecutado localmente mediante Docker.
- 📥 **Descarga de Noticias en MP3:** Botones de descarga rápida (`📥`) que generan y consolidan el audio de cualquier artículo o resumen completo en un archivo MP3 nombrado de manera ordenada: `medio - fecha - titular.mp3`.
- ⏳ **Pantalla de Espera Premium:** Overlay con efecto de desenfoque de fondo (Glassmorphism) que bloquea la pantalla e informa el estado de procesamiento mientras Kokoro genera el MP3.
- 🎙️ **Personalización de Voz:** Selector dinámico de voces locales (`em_santa`, `em_alex`, `ef_dora`) e indicador numérico de velocidad de lectura.
- ⚡ **Tiempo Real On-Demand:** Sistema síncrono que realiza el scraping del medio seleccionado de manera inmediata en cada cambio, asegurando la frescura absoluta de las noticias.
- 🚫 **Cero Caché (Doble Factor):** Deshabilitación estricta de caché del navegador mediante cabeceras HTTP en el servidor Express (`Cache-Control: no-store`) y etiquetas meta en el `<head>` del HTML.
- 📱 **Interfaz Premium Compacta:** Visualizador web basado en **Bootstrap 5.3** con soporte nativo de **Modo Oscuro** automático (`data-bs-theme`), optimización de contraste en footer de noticias, y un panel de control unificado.
- 🐳 **Optimización Docker Extrema:** Arquitectura modular desacoplada mediante Docker Compose. La aplicación se mantiene ultraliviana delegando el procesamiento de IA al microservicio de Kokoro.
- 🔒 **Seguridad de Grado Bancario:** Soporte para **HTTPS (SSL)**, aislamiento de archivos sensibles y ejecución en entornos aislados.
- 🇦🇷 Cobertura Federal, Militar e Internacional: Scraping optimizado para Infobae, La Nación, Clarín, Crónica, El Cronista, Google News, LMN, Río Negro, Mejor Informado, Noticias NQN, Perfil, TN, Argentina Gob (Noticias), CNN en Español, El País, The Hear (España), Infodefensa, Galaxia Militar y Zona Militar.

---

## 🛠️ Instalación y Configuración

Seguí estos pasos para poner en marcha tu propia instancia de NewsScrapper y el motor de voz de IA:

### 1. Iniciar el Motor de Voz Kokoro 82M 🎙️
Para habilitar la síntesis de voz hiperrealista, debés levantar el contenedor de la API de Kokoro en el puerto `8880`:

```bash
# Navegar al directorio de Kokoro
cd /home/juan/VirtualMachines/Docker/Kokoro/

# Levantar el contenedor
docker compose up -d
```

### 2. Iniciar NewsScrapper 📰

#### Opción A: Ejecución Local (Node.js)
1. **Instalar dependencias:**
   ```bash
   pnpm install
   ```
2. **Iniciar el servidor:**
   ```bash
   pnpm start
   ```

#### Opción B: Ejecución en Docker (Recomendado) 🐳
Si preferís usar Docker para una experiencia más aislada y segura, simplemente ejecutá:

```bash
# Asegurarse de que la red externa de Kokoro esté creada
docker network create kokoro-network

# Levantar el contenedor
docker compose up -d --build
```
*El contenedor se conectará a la red externa `kokoro-network` para comunicarse directamente con el servicio de Kokoro (`kokoro-tts`) de manera segura y eficiente.*

---

## 🌐 Guía de Uso

Una vez iniciado el servidor, podés acceder a la aplicación en:

- 🟢 **HTTP:** [http://localhost:8053](http://localhost:8053)
- 🔵 **HTTPS:** [https://localhost:8053](https://localhost:8053) *(Requiere configuración previa en `/ssl`)*

**¿Cómo funciona?**
Simplemente seleccioná tu medio preferido en el menú desplegable. El visualizador mostrará un spinner de carga dinámico mientras el servidor realiza la extracción del portal. Podés reproducir la noticia en voz alta haciendo clic en el icono `🔊` o descargarla completa en un archivo de audio MP3 de alta definición con el icono `📥`.

---

## 📂 Organización del Proyecto

El código está organizado de forma modular para facilitar su mantenimiento:

- 📂 `server.js`: Núcleo del servidor Express (Gestión de Scraping, API Proxy y Descarga de TTS).
- 📂 `moonshineService.js`: Módulo de síntesis de voz (TTS) con Moonshine Voice para voces Kokoro y Piper en español.
- 📂 `/medios`: Módulos especializados de scraping para cada diario argentino.
- 📂 `/public`: Frontend estático, recursos visuales y almacenamiento de datos JSON.
- 📂 `/ssl`: Directorio para certificados de seguridad.

---

## 🤝 Contribuciones

Si querés mejorar los scrapers existentes o añadir nuevos medios, ¡tus aportes son bienvenidos!

---

<p align="center">
  Desarrollado con 💙 por <b>Juan Gabriel Maioli</b>
</p>
