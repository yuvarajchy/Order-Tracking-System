// vite.config.ts
import { defineConfig } from "file:///I:/SmartTech%20Solution%20PVT.LTD/REACT/Original%20PROJECTS/quicksmart/node_modules/vite/dist/node/index.js";
import react from "file:///I:/SmartTech%20Solution%20PVT.LTD/REACT/Original%20PROJECTS/quicksmart/node_modules/@vitejs/plugin-react-swc/index.mjs";
var vite_config_default = defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      { find: "components", replacement: "/src/components" },
      { find: "store", replacement: "/src/store" },
      { find: "globalConstants", replacement: "/src/globalConstants" },
      { find: "modules", replacement: "/src/modules" },
      { find: "features", replacement: "/src/features" },
      { find: "types", replacement: "/src/types" },
      { find: "helpers", replacement: "/src/helpers" },
      { find: "hooks", replacement: "/src/hooks" }
    ]
  },
  optimizeDeps: {
    include: ["@emotion/react", "@emotion/styled"]
  }
});
export {
  vite_config_default as default
};
//# sourceMappingURL=data:application/json;base64,ewogICJ2ZXJzaW9uIjogMywKICAic291cmNlcyI6IFsidml0ZS5jb25maWcudHMiXSwKICAic291cmNlc0NvbnRlbnQiOiBbImNvbnN0IF9fdml0ZV9pbmplY3RlZF9vcmlnaW5hbF9kaXJuYW1lID0gXCJJOlxcXFxTbWFydFRlY2ggU29sdXRpb24gUFZULkxURFxcXFxSRUFDVFxcXFxPcmlnaW5hbCBQUk9KRUNUU1xcXFxxdWlja3NtYXJ0XCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ZpbGVuYW1lID0gXCJJOlxcXFxTbWFydFRlY2ggU29sdXRpb24gUFZULkxURFxcXFxSRUFDVFxcXFxPcmlnaW5hbCBQUk9KRUNUU1xcXFxxdWlja3NtYXJ0XFxcXHZpdGUuY29uZmlnLnRzXCI7Y29uc3QgX192aXRlX2luamVjdGVkX29yaWdpbmFsX2ltcG9ydF9tZXRhX3VybCA9IFwiZmlsZTovLy9JOi9TbWFydFRlY2glMjBTb2x1dGlvbiUyMFBWVC5MVEQvUkVBQ1QvT3JpZ2luYWwlMjBQUk9KRUNUUy9xdWlja3NtYXJ0L3ZpdGUuY29uZmlnLnRzXCI7aW1wb3J0IHsgZGVmaW5lQ29uZmlnIH0gZnJvbSAndml0ZSdcclxuaW1wb3J0IHJlYWN0IGZyb20gJ0B2aXRlanMvcGx1Z2luLXJlYWN0LXN3YydcclxuXHJcbi8vIGh0dHBzOi8vdml0ZWpzLmRldi9jb25maWcvXHJcbmV4cG9ydCBkZWZhdWx0IGRlZmluZUNvbmZpZyh7XHJcbiAgcGx1Z2luczogW3JlYWN0KCldLFxyXG4gIHJlc29sdmU6IHtcclxuICAgIGFsaWFzOiBbXHJcbiAgICAgIHsgZmluZDogJ2NvbXBvbmVudHMnLCByZXBsYWNlbWVudDogJy9zcmMvY29tcG9uZW50cycgfSxcclxuICAgICAgeyBmaW5kOiAnc3RvcmUnLCByZXBsYWNlbWVudDogJy9zcmMvc3RvcmUnIH0sXHJcbiAgICAgIHsgZmluZDogJ2dsb2JhbENvbnN0YW50cycsIHJlcGxhY2VtZW50OiAnL3NyYy9nbG9iYWxDb25zdGFudHMnIH0sXHJcbiAgICAgIHsgZmluZDogJ21vZHVsZXMnLCByZXBsYWNlbWVudDogJy9zcmMvbW9kdWxlcycgfSxcclxuICAgICAgeyBmaW5kOiAnZmVhdHVyZXMnLCByZXBsYWNlbWVudDogJy9zcmMvZmVhdHVyZXMnIH0sXHJcbiAgICAgIHsgZmluZDogJ3R5cGVzJywgcmVwbGFjZW1lbnQ6ICcvc3JjL3R5cGVzJyB9LFxyXG4gICAgICB7IGZpbmQ6ICdoZWxwZXJzJywgcmVwbGFjZW1lbnQ6ICcvc3JjL2hlbHBlcnMnIH0sXHJcbiAgICAgIHsgZmluZDogJ2hvb2tzJywgcmVwbGFjZW1lbnQ6ICcvc3JjL2hvb2tzJyB9LFxyXG4gICAgXSxcclxuICB9LFxyXG4gIG9wdGltaXplRGVwczoge1xyXG4gICAgaW5jbHVkZTogW1wiQGVtb3Rpb24vcmVhY3RcIiwgXCJAZW1vdGlvbi9zdHlsZWRcIl0sXHJcbiAgfSxcclxufSlcclxuIl0sCiAgIm1hcHBpbmdzIjogIjtBQUFrWSxTQUFTLG9CQUFvQjtBQUMvWixPQUFPLFdBQVc7QUFHbEIsSUFBTyxzQkFBUSxhQUFhO0FBQUEsRUFDMUIsU0FBUyxDQUFDLE1BQU0sQ0FBQztBQUFBLEVBQ2pCLFNBQVM7QUFBQSxJQUNQLE9BQU87QUFBQSxNQUNMLEVBQUUsTUFBTSxjQUFjLGFBQWEsa0JBQWtCO0FBQUEsTUFDckQsRUFBRSxNQUFNLFNBQVMsYUFBYSxhQUFhO0FBQUEsTUFDM0MsRUFBRSxNQUFNLG1CQUFtQixhQUFhLHVCQUF1QjtBQUFBLE1BQy9ELEVBQUUsTUFBTSxXQUFXLGFBQWEsZUFBZTtBQUFBLE1BQy9DLEVBQUUsTUFBTSxZQUFZLGFBQWEsZ0JBQWdCO0FBQUEsTUFDakQsRUFBRSxNQUFNLFNBQVMsYUFBYSxhQUFhO0FBQUEsTUFDM0MsRUFBRSxNQUFNLFdBQVcsYUFBYSxlQUFlO0FBQUEsTUFDL0MsRUFBRSxNQUFNLFNBQVMsYUFBYSxhQUFhO0FBQUEsSUFDN0M7QUFBQSxFQUNGO0FBQUEsRUFDQSxjQUFjO0FBQUEsSUFDWixTQUFTLENBQUMsa0JBQWtCLGlCQUFpQjtBQUFBLEVBQy9DO0FBQ0YsQ0FBQzsiLAogICJuYW1lcyI6IFtdCn0K
