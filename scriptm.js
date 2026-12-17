const razasInfo = {
'humanos': {
titulo: 'Humanos',
descripcion: 'Predominan en la Tierra, representando a la mayoría de la población. A pesar de sus limitaciones físicas, su capacidad para la adaptación los convierte en una parte esencial del tejido social en NeoTokyo. Usualmente no tienen magia, aunque cada humano tiene su peculiaridad.'
},
'homo-sensorium': {
titulo: 'Homo Sensorium',
descripcion: 'Seres humanos evolucionados que han alcanzado un nivel de conciencia superior, lo que les permite padecer una variedad de habilidades sensoriales extraordinarias. Requieren entrenamiento y desarrollo para dominar completamente sus dones.'
},
'neohumanos': {
titulo: 'Neohumanos',
descripcion: 'Sometidos al Proceso Elección o alguna especie de experimentación genética segura y legal desde su nacimiento o después, incluso desde adultos para sus mejoras y una perfección física si quieren o nuevas habilidades virtuosas.'
},
'metahumanos': {
titulo: 'Metahumanos',
descripcion: 'Experimentaciones fuera del proceso elección, poseen cualidades que van más allá, adquiridos a lo largo de sus vidas por alguna alteración como una mutación, pero dependen de fuentes de energía o algo para controlarlos. Por lo general son mutantes humanos que no sufrieron alguna desfiguración física, no necesariamente.'
},
'cyborgs': {
titulo: 'Cyborgs',
descripcion: 'Individuos con partes mecánicas, estas mejoras no poseen conciencia propia y son añadidas voluntariamente por aquellos que buscan potenciar ciertos aspectos de sí mismos. Otras razas pueden ser cyborgs, por lo tanto en alguna parte de la ficha podrían aclararlo.'
},
'chronos': {
titulo: 'Chronos',
descripcion: 'Humanos que con magia, maldición o algunas artes ancestrales y ya perdidas se han librado de las cadenas del paso del tiempo, pero siendo pocos al ser propensos a sucumbir a la locura o porque ya están cansados de vivir tanto. Suelen encontrar cierta dificultad -no todos- en adaptarse a los avances tecnológicos, estancándose más en cosas antiguas y vintage.'
},
'golems': {
titulo: 'Golems',
descripcion: 'Compuestos principalmente de materiales, como metales, circuitos, minerales, etc. Pueden tener propósitos específicos, como la construcción o la seguridad, y algunos incluso desarrollan personalidades y deseos propios con el tiempo.'
},
'androides': {
titulo: 'Androides',
descripcion: 'Diseñados a imagen y semejanza a los humanos, con el propósito de seguir órdenes, integradas en su programación para evitar la desobediencia. Algunos, llamados "Divergentes", desafían estas y buscan su propia identidad. Sus componentes son dependientes al plasma.'
},
'synthets': {
titulo: 'Synthets',
descripcion: 'Seres cibernéticos que han evolucionado más allá de sus orígenes mecánicos para desarrollar conciencia. Están en constante búsqueda de humanidad mientras luchan por ser aceptados en una sociedad que a menudo los ve como máquinas.'
},
'ente-d': {
titulo: 'Ente Digitales',
descripcion: 'Conscientes, independientes y digitales que, a pesar de su origen tecnológico, no pueden ser considerados seres vivos en el sentido biológico. Poseen una cierta IA al mando, pueden estar en el plano digital y al nuestro con cuerpos artificiales para poseerlos.'
},
'animas': {
titulo: 'Animas',
descripcion: 'Manifestaciones etéreas u oscuras que han encontrado una forma de encarnarse en cuerpos o seres artificiales, como muñecos, juguetes, dibujos y etc, cobrando conciencia propia.'
},
'nano-e': {
titulo: 'Nanoentidades',
descripcion: 'Seres conformados por nanotecnología avanzada o partículas diminutas mágicas, pueden modular su forma y función a voluntad. Aunque no siempre poseen conciencia, algunas han desarrollado una forma rudimentaria de inteligencia.'
},
'proyeccion': {
titulo: 'Proyecciones',
descripcion: 'Se manifienstan como ilusiones, o bien, hologramas o 2D, en nuestro plano de existencia. Pueden ser producto de tecnología avanzada o magia. Usualmente necesitan una especie de plataforma para poder mostrarse y hablar.'
},
'bow': {
titulo: 'Bioarmas',
descripcion: 'Creadas por una gran corporación, son "Soldados perfectos". Diseñados para superar las capacidades humanas y están bajo un control absoluto. Algunos de estos seres pueden desarrollar conciencia propia, lo que los hace incontrolables y, en ocasiones, propensos a impulsos carnívoros debido al virus/patente que los anima.'
},
'momme': {
titulo: 'Momias',
descripcion: 'Resucitados de diversas maneras, son seres inmortales que son inmunes al dolor y las enfermedades. Aunque son vulnerables al fuego, son más que simples cadáveres reanimados. Han encontrado una forma de mantener su intelecto, personalidad, cuidar su piel a lo largo de los años.'
},
'ghoul': {
titulo: 'Ghouls',
descripcion: 'Poco se sabe sobre estos seres, son como carroñeros, se alimentan de cadáveres. A menudo secuestran niños para sus festines, pero eso es un mito. Son carnívoros que buscan obtener la energía necesaria para subsistir.'
},
'lich': {
titulo: 'Liches',
descripcion: 'A diferencia de los zombies, pueden razonar y hablar. Algunos pueden tener apariencias desgastadas debido a su estado. Algunos de ellos eran previamente zombies que, de alguna manera, adquirieron conciencia y habilidades mucho más allá de los no muertos convencionales.'
},
'spectrum': {
titulo: 'Espectros',
descripcion: 'Estos seres son la manifestación física de almas en pena que han encontrado una forma de interactuar con el mundo material. Por ejemplo, un yokai fantasma es un ser espectral.'
},
'exo-f': {
titulo: 'Exoformas',
descripcion: 'Seres cuya existencia se basa en formas inusuales, como energía pura o materia distorsionada. Algunos no tienen una forma definida, pero es preciso para poder interactuar con alguien deben tomar una forma visible.'
},
'half-b': {
titulo: 'Media Sangre',
descripcion: 'Conocidos como Semidioses, son en general, descendientes de una entre la gran variedad de divinidades y panteones, ángeles u otros seres benditos, o malditos, con un rango variado de poderes y habilidades.'
},
'astra': {
titulo: 'Astrales',
descripcion: 'De leyendas antiguas, seres que se materializan en formas humanas. Poseen una comprensión única de la magia y la naturaleza. Sin embargo, pueden proyectar su conciencia a otro plano e incluso algunos son representados por constelaciones, y que algunos que llegaron a reencarnar.'
},
'neutra': {
titulo: 'Entidades Neutrales',
descripcion: 'Criaturas como gigantes, duendes, fénix, sirenas, sátiros, yordles, moguris, trolls, centauros, y dragones, incluso brujas o magos que siguen sus propios ideales y no son claramente buenos ni malos. Siguen sus propios caminos y no se adhieren a la luz ni a la oscuridad.'
},
'witch': {
titulo: 'Brujas',
descripcion: 'Las brujas son seres profundamente ligados a, los ciclos de la naturaleza y los antiguos saberes ocultos. Su conocimiento puede ser heredado, aprendido o innato, y abarca desde prácticas curativas hasta maldiciones ancestrales. Algunas siguen linajes familiares, otras surgen como espíritus libres o guardianas del equilibrio.'
},
'necro': {
titulo: 'Nigromantes',
descripcion: 'Los nigromantes son practicantes de la magia que conecta con el mundo de los muertos. Su arte se basa en invocar, controlar o comunicarse con espíritus, cadáveres y almas en pena. Esta conexión con la muerte no siempre implica maldad, pero sí un vínculo con lo prohibido y lo temido.'
},
'master': {
titulo: 'Magos',
descripcion: 'Son estudiosos de las artes arcanas. Su poder no suele ser innato, sino resultado de una vida dedicada al aprendizaje, la disciplina y la conexión con las fuentes de energía universal. Su magia puede manifestarse mediante runas, grimorios, varas o gestos específicos, y suele abarcar múltiples disciplinas.'
},
'fenix': {
titulo: 'Fénix',
descripcion: 'Criaturas legendarias asociadas con el fuego eterno y resurrección. Renace de sus propias cenizas tras arder en llamas, representando el ciclo de muerte y renacimiento. Vinculados al sol, la vida y la regeneración. Aunque muchas veces se los considera aves místicas, también pueden manifestarse en formas humanoides.'
},
'mermaid': {
titulo: 'Sirenas',
descripcion: 'Seres ligados a los mares, las emociones profundas y música ancestral. Pueden habitar tanto el océano como la costa, y son conocidas por sus voces hipnóticas y su capacidad de manipular el deseo y el instinto. Existen versiones benévolas y oscuras, desde guardianas de las aguas hasta cazadoras de almas.'
},
'satiro': {
titulo: 'Sátiros',
descripcion: 'Criaturas del bosque y de los placeres terrenales. Encarnan la conexión con la naturaleza salvaje, el instinto, la música y el deseo. Mitad humanos, mitad bestias, Pueden actuar como guardianes de lo natural, equilibrando el gozo de la vida con el respeto por lo salvaje. Su presencia es sinónimo de vitalidad, impulso y un espíritu indomable.'
},
'yordle': {
titulo: 'Yordles',
descripcion: 'Pequeñas criaturas con gran afinidad por la magia, la invención o la naturaleza, según su origen y cultura. Los yordles son conocidos por su energía curiosa, su adaptabilidad y su conexión con los rincones mágicos del mundo. Aunque su apariencia puede parecer inofensiva, muchos poseen habilidades sorprendentes o un intelecto fuera de lo común.'
},
'drake': {
titulo: 'Dragones',
descripcion: 'Seres ancestrales cuya esencia se entrelaza con el poder, la sabiduría y los elementos primordiales. Los dragones pueden ser bestias colosales o tomar formas humanoides, dependiendo de su linaje. Algunos dominan el fuego, otros el hielo, el aire o la tierra, y su poder suele estar ligado a la magia pura del mundo.'
},
'shifter': {
titulo: 'Shifters',
descripcion: 'Criaturas con rasgos animales, nacidas de la fusión de mutaciones, modificación genética o bien, es un ser natural, que les otorgan una agilidad y fuerza superiores.'
},
'lycan': {
titulo: 'Licántropos',
descripcion: 'Conocidos como hombres lobo, son seres peligrosos y fieles que tienen la capacidad de transformarse en lobos,'
},
'hydros': {
titulo: 'Hidromorfos',
descripcion: 'A diferencia de los Shifters que adoptan rasgos animales, tienen la habilidad única de transformarse en formas relacionadas con el agua y los elementos acuáticos.'
},
'zoomo': {
titulo: 'Zoomorfos',
descripcion: 'Antropomorfos que combinan aspectos humanos y animales, adquiriendo las habilidades y características de estos últimos.'
},
'avia': {
titulo: 'Avianos',
descripcion: 'Con la capacidad de transformarse en aves majestuosas. A menudo son considerados mensajeros y exploradores debido a su capacidad de volar y su conexión con los cielos.'
},
'silv': {
titulo: 'Silvians',
descripcion: 'Tienen la capacidad de adoptar la forma de árboles y plantas. Actúan como guardianes de la naturaleza y pueden comunicarse con el mundo vegetal.'
},
'alien': {
titulo: 'Aliens',
descripcion: 'Extraterrestres que vienen de diferentes partes del universo. Presentan una variedad asombrosa de formas y habilidades. Algunos buscan comprender la vida en la Tierra, mientras que otros tienen agendas más misteriosas.'
},
'pryme': {
titulo: 'Primigenios',
descripcion: 'Se especula que existen desde antes de la creación del universo, pero la realidad es que son tan antiguos que trascienden la realidad tal como la conocemos. A menudo se manifiestan como entidades abstractas pero, les guste o no, todos deben optar apariencia humana para estar en la ciudad.'
},
'eternian': {
titulo: 'Eternianos',
descripcion: 'De una dimensión llamada Eternia, una tierra de eterno crepúsculo. Poseen una apariencia etérea, con cuerpos que parecen hechos de neblina y luz. Pueden asumir formas sólidas cuando interactúan en el mundo terrenal.'
},
'hybris': {
titulo: 'Hibridos',
descripcion: 'Resultado de la fusión sintetizada entre seres, ya sean mecanizados o mágicos, con características combinadas.'
},
'mestizo': {
titulo: 'Mestizos',
descripcion: 'Nacidos de la unión entre dos razas diferentes, heredan poderes y debilidades de ambos progenitores.'
},
'framenta': {
titulo: 'Fragmentados',
descripcion: 'Cuyas formas físicas son una amalgama de partes de diferentes especies. Han surgido de experimentos genéticos.'
},
'errores': {
titulo: 'Errantes',
descripcion: 'Vagan entre dimensiones y realidades. No pertenecen completamente a ninguna y su existencia es fluida y cambiante.'
},
'krsnik': {
titulo: 'Krsnik',
descripcion: 'Son una especie superior al vampiro, que se alimentan principalmente de sangre de Neovampiros y Vampiros, pueden con Damphyr pero no les sacia tanto (de otras razas no se alimenta). Son escasos y muchas leyendas hay sobre ellos, como que son vampiros primigenios (padres de vampiros). Soportan la luz del sol.'
},
'neovamp': {
titulo: 'NeoVampiros',
descripcion: 'Vampiros mejorados con tecnología y/o magia, suelen tener resistencia al sol si quieren, o incluso a algunas debilidades naturales de la raza, pudiendo incrementar su poder y poder ingerir no solo sangre de vivos, sino sintética (líquida y en pastillas) para subsistir.'
},
'vampis': {
titulo: 'Vampiros',
descripcion: 'Contrariamente a las antiguas leyendas, han estado entre los humanos durante muchos años. Tienen un sistema para mantenerse con vida que implica la necesidad de alimentarse de sangre. El ajo y la luz solar no les afectan, aunque algunas de estas criaturas pueden tener estas debilidades.'
},
'damph': {
titulo: 'Damphyr',
descripcion: 'Son mitad vampiro y mitad humano, pero que aunque puedan ingerir alimento normal, también necesitan en su dieta sangre para mantenerse. Su poder es inferior al de un vampiro pero superior al humano. Su nacimiento se debe a cuando un vampiro infecta a una embarazada y esta da luz al bebe que porta la “toxina”. soportan la luz del sol desde bebés pero tienen rasgos como colmillos y ojos -no todos-'
},
'senguis': {
titulo: 'Sanguis Servus',
descripcion: 'Comúnmente conocidos como esclavos de sangre, ingieren sangre de vampiro para prolongar su vida, no enfermar y obtener poder, suelen ser sirvientes fieles a sus amos. Algunos incluso disfrutan ofreciendo su cuerpo a ellos. Pueden acabar convertidos en vampiros si su amo quiere.'
},
'bloodis': {
titulo: 'Blood Demon',
descripcion: 'Son demonios y Yokais que se alimentan principalmente de sangre, y/o usen tambien sangre en su modo de lucha (magia de sangre, armas de sangre, etc). Son muy adictos a esta sustancia y aunque pueden ingerir alimento normal, prefieren la sangre y pueden vivir solo con eso.'
},
'primeris': {
titulo: 'Primerius',
descripcion: 'Estos son considerados los demonios más antiguos, surgidos desde los orígenes del universo o de las primeras fuerzas oscuras de la creación. Son representaciones de caos, destrucción y, en algunos casos, del vacío o el inframundo.'
},
'fallen': {
titulo: 'Ángeles Caídos',
descripcion: 'Son ángeles que fueron expulsados del cielo debido a la rebelión o al incumplimiento de las leyes divinas. En demonología, son de los seres oscuros más poderosos y poseen conocimientos celestiales que pueden usar para la destrucción o el engaño.'
},
'nefilim': {
titulo: 'Nefilim o Gigantes Oscuros',
descripcion: 'Estos son híbridos entre humanos y ángeles caídos, descritos en textos antiguos como los hijos de los Grigori y las mujeres humanas. Son seres enormes y violentos, considerados demonios o monstruos por sus capacidades destructivas.'
},
'element': {
titulo: 'Elementales',
descripcion: 'Estos demonios están asociados con los elementos naturales, como el fuego, el agua, el aire y la tierra. Son fuerzas destructivas de la naturaleza y, en algunas tradiciones, se les invoca para manipular elementos naturales.'
},
'vicios': {
titulo: 'Tentaciones o Pecados',
descripcion: 'Estos demonios se especializan en corromper a los humanos a través de los siete pecados capitales: lujuria, avaricia, envidia, ira, gula, pereza y soberbia. En algunos sistemas de demonología medieval, cada pecado está asociado con un demonio específico.'
},
'shadows': {
titulo: 'Sombras',
descripcion: 'Son manifestaciones de almas o energías oscuras que no pertenecen a ningún reino físico específico, sino que son espíritus errantes o manifestaciones de maldad pura. Estos seres pueden tomar formas variadas y suelen ser invisibles o manifestarse como sombras.'
},
'death': {
titulo: 'Enfermedad y Muerte',
descripcion: 'En varias culturas, existen demonios asociados con la enfermedad, la plaga y la muerte. Estos demonios pueden propagar enfermedades, influir en la mortalidad o actuar como psicopompos, entidades que guían a las almas al inframundo.'
},
'interdi': {
titulo: 'Interdimensionales',
descripcion: 'Estos demonios están asociados con los elementos naturales, como el fuego, el agua, el aire y la tierra. Son fuerzas destructivas de la naturaleza y, en algunas tradiciones, se les invoca para manipular elementos naturales.'
},
'seraf': {
titulo: 'Serafines',
descripcion: 'Considerados la cúspide de la jerarquía celestial. Son seres forjados en el fuego divino, tan cercanos a la Fuente que su sola presencia abrasa la realidad. Se dice que rodean el trono de Dios, proclamando su santidad eternamente. Sus formas son majestuosas y sobrehumanas, frecuentemente representados con seis alas cubiertas de ojos, envueltos en una luz cegadora.'
},
'query': {
titulo: 'Querubines',
descripcion: 'Lejos de la imagen infantil popularizada por el arte renacentista, son seres formidables y enigmáticos. Guardianes del Edén y del conocimiento sagrado. En las escrituras y visiones proféticas, son descritos como custodios del equilibrio entre la sabiduría divina y el acceso humano a ella.'
},
'tronos': {
titulo: 'Tronos',
descripcion: 'Son entidades que canalizan la voluntad divina hacia los planos inferiores. Son considerados pilares del orden cósmico, instrumentos vivientes de justicia, equilibrio y juicio divino. A diferencia de otros ángeles, su poder no reside en la acción directa, sino en su capacidad de armonizar el caos con el propósito universal.'
},
'arcangel': {
titulo: 'Arcángeles',
descripcion: 'Los Arcángeles son los campeones del cielo, comandantes celestiales que actúan en momentos críticos del equilibrio cósmico. A menudo enviados con mensajes o misiones divinas, también son los primeros en tomar la espada cuando la oscuridad amenaza. Los más conocidos encarnan aspectos específicos del poder celestial: protección, revelación, sanación y sabiduría. '
},
'angel': {
titulo: 'Ángeles',
descripcion: 'Estos son los más cercanos a la humanidad. Son guías, protectores, mensajeros y vigilantes silenciosos de cada alma. Aunque de menor jerarquía que otros coros, su cercanía al mundo mortal los hace empáticos, compasivos y muchas veces más complejos emocionalmente. En algunas mitologías, cada humano tiene un ángel guardián asignado desde el nacimiento.'
},
'grigo': {
titulo: 'Grigori',
descripcion: 'También conocidos como los Vigilantes, fueron una orden de ángeles enviados a observar y guiar a la humanidad en sus inicios. Sin embargo, quebraron su propósito divino al unirse con mujeres humanas, dando origen a los Nefilim. Este acto los condenó a caer en desgracia, siendo encarcelados en el abismo o convertidos en parias celestiales. A diferencia de los ángeles caídos, los Grigori cayeron por amor o deseo.'
},
'valquirie': {
titulo: 'Valquirias',
descripcion: 'Originarias de la mitología nórdica, son guerreras celestiales que sirven a Odín, encargadas de recoger las almas de los caídos en batalla digna y llevarlas al Valhalla. Aunque no son “ángeles” en el sentido abrahámico, cumplen una función espiritual similar: guiar almas, proteger el destino y mantener el equilibrio entre el mundo humano y lo divino. Fieras en combate y honorables hasta el último aliento, personifican el ideal del sacrificio glorioso.'
},
'dominus': {
titulo: 'Dominaciones',
descripcion: 'Forman parte de la jerarquía angelical. Se encargan de supervisar a los ángeles inferiores y garantizar que el orden celestial se mantenga sin desviaciones. Son considerados administradores del plano celestial, canalizando la voluntad de niveles más altos hacia las entidades ejecutoras. Aunque no actúan directamente sobre el mundo material, influyen profundamente en el funcionamiento del cosmos, regulando leyes espirituales y armonía entre planos.'
}
};

/* Race content above retained verbatim. Only the dialog interaction changed. */
let raceDialogTrigger = null;
let racePreviousOverflow = "";
function openOverlay(razaKey) {
 const overlay=document.getElementById("infoOverlay");
 const info=razasInfo[razaKey];
 if(!overlay || !info) return;
 const title=overlay.querySelector("#overlayTitle");
 const description=overlay.querySelector("#overlayDescription");
 if(!title || !description) return;
 title.textContent=info.titulo;
 description.textContent=info.descripcion;
 if(!overlay.classList.contains("active")){
   racePreviousOverflow=document.body.style.overflow;
   raceDialogTrigger=document.activeElement;
 }
 overlay.classList.add("active");
 overlay.setAttribute("aria-hidden","false");
 document.body.style.overflow="hidden";
 overlay.querySelector(".overlay-close")?.focus();
}
function closeOverlay() {
 const overlay=document.getElementById("infoOverlay");
 if(!overlay?.classList.contains("active"))return;
 overlay.classList.remove("active");
 overlay.setAttribute("aria-hidden","true");
 document.body.style.overflow=racePreviousOverflow;
 raceDialogTrigger?.focus();
 raceDialogTrigger=null;
}
function initRaceDialog(){
 const root=document.querySelector('.nt-manual[data-manual="1"]');
 const overlay=root?.querySelector("#infoOverlay");
 if(!overlay || overlay.dataset.initialized)return;
 overlay.dataset.initialized="true";
 overlay.setAttribute("role","dialog");
 overlay.setAttribute("aria-modal","true");
 overlay.setAttribute("aria-labelledby","overlayTitle");
 overlay.setAttribute("aria-hidden","true");
 overlay.querySelector(".overlay-close")?.setAttribute("aria-label","Cerrar");
 root.querySelectorAll(".raza-item").forEach(item=>{
   item.tabIndex=0;
   item.setAttribute("role","button");
   const show=()=>openOverlay(item.dataset.raza);
   item.addEventListener("click",()=>{item.focus();show();});
   item.addEventListener("keydown",e=>{
     if(e.key==="Enter"||e.key===" "){e.preventDefault();show();}
   });
 });
 overlay.addEventListener("click",e=>{if(e.target===overlay)closeOverlay();});
 document.addEventListener("keydown",e=>{
   if(!overlay.classList.contains("active"))return;
   if(e.key==="Escape"){e.preventDefault();closeOverlay();}
   if(e.key==="Tab"){e.preventDefault();overlay.querySelector(".overlay-close")?.focus();}
 });
 window.addEventListener("hashchange",closeOverlay);
 window.addEventListener("popstate",closeOverlay);
}
if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",initRaceDialog,{once:true});else initRaceDialog();
