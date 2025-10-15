# JurisAI Landing Page

Landing page profesional para startup legaltech argentina que desarrolla una plataforma de IA para consultar y analizar fallos de la Corte Suprema de Justicia de la Nación.

## Características

- **Diseño responsive** optimizado para todos los dispositivos
- **Storytelling profesional** con narrativa de frustración/solución
- **Formulario de captura** con redirección automática a Google Forms
- **Testimonios ficticios** de profesionales argentinos
- **Sección de seguridad** y ética jurídica
- **Animaciones suaves** y efectos visuales profesionales

## Configuración del Formulario

Para configurar la redirección a Google Forms:

1. **Crear un formulario en Google Forms:**
   - Ve a [Google Forms](https://forms.google.com)
   - Crea un nuevo formulario
   - Añade un campo de email (obligatorio)
   - Obtén el ID del formulario de la URL

2. **Actualizar el JavaScript:**
   - Abre `script.js`
   - Busca la línea: `const googleFormsUrl = 'https://docs.google.com/forms/d/e/1FAIpQLSdYOUR_FORM_ID_HERE/viewform';`
   - Reemplaza `YOUR_FORM_ID_HERE` con tu ID real del formulario
   - Busca la línea: `params.append('entry.YOUR_EMAIL_FIELD_ID', email);`
   - Reemplaza `YOUR_EMAIL_FIELD_ID` con el ID real del campo de email

3. **Obtener el ID del campo:**
   - En Google Forms, haz clic en "Enviar"
   - Selecciona "Obtener enlace"
   - Marca "Incluir respuestas en la URL"
   - Copia la URL generada y extrae el ID del campo de email

## Estructura de Archivos

```
jurisai-landing/
├── index.html          # Estructura HTML principal
├── styles.css          # Estilos CSS profesionales
├── script.js           # JavaScript para funcionalidad
└── README.md           # Este archivo
```

## Personalización

### Colores Corporativos
Los colores principales están definidos en `styles.css`:
- Azul principal: `#2b6cb0`
- Azul oscuro: `#1a365d`
- Verde éxito: `#38a169`
- Rojo error: `#e53e3e`

### Contenido
- **Título:** "Revolucioná tu acceso a la Justicia Argentina"
- **Subtítulo:** Enfocado en tecnología argentina y simplificación jurídica
- **Testimonios:** Profesionales de Buenos Aires, Córdoba y Rosario
- **Storytelling:** Escenario de abogada laboralista con problema real

## Funcionalidades JavaScript

- **Scroll suave** para navegación
- **Validación de email** en tiempo real
- **Redirección automática** a Google Forms
- **Animaciones** al hacer scroll
- **Efectos hover** en botones y tarjetas
- **Almacenamiento local** de emails capturados

## Responsive Design

La página está optimizada para:
- **Desktop:** 1200px+ (diseño completo)
- **Tablet:** 768px-1199px (adaptación de columnas)
- **Mobile:** <768px (diseño vertical)

## Optimizaciones SEO

- Meta tags optimizados
- Estructura semántica HTML5
- Alt text en imágenes
- Títulos jerárquicos
- Schema markup (opcional)

## Próximos Pasos

1. Configurar Google Forms
2. Subir a hosting (Netlify, Vercel, etc.)
3. Configurar analytics (Google Analytics)
4. A/B testing del formulario
5. Integración con CRM/email marketing

## Soporte

Para dudas sobre la implementación o personalización, revisar:
- Código HTML semántico
- CSS con variables CSS para fácil personalización
- JavaScript modular y comentado
