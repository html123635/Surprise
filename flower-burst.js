(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const flowers = ['🌹', '🌸', '🌺', '🌼', '💐'];
    const layer = document.createElement('div');
    layer.setAttribute('aria-hidden', 'true');
    Object.assign(layer.style, {
        position: 'fixed',
        inset: '0',
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: '100'
    });
    document.body.appendChild(layer);

    for (let i = 0; i < 100; i++) {
        const flower = document.createElement('span');
        flower.textContent = flowers[Math.floor(Math.random() * flowers.length)];
        Object.assign(flower.style, {
            position: 'absolute',
            left: '50%',
            top: '50%',
            fontSize: `${20 + Math.random() * 18}px`
        });
        layer.appendChild(flower);

        const x = (Math.random() - 0.5) * window.innerWidth;
        const y = (Math.random() - 0.5) * window.innerHeight;
        const rotation = (Math.random() - 0.5) * 720;
        flower.animate([
            { transform: 'translate(-50%, -50%) scale(0.2)', opacity: 0 },
            { transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px)) rotate(${rotation}deg) scale(1)`, opacity: 1, offset: 0.6 },
            { transform: `translate(calc(-50% + ${x * 1.1}px), calc(-50% + ${y + 100}px)) rotate(${rotation + 90}deg) scale(0.8)`, opacity: 0 }
        ], { duration: 2400 + Math.random() * 1200, easing: 'ease-out', fill: 'forwards' });
    }

    setTimeout(() => layer.remove(), 3600);
})();
