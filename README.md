# SquatGym · Análisis y Diseño de Sistemas de Información

![IEEE 830](https://img.shields.io/badge/ERS-IEEE%20830-00629B)
![UML](https://img.shields.io/badge/UML-draw.io-F08705?logo=diagramsdotnet&logoColor=white)
![HTML/CSS/JS](https://img.shields.io/badge/prototipo-HTML%20·%20CSS%20·%20JS-E34F26?logo=html5&logoColor=white)
![UTN FRRe](https://img.shields.io/badge/UTN-FRRe-0a3d62)

**[▶ Probar el prototipo online](https://gustavoffc.github.io/squatgym-analisis-y-diseno/prototipo/)** · entrá con cualquier usuario y contraseña, y elegí un rol.

> **In English:** a management system for a gym with two branches, taken through the whole engineering cycle over two
> university courses: interviews and PIECES analysis, an **IEEE 830** requirements specification, business and domain
> modelling, use case realization with class, CRC and sequence diagrams, layered architecture, **Facade** and **State**
> patterns, and a clickable prototype with role-based access and PDF reports. Team work.

![Pantalla de pagos y egresos del prototipo](docs/prototipo-pagos.jpg)

## El recorrido

| 1. Relevar | 2. Especificar | 3. Modelar | 4. Diseñar | 5. Prototipar |
|---|---|---|---|---|
| Entrevistas, factibilidad y análisis PIECES | Requisitos según IEEE 830 | Casos de uso, actividades y modelo de dominio | Clases, CRC, secuencia, capas y patrones | Pantallas por rol, gráficos y reportes en PDF |

**SquatGym** es un gimnasio ficticio con dos sucursales que encarga un sistema de gestión: socios y cuotas,
personal y asistencias, clases y profesores, kiosco, proveedores y reportes. Lo trabajamos en dos materias seguidas:

| Materia | Año | Qué hicimos |
|---|---|---|
| **Análisis de Sistemas de Información** | 2025 · Grupo 7 | Relevamiento, **ERS según IEEE 830**, casos de uso de negocio, diagramas de actividades y modelo de dominio |
| **Diseño de Sistemas de Información** | 2026 · Grupo 8, *Prisma* | Diseño de reportes (Warnier-Orr), **prototipo navegable**, realización de casos de uso (clases, CRC, secuencia), arquitectura y patrones de diseño |

## Prototipo navegable

[`prototipo/`](prototipo/) es la maqueta funcional del sistema hecha en **HTML, CSS y JavaScript**, sin backend:

El prototipo cubre el módulo de **administración de personal y pagos** que le tocó a nuestro grupo:

- Inicio de sesión por rol (administrador general, encargado de sucursal, secretaria), con un menú distinto para cada uno.
- **Legajos** de empleados, con buscador, y **asistencias** con justificaciones y horas trabajadas.
- **Cronograma** de clases y actividades por sucursal, y **registro de novedades e incidentes**.
- **Pagos y egresos**: proveedores, kiosco y servicios, con tablero de gráficos (Chart.js).
- Reportes exportables a **PDF** (jsPDF): asistencias, pagos y egresos por categoría, con corte de control.
- Hoja de estilos para celular.

Está [online](https://gustavoffc.github.io/squatgym-analisis-y-diseno/prototipo/); también podés abrir `prototipo/index.html` en tu computadora. Los datos de ejemplo son ficticios.

## Documentación

| Archivo | Contenido |
|---|---|
| [`docs/analisis-1-ers-ieee830.pdf`](docs/analisis-1-ers-ieee830.pdf) | Especificación de Requisitos de Software (IEEE 830-1998) de *SquatGym Manager* |
| [`docs/analisis-2-modelado.pdf`](docs/analisis-2-modelado.pdf) | Casos de uso de negocio, diagrama de actividades, modelo de dominio |
| [`docs/diseno-1-primera-entrega.pdf`](docs/diseno-1-primera-entrega.pdf) | Reportes simples y con corte de control: layouts y diagramas de Warnier-Orr |
| [`docs/diseno-2-informe.md`](docs/diseno-2-informe.md) | Segunda entrega: casos de uso del grupo, realización de **Registrar Pago de Cuota** (clases, CRC, secuencia), arquitectura en capas y C&C, y patrones **Facade** y **State** (con diagramas Mermaid) |
| [`diagramas/`](diagramas/) | Fuentes en draw.io de los diagramas de la segunda entrega |
| [`docs/consigna-tpi-diseno-2026.pdf`](docs/consigna-tpi-diseno-2026.pdf) | Consigna del TPI |

## Relacionado

- [`squatgym-expense-engine`](https://github.com/gustavoffc/squatgym-expense-engine): motor de egresos de SquatGym en Python.

> Trabajos en equipo. Los nombres y datos de contacto de integrantes y docentes están censurados.

---

*Universidad Tecnológica Nacional · Facultad Regional Resistencia · Ingeniería en Sistemas de Información · 2.º y 3.er año*
