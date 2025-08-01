import { fileURLToPath, URL } from "node:url";
import vue from "@vitejs/plugin-vue";
import { defineConfig } from "vite";

// https://vite.dev/config/
export default defineConfig({
	build: {
		lib: {
			entry: fileURLToPath(new URL("./src/index.ts", import.meta.url)),
			name: "MfDashboard",
			fileName: `mf-dashboard`,
			formats: ["es"],
		},
		rollupOptions: {
			external: ["vue"],
		},
		// Enable watch mode for development
		watch: {},
		// Output to dist directory
		outDir: "dist",
	},
	// Configure dev server to serve from dist
	server: {
		fs: {
			// Allow serving files from the dist directory
			allow: [".", "../.."],
		},
	},
	// Configure preview server to serve built files
	preview: {
		port: 4173,
		host: true,
	},
	plugins: [vue()],
	resolve: {
		alias: {
			"@": fileURLToPath(new URL("./src", import.meta.url)),
		},
	},
});
