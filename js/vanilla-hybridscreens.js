/*
 * Plugin Name: Vanilla-JS Hybrid Screens
 * Version: 0.3.0
 * Plugin URL: https://github.com/Darklg/JavaScriptUtilities
 * JavaScriptUtilities Vanilla-JS may be freely distributed under the MIT license.
 */

/* ----------------------------------------------------------
  Detect touch / mouse hybrid screens
---------------------------------------------------------- */

var vanillaDetectHybridScreens = function(_args) {
    'use strict';
    var currentScreenMode = '',
        lastDetection = '';

    if (!_args || typeof _args !== 'object') {
        _args = {};
    }

    window.addEventListener('click', function() {
        lastDetection = 'click';
    }, false);

    /* Detect mouse */
    window.addEventListener('mousemove', function() {
        if (_args.mouse === false) {
            return;
        }
        if (currentScreenMode == 'mouse') {
            return;
        }
        /* log only after two consecutive mousemove events to avoid touch emulation */
        if (lastDetection == 'mouse') {
            setCurrentScreenMode('mouse');
        }
        lastDetection = 'mouse';
    }, false);

    /* Detect touch */
    window.addEventListener('touchstart', function() {
        if (_args.touch === false) {
            return;
        }
        if (currentScreenMode == 'touch') {
            return;
        }
        setCurrentScreenMode('touch');
        lastDetection = 'touch';
    }, false);

    /* Detect keyboard */
    window.addEventListener('keydown', function(e) {
        if (_args.keyboard === false) {
            return;
        }
        if (currentScreenMode == 'keyboard') {
            return;
        }
        if (e.code === 'Tab' || e.key === 'Tab') {
            setCurrentScreenMode('keyboard');
            lastDetection = 'keyboard';
        }
    }, false);

    /* Helper */
    function setCurrentScreenMode(mode) {
        currentScreenMode = mode;
        document.body.setAttribute('data-inputmode', mode);
    }

    /* Default value */
    if (!_args.default_value) {
        _args.default_value = 'mouse';
    }
    setCurrentScreenMode(_args.default_value);
};
