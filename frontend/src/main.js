"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var vue_1 = require("vue");
require("./style.css");
require("primeicons/primeicons.css");
var App_vue_1 = require("./App.vue");
var router_1 = require("./router");
var config_1 = require("primevue/config");
var aura_1 = require("@primevue/themes/aura");
var toastservice_1 = require("primevue/toastservice");
var confirmationservice_1 = require("primevue/confirmationservice");
var app = (0, vue_1.createApp)(App_vue_1.default);
app.use(router_1.default);
app.use(config_1.default, {
    theme: {
        preset: aura_1.default,
        options: {
            prefix: 'p',
            darkModeSelector: '.my-app-dark',
            cssLayer: false
        }
    }
});
app.use(toastservice_1.default);
app.use(confirmationservice_1.default);
app.mount('#app');
