# Konnexy — GP Motors (modelo demonstrativo)

Base main 9a8ce929. Domínios motors.konnexy.com.br e gpmotors.vercel.app responderam com o mesmo título da página GP Motors, mas o código tem MOCK_VEHICLES, contatos de exemplo e schema AutomotiveBusiness com domínio externo não verificado. Não tratar como loja ativa.

- Noindex/follow por layout, rastreamento permitido por robots.txt (leitura de noindex), sem sitemap de páginas não indexáveis. Metadados descritivos e canonical em rotas públicas de navegação; sem schema de negócio, estoque, oferta ou avaliação não verificável.
- Etiqueta explícita de modelo, catálogo e preços ilustrativos, formulários de contato e avaliação simulados, sem enviar mensagem a números provisórios. Preservados os dados MOCK, filtros, imagens, layout, navegação, animações e controles. Nenhuma alteração no admin/API/data.
- Não verificados: identidade, estoque, preços, histórico/laudo, crédito, parceria, contatos, cobertura, direitos de imagens, Search Console/PageSpeed em produção. Antes de publicar site real, validar fatos e autorizações; depois reabilitar indexação conscientemente. Nenhuma promessa de resultado ou publicação.

Homologação local: npm ci e npm run build aprovados (Next.js 15.5.22, TypeScript e geração de 12 páginas), incluindo rota dinâmica. Navegador local e PageSpeed pós-publicação não verificados. Nenhum envio externo.
