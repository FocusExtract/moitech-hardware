<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform">
    <xsl:output method="html" encoding="UTF-8"/>
    <xsl:param name="categoriaFiltro" select="'Todas'"/>

    <xsl:template match="/catalogo">
        <div class="catalog-grid">
            <xsl:for-each select="producto[$categoriaFiltro = 'Todas' or categoria = $categoriaFiltro]">
                <article class="product-card animate-fade">
                    <div class="product-banner">
                        <span class="product-category">
                            <xsl:value-of select="categoria"/>
                        </span>
                        <h3>
                            <xsl:value-of select="nombre"/>
                        </h3>
                    </div>

                    <div class="product-body">
                        <div>
                            <p class="product-brand">
                                Marca: <strong><xsl:value-of select="marca"/></strong> • SKU: <xsl:value-of select="@id"/>
                            </p>
                            <p class="product-specs">
                                <xsl:value-of select="especificaciones"/>
                            </p>
                        </div>

                        <div class="product-footer">
                            <span class="product-price">
                                US$ <xsl:value-of select="precio"/>
                            </span>

                            <xsl:choose>
                                <xsl:when test="stock &lt;= 3">
                                    <span class="stock-badge low">
                                        Quedan <xsl:value-of select="stock"/> uds.
                                    </span>
                                </xsl:when>
                                <xsl:otherwise>
                                    <span class="stock-badge">
                                        En stock (<xsl:value-of select="stock"/>)
                                    </span>
                                </xsl:otherwise>
                            </xsl:choose>
                        </div>
                    </div>
                </article>
            </xsl:for-each>
        </div>
    </xsl:template>
</xsl:stylesheet>