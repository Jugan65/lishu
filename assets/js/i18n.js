(function () {
    function detectBrowserLang() {
        var langs = (navigator.languages && navigator.languages.length)
            ? navigator.languages
            : [navigator.language || navigator.userLanguage || 'en'];
        for (var i = 0; i < langs.length; i++) {
            var code = String(langs[i] || '').toLowerCase();
            if (code.indexOf('zh') === 0) return 'zh';
            if (code.indexOf('en') === 0) return 'en';
        }
        return 'en';
    }

    var saved = null;
    try { saved = localStorage.getItem('lishu_lang'); } catch (e) {}
    var currentLang = (saved === 'zh' || saved === 'en') ? saved : detectBrowserLang();

    function applyLang(lang, persist) {
        currentLang = lang;
        document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
        var btn = document.getElementById('langToggle');
        if (btn) {
            btn.textContent = lang === 'en' ? '中文' : 'EN';
            btn.setAttribute('title', lang === 'en' ? '切换到中文' : 'Switch to English');
        }
        var titleAttr = document.body.getAttribute(lang === 'en' ? 'data-title-en' : 'data-title-zh');
        if (titleAttr) document.title = titleAttr;

        document.querySelectorAll('[data-zh][data-en]').forEach(function (el) {
            var val = el.getAttribute(lang === 'en' ? 'data-en' : 'data-zh');
            if (val === null) return;
            if (val.indexOf('<br>') !== -1 || val.indexOf('<strong>') !== -1 || val.indexOf('<a ') !== -1) {
                el.innerHTML = val;
            } else {
                el.textContent = val;
            }
        });

        if (persist) {
            try { localStorage.setItem('lishu_lang', lang); } catch (e) {}
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        applyLang(currentLang, false);
        var btn = document.getElementById('langToggle');
        if (btn) {
            btn.addEventListener('click', function () {
                applyLang(currentLang === 'zh' ? 'en' : 'zh', true);
            });
        }
    });
})();
