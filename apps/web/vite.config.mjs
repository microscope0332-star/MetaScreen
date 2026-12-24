import {defineConfig} from 'vite';
export default defineConfig({server:{host:'127.0.0.1',proxy:{'/api':'http://127.0.0.1:'+(process.env.METASCREEN_WORKBENCH_PORT??47832)}}});
