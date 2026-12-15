export const legalUpdatedAt = '2026-12-15';
export const legalUpdatedLabel = '15 de diciembre de 2026';

export const contactAuthorization =
  'Autorizo a Camilo Cardona Calvo a usar mi nombre, correo, asunto y mensaje para atender y dar seguimiento a mi solicitud, según la Política de tratamiento de datos personales.';

export type LegalSlug =
  | 'privacidad'
  | 'tratamiento-datos'
  | 'aviso-privacidad'
  | 'autorizacion'
  | 'cookies';

export interface LegalSource {
  label: string;
  url: string;
}

export interface LegalDocument {
  slug: LegalSlug;
  title: string;
  description: string;
  updatedAt: string;
  sections: { heading: string; paragraphs: string[] }[];
  sources: LegalSource[];
}

interface LegalOptions {
  email: string;
  domicile?: string;
  businessAddress?: string;
  businessPhone?: string;
  host?: string;
  hostPrivacyUrl?: string;
  hostLogging?: string;
}

const constitution = {
  label: 'Constitución Política de Colombia, artículo 15',
  url: 'https://www.secretariasenado.gov.co/senado/basedoc/constitucion_politica_1991.html#15',
};

const dataLaw = {
  label: 'Ley 1581 de 2012 — Función Pública',
  url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=49981',
};

const sourceDecree = {
  label: 'Decreto 1377 de 2013 — Función Pública',
  url: 'https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=53646',
};

const compiledDecree = {
  label: 'Decreto 1074 de 2015, capítulo 25 — Colpensiones',
  url: 'https://normativa.colpensiones.gov.co/colpens/docs/decreto_1074_2015_pr026.htm',
};

const sicGuide = {
  label: 'Guía oficial de protección de datos personales — SIC',
  url: 'https://sedeelectronica.sic.gov.co/sites/default/files/boletin-juridico/boletin/docs/Guia%20de%20datos%202023.pdf',
};

const sicTransfer = {
  label: 'Circular Única de la SIC, título V, capítulo tercero',
  url: 'https://sedeelectronica.sic.gov.co/sites/default/files/normatividad/092022/T%C3%ADtulo%20V%20Versi%C3%B3n%2029-09-2022.pdf#page=23',
};

const sicComplaints = {
  label: 'Radicación de quejas y solicitudes ante la SIC',
  url: 'https://servicioslinea.sic.gov.co/servilinea/pqrsf',
};

const gmailPrivacy = {
  label: 'Política de privacidad de Google (Gmail)',
  url: 'https://policies.google.com/privacy?hl=es-419',
};

export function createLegalDocuments({
  email,
  domicile,
  businessAddress,
  businessPhone,
  host,
  hostPrivacyUrl,
  hostLogging,
}: LegalOptions): LegalDocument[] {
  const responsible = [
    'Camilo Cardona Calvo es el responsable del tratamiento de la correspondencia que recibe por medio de este portafolio.',
    domicile && `Domicilio profesional en ${domicile}.`,
    businessAddress && `Dirección de correspondencia profesional ${businessAddress}.`,
    businessPhone && `Teléfono de atención ${businessPhone}.`,
    `Las solicitudes sobre datos personales se atienden directamente por correo en ${email}.`,
  ].filter(Boolean).join(' ');
  const hostName = host ?? 'El servicio de alojamiento';
  const dataHosting = hostLogging ?? `${hostName} procesa datos técnicos necesarios para servir el sitio, como dirección IP y registros de acceso, según la configuración y la política del proveedor.`;
  const providerLinks = hostPrivacyUrl
    ? [{ label: `Política de privacidad de ${hostName}`, url: hostPrivacyUrl }, gmailPrivacy]
    : [gmailPrivacy];
  const rights = 'Puedes pedir acceso gratuito, actualización o rectificación de tus datos, información sobre su uso y prueba de la autorización. También puedes solicitar la supresión y revocar la autorización cuando proceda. Si hay una obligación legal o contractual de conservar información, se tendrá en cuenta al resolver la solicitud.';
  const retention = 'La correspondencia y su autorización se conservan mientras sean necesarias para atender la solicitud y sus seguimientos, demostrar la autorización o atender una obligación legal o una reclamación. Al concluir esas finalidades, se elimina la copia administrada por el responsable conforme a las funciones del servicio de correo.';
  const markChanges = 'La versión vigente y su fecha se muestran en estas páginas, accesibles desde el pie del sitio. Los cambios sustanciales se comunicarán a quienes corresponda antes de aplicarlos y se solicitará una nueva autorización cuando cambie la finalidad y sea legalmente exigible.';

  return [
    {
      slug: 'privacidad',
      title: 'Política de privacidad',
      description: 'Información sobre la navegación, la preferencia visual y el contacto en este portafolio.',
      updatedAt: legalUpdatedAt,
      sections: [
        {
          heading: 'Al navegar',
          paragraphs: [
            'Este portafolio presenta la trayectoria profesional de Camilo Cardona Calvo. Puedes consultar el contenido sin crear una cuenta. El sitio guarda en tu navegador únicamente la preferencia visual que eliges y carece de herramientas propias de publicidad, seguimiento y analítica.',
            dataHosting,
          ],
        },
        {
          heading: 'Al contactar',
          paragraphs: [
            'El formulario prepara un borrador en tu aplicación de correo. El sitio procesa los campos localmente. Camilo recibe el nombre, el correo, el asunto y el mensaje cuando tú decides enviar el borrador desde tu aplicación.',
            'El correo lo recibe Gmail, un servicio de Google que puede procesar información fuera de Colombia. Los enlaces externos pueden llevarte a servicios con sus propias prácticas de privacidad, como GitHub.',
          ],
        },
        {
          heading: 'Tus derechos',
          paragraphs: [rights, `Para ejercerlos, escribe a ${email}. Consulta el procedimiento completo en la Política de tratamiento de datos personales, enlazada en el pie de página.`],
        },
      ],
      sources: [constitution, dataLaw, compiledDecree, ...providerLinks],
    },
    {
      slug: 'tratamiento-datos',
      title: 'Política de tratamiento de datos personales',
      description: 'Finalidades, conservación y procedimiento para ejercer los derechos sobre tus datos personales.',
      updatedAt: legalUpdatedAt,
      sections: [
        {
          heading: 'Responsable y alcance',
          paragraphs: [
            responsible,
            'El artículo 15 de la Constitución protege tu intimidad y el derecho a conocer, actualizar y rectificar la información sobre ti. La Ley 1581 de 2012 establece el régimen general. El capítulo 25 del Decreto 1074 de 2015 compila la reglamentación del Decreto 1377 de 2013.',
          ],
        },
        {
          heading: 'Qué datos se tratan y para qué',
          paragraphs: [
            'El contacto por correo permite atender tu mensaje, responder, dar seguimiento a tu solicitud y tramitar el ejercicio de tus derechos. Los datos de contacto son tu nombre, correo electrónico, asunto, contenido del mensaje y, cuando uses el formulario, la manifestación de autorización que acompaña el borrador.',
            'La autorización se solicita antes de preparar el borrador. Los campos se procesan en tu dispositivo y el correo llega al responsable cuando lo envías. Evita incluir datos sensibles, datos de menores, documentos de identificación o información confidencial en un primer contacto.',
          ],
        },
        {
          heading: 'Conservación, acceso y proveedores',
          paragraphs: [
            retention,
            'El acceso a la correspondencia se limita al responsable y a quienes deban intervenir en una obligación legal o en la prestación del servicio de correo. El portafolio carece de un servidor que reciba el formulario y de una base de datos web de contactos.',
            dataHosting,
            'Google presta el servicio de correo Gmail y puede procesar correspondencia fuera de Colombia. El régimen colombiano distingue la transferencia a otro responsable, sujeta al artículo 26 de la Ley 1581 de 2012, de la transmisión a un encargado que actúa por cuenta del responsable, regulada por los artículos 2.2.2.25.5.1 y 2.2.2.25.5.2 del Decreto 1074 de 2015.',
          ],
        },
        {
          heading: 'Derechos y canal de atención',
          paragraphs: [
            rights,
            `Escribe a ${email} con el asunto «Datos personales». Indica tu nombre, un medio para responder y qué deseas solicitar. Si actúas en representación de otra persona, indica tu calidad. El responsable solo solicitará los datos adicionales necesarios para verificar tu identidad o representación y dar curso a la solicitud.`,
          ],
        },
        {
          heading: 'Plazos y trámite',
          paragraphs: [
            'Las consultas se atienden en un máximo de 10 días hábiles desde su recepción. Si hace falta una prórroga, el responsable indicará el motivo y la nueva fecha, hasta 5 días hábiles después del plazo inicial.',
            'Para un reclamo, describe los hechos, indica dónde recibir la respuesta y adjunta los documentos que quieras hacer valer. Cuando el reclamo esté incompleto, el responsable cuenta con 5 días desde la recepción para solicitarte la información faltante. Si pasan 2 meses desde ese requerimiento sin respuesta, se entenderá desistido. Si el destinatario carece de competencia, trasladará el reclamo e informará al titular dentro de 2 días hábiles.',
            'Una vez recibido un reclamo completo, el registro se marcará como «reclamo en trámite» dentro de 2 días hábiles y hasta que se resuelva. El plazo máximo de respuesta es de 15 días hábiles desde el día siguiente a la recepción. Si hace falta una prórroga, se informará el motivo y la nueva fecha, hasta 8 días hábiles después del plazo inicial.',
            'Después de agotar la consulta o el reclamo ante el responsable, puedes presentar una queja ante la Superintendencia de Industria y Comercio (SIC). Conserva la constancia de tu solicitud y, si la recibiste, la respuesta.',
          ],
        },
        {
          heading: 'Vigencia y cambios',
          paragraphs: [`Esta versión se actualizó el ${legalUpdatedLabel}. La política se aplica desde su publicación y mientras se conserve la correspondencia descrita.`, markChanges],
        },
      ],
      sources: [constitution, dataLaw, sourceDecree, compiledDecree, sicGuide, sicTransfer, sicComplaints, ...providerLinks],
    },
    {
      slug: 'aviso-privacidad',
      title: 'Aviso de privacidad',
      description: 'Resumen de privacidad para quienes se ponen en contacto desde el portafolio.',
      updatedAt: legalUpdatedAt,
      sections: [
        {
          heading: 'Antes de escribir',
          paragraphs: [
            responsible,
            'Si envías un correo desde el formulario, tu nombre, correo, asunto y mensaje se usarán para responderte y dar seguimiento a tu solicitud. El formulario prepara un borrador que puedes revisar antes de enviarlo. Los datos sensibles son facultativos y se recomienda excluirlos del mensaje.',
          ],
        },
        {
          heading: 'Acceso a la política completa',
          paragraphs: [
            rights,
            'La Política de tratamiento de datos personales está disponible desde el pie de todas las páginas del portafolio. Allí encontrarás el procedimiento, los plazos, los criterios de conservación y cómo se informan los cambios.',
          ],
        },
      ],
      sources: [dataLaw, compiledDecree, sicGuide],
    },
    {
      slug: 'autorizacion',
      title: 'Autorización para el tratamiento de datos',
      description: 'Alcance de la autorización que acompaña al formulario de contacto.',
      updatedAt: legalUpdatedAt,
      sections: [
        {
          heading: 'Texto de la autorización',
          paragraphs: [contactAuthorization],
        },
        {
          heading: 'Cómo funciona',
          paragraphs: [
            'La casilla de autorización empieza desmarcada. Si la marcas y preparas el correo, el borrador incluye la autorización para que puedas revisarla antes de enviarlo.',
            `Puedes consultar, corregir, pedir la eliminación de tus datos o revocar esta autorización, cuando proceda, escribiendo a ${email}. Visita la Política de tratamiento de datos personales para conocer los demás derechos y el procedimiento.`,
          ],
        },
      ],
      sources: [dataLaw, compiledDecree],
    },
    {
      slug: 'cookies',
      title: 'Cookies y almacenamiento local',
      description: 'Cómo se recuerda el tema visual del portafolio en tu navegador.',
      updatedAt: legalUpdatedAt,
      sections: [
        {
          heading: 'Preferencia de tema',
          paragraphs: [
            'El portafolio usa almacenamiento local del navegador para recordar si elegiste el tema claro u oscuro. El valor queda en el dispositivo y dura hasta que cambies tu preferencia o borres los datos de este sitio desde tu navegador.',
            'El código del portafolio carece de cookies propias, publicidad y seguimiento. Los servicios externos que abras desde un enlace pueden usar sus propias cookies o herramientas de almacenamiento.',
          ],
        },
        {
          heading: 'Control desde tu navegador',
          paragraphs: [
            'Puedes borrar o restringir los datos locales desde la configuración de privacidad de tu navegador. Si el sitio carece de acceso a la preferencia guardada, utiliza la configuración de color del dispositivo.',
          ],
        },
      ],
      sources: [constitution, dataLaw, compiledDecree],
    },
  ];
}
