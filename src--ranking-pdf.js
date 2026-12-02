// This one-page PDF embeds a locally drawn card, preserving Unicode aliases.
export async function createRankingPdf(alias, rows) {
  const canvas = document.createElement('canvas');
  canvas.width = 1190;
  canvas.height = 1684;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('No se pudo preparar el PDF.');
  const write = (value, x, y, font, color, maxWidth) => {
    ctx.font = font;
    ctx.fillStyle = color;
    ctx.fillText(value, x, y, maxWidth);
  };
  ctx.fillStyle = '#f4edff';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#211438';
  ctx.fillRect(0, 0, canvas.width, 395);
  ctx.fillStyle = '#ac84ff';
  ctx.fillRect(0, 395, canvas.width, 12);
  write('KOKORO STORE PERÚ', 82, 104, 'bold 31px sans-serif', '#d8c3ff', 1000);
  write('Mi tier list de anime', 82, 228, 'bold 87px sans-serif', '#fff9ef', 1010);
  write('Ranking de ' + alias, 82, 326, '45px sans-serif', '#edddff', 1010);
  const colors = ['#ffc0d3', '#ffdd9b', '#bef0d9', '#c4d8ff'];
  rows.forEach(([rank, names], i) => {
    const y = 480 + i * 234;
    ctx.fillStyle = '#fff';
    ctx.fillRect(82, y, 1026, 188);
    ctx.fillStyle = colors[i];
    ctx.fillRect(82, y, 156, 188);
    write(rank, 130, y + 124, 'bold 91px sans-serif', '#211438', 96);
    write(names.length ? names.slice(0, 3).join(' · ') : 'Sin personajes en este rango', 272, y + (names.length > 3 ? 83 : 108), 'bold 40px sans-serif', '#211438', 790);
    if (names.length > 3) write(names.slice(3).join(' · '), 272, y + 138, 'bold 40px sans-serif', '#211438', 790);
  });
  write('Mi ranking personal · Kokoro Store Perú', 82, 1549, '30px sans-serif', '#504066', 1000);

  const jpeg = await new Promise(resolve => canvas.toBlob(resolve, 'image/jpeg', .94));
  if (!jpeg) throw new Error('No se pudo generar la imagen del ranking.');
  const encoder = new TextEncoder();
  const chunks = [];
  let size = 0;
  const append = part => {
    const bytes = typeof part === 'string' ? encoder.encode(part) : part;
    chunks.push(bytes);
    size += bytes.byteLength;
  };
  const offsets = [0];
  const object = (id, ...parts) => {
    offsets[id] = size;
    append(id + ' 0 obj\n');
    parts.forEach(append);
    append('\nendobj\n');
  };
  const paint = 'q\n595 0 0 842 0 0 cm\n/Ranking Do\nQ\n';
  append('%PDF-1.4\n');
  object(1, '<< /Type /Catalog /Pages 2 0 R >>');
  object(2, '<< /Type /Pages /Count 1 /Kids [3 0 R] >>');
  object(3, '<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Ranking 4 0 R >> >> /Contents 5 0 R >>');
  object(4, `<< /Type /XObject /Subtype /Image /Width ${canvas.width} /Height ${canvas.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${jpeg.size} >>\nstream\n`, new Uint8Array(await jpeg.arrayBuffer()), '\nendstream');
  object(5, `<< /Length ${paint.length} >>\nstream\n${paint}endstream`);
  const index = size;
  append('xref\n0 6\n0000000000 65535 f \n');
  for (const offset of offsets.slice(1)) append(String(offset).padStart(10, '0') + ' 00000 n \n');
  append(`trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${index}\n%%EOF\n`);
  return new Blob(chunks, {type:'application/pdf'});
}
