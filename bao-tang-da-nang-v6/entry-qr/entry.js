(() => {
  'use strict';
  const target = 'https://thaihoa121179-ux.github.io/tenweb.github.io/bao-tang-da-nang-v6/?source=qr';
  const host = document.getElementById('entry-qr');
  const link = document.getElementById('entry-link');
  const status = document.getElementById('status');
  link.href = target;
  link.textContent = target.replace('https://', '');

  const qr = qrcode(0, 'M');
  qr.addData(target, 'Byte');
  qr.make();
  host.innerHTML = qr.createSvgTag({cellSize: 8, margin: 8, scalable: true});

  document.getElementById('print').addEventListener('click', () => window.print());
  document.getElementById('download').addEventListener('click', async () => {
    const svg = host.querySelector('svg');
    const source = new XMLSerializer().serializeToString(svg);
    const image = new Image();
    image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(source);
    await image.decode();
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 1200;
    const context = canvas.getContext('2d');
    context.fillStyle = '#fff';
    context.fillRect(0, 0, canvas.width, canvas.height);
    context.drawImage(image, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise(resolve => canvas.toBlob(resolve, 'image/png'));
    if (!blob) return;
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'museum-companion-qr.png';
    anchor.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    status.textContent = 'Đã tạo museum-companion-qr.png';
  });
})();
