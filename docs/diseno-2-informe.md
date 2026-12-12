# UNIVERSIDAD TECNOLÓGICA NACIONAL - FACULTAD REGIONAL RESISTENCIA
## CÁTEDRA: DISEÑO DE SISTEMAS DE INFORMACIÓN (DSI)
### TRABAJO PRÁCTICO INTEGRADOR – SEGUNDA ENTREGA
**Sistema:** SquatGym  
**Grupo:** viii) Prisma  
**Actores asignados:** Secretaria y Profesor  
**Caso de Uso Seleccionado:** **Registrar Pago de Cuota**  

---

# ÍNDICE GENERAL DEL INFORME
1. **Actividad 1: Diagrama de Casos de Uso (Secretaria y Profesor)**
   - 1.1. Detalle de Casos de Uso por Actor
   - 1.2. Relaciones de dependencia («include», «extend») y actores secundarios
   - 1.3. Diagrama de Casos de Uso del Grupo Prisma
2. **Actividad 2: Realización del Caso de Uso ("Registrar Pago de Cuota")**
   - 2.1. Descripción de Caso de Uso (Estándar, Alternativos 6.a y 13.a, «include» y «extend»)
   - 2.2. Diagrama de Clases del Caso de Uso (completo con atributos, tipos, métodos, visibilidad y cardinalidad)
   - 2.3. Tarjetas CRC (Clase - Responsabilidad - Colaborador) de todas las clases involucradas
   - 2.4. Diagrama de Secuencia (trazabilidad estricta y acuerdos de cátedra de DSI)
3. **Actividad 3: Arquitectura de Software**
   - 3.1. Identificación y justificación del Estilo Arquitectónico (Bass, Clements, Kazman y Sommerville)
   - 3.2. Vista 1: Vista de Módulos (Organización en Capas / Layered View)
   - 3.3. Vista 2: Vista de Componentes y Conectores (C&C View / Cliente-Servidor Distribuido)
4. **Actividad 4: Patrones de Diseño aplicados al Caso de Uso**
   - 4.1. Análisis y justificación de patrones: Patrón Facade y Patrón State
   - 4.2. Diagramas de Clases de Diseño: Antes vs. Después de la incorporación de patrones

---

# 1. DIAGRAMA DE CASOS DE USO (SECRETARIA Y PROFESOR)

En estricta concordancia con el escenario planteado para **SquatGym** y las funciones del producto (sección 2.2 y 3.1), se definen los casos de uso para los dos actores asignados al grupo **Prisma**: **Secretaria** (atención administrativa, cobranzas y recepción) y **Profesor** (dictado deportivo y control en sala), con la participación de los actores secundarios externos **AFIP** y **Entidad Financiera** (pasarela de pagos digital/bancaria):

### 1.1. Casos de Uso por Actor
- **Secretaria:**
  1. `Inscribir Alumno` («include» `Completar Declaración Jurada de Salud`).
  2. `Registrar Asistencia de Alumnos` («extend» `Aplicar Restricción por Mora`).
  3. `Controlar Asistencia de Profesores`.
  4. **`Registrar Pago de Cuota`** *(Caso de uso seleccionado para la realización)*:
     - «include» `Emitir Recibo Electrónico` (con AFIP).
     - «extend» `Aplicar Descuento o Promoción`.
  5. `Consultar Estado de Cuenta de Alumno`.
  6. `Registrar Venta de Kiosco`.
  7. `Cargar Observación Diaria`.
  8. `Consultar Cronograma y Disponibilidad`.
  9. `Gestionar Reemplazo de Profesor` («include» `Verificar Disponibilidad Docente`; «extend» `Justificar Inasistencia`).
  10. `Enviar Notificaciones`.

- **Profesor:**
  1. `Visualizar Cronograma de Clases Asignadas`.
  2. `Registrar Asistencia de Alumnos en Clase`.
  3. `Registrar Observación de Clase`.
  4. `Consultar Historial de Horas Trabajadas`.
  5. `Visualizar Notificaciones de Agenda`.
  6. `Responder Asignación de Reemplazo`.

### 1.2. Diagrama de Casos de Uso del Grupo Prisma (Mermaid)

```mermaid
flowchart LR
    Sec([Secretaria])
    Prof([Profesor])
    AFIP([<< Actor Secundario >>\nAFIP])
    EntFin([<< Actor Secundario >>\nEntidad Financiera])
    ServNotif([<< Actor Secundario >>\nServicio Notificaciones])

    subgraph Sistema SquatGym
        CU_Inscribir(Inscribir Alumno)
        CU_DDJJ(Completar Declaración\nJurada de Salud)
        CU_AsistAlum(Registrar Asistencia\nde Alumnos)
        CU_RestricMora(Aplicar Restricción\npor Mora)
        
        CU_Pago(<b>Registrar Pago de Cuota</b>\n<i>[CU Seleccionado]</i>)
        CU_Recibo(Emitir Recibo Electrónico)
        CU_Promo(Aplicar Descuento\no Promoción)
        
        CU_EstadoCta(Consultar Estado\nde Cuenta de Alumno)
        CU_VentaKiosco(Registrar Venta de Kiosco)
        CU_Novedad(Cargar Observación Diaria)
        CU_CronoSec(Consultar Cronograma\ny Disponibilidad)
        
        CU_Reemplazo(Gestionar Reemplazo\nde Profesor)
        CU_DispDoc(Verificar Disponibilidad\nDocente)
        CU_Justif(Justificar Inasistencia)

        CU_CronoProf(Visualizar Cronograma\nde Clases Asignadas)
        CU_AsistClase(Registrar Asistencia\nde Alumnos en Clase)
        CU_Obs(Registrar Observaciones\nde Clase)
        CU_Horas(Consultar Historial\nde Horas Trabajadas)
        CU_RespReemp(Responder Asignación\nde Reemplazo)
    end

    %% Relaciones Secretaria
    Sec --> CU_Inscribir
    Sec --> CU_AsistAlum
    Sec --> CU_Pago
    Sec --> CU_EstadoCta
    Sec --> CU_VentaKiosco
    Sec --> CU_Novedad
    Sec --> CU_CronoSec
    Sec --> CU_Reemplazo

    %% Relaciones Include y Extend
    CU_Inscribir -.->|<< include >>| CU_DDJJ
    CU_AsistAlum -.->|<< extend >>| CU_RestricMora
    
    CU_Pago -.->|<< include >>| CU_Recibo
    CU_Pago -.->|<< extend >>| CU_Promo
    CU_Recibo --- AFIP
    CU_Pago --- EntFin

    CU_Reemplazo -.->|<< include >>| CU_DispDoc
    CU_Reemplazo -.->|<< extend >>| CU_Justif
    CU_Reemplazo --- ServNotif

    %% Relaciones Profesor
    Prof --> CU_CronoProf
    Prof --> CU_AsistClase
    Prof --> CU_Obs
    Prof --> CU_Horas
    Prof --> CU_RespReemp
```

---

# 2. REALIZACIÓN DEL CASO DE USO: "Registrar Pago de Cuota"

### 2.1. Descripción de Caso de Uso

#### Información General
- **Nombre:** Registrar Pago de Cuota
- **Actor Principal:** Secretaria
- **Actores Secundarios:** AFIP, Entidad Financiera
- **Precondición:** La Secretaria se encuentra autenticada en el sistema.
- **Poscondición:** Pago registrado, cuota en estado "Pagada", estado del alumno actualizado a "Habilitado", comprobante emitido.

#### Camino Estándar
1. La Secretaria accede a la sección "Cobranzas y Facturación".
2. El sistema muestra las opciones operativas disponibles.
3. La Secretaria selecciona "Registrar Pago".
4. El sistema solicita el DNI del alumno.
5. La Secretaria ingresa el DNI del alumno.
6. El sistema busca y presenta los datos personales, plan contratado y cuotas pendientes de pago del alumno.
7. La Secretaria selecciona la cuota a abonar.
8. El sistema muestra el importe total de la cuota seleccionada.
9. La Secretaria solicita aplicar una bonificación sobre el valor regular.
10. El sistema ejecuta el caso de uso «extend» Aplicar Descuento o Promoción.
11. El sistema actualiza y muestra el monto neto final a abonar.
12. El sistema solicita la selección del medio de pago.
13. La Secretaria selecciona el medio de pago e ingresa los datos de cobro correspondientes.
14. El sistema envía la solicitud de cobro con los datos de la transacción a la Entidad Financiera.
15. La Entidad Financiera autoriza la operación.
16. El sistema confirma la transacción financiera.
17. El sistema registra el pago, actualiza el estado de la cuota a "Pagada" y actualiza la condición del alumno a "Habilitado".
18. El sistema ejecuta el caso de uso «include» Emitir Recibo Electrónico.
19. El sistema envía el recibo digital por correo/WhatsApp al socio.
20. El sistema asienta la transacción en la auditoría del sistema y en la caja del turno activo.
21. El sistema muestra el mensaje de confirmación exitosa junto al resumen de la operación.
22. Fin del caso de uso.

#### Caminos Alternativos Significativos
- **6.a Alumno con retraso en cuotas:**
  - 6.1 El sistema notifica que el alumno tiene cuotas atrasadas y que no está habilitado para registrar nueva cuota.
  - 6.2 Vuelve a 21.
- **13.a Pago rechazado:**
  - 13.1 El sistema notifica que la Entidad Financiera ha rechazado el pago.
  - 13.2 El sistema solicita otro método de pago.
  - 13.3 Vuelve a 9 (o a 12 para seleccionar otro medio).

#### Caso de Uso «include»
- **Nombre:** Emitir Recibo Electrónico
- **Actor Principal:** Invocado internamente por el sistema (desde el CU Registrar Pago de Cuota)
- **Actor Secundario:** AFIP
- **Precondición:** Existe un pago registrado satisfactoriamente en el sistema.
- **Poscondición:** Recibo electrónico generado con CAE, fecha de vencimiento y numeración fiscal oficial.
- **Camino Estándar:**
  1. El sistema recopila los datos fiscales del establecimiento emisor, datos del alumno y los importes del pago registrado.
  2. El sistema estructura la solicitud electrónica y la envía al servicio web de AFIP.
  3. La AFIP procesa el pedido y retorna el Código de Autorización Electrónico (CAE), la fecha de vencimiento asociada y el número oficial asignado al comprobante.
  4. El sistema genera el documento digital del recibo incorporando el CAE, el código de barras oficial y la firma fiscal requerida.
  5. El sistema asocia y persiste el recibo digital en el registro histórico del pago.
  6. Fin del caso de uso.

#### Caso de Uso «extend»
- **Nombre:** Aplicar Descuento o Promoción
- **Actor Principal:** Secretaria
- **Precondición:** Se encuentra seleccionada una cuota pendiente y se está ejecutando el CU Registrar Pago de Cuota.
- **Punto de Extensión:** Paso 9 del caso de uso Registrar Pago de Cuota (antes de solicitar el medio de pago).
- **Poscondición:** Descuento aplicado y valor total de la cuota recalculado con la bonificación correspondiente.
- **Camino Estándar:**
  1. El sistema consulta y muestra en pantalla el listado de promociones y convenios vigentes.
  2. La Secretaria selecciona la bonificación aplicable.
  3. El sistema valida que el alumno cumpla con las condiciones requeridas por la promoción seleccionada.
  4. El sistema calcula el porcentaje o importe a descontar y deduce dicho valor del total de la cuota.
  5. El sistema registra el descuento asociado a la transacción.
  6. Fin del caso de uso.

---

### 2.2. Diagrama de Clases del Caso de Uso (Completo)

Construido con todas las clases, atributos tipados, métodos, visibilidad (`+` pública, `-` privada), cardinalidades y flechas de navegabilidad:

```mermaid
classDiagram
    class UIRegistrarPago {
        +create()
        +mostrarOpciones()
        +solicitarDni()
        +mostrarDatosYCuotas(datos: Alumno, cuotas: List~Cuota~)
        +mostrarImporteTotal(monto: double)
        +mostrarPromociones(promos: List~Promocion~)
        +mostrarMontoNetoFinal(montoNeto: double)
        +solicitarMedioPago()
        +mostrarConfirmacionExito(resumen: String)
        +mostrarAlertaCuotasAtrasadas()
        +mostrarErrorPagoRechazado(motivo: String)
        +destroy()
    }

    class CTRLRegistrarPago {
        +create()
        +iniciarRegistroPago()
        +ingresarDni(dni: String)
        +seleccionarCuota(idCuota: int)
        +solicitarBonificacion()
        +seleccionarPromocion(idPromocion: int)
        +procesarPago(medio: String, datosCobro: String)
        +cancelarOperacion()
    }

    class SquatGym {
        -cuit: String
        -razonSocial: String
        -direccion: String
        +buscarAlumno(dni: String): Alumno
        +obtenerPromocionesVigentes(): List~Promocion~
        +solicitarCobro(monto: double, medio: String, datos: String): boolean
        +registrarTransaccionPago(idCuota: int, medio: String, monto: double, codTrans: String): Pago
        +emitirReciboElectronico(pago: Pago): ReciboElectronico
        +enviarReciboDigital(recibo: ReciboElectronico, contacto: String): boolean
        +registrarAuditoria(usuario: String, operacion: String, detalle: String)
        +registrarEnCaja(monto: double, medio: String)
    }

    class Alumno {
        -idAlumno: int
        -dni: String
        -nombre: String
        -apellido: String
        -email: String
        -telefono: String
        -planContratado: String
        -estadoAcceso: String
        +getIdAlumno(): int
        +getDni(): String
        +getNombreCompleto(): String
        +getPlanContratado(): String
        +getContacto(): String
        +estaHabilitado(): boolean
        +setEstado(nuevoEstado: String)
        +obtenerCuotasPendientes(): List~Cuota~
    }

    class Cuota {
        -idCuota: int
        -periodoMes: int
        -periodoAnio: int
        -montoBase: double
        -montoFinal: double
        -fechaVencimiento: Date
        -estadoCuota: String
        +getIdCuota(): int
        +getMontoBase(): double
        +getMontoFinal(): double
        +aplicarDescuento(promo: Promocion): double
        +setEstado(nuevoEstado: String)
    }

    class Promocion {
        -idPromocion: int
        -nombre: String
        -porcentajeDescuento: double
        -vigente: boolean
        +getIdPromocion(): int
        +getPorcentajeDescuento(): double
        +validarCondiciones(alumno: Alumno): boolean
    }

    class Pago {
        -idPago: int
        -fechaHora: DateTime
        -montoAbonado: double
        -codigoTransaccion: String
        -estadoPago: String
        +getIdPago(): int
        +getMontoAbonado(): double
        +setRecibo(recibo: ReciboElectronico)
    }

    class MedioDePago {
        -idMedio: int
        -tipoMedio: String
        -datosEmisor: String
        +getTipoMedio(): String
    }

    class ReciboElectronico {
        -nroComprobante: String
        -puntoVenta: int
        -cae: String
        -fechaVtoCae: Date
        -importeTotal: double
        +getCae(): String
        +getNroComprobante(): String
    }

    class CajaTurno {
        -idCaja: int
        -fecha: Date
        -totalEfectivo: double
        -totalDigital: double
        -estadoCaja: String
        +registrarIngreso(monto: double, medio: String)
    }

    class Auditoria {
        -idLog: int
        -usuario: String
        -fechaHora: DateTime
        -operacion: String
        -detalle: String
    }

    %% Navegabilidad y Asociaciones
    UIRegistrarPago ..> CTRLRegistrarPago : invoca eventos
    CTRLRegistrarPago --> UIRegistrarPago : crea y gestiona
    CTRLRegistrarPago --> SquatGym : invoca servicios
    SquatGym "1" --> "*" Alumno : registra
    SquatGym "1" --> "*" Promocion : administra
    SquatGym "1" --> "1" CajaTurno : opera
    SquatGym "1" --> "*" Auditoria : registra

    Alumno "1" --> "1..*" Cuota : tiene asignadas
    Cuota "1" --> "0..1" Pago : cancelada por
    Pago "1" --> "1" MedioDePago : utiliza
    Pago "1" --> "0..1" Promocion : aplica
    Pago "1" --> "1" ReciboElectronico : posee
```

---

### 2.3. Tarjetas CRC (Class - Responsibility - Collaborator)

#### Tarjeta CRC 1: `UIRegistrarPago`
| Clase: `UIRegistrarPago` | Tipo: Interfaz (Frontera) |
| :--- | :--- |
| **Responsabilidades:** | **Colaboradores:** |
| 1. Presentar opciones operativas de facturación al usuario. | `CTRLRegistrarPago` |
| 2. Solicitar y capturar DNI, selección de cuota y medio de pago. | |
| 3. Mostrar datos personales, plan, cuotas pendientes e importes netos. | |
| 4. Desplegar listado de promociones y advertencias de cuotas atrasadas o pagos rechazados. | |
| 5. Desplegar mensaje de confirmación exitosa y resumen de la operación. | |

#### Tarjeta CRC 2: `CTRLRegistrarPago`
| Clase: `CTRLRegistrarPago` | Tipo: Controlador de Caso de Uso |
| :--- | :--- |
| **Responsabilidades:** | **Colaboradores:** |
| 1. Crear y gestionar el ciclo de vida de `UIRegistrarPago`. | `UIRegistrarPago` |
| 2. Coordinar el flujo de datos entre la UI y la clase `SquatGym`. | `SquatGym` |
| 3. Solicitar la búsqueda de alumnos y cuotas al modelo. | `Alumno`, `Cuota` |
| 4. Coordinar la ejecución del extend de promociones y el cobro. | `Promocion`, `Pago` |
| 5. Destruir la vista `UIRegistrarPago` al finalizar el caso de uso. | |

#### Tarjeta CRC 3: `SquatGym`
| Clase: `SquatGym` | Tipo: Fachada de Negocio / Sistema |
| :--- | :--- |
| **Responsabilidades:** | **Colaboradores:** |
| 1. Conocer las colecciones generales de Alumnos, Promociones y Caja. | `Alumno`, `Promocion` |
| 2. Localizar al alumno mediante búsqueda indexada por DNI. | `Cuota`, `Pago` |
| 3. Comunicarse con la `EntidadFinanciera` para procesar la transacción de cobro. | `ReciboElectronico` |
| 4. Orquestar la creación del objeto `Pago` y la emisión del recibo con `AFIP`. | `CajaTurno`, `Auditoria` |
| 5. Asentar la operación en `CajaTurno` y registrar el log en `Auditoria`. | |

#### Tarjeta CRC 4: `Alumno`
| Clase: `Alumno` | Tipo: Entidad de Dominio |
| :--- | :--- |
| **Responsabilidades:** | **Colaboradores:** |
| 1. Mantener datos filiatorios, plan contratado y estado de acceso. | `Cuota` |
| 2. Informar si está habilitado o si registra cuotas atrasadas impagas. | |
| 3. Proveer la lista de sus cuotas pendientes. | |
| 4. Actualizar su estado a "Habilitado" una vez cancelada la deuda. | |

#### Tarjeta CRC 5: `Cuota`
| Clase: `Cuota` | Tipo: Entidad de Dominio |
| :--- | :--- |
| **Responsabilidades:** | **Colaboradores:** |
| 1. Almacenar período, vencimiento, monto base y monto final. | `Pago` |
| 2. Aplicar deducción porcentual según la promoción seleccionada. | `Promocion` |
| 3. Actualizar su estado interno a "Pagada". | |

#### Tarjeta CRC 6: `Promocion`
| Clase: `Promocion` | Tipo: Entidad de Dominio |
| :--- | :--- |
| **Responsabilidades:** | **Colaboradores:** |
| 1. Mantener nombre del beneficio, vigencia y porcentaje de deducción. | `Alumno` |
| 2. Validar que el alumno cumpla las condiciones requeridas por la promoción. | |

#### Tarjeta CRC 7: `Pago`
| Clase: `Pago` | Tipo: Entidad de Dominio |
| :--- | :--- |
| **Responsabilidades:** | **Colaboradores:** |
| 1. Registrar fecha, hora, monto cancelado y código de autorización bancaria. | `MedioDePago` |
| 2. Vincular el medio de pago, la promoción aplicada y el recibo fiscal. | `ReciboElectronico` |

#### Tarjeta CRC 8: `MedioDePago`
| Clase: `MedioDePago` | Tipo: Entidad / Componente |
| :--- | :--- |
| **Responsabilidades:** | **Colaboradores:** |
| 1. Identificar el canal de pago (Tarjeta, Transferencia, QR, Efectivo). | `EntidadFinanciera` |

#### Tarjeta CRC 9: `ReciboElectronico`
| Clase: `ReciboElectronico` | Tipo: Entidad / Facturación Fiscal |
| :--- | :--- |
| **Responsabilidades:** | **Colaboradores:** |
| 1. Almacenar CAE, fecha de vencimiento fiscal, número oficial e importe total. | `AFIP` |
| 2. Generar el documento digital con firma y código de barras. | |

#### Tarjeta CRC 10: `CajaTurno`
| Clase: `CajaTurno` | Tipo: Entidad Operativa |
| :--- | :--- |
| **Responsabilidades:** | **Colaboradores:** |
| 1. Acumular los ingresos de cobranza del turno activo discriminados por medio. | `SquatGym` |

#### Tarjeta CRC 11: `Auditoria`
| Clase: `Auditoria` | Tipo: Entidad de Soporte |
| :--- | :--- |
| **Responsabilidades:** | **Colaboradores:** |
| 1. Registrar de manera inmutable usuario, fecha, hora, operación e id de transacción. | `SquatGym` |

---

### 2.4. Diagrama de Secuencia (DS)

Alineado punto por punto con la descripción provista por el usuario y los **acuerdos de cátedra de DSI (UTN FRRe)**:
- Paso a paso trazable con el camino estándar (pasos 1 a 22).
- Búsqueda indexada por DNI: `getAlumno(dni)` sobre `LTA[*]:Alumno`.
- Camino alternativo 6.a modelado en fragmento `alt` si el alumno no está habilitado por cuotas atrasadas.
- Extend `Aplicar Descuento o Promoción` en los pasos 9 a 11.
- Interacción con `:EntidadFinanciera` (pasos 14 a 16) y camino alternativo 13.a si el cobro es rechazado.
- Creación de instancia `Pago` y actualización de estados (`cuota.setEstado("Pagada")`, `alumno.setEstado("Habilitado")`).
- Include `Emitir Recibo Electrónico` interactuando con `:AFIP` (paso 18).
- Registro en `CajaTurno` y `Auditoria` (paso 20).
- Destrucción final (`destroy()`) de la UI ejecutada por el controlador.

```mermaid
sequenceDiagram
    autonumber
    actor Sec as Secretaria
    participant UI as :UIRegistrarPago
    participant CTRL as :CTRLRegistrarPago
    participant SIS as :SquatGym
    participant LTA as LTA[*]:Alumno
    participant a as a:Alumno
    participant c as c:Cuota
    participant LTP as LTP[*]:Promocion
    participant promo as promo:Promocion
    participant entFin as :EntidadFinanciera
    participant p as p:Pago
    participant afip as :AFIP
    participant rec as rec:ReciboElectronico
    participant caja as caja:CajaTurno
    participant aud as aud:Auditoria

    %% Pasos 1 a 3
    Sec ->> CTRL: iniciarRegistroPago()
    activate CTRL
    CTRL ->> UI: create()
    activate UI
    CTRL ->> UI: mostrarOpciones()
    UI -->> Sec: 2. Muestra opciones operativas disponibles
    
    Sec ->> UI: 3. Selecciona "Registrar Pago"
    UI ->> CTRL: solicitarDni()
    CTRL ->> UI: pedirDni()
    UI -->> Sec: 4. Solicita el DNI del alumno

    %% Pasos 4 a 6
    Sec ->> UI: 5. Ingresa el DNI del alumno
    UI ->> CTRL: ingresarDni(dni)
    
    CTRL ->> SIS: buscarAlumno(dni)
    activate SIS
    %% Búsqueda indexada acordada por cátedra
    SIS ->> LTA: getAlumno(dni)
    activate LTA
    LTA -->> SIS: a
    deactivate LTA
    
    SIS ->> a: estaHabilitado()
    activate a
    a -->> SIS: habilitado
    deactivate a

    alt habilitado == false (Camino Alternativo 6.a)
        SIS -->> CTRL: alumnoConRetraso
        CTRL ->> UI: mostrarAlertaCuotasAtrasadas()
        UI -->> Sec: 6.1 Notifica cuotas atrasadas e inhabilitación
        %% 6.2 Vuelve a 21 (Fin con mensaje)
    else habilitado == true (Camino Estándar)
        SIS ->> a: obtenerCuotasPendientes()
        activate a
        a -->> SIS: LTC
        deactivate a
        SIS -->> CTRL: a, LTC
        deactivate SIS

        CTRL ->> UI: mostrarDatosYCuotas(a, LTC)
        UI -->> Sec: 6. Presenta datos personales, plan contratado y cuotas pendientes

        %% Pasos 7 y 8
        Sec ->> UI: 7. Selecciona cuota a abonar
        UI ->> CTRL: seleccionarCuota(idCuota)
        CTRL ->> c: getMontoBase()
        activate c
        c -->> CTRL: montoTotal
        deactivate c
        CTRL ->> UI: mostrarImporteTotal(montoTotal)
        UI -->> Sec: 8. Muestra importe total de la cuota seleccionada

        %% Pasos 9 a 11: Caso de Uso «extend» Aplicar Descuento o Promoción
        Sec ->> UI: 9. Solicita aplicar bonificación
        UI ->> CTRL: solicitarBonificacion()
        CTRL ->> SIS: obtenerPromocionesVigentes()
        activate SIS
        SIS -->> CTRL: LTP
        deactivate SIS
        CTRL ->> UI: mostrarPromociones(LTP)
        UI -->> Sec: Muestra listado de promociones y convenios vigentes

        Sec ->> UI: Selecciona bonificación aplicable
        UI ->> CTRL: seleccionarPromocion(idPromocion)
        CTRL ->> promo: validarCondiciones(a)
        activate promo
        promo -->> CTRL: true
        deactivate promo
        CTRL ->> c: aplicarDescuento(promo)
        activate c
        c -->> CTRL: montoNetoFinal
        deactivate c
        CTRL ->> UI: mostrarMontoNetoFinal(montoNetoFinal)
        UI -->> Sec: 11. Actualiza y muestra el monto neto final a abonar

        %% Pasos 12 a 16: Selección de medio y autorización financiera
        UI -->> Sec: 12. Solicita selección del medio de pago
        Sec ->> UI: 13. Selecciona medio de pago e ingresa datos de cobro
        UI ->> CTRL: procesarPago(medio, datosCobro)

        CTRL ->> SIS: solicitarCobro(montoNetoFinal, medio, datosCobro)
        activate SIS
        SIS ->> entFin: enviarSolicitudCobro(datosCobro, montoNetoFinal)
        activate entFin

        alt Pago Rechazado (Camino Alternativo 13.a)
            entFin -->> SIS: rechazoTransaccion
            deactivate entFin
            SIS -->> CTRL: errorPagoRechazado
            CTRL ->> UI: mostrarErrorPagoRechazado("Pago rechazado por entidad")
            UI -->> Sec: 13.1 Notifica rechazo y solicita otro método
        else Pago Autorizado (Camino Estándar)
            activate entFin
            entFin -->> SIS: autorizacionExitosa, codTransaccion
            deactivate entFin
            
            %% Paso 17: Registro del pago y actualización de estados
            SIS ->> p: create(montoNetoFinal, medio, codTransaccion)
            activate p
            p -->> SIS: p
            deactivate p
            SIS ->> c: setEstado("Pagada")
            SIS ->> a: setEstado("Habilitado")

            %% Paso 18: Caso de Uso «include» Emitir Recibo Electrónico
            SIS ->> afip: solicitarCAE(datosFiscales, a, montoNetoFinal)
            activate afip
            afip -->> SIS: cae, fechaVtoCae, nroComprobante
            deactivate afip
            SIS ->> rec: create(nroComprobante, cae, fechaVtoCae, montoNetoFinal)
            activate rec
            rec -->> SIS: rec
            deactivate rec
            SIS ->> p: setRecibo(rec)

            %% Paso 19: Envío digital
            SIS ->> a: getContacto()
            activate a
            a -->> SIS: contacto
            deactivate a
            SIS ->> SIS: enviarReciboDigital(rec, contacto)

            %% Paso 20: Asiento en auditoría y caja de turno
            SIS ->> caja: registrarIngreso(montoNetoFinal, medio)
            SIS ->> aud: create("Secretaria", "Registro Pago Cuota", idCuota)

            %% Pasos 21 y 22: Confirmación y fin
            SIS -->> CTRL: exitoOperacion
            deactivate SIS
            CTRL ->> UI: mostrarConfirmacionExito("Pago confirmado y recibo emitido")
            UI -->> Sec: 21. Muestra confirmación exitosa y resumen
        end
    end

    CTRL ->> UI: destroy()
    deactivate UI
    deactivate CTRL
```

---

# 3. ARQUITECTURA DE SOFTWARE (SISTEMA COMPLETO)

Considerando los casos de uso prioritarios del sistema completo **SquatGym** (Cobro de cuotas con AFIP y Entidad Financiera, Control de asistencia en tiempo real multisede, y Reemplazos docentes), se adopta una:

> **Arquitectura Cliente-Servidor Multinivel (Multi-Tier) basada en Web con Estructura Interna en Capas (Layered Architecture).**

### Justificación Teórica (Bass, Clements, Kazman y Sommerville):
1. **Cliente Liviano (Thin-Client):** Acceso universal vía navegador web desde cualquier terminal PC de recepción o dispositivo móvil personal sin requerir instalación local.
2. **Centralización y Consistencia Multisede:** Los pagos impactan en un cluster centralizado de base de datos relacional en la nube. De este modo, si un alumno abona en la Sede Resistencia, su estado se actualiza instantáneamente a "Habilitado" en los molinetes de la Sede Corrientes.
3. **Desacoplamiento Estricto en Capas:** Aísla las reglas financieras (moras, cálculo de descuentos, altas proporcionales) de la interfaz de usuario y de los drivers de persistencia.
4. **Seguridad Fiscal y Financiera:** Las comunicaciones criptográficas con AFIP (certificados X.509) y con la Entidad Financiera (tokens OAuth2/REST) se canalizan exclusivamente desde el Servidor de Aplicaciones, sin exponer claves en los clientes.

### 3.1. Vista 1: Vista de Módulos (Layered View)
Estructura el software en cuatro capas lógicas con acoplamiento descendente:

```mermaid
flowchart TD
    subgraph CapaPresentacion ["Capa de Presentación (Frontend SPA Web)"]
        UI_Sec["Módulo UI Secretaría\n(Cobranzas, Inscripciones, Molinete)"]
        UI_Prof["Módulo UI Profesor\n(Toma Asistencia, Cronograma)"]
        UI_Enc["Módulo UI Encargado\n(Supervisión, Cierre Caja, Stock)"]
        UI_Alum["Módulo UI Alumno\n(Portal Socios, Autopago)"]
    end

    subgraph CapaAplicacion ["Capa de Aplicación (Application Service Layer)"]
        CTRL_Pagos["Controlador Facturación y Cobros"]
        CTRL_Asist["Controlador Gestión Asistencia"]
        CTRL_Reemp["Controlador Gestión Reemplazos"]
        Serv_Auth["Servicio Seguridad y Autenticación (JWT)"]
        Serv_AFIP["Servicio de Enlace Fiscal AFIP"]
        Serv_Financiero["Servicio Pasarela de Pagos Digital"]
    end

    subgraph CapaDominio ["Capa de Dominio (Business Domain Layer)"]
        Model_Gym["SquatGym (Fachada del Negocio)"]
        Model_Socios["Entidades Socios (Alumno, DeclaraciónJurada)"]
        Model_Finanzas["Entidades Finanzas (Cuota, Pago, ReciboElectrónico, Promoción, CajaTurno)"]
        Model_Academico["Entidades Grilla (Clase, Cronograma, Profesor)"]
        Model_Auditoria["Entidades Soporte (Auditoría)"]
    end

    subgraph CapaPersistencia ["Capa de Persistencia y Acceso a Datos (DAL)"]
        DAO_Pagos["Repositorio de Pagos y Cuotas"]
        DAO_Alumnos["Repositorio de Alumnos"]
        DAO_Auditoria["Repositorio de Auditoría"]
        DAO_Caja["Repositorio de Cajas"]
        ORM["Mapeador Objeto-Relacional (Hibernate / EF Core)"]
    end

    CapaPresentacion -->|HTTPS REST / JSON| CapaAplicacion
    CapaAplicacion --> CapaDominio
    CapaDominio --> CapaPersistencia
```

### 3.2. Vista 2: Vista de Componentes y Conectores (C&C View)
Describe la topología de ejecución física distribuida:

```mermaid
flowchart LR
    subgraph TerminalesClientes ["Nodos Clientes Distribuidos"]
        PC_Sec["Navegador PC\n(Sedes 1 y 2 - Mostrador)"]
        Molinete["Terminal Lector IoT\n(Control Acceso Molinete)"]
        Movil_Prof["Navegador Móvil\n(Profesores en Sala)"]
    end

    subgraph ServidorCloud ["Plataforma Centralizada Cloud"]
        RevProxy["Reverse Proxy / API Gateway\n(Nginx TLS)"]
        AppServer["Servidor de Aplicaciones REST\n(Node.js / Java Spring)"]
        WorkerQueue["Gestor de Tareas Asíncronas\n(Redis / Celery)"]
        DB_Master[("Base de Datos Central\nPostgreSQL Cluster")]
    end

    subgraph ServiciosExternos ["Servicios Externos Integrados"]
        AFIP_WS["Servidor AFIP\n(WSFEv1 Facturación SOAP/TLS)"]
        EntFin_API["Entidad Financiera\n(Pasarela Pagos REST API)"]
        WSP_API["WhatsApp Business API\n(Envío de Recibos)"]
    end

    PC_Sec -->|HTTPS / TLS| RevProxy
    Molinete -->|TCP / REST Local| RevProxy
    Movil_Prof -->|HTTPS / TLS| RevProxy
    RevProxy -->|HTTP Interno Balanceado| AppServer
    AppServer -->|Conexión JDBC / SQL| DB_Master
    AppServer -->|Mensajería / Eventos| WorkerQueue
    WorkerQueue -->|TCP| DB_Master
    AppServer -->|SOAP / HTTPS / X.509| AFIP_WS
    AppServer -->|REST / HTTPS / OAuth2| EntFin_API
    WorkerQueue -->|REST / HTTPS| WSP_API
```

---

# 4. PATRONES DE DISEÑO APLICADOS A "REGISTRAR PAGO DE CUOTA"

En estricta observancia de la consigna (*"analizar la posibilidad de uso de un patrón que adecue a la solución propuesta, mostrar los cambios propuestos y justificar su selección"*), se selecciona e implementa **1 único patrón de diseño** idóneo para el caso de uso:

> **Patrón Estructural: FACADE (Fachada) - Gang of Four (GoF)**

---

### 4.1. Análisis y Justificación del Patrón Seleccionado

#### A) Clasificación teórica (GoF y Cátedra DSI)
- **Categoría:** Patrón Estructural.
- **Propósito:** Proporcionar una interfaz unificada y de alto nivel a un conjunto de interfaces en un subsistema. Define una interfaz simplificada que facilita el uso del subsistema, desacoplando a los clientes de sus clases internas.

#### B) Pista clave de la cátedra
> *"¿Hay un subsistema complejo externo que requiere una interfaz unificada y simple para no acoplar el dominio? $\rightarrow$ **Patrón Facade (Fachada)**."*

#### C) Problema específico en el Caso de Uso "Registrar Pago de Cuota"
En el paso 18 del caso de uso estándar, se invoca el caso de uso «include» Emitir Recibo Electrónico. Para generar un comprobante fiscal válido en Argentina, el sistema debe interactuar obligatoriamente con los servidores de **AFIP** (Administración Federal de Ingresos Públicos).

La comunicación con AFIP conforma un **subsistema externo altamente complejo** que involucra:
1. **Autenticación criptográfica (WSAA):** El sistema debe conectarse al servicio *Web Service de Autenticación y Autorización*, firmar digitalmente una solicitud CMS (PKCS#7) empleando un certificado digital X.509 y clave privada del gimnasio, y obtener un *Ticket de Acceso* temporal (Token y Sign) con expiración de 12 horas.
2. **Facturación electrónica (WSFEv1):** Luego debe conectarse al *Web Service de Facturación Electrónica versión 1*, estructurar un documento XML con namespaces específicos, encapsularlo en un sobre SOAP 1.2, invocar la operación FECAESolicitar, y parsear la respuesta para extraer el CAE (*Código de Autorización Electrónico*), fecha de vencimiento y número oficial asignado.

**Consecuencias de no aplicar el patrón (Diseño inicial sin Facade):**  
Si la clase del dominio SquatGym o Pago gestionara directamente estas operaciones, quedaría fuertemente acoplada a librerías criptográficas de bajo nivel, parsers SOAP/XML y URLs de AFIP, vulnerando el principio de **Responsabilidad Única (SRP)** y dificultando enormemente el mantenimiento, las pruebas unitarias y la evolución del sistema ante cambios de la normativa fiscal.

---

### 4.2. Implementación Detallada en el Sistema SquatGym

Se introduce la clase **FachadaAFIP**, la cual centraliza y encapsula toda la complejidad técnica de la facturación electrónica.

#### Clases y roles involucrados:
1. **SquatGym (Cliente):**  
   Clase controladora del negocio. No conoce SOAP ni certificados criptográficos. Para emitir el comprobante, simplemente invoca:  
   
achadaAfip.solicitarCAE(datosFiscales, alumno, monto)
2. **FachadaAFIP (Fachada):**  
   Encapsula el subsistema AFIP. Coordina a los servicios internos ServicioWSAA y ServicioWSFEv1. Mantiene en memoria caché el *Ticket de Acceso* vigente (evitando solicitar autenticación en cada pago mientras el token no haya expirado) y delega la solicitud de facturación.
3. **ServicioWSAA (Clase de Subsistema 1):**  
   Gestiona la autenticación con certificados X.509, claves criptográficas y generación de tickets TokenSign.
4. **ServicioWSFEv1 (Clase de Subsistema 2):**  
   Construye las tramas SOAP/XML de facturación, valida el punto de venta y número de comprobante, y ejecuta la llamada remota al método FECAESolicitar.
5. **ReciboElectronico (Entidad generada):**  
   Recibe el CAE obtenido, fecha de vencimiento y número oficial, quedando asociado a la entidad Pago.

#### Flujo de ejecución paso a paso:
1. Al confirmarse el pago, SquatGym llama a 
achadaAfip.solicitarCAE(...).
2. FachadaAFIP consulta a ServicioWSAA.validarTicketVigente(). Si expiró o es el primer pago del turno, invoca ServicioWSAA.autenticarConCertificado() y obtiene un nuevo TokenSign.
3. FachadaAFIP invoca ServicioWSFEv1.armarSobreSOAP(...) estructurando los montos netos, IVA y datos del socio.
4. FachadaAFIP solicita la autorización mediante ServicioWSFEv1.autorizarComprobante(...).
5. AFIP responde exitosamente retornando el CAE y la fecha de vencimiento.
6. FachadaAFIP empaqueta estos datos en un objeto liviano de retorno (DatosCAE) y se lo entrega a SquatGym.
7. SquatGym instancia ReciboElectronico.create(...) con el CAE oficial y lo vincula al Pago.

---

### 4.3. Diagrama de Clases del Patrón de Diseño (Únicamente Clases Involucradas)

A continuación se presenta el Diagrama de Clases de Diseño enfocado **exclusivamente en las clases involucradas en el patrón**, garantizando concisión y legibilidad:

`mermaid
classDiagram
    note for SquatGym "Cliente del Patrón:\nInteractúa únicamente con la Fachada\nsin conocer detalles de SOAP o criptografía."
    note for FachadaAFIP "<<Facade>>\nOculta la complejidad de autenticación\ny facturación electrónica de AFIP."
    note for ServicioWSAA "Clase de Subsistema AFIP:\nAutenticación X.509 y Ticket de Acceso (Token / Sign)"
    note for ServicioWSFEv1 "Clase de Subsistema AFIP:\nEstructuración SOAP y llamada FECAESolicitar"

    class SquatGym {
        -cuit: String
        -razonSocial: String
        -direccion: String
        -fachadaAfip: FachadaAFIP
        +emitirReciboElectronico(pago: Pago): ReciboElectronico
        +registrarTransaccionPago(idCuota: int, medio: String, monto: double, codTrans: String): Pago
    }

    class FachadaAFIP {
        -wsAuth: ServicioWSAA
        -wsFactura: ServicioWSFEv1
        +solicitarCAE(datosFiscales: String, alumno: Alumno, monto: double): DatosCAE
    }

    class ServicioWSAA {
        -certificadoX509: String
        -clavePrivada: String
        -urlWsaa: String
        +autenticarConCertificado(): TokenSign
        +validarTicketVigente(): boolean
    }

    class ServicioWSFEv1 {
        -puntoVenta: int
        -tipoComprobante: int
        -urlWsfe: String
        +armarSobreSOAP(req: SolicitudFactura): XML
        +autorizarComprobante(token: TokenSign, xml: XML): RespuestaCAE
    }

    class ReciboElectronico {
        -nroComprobante: String
        -puntoVenta: int
        -cae: String
        -fechaVtoCae: Date
        -importeTotal: double
        +create(nroComprobante: String, cae: String, fechaVtoCae: Date, importeTotal: double)
        +getCae(): String
        +getNroComprobante(): String
    }

    SquatGym --> FachadaAFIP : "solicita CAE (interfaz simple)"
    SquatGym --> ReciboElectronico : "crea y asocia"
    FachadaAFIP --> ServicioWSAA : "obtiene Token/Sign"
    FachadaAFIP --> ServicioWSFEv1 : "solicita autorización SOAP"
`

> **Nota:** Este diagrama de clases se encuentra incorporado como página independiente y diagramado con los estilos oficiales en el archivo Draw.io:  
> - **	pi drawio.xml** $\rightarrow$ Página: **3. Patrón de Diseño (Facade)**.  
> - **Diagramas_TPI2_SquatGym_Prisma.drawio** $\rightarrow$ Página: **3. Patrón de Diseño (Facade)**.

---

### 4.4. Beneficios y Principios de Diseño Obtenidos

1. **Bajo Acoplamiento (Loose Coupling):**  
   El dominio del gimnasio (SquatGym, Pago) desconoce por completo las tecnologías de red de AFIP (SOAP, XML, WSDL, certificados PEM/DER). Si AFIP actualiza su versión de servicio (por ejemplo, a WSFEv2 o REST), solo se modifica FachadaAFIP o ServicioWSFEv1, sin alterar ninguna otra clase del sistema.
2. **Alta Cohesión (High Cohesion):**  
   Cada clase asume una responsabilidad clara: ServicioWSAA solo autentica, ServicioWSFEv1 solo estructura tramas SOAP, y SquatGym se enfoca exclusivamente en la lógica de negocio de cobranza del gimnasio.
3. **Facilidad de Pruebas Unitarias y Mocking:**  
   Al interactuar mediante una fachada con un contrato limpio, es sumamente sencillo crear un *Mock* o simulador de AFIP para pruebas automatizadas sin necesidad de enviar solicitudes reales a los servidores de homologación de AFIP.
4. **Cumplimiento estricto de las directivas de cátedra:**  
   Se aplica una solución elegante, justificada teóricamente bajo los principios de Gamma et al. y las pautas metodológicas de la cátedra de DSI.
