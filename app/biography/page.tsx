import type { Metadata } from "next";
import { CuratorialQuote } from "@/components/CuratorialQuote";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Biografía" };

type Entry = { year: string; title?: string; text: string };

const education: Entry[] = [
  { year: "2018–2022", title: "Ilustración Profesional", text: "Instituto Profesional ARCOS, Chile. Título de Ilustradora Profesional obtenido en 2023." },
  { year: "2020", text: "Dibujo de gestos desde cero, Crehana; Ilustración en acuarela con influencia japonesa, Domestika; Dibujo y pintura: Técnicas contemporáneas, Crehana." },
];

const solo: Entry[] = [
  { year: "2023", title: "Sexualidad femenina: reencuentro con el cuerpo", text: "Instituto Profesional ARCOS, Santiago de Chile." },
];

const group: Entry[] = [
  { year: "2026", title: "The Hechyeomoyeo Collective Exhibition", text: "Galería KOTE, Seúl, Corea del Sur. Noviembre de 2026." },
  { year: "2026", title: "International Cluj Comics, Illustrations and Animation Festival", text: "Rumanía. Selección en ilustración narrativa." },
  { year: "2026", title: "Salón Visual Bacánika", text: "Bogotá y Medellín, Colombia." },
  { year: "2026", title: "The Hechyeomoyeo: 15th Annual Art Festival", text: "Mexicali, México." },
  { year: "2026", title: "Preámbulo erótico", text: "Muestra de arte, Monterrey, México." },
  { year: "2025", title: "El arte y sus procesos: un refugio", text: "Exposición de mujeres artistas, Biblioteca de Pudahuel, Santiago de Chile." },
  { year: "2023", title: "Día Nacional de las Artes Visuales", text: "Exposición colectiva, Centro Cultural Chimkowe, Chile." },
  { year: "2022", title: "Ciclo de Ilustración", text: "Exposición colectiva, Galería En Tránsito, Santiago de Chile." },
];

const awards: Entry[] = [
  { year: "2026", title: "Salón Visual Bacánika", text: "Seleccionada entre 80 artistas para exposición en Bogotá y Medellín." },
  { year: "2026", title: "Atlas de dibujos del mundo", text: "Volcán Ediciones. Seleccionada entre 169 participantes de 6.300 candidaturas." },
  { year: "2026", title: "International Cluj Comics, Illustrations and Animation Festival", text: "Seleccionada en la categoría de ilustración narrativa." },
  { year: "2026", title: "The Holy Art", text: "París, Francia. Selección de Virgen de fuego y Vístete de flores fecundadas de placer para exposición colectiva, 18–21 de septiembre. Participación no realizada." },
];

const publications: Entry[] = [
  { year: "2026", title: "Atlas de dibujos del mundo", text: "Volcán Ediciones, Colombia. Obra gráfica seleccionada." },
  { year: "2026", title: "Artemental: Habitar pieles", text: "Primera edición. Bogotá, Colombia. Ilustraciones y ensayo «Este cuerpo no es una certeza: es un proceso»." },
  { year: "2024", title: "Revista Brígida, vol. 15", text: "Ilustraciones de portada y contraportada." },
  { year: "2023", title: "Mirtáceas en la flora silvestre de Chile: historia natural y situación actual", text: "Hernán Retamales. Bosque Chileno Ediciones. Ilustración científica botánica de Copihues." },
  { year: "2022", title: "Reflexión visual del estallido social en Chile", text: "Nauta Colecciones. Ilustración original sobre el estallido social chileno." },
];

const press: Entry[] = [
  { year: "2026", title: "Idewo Art Magazine", text: "Edición de julio, México. Artículo editorial sobre su obra." },
  { year: "2026", title: "Revista Vide, n.º 2", text: "Vide Ediciones, Perú. Artículo editorial sobre su obra." },
];

function Cv({ title, entries }: { title: string; entries: Entry[] }) {
  return (
    <section>
      <h2>{title}</h2>
      <ul className="cv">
        {entries.map((e, i) => (
          <li key={i}>
            <span>{e.year}</span>
            <span>
              {e.title && (
                <>
                  <em>{e.title}</em>.{" "}
                </>
              )}
              {e.text}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function Biography() {
  return (
    <main className="page text">
      <section>
        <h1>Declaración artística</h1>
        <p className="lead">
          Mi práctica artística transita entre la pintura, el dibujo y la ilustración, y se construye a partir de una
          investigación sobre el cuerpo femenino como territorio de identidad, autonomía, deseo y resistencia.
        </p>
        <p>
          A través de mi obra, busco cuestionar las representaciones tradicionales de la mujer y las estructuras
          sociales, culturales y religiosas que históricamente han condicionado su relación con el propio cuerpo.
        </p>
        <p>
          Me interesa explorar aquello que durante siglos ha sido silenciado, censurado o considerado impuro: la
          sexualidad femenina, el autoplacer, la menstruación, la desnudez y el derecho de las mujeres a experimentar y
          representar sus cuerpos desde su propia subjetividad. Mi trabajo propone una reapropiación de estos
          imaginarios, alejándose de la mirada que convierte el cuerpo femenino en objeto de contemplación para
          reivindicarlo como un espacio de experiencia, conocimiento y poder.
        </p>
        <p>
          Mi lenguaje visual incorpora iconografía religiosa, simbolismo espiritual y referencias al esoterismo, la
          brujería, las diosas y la astrología. Mediante elementos recurrentes como los halos, los ojos, las figuras
          sagradas y los símbolos rituales, construyo imágenes que oscilan entre la veneración y la provocación. Me
          interesa especialmente cuestionar la asociación histórica entre feminidad, pureza, obediencia y sacrificio,
          resignificando estos símbolos desde una perspectiva crítica.
        </p>
        <p>
          En mis composiciones, lo sagrado convive con lo erótico, lo vulnerable con lo poderoso y lo íntimo con lo
          político. La figura femenina deja de ocupar un lugar pasivo para convertirse en protagonista de su propia
          representación, incluso cuando su cuerpo aparece atravesado por la violencia, el dolor o el silenciamiento.
        </p>
        <p>
          Concibo mi obra como un ejercicio de recuperación simbólica del cuerpo femenino, un espacio donde cuestionar
          las narrativas impuestas sobre las mujeres y proponer otras formas de habitar la corporalidad, el deseo y la
          identidad.
        </p>
      </section>

      <section>
        <h2>Valoración curatorial</h2>
        <CuratorialQuote />
      </section>

      <section>
        <h2>Biografía</h2>
        <p>
          Astrid Inda es una artista visual e ilustradora profesional cuya práctica transita entre la pintura, el dibujo
          y la ilustración. Nacida en {site.origin}, reside en {site.location}.
        </p>
        <p>
          Su investigación se centra en la representación y reapropiación del cuerpo femenino, la sexualidad y la
          autonomía corporal. A través de la iconografía religiosa y de referencias a la brujería, las diosas, la
          astrología, los chakras y el simbolismo ocular, cuestiona los cánones de belleza, la idealización del
          sacrificio femenino y las estructuras que históricamente han regulado el cuerpo de las mujeres. Su obra
          articula lo íntimo, lo político y lo simbólico como territorios de resistencia y resignificación.
        </p>
      </section>

      <Cv title="Formación" entries={education} />
      <Cv title="Exposición individual" entries={solo} />
      <Cv title="Exposiciones colectivas y festivales" entries={group} />
      <Cv title="Selecciones y reconocimientos" entries={awards} />
      <Cv title="Publicaciones y colaboraciones editoriales" entries={publications} />
      <Cv title="Prensa y difusión de la obra" entries={press} />
    </main>
  );
}
