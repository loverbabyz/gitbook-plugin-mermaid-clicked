/**
 * GitBook Plugin: Mermaid Clicked
 * 
 * Enables clickable nodes in Mermaid diagrams that navigate to GitBook pages.
 * Works alongside mermaid-local plugin.
 * 
 * Usage in Mermaid diagrams:
 *   A["初始化"] --> B["登录"]
 *   click A href "gitbook://Chapter5/IngeekDK/Security_Init.md"
 */

module.exports = {
    website: {
        assets: './assets',
        css: ['mermaid-clicked.css'],
        js: ['plugin.js']
    }
};
