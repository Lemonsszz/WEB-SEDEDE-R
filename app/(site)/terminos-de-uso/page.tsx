import Banner from "@/components/ui/Banner";
import Contenedor from "@/components/ui/Contenedor";
import Kicker from "@/components/ui/Kicker";
import { institucion, sede } from "@/content/sedede";
import { metadatos } from "@/lib/seo";

export const metadata = metadatos({
  titulo: "T?rminos y condiciones",
  descripcion:
    "T?rminos y condiciones de uso del sitio web oficial del Servicio Departamental de Deportes de Oruro (SEDEDE).",
  ruta: "/terminos-de-uso",
});

const secciones = [
  {
    titulo: "1. Objeto y alcance",
    parrafos: [
      "El presente documento establece los t?rminos y condiciones que regulan el acceso y uso del sitio web oficial del Servicio Departamental de Deportes de Oruro (SEDEDE), dependencia del Gobierno Aut?nomo Departamental de Oruro.",
      "La navegaci?n y el uso de este sitio implican la aceptaci?n de estos t?rminos. Si no est? de acuerdo con ellos, le recomendamos abstenerse de utilizar el sitio.",
    ],
  },
  {
    titulo: "2. Uso del sitio",
    parrafos: [
      "Este sitio tiene car?cter informativo e institucional. Su finalidad es difundir informaci?n p?blica sobre la gesti?n deportiva departamental, actividades, convocatorias, noticias, eventos, asociaciones y servicios de la instituci?n.",
      "El usuario se compromete a utilizar el sitio de forma l?cita, respetuosa y conforme al ordenamiento jur?dico vigente del Estado Plurinacional de Bolivia, evitando cualquier acci?n que pueda da?ar, inutilizar o sobrecargar el sitio o afectar su normal funcionamiento.",
    ],
  },
  {
    titulo: "3. Propiedad intelectual y uso de contenidos",
    parrafos: [
      "Los textos, fotograf?as, logotipos, escudos, documentos, gr?ficos y dem?s contenidos publicados en este sitio son propiedad del SEDEDE o se utilizan con la autorizaci?n correspondiente, salvo que se indique lo contrario.",
      "Se permite la reproducci?n de contenidos con fines informativos, educativos o no comerciales, siempre que se cite la fuente y no se altere su sentido. Queda prohibido su uso comercial o la modificaci?n no autorizada de la identidad institucional.",
    ],
  },
  {
    titulo: "4. Informaci?n publicada",
    parrafos: [
      "El SEDEDE procura que la informaci?n publicada sea veraz, actualizada y ?til para la ciudadan?a. No obstante, los contenidos pueden estar sujetos a actualizaci?n, correcci?n o modificaci?n sin previo aviso.",
      "Los documentos, convocatorias y comunicados oficiales publicados en este sitio tienen valor informativo; en caso de discrepancia, prevalecer? el documento f?sico o digital emitido formalmente por la autoridad competente.",
    ],
  },
  {
    titulo: "5. Enlaces a sitios externos",
    parrafos: [
      "Este sitio puede incluir enlaces a p?ginas o servicios de terceros (por ejemplo, redes sociales, mapas o repositorios de documentos). El SEDEDE no administra dichos sitios y no se responsabiliza por sus contenidos, pol?ticas o disponibilidad.",
    ],
  },
  {
    titulo: "6. Disponibilidad del servicio",
    parrafos: [
      "El SEDEDE realiza esfuerzos razonables para mantener el sitio disponible y seguro. Sin embargo, no garantiza la disponibilidad ininterrumpida del servicio y podr? realizar tareas de mantenimiento, actualizaci?n o mejora cuando sea necesario.",
    ],
  },
  {
    titulo: "7. Protecci?n de datos personales",
    parrafos: [
      "Los datos personales que el usuario proporcione a trav?s de los canales de contacto institucional ser?n tratados ?nicamente para atender su consulta o gesti?n, conforme a la normativa vigente en materia de protecci?n de datos personales.",
      "El sitio no recaba datos personales de forma autom?tica con fines comerciales. Para ejercer consultas relacionadas con sus datos, el usuario puede comunicarse por los canales oficiales de la instituci?n.",
    ],
  },
  {
    titulo: "8. Responsabilidad",
    parrafos: [
      "El SEDEDE no ser? responsable por da?os o perjuicios derivados del uso indebido del sitio, de la indisponibilidad temporal del servicio o de la informaci?n contenida en sitios externos enlazados desde esta p?gina.",
    ],
  },
  {
    titulo: "9. Modificaciones",
    parrafos: [
      "El SEDEDE se reserva el derecho de modificar estos t?rminos y condiciones en cualquier momento. Las modificaciones entrar?n en vigencia desde su publicaci?n en este sitio.",
    ],
  },
  {
    titulo: "10. Contacto y normativa aplicable",
    parrafos: [
      `Para consultas sobre estos t?rminos o sobre el contenido del sitio, puede comunicarse con el ${institucion.nombreCompleto} (${institucion.nombre}) a trav?s de los canales oficiales publicados en la secci?n de contacto: ${sede.email} ? ${sede.telefono}.`,
      "Estos t?rminos se rigen por la normativa vigente del Estado Plurinacional de Bolivia. Cualquier controversia relacionada con el uso de este sitio ser? atendida por las autoridades competentes en la ciudad de Oruro, Bolivia.",
    ],
  },
];

export default function TerminosDeUsoPage() {
  return (
    <div className="min-h-screen bg-hueso">
      <Banner
        kicker="Informaci?n legal"
        titulo="T?rminos y condiciones"
        descripcion="Condiciones de uso del sitio web oficial del Servicio Departamental de Deportes de Oruro."
      />

      <section className="w-full py-space-xl">
        <Contenedor className="flex flex-col gap-space-lg">
          <div className="flex flex-col gap-space-xs">
            <Kicker tono="primario" className="font-bold">
              {institucion.nombre} ? {institucion.entidad}
            </Kicker>
            <p className="max-w-3xl text-body-md leading-relaxed text-tinta-2">
              Este sitio web es un medio oficial de informaci?n p?blica del
              Servicio Departamental de Deportes de Oruro. Al navegar en ?l,
              usted acepta las condiciones descritas a continuaci?n.
            </p>
            <p className="text-body-sm text-tinta-3">
              ?ltima actualizaci?n: diciembre de 2026.
            </p>
          </div>

          <div className="flex flex-col gap-space-md">
            {secciones.map((seccion) => (
              <article
                key={seccion.titulo}
                className="rounded-2xl bg-white p-space-md shadow-tarjeta"
              >
                <h2 className="font-display text-headline-sm font-bold text-tinta">
                  {seccion.titulo}
                </h2>
                <div className="mt-space-sm flex flex-col gap-space-xs">
                  {seccion.parrafos.map((parrafo) => (
                    <p
                      key={parrafo}
                      className="text-body-sm leading-relaxed text-tinta-2"
                    >
                      {parrafo}
                    </p>
                  ))}
                </div>
              </article>
            ))}
          </div>

          <div className="rounded-2xl border border-hueso-5 bg-white p-space-md">
            <p className="text-body-sm leading-relaxed text-tinta-2">
              <span className="font-semibold text-tinta">Nota:</span> Este
              documento tiene car?cter informativo y puede ser revisado o
              actualizado por la unidad competente de la instituci?n.
            </p>
          </div>
        </Contenedor>
      </section>
    </div>
  );
}
