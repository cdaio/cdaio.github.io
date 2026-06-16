// @ts-check
import { defineConfig } from 'astro/config';

// 部署到 GitHub Pages 时修改这里：
// - 部署到「用户名.github.io」根仓库（推荐）：site 改成你的地址，base 保持 '/'
// - 部署到项目子仓（地址为 用户名.github.io/仓库名）：base 改成 '/仓库名/'
export default defineConfig({
  site: 'https://cdaio.github.io',
  base: '/',
});
