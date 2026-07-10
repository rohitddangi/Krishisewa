import { defineConfig } from 'vite';

export default defineConfig({
  server: {
    watch: {
      usePolling: true,
      ignored: ['**/Gemini_Generated_Image*']
    }
  }
});
