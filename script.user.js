
// ==UserScript==
// @name         No ChatGPT Source
// @namespace    SimLePro_01
// @version      3.0
// @description  Removes ChatGPT tracking from every website
// @match        *://*/*
// @run-at       document-start
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    function clean() {
        const url = new URL(location.href);

        let changed = false;

        for (const [key, value] of url.searchParams.entries()) {
            if (
                key.toLowerCase().startsWith('utm_') &&
                value.toLowerCase().includes('chatgpt')
            ) {
                url.searchParams.delete(key);
                changed = true;
            }
        }

        if (changed) {
            history.replaceState(
                history.state,
                '',
                url.pathname + url.search + url.hash
            );
        }
    }

    clean();

    window.addEventListener('popstate', clean);

    console.log('[No ChatGPT Source] Active 🧹');
})();
