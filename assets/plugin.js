/**
 * Mermaid Clicked JavaScript
 * Handles click events on mermaid SVG links and navigates to GitBook pages
 */

require(['gitbook'], function(gitbook) {

    gitbook.events.bind('page.change', function() {
        setTimeout(processMermaidLinks, 200);
    });

    function processMermaidLinks() {
        var svgs = document.querySelectorAll('.mermaid svg');

        svgs.forEach(function(svg) {
            var links = svg.querySelectorAll('a[href]');

            links.forEach(function(link) {
                var href = link.getAttribute('href');

                if (href && href.startsWith('gitbook://')) {
                    link.style.cursor = 'pointer';
                    link.addEventListener('click', handleClick);
                }
            });
        });
    }

    function handleClick(e) {
        e.preventDefault();
        e.stopPropagation();

        var href = e.currentTarget.getAttribute('href');
        var path = href.replace('gitbook://', '');
        navigateToPage(path);
    }

    function navigateToPage(path) {
        var pagePath = path.replace(/\.md$/, '');

        var methods = [
            function() { gitbook.navigation.go(pagePath); },
            function() { gitbook.router.go(pagePath); },
            function() {
                var base = gitbook.state && gitbook.state.basePath || '';
                window.location.href = base + '/' + pagePath;
            },
            function() { window.location.hash = pagePath; }
        ];

        for (var i = 0; i < methods.length; i++) {
            try {
                methods[i]();
                return;
            } catch (e) {}
        }

        console.warn('[mermaid-clicked] Could not navigate to:', pagePath);
    }
});
