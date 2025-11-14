// ==UserScript==
// @name         YouTube Arrow Key Fix
// @version      1.0
// @description  Make arrow keys and space behave consistently on YouTube: left/right seek, up/down volume, space play/pause, unless video element is focused.
// @match        https://www.youtube.com/*
// @grant        none
// ==/UserScript==

(function () {
    'use strict';

    function isEditable(el) {
        if (!el) return false;
        const tag = el.tagName;
        if (tag === 'INPUT' || tag === 'TEXTAREA') return true;
        if (el.isContentEditable) return true;
        // In case of nested editable elements
        return !!el.closest('input, textarea, [contenteditable="true"]');
    }

    function updateVolumeBar(volume) {
        const volumeBar = document.querySelector('.ytp-volume-slider');
        if (!volumeBar) return;
        const handle = volumeBar.querySelector('.ytp-volume-slider-handle');
        if (handle) {
            const barWidth = volumeBar.offsetWidth;
            handle.style.left = (barWidth * volume) + 'px';
        }
    }

    window.addEventListener(
        'keydown',
        function (event) {
            const seekInterval = 3;
            const volumePercentage = 5;
            const video = document.querySelector('video.html5-main-video');
            if (!video) return;

            // If focus is on the video element, do NOT interfere.
            // Let YouTube handle all shortcuts in this case.
            if (document.activeElement === video) {
                return;
            }

            // If typing in an input/textarea/contenteditable, do NOT interfere.
            if (isEditable(event.target)) {
                return;
            }

            const key = event.key;

            // Only handle the keys we care about.
            const isOurKey =
                key === 'ArrowLeft' ||
                key === 'ArrowRight' ||
                key === 'ArrowUp' ||
                key === 'ArrowDown' ||
                key === ' ';

            if (!isOurKey) {
                // Do not touch other keys (F12, letters, etc.).
                return;
            }

            // At this point:
            // - Focus is NOT on the video
            // - Focus is NOT on an editable field
            // - Key is one of our custom keys
            //
            // We now fully override YouTube's handling for these keys.

            event.preventDefault();
            event.stopImmediatePropagation();

            if (key === 'ArrowLeft') {
                // Seek backward
                video.currentTime = Math.max(0, video.currentTime - seekInterval);
            } else if (key === 'ArrowRight') {
                // Seek forward
                if (!isNaN(video.duration)) {
                    video.currentTime = Math.min(video.duration, video.currentTime + seekInterval);
                } else {
                    video.currentTime += seekInterval;
                }
            } else if (key === 'ArrowUp') {
                // Volume up
                const newVol = Math.min(1, (video.volume || 0) + volumePercentage / 100);
                video.volume = newVol;
                updateVolumeBar(newVol);  // Update the volume bar visually
            } else if (key === 'ArrowDown') {
                // Volume down
                const newVol = Math.max(0, (video.volume || 0) - volumePercentage / 100);
                video.volume = newVol;
                updateVolumeBar(newVol);  // Update the volume bar visually
            }
        },
        true // use capture phase to beat YouTube's own listeners
    );
})();
