document.addEventListener('DOMContentLoaded', async () => {
    const container = document.getElementById('catalogContainer');
    const filterSelect = document.getElementById('categoryFilter');
    if (!container) return;

    let xmlDoc = null;
    let xslDoc = null;

    const renderFromXMLFallback = (categoria) => {
        const productos = Array.from(xmlDoc.getElementsByTagName('producto'));
        const filtrados = productos.filter((prod) => {
            const cat = prod.getElementsByTagName('categoria')[0]?.textContent || '';
            return categoria === 'Todas' || cat === categoria;
        });

        const grid = document.createElement('div');
        grid.className = 'catalog-grid';

        filtrados.forEach((prod) => {
            const id = prod.getAttribute('id') || '';
            const cat = prod.getElementsByTagName('categoria')[0]?.textContent || '';
            const nombre = prod.getElementsByTagName('nombre')[0]?.textContent || '';
            const marca = prod.getElementsByTagName('marca')[0]?.textContent || '';
            const precio = prod.getElementsByTagName('precio')[0]?.textContent || '0.00';
            const stock = parseInt(prod.getElementsByTagName('stock')[0]?.textContent || '0', 10);
            const specs = prod.getElementsByTagName('especificaciones')[0]?.textContent || '';

            const stockHtml = stock <= 3
                ? `<span class="stock-badge low">Quedan ${stock} uds.</span>`
                : `<span class="stock-badge">En stock (${stock})</span>`;

            const article = document.createElement('article');
            article.className = 'product-card animate-fade';
            article.innerHTML = `
                <div class="product-banner">
                    <span class="product-category">${cat}</span>
                    <h3>${nombre}</h3>
                </div>
                <div class="product-body">
                    <div>
                        <p class="product-brand">Marca: <strong>${marca}</strong> • SKU: ${id}</p>
                        <p class="product-specs">${specs}</p>
                    </div>
                    <div class="product-footer">
                        <span class="product-price">US$ ${precio}</span>
                        ${stockHtml}
                    </div>
                </div>
            `;
            grid.appendChild(article);
        });

        container.innerHTML = '';
        container.appendChild(grid);
    };

    const renderCatalog = (categoria = 'Todas') => {
        if (!xmlDoc) return;

        try {
            if (typeof XSLTProcessor !== 'undefined' && xslDoc) {
                const xsltProcessor = new XSLTProcessor();
                xsltProcessor.importStylesheet(xslDoc);
                xsltProcessor.setParameter(null, 'categoriaFiltro', categoria);

                const resultFragment = xsltProcessor.transformToFragment(xmlDoc, document);
                if (resultFragment && resultFragment.childNodes.length > 0) {
                    container.innerHTML = '';
                    container.appendChild(resultFragment);
                    return;
                }
            }
            renderFromXMLFallback(categoria);
        } catch (err) {
            renderFromXMLFallback(categoria);
        }
    };

    try {
        const [xmlResponse, xslResponse] = await Promise.all([
            fetch('xml/datos.xml'),
            fetch('xml/catalogo.xsl')
        ]);

        if (!xmlResponse.ok) {
            throw new Error(`No se encontró xml/datos.xml (Error ${xmlResponse.status}). Verifica que esté dentro de la carpeta xml.`);
        }
        if (!xslResponse.ok) {
            throw new Error(`No se encontró xml/catalogo.xsl (Error ${xslResponse.status}). Verifica que esté dentro de la carpeta xml.`);
        }

        const xmlText = await xmlResponse.text();
        const xslText = await xslResponse.text();

        const parser = new DOMParser();
        xmlDoc = parser.parseFromString(xmlText, 'application/xml');
        xslDoc = parser.parseFromString(xslText, 'application/xml');

        if (xmlDoc.querySelector('parsererror')) {
            throw new Error('Error de sintaxis en xml/datos.xml. Revisa que todas las etiquetas estén cerradas.');
        }

        renderCatalog('Todas');

        if (filterSelect) {
            filterSelect.addEventListener('change', (e) => {
                renderCatalog(e.target.value);
            });
        }
    } catch (error) {
        container.innerHTML = `
            <div class="card">
                <h3>No se pudo cargar el catálogo</h3>
                <p><strong>Detalle:</strong> ${error.message}</p>
            </div>
        `;
    }
});