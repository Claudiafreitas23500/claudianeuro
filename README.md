# Claudia Neuro

Site estático profissional, responsivo, em HTML, CSS e JavaScript puro. Não requer instalação, dependências, banco de dados, tokens ou processo de build.

## Estrutura

```
claudianeuro/
├── README.md
├── .gitignore
├── netlify.toml
└── public/
    ├── index.html
    ├── _headers
    └── assets/
        ├── css/style.css
        ├── js/main.js
        └── img/claudia-freitas.png
```

## Prévia local

Abra `public/index.html` no navegador. Se preferir, execute na raiz do projeto:

```bash
python -m http.server 8000 --directory public
```

Acesse http://localhost:8000.

## GitHub + Netlify (recomendado)

1. Na conta Netlify (https://app.netlify.com/), escolha adicionar projeto/importar repositório Git.
2. Conecte o GitHub e selecione o repositório existente `Claudiafreitas23500/claudianeuro`.
3. Configure o deploy:
   - Branch: `main`
   - Base directory: vazia
   - Build command: vazio (sem build)
   - Publish directory: `public` (já definido no netlify.toml)
4. Faça o deploy. Personalize o nome do projeto para `claudianeuro`, se disponível.
5. Confirme que o site está público em https://claudianeuro.netlify.app e teste os botões de WhatsApp no celular.

Atualizações no GitHub serão publicadas automaticamente com deploy contínuo habilitado.

## Alternativa rápida: Netlify Drop

Para publicar sem GitHub, abra https://app.netlify.com/drop e arraste apenas a pasta `public` extraída (a que contém index.html). Personalize o nome após o deploy. Para atualizações manuais, envie novamente essa pasta ao projeto existente.

## Documentação oficial

- https://docs.netlify.com/start/quickstarts/deploy-from-repository/
- https://docs.netlify.com/manage/projects/customize-project-name-and-cover-image/
- https://docs.netlify.com/manage/projects/add-new-project/

## Manutenção de conteúdo

- Textos, Instagram e mensagens do WhatsApp: `public/index.html`.
- Cores e layout: variáveis no início de `public/assets/css/style.css`.
- Menu móvel e ano do rodapé: `public/assets/js/main.js`.
- Foto profissional: `public/assets/img/claudia-freitas.png` (mesma imagem da prévia anterior; não foi modificada).
- WhatsApp Business: 5548996065206.
- Antes de publicar, confirme as informações profissionais e revise a disponibilidade das modalidades de atendimento. A página destaca as pós-graduações concluídas em Neuropsicopedagogia, Psicopedagogia e Psicomotricidade; revise as informações de formação quando houver novas titulações.
- Não há formulário, análise de tráfego ou coleta de dados no código. Os botões abrem o WhatsApp ou Instagram. Não inclua dados de pacientes, documentos pessoais ou credenciais no repositório.
- O endereço desejado ainda não foi reservado. O repositório já existe; a publicação depende de sua integração com o Netlify.
