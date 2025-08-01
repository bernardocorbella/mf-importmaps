import { createPinia } from "pinia";
import { createApp } from "vue";
import App from "./MfDashboard.vue";

const app = createApp(App);

app.use(createPinia());

app.mount("#app");
