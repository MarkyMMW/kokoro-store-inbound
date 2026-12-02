export const routes = [
  { id:'anime', icon:'✦', title:'Tu próximo anime', hook:'¿Qué vemos ahora?', summary:'Descubre tres series para tu próxima maratón.', tool:'Haz el test', cta:'Enviar mi lista a un adulto', resource:'Tu lista de anime', channel:'Instagram · Carrusel', social:'¿Acción, misterio o aventura? Elige qué quieres sentir y encuentra qué ver con tus amigos.', article:'Cómo elegir un anime para ver en grupo', tip:'Acuerden el género y cuánto tiempo tienen antes de buscar. Prueben un primer episodio y revisen juntos la clasificación por edad.', fields:[['genre','¿Qué género te provoca?', ['Aventura','Misterio','Acción']],['pace','¿Qué ritmo prefieres?', ['Tranquilo','Dinámico']]] },
  { id:'regalos', icon:'◇', title:'Regalos sin adivinar', hook:'Regala algo que sí le guste.', summary:'Elige un manga, una figura o un artbook con más seguridad.', tool:'Encontrar mi regalo', cta:'Envíame mi guía de regalos', resource:'Guía de regalos anime', channel:'Instagram · Carrusel', social:'Antes de regalar: descubre su personaje favorito, qué formato usa y qué piezas ya tiene.', article:'Tres preguntas para regalar anime sin repetir', tip:'Pregunta por el personaje exacto, revisa qué tomos faltan y guarda una foto de referencia. Un artbook puede ser una opción para alguien que disfruta la ilustración.', fields:[['format','¿Qué le gusta más?', ['Leer historias','Exhibir figuras','Ver ilustraciones','Todavía no sé']],['budget','Presupuesto máximo en soles','number']] },
  { id:'setup', icon:'⊞', title:'Figuras para tu setup', hook:'Que tu figura encaje de verdad.', summary:'Comprueba las medidas antes de mover el monitor.', tool:'Comprobar mis medidas', cta:'Envíame mi checklist de montaje', resource:'Checklist de montaje', channel:'Instagram · Reel pendiente', social:'Mide ancho, fondo y alto. Incluye la base de la figura y deja espacio para los cables.', article:'Cómo medir tu setup para exhibir figuras', tip:'Mide desde el punto más ancho de la base. Considera cables, ventilación, estabilidad y el espacio para limpiar.', fields:[['aw','Ancho disponible · cm','positive'],['ad','Fondo disponible · cm','positive'],['ah','Alto disponible · cm','positive'],['fw','Ancho de la figura con base · cm','positive'],['fd','Fondo de la figura con base · cm','positive'],['fh','Alto de la figura con base · cm','positive']] }
];

const money = value => 'S/ ' + Number(value).toFixed(2);
export function getResult(id, input) {
  if (id === 'anime') {
    const picks = {
      'Aventura': ['Pokémon · Explora un mundo con criaturas y retos.','Digimon Adventure · Un grupo aprende a confiar mientras explora otro mundo.','Haikyu!! · Un equipo crece dentro y fuera de la cancha.'],
      'Misterio': ['Detective Conan · Resuelve casos siguiendo las pistas.','Hyouka · Descubre misterios en situaciones cotidianas.','Los diarios de la boticaria · Sigue pistas y deducciones en la corte.'],
      'Acción': ['My Hero Academia · Entrena con una clase de aspirantes a héroes.','Dragon Ball · Combina combates, humor y aventura.','Beyblade Burst · Sigue duelos y rivalidades deportivas.']
    }[input.genre];
    return [input.pace === 'Tranquilo' ? picks[1] : picks[0], input.pace === 'Tranquilo' ? picks[0] : picks[1], picks[2], 'Revisa la clasificación por edad y disponibilidad antes de ver cada serie.'];
  }
  if (id === 'regalos') {
    const choice = {'Leer historias':'Busca un tomo que le falte o el primer volumen de una serie nueva.','Exhibir figuras':'Identifica personaje, versión y tamaño disponible.','Ver ilustraciones':'Considera un artbook y confirma el idioma.','Todavía no sé':'Pide una foto de su colección o el nombre de un personaje antes de elegir.'};
    return [choice[input.format], 'Tope para el regalo: '+money(input.budget)+'.', 'Verifica edición, estado, precio final y si ya tiene esa pieza.'];
  }
  const axes = [['Ancho','aw','fw'],['Fondo','ad','fd'],['Alto','ah','fh']];
  const clearance = axes.map(([label, available, figure])=>[label,+input[available]-+input[figure]]);
  return [clearance.every(([,value])=>value>=0)?'La figura cabe según las medidas ingresadas.':'La figura supera el espacio en alguna dimensión.',...clearance.map(([label,value])=>label+': '+value.toFixed(1)+' cm de margen.')];
}
