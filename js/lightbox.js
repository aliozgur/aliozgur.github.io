// Click-to-enlarge images. Opens content images (posts and pages) in a
// full-screen modal. Skips emoji, small icons, images that are already links,
// and any image with the "no-zoom" class.
(function () {
    var SELECTOR = '.post-content img, .page-content img';
    var MIN_WIDTH = 120;

    var overlay, img, caption, closeBtn, lastFocus;

    function build() {
        overlay = document.createElement('div');
        overlay.className = 'lightbox';
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', 'Image preview');
        overlay.hidden = true;

        closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'lightbox-close';
        closeBtn.setAttribute('aria-label', 'Close');
        closeBtn.innerHTML = '&times;';

        var figure = document.createElement('figure');
        figure.className = 'lightbox-figure';
        img = document.createElement('img');
        img.className = 'lightbox-img';
        caption = document.createElement('figcaption');
        caption.className = 'lightbox-caption';
        figure.appendChild(img);
        figure.appendChild(caption);

        overlay.appendChild(closeBtn);
        overlay.appendChild(figure);
        document.body.appendChild(overlay);

        // Any click closes it: on the backdrop, the image or the button.
        overlay.addEventListener('click', close);
        document.addEventListener('keydown', function (e) {
            if (!overlay.hidden && (e.key === 'Escape' || e.key === 'Esc')) close();
        });
    }

    function open(source) {
        if (!overlay) build();
        lastFocus = document.activeElement;
        img.src = source.currentSrc || source.src;
        img.classList.toggle('is-svg', /\.svg(\?|#|$)/i.test(img.src));
        img.alt = source.alt || '';
        caption.textContent = source.alt || '';
        caption.hidden = !source.alt;
        overlay.hidden = false;
        document.documentElement.classList.add('lightbox-open');
        closeBtn.focus();
    }

    function close() {
        overlay.hidden = true;
        img.removeAttribute('src');
        document.documentElement.classList.remove('lightbox-open');
        if (lastFocus && lastFocus.focus) lastFocus.focus();
    }

    function eligible(el) {
        if (el.classList.contains('emoji') || el.classList.contains('no-zoom')) return false;
        if (el.closest('a')) return false;
        var w = el.naturalWidth || el.width;
        return !w || w >= MIN_WIDTH;
    }

    function init() {
        var images = document.querySelectorAll(SELECTOR);
        for (var i = 0; i < images.length; i++) {
            (function (el) {
                el.classList.add('zoomable');
                el.setAttribute('tabindex', '0');
                el.setAttribute('role', 'button');
                el.addEventListener('click', function () { if (eligible(el)) open(el); });
                el.addEventListener('keydown', function (e) {
                    if ((e.key === 'Enter' || e.key === ' ') && eligible(el)) {
                        e.preventDefault();
                        open(el);
                    }
                });
                // Drop the zoom affordance from images that turn out not to qualify.
                function check() {
                    if (!eligible(el)) {
                        el.classList.remove('zoomable');
                        el.removeAttribute('tabindex');
                        el.removeAttribute('role');
                    }
                }
                if (el.complete) check(); else el.addEventListener('load', check);
            })(images[i]);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();
