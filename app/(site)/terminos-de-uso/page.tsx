import Banner from "@/components/ui/Banner";
import Contenedor from "@/components/ui/Contenedor";
import Kicker from "@/components/ui/Kicker";
import { institucion, sede } from "@/content/sedede";
import { metadatos } from "@/lib/seo";

export const metadata = metadatos({
  titulo: "Términos y condiciones",
  descripcion:
    "Términos y condiciones de uso del sitio web oficial del Servicio Departamental de Deportes de Oruro (SEDEDE).",
  ruta: "/terminos-de-uso",
});

const secciones = [
  {
    titulo: "1. Objeto y alcance",
    parrafos: [
      "El presente documento establece los términos y condiciones que regulan el acceso y uso del sitio web oficial del Servicio Departamental de Deportes de Oruro (SEDEDE), dependencia del Gobierno Autónomo Departamental de Oruro.",
      "La navegación y el uso de este sitio implican la aceptación de estos términos. Si no está de acuerdo con ellos, le recomendamos abstenerse de utilizar el sitio.",
    ],
  },
  {
    titulo: "2. Uso del sitio",
    parrafos: [
      "Este sitio tiene carácter informativo e institucional. Su finalidad es difundir información pública sobre la gestión deportiva departamental, actividades, convocatorias, noticias, eventos, asociaciones y servicios de la institución.",
      "El usuario se compromete a utilizar el sitio de forma lícita, respetuosa y conforme al ordenamiento jurídico vigente del Estado Plurinacional de Bolivia, evitando cualquier acción que pueda dañar, inutilizar o sobrecargar el sitio o afectar su normal funcionamiento.",
    ],
  },
  {
    titulo: "3. Propiedad intelectual y uso de contenidos",
    parrafos: [
      "Los textos, fotografías, logotipos, escudos, documentos, gráficos y demás contenidos publicados en este sitio son propiedad del SEDEDE o se utilizan con la autorización correspondiente, salvo que se indique lo contrario.",
      "Se permite la reproducción de contenidos con fines informativos, educativos o no comerciales, siempre que se cite la fuente y no se altere su sentido. Queda prohibido su uso comercial o la modificación no autorizada de la identidad institucional.",
    ],
  },
  {
    titulo: "4. Información publicada",
    parrafos: [
      "El SEDEDE procura que la información publicada sea veraz, actualizada y útil para la ciudadanía. No obstante, los contenidos pueden estar sujetos a actualización, corrección o modificación sin previo aviso.",
      "Los documentos, convocatorias y comunicados oficiales publicados en este sitio tienen valor informativo; en caso de discrepancia, prevalecerá el documento físico o digital emitido formalmente por la autoridad competente.",
    ],
  },
  {
    titulo: "5. Enlaces a sitios externos",
    parrafos: [
      "Este sitio puede incluir enlaces a páginas o servicios de terceros (por ejemplo, redes sociales, mapas o repositorios de documentos). El SEDEDE no administra dichos sitios y no se responsabiliza por sus contenidos, políticas o disponibilidad.",
    ],
  },
  {
    titulo: "6. Disponibilidad del servicio",
    parrafos: [
      "El SEDEDE realiza esfuerzos razonables para mantener el sitio disponible y seguro. Sin embargo, no garantiza la disponibilidad ininterrumpida del servicio y podrá realizar tareas de mantenimiento, actualización o mejora cuando sea necesario.",
    ],
  },
  {
    titulo: "7. Protección de datos personales",
    parrafos: [
      "Los datos personales que el usuario proporcione a través de los canales de contacto institucional serán tratados únicamente para atender su consulta o gestión, conforme a la normativa vigente en materia de protección de datos personales.",
      "El sitio no recaba datos personales de forma automática con fines comerciales. Para ejercer consultas relacionadas con sus datos, el usuario puede comunicarse por los canales oficiales de la institución.",
    ],
  },
  {
    titulo: "8. Responsabilidad",
    parrafos: [
      "El SEDEDE no será responsable por daños o perjuicios derivados del uso indebido del sitio, de la indisponibilidad temporal del servicio o de la información contenida en sitios externos enlazados desde esta página.",
    ],
  },
  {
    titulo: "9. Modificaciones",
    parrafos: [
      "El SEDEDE se reserva el derecho de modificar estos términos y condiciones en cualquier momento. Las modificaciones entrarán en vigencia desde su publicación en este sitio.",
    ],
  },
  {
    titulo: "10. Contacto y normativa aplicable",
    parrafos: [
      `Para consultas sobre estos términos o sobre el contenido del sitio, puede comunicarse con el ${institucion.nombreCompleto} (${institucion.nombre}) a través de los canales oficiales publicados en la sección de contacto: ${sede.email} · ${sede.telefono}.`,
      "Estos términos se rigen por la normativa vigente del Estado Plurinacional de Bolivia. Cualquier controversia relacionada con el uso de este sitio será atendida por las autoridades competentes en la ciudad de Oruro, Bolivia.",
    ],
  },
];

export default function TerminosDeUsoPage() {
  return (
    <div className="min-h-screen bg-hueso">
      <Banner
        kicker="Información legal"
        titulo="Términos y condiciones"
        descripcion="Condiciones de uso del sitio web oficial del Servicio Departamental de Deportes de Oruro."
      />

      <section className="w-full py-space-xl">
        <Contenedor className="flex flex-col gap-space-lg">
          <div className="flex flex-col gap-space-xs">
            <Kicker tono="primario" className="font-bold">
              {institucion.nombre} · {institucion.entidad}
            </Kicker>
            <p className="max-w-3xl text-body-md leading-relaxed text-tinta-2">
              Este sitio web es un medio oficial de información pública del
              Servicio Departamental de Deportes de Oruro. Al navegar en él,
              usted acepta las condiciones descritas a continuación.
            </p>
            <p className="text-body-sm text-tinta-3">
              Última actualización: diciembre de 2026.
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
              documento tiene carácter informativo y puede ser revisado o
              actualizado por la unidad competente de la institución.
            </p>
          </div>
        </Contenedor>
      </section>
    </div>
  );
}
