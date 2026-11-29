(async function () { const root = document.querySelector('[data-td-player]'); if (!root)
    return; let data = JSON.parse(root.querySelector('script[type="application/json"]').textContent); const stage = root.querySelector('[data-stage]'); if(data.gzip){try{const bytes=Uint8Array.from(atob(data.gzip),c=>c.charCodeAt(0));data=JSON.parse(await new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text());}catch(e){stage.textContent='Unable to decompress animation: '+e.message;return;}} const clips = (data.audio || []).map(c => ({ ...c, el: new Audio(c.url) })); let last = -1, start = performance.now(), raf = 0, ended = false; function draw(i) { i = Math.max(0, Math.min(data.frames.length - 1, i)); if (i !== last) {
    stage.innerHTML = data.frames[i];
    last = i;
} } function sound(t) { for (const c of clips) {
    const a = c.el, local = t - c.start;
    if (local < 0 || local >= c.length) {
        a.pause();
        continue;
    }
    a.volume = c.volume;
    const pos = c.trim + local;
    if (Math.abs(a.currentTime - pos) > .25) {
        try {
            a.currentTime = pos;
        }
        catch (e) { }
    }
    if (a.paused && !c.pending) {
        c.pending = true;
        a.play().catch(() => { }).finally(() => { c.pending = false; });
    }
} } function tick(now) { const t = (now - start) / 1000; if (!data.loop && t >= data.duration) {
    draw(data.frames.length - 1);
    clips.forEach(c => c.el.pause());
    ended = true;
    return;
} const pos = t % data.duration; draw(Math.floor(pos * data.fps)); sound(pos); raf = requestAnimationFrame(tick); } root.addEventListener('pointerdown', () => { cancelAnimationFrame(raf); start = performance.now(); ended = false; last = -1; draw(0); sound(0); raf = requestAnimationFrame(tick); }); draw(0); raf = requestAnimationFrame(tick); })();
