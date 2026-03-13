# Plano de Clonagem — site.endmkt.com/links

## Diferenças encontradas (Original vs. Projeto Atual)

### 🔴 Críticas (visualmente quebradas)

| # | Item | Original | Atual | Impacto |
|---|------|----------|-------|---------|
| 1 | **Vídeo de fundo no Hero** | `<video>` autoplay/loop/muted com `animate.mp4` + fallback img `.webp` | Imagem estática do Unsplash | Hero completamente diferente |
| 2 | **Logo como imagem** | Imagem WebP (`logo-end-CB21IV05.webp`) com `drop-shadow-2xl` | Texto estilizado com CSS (`EN` branco + `D.` rosa) | Identidade visual errada |
| 3 | **Tema: apenas dark** | Tema dark direto no `:root` (background: 0 0% 0%) | Tema light no `:root`, dark no `.dark` class | Site aparece branco se não tiver classe `.dark` |
| 4 | **CSS Variables do dark erradas** | `--foreground: 60 100% 97%` (#fffff0 creme), `--card: 0 0% 11%`, `--muted-fg: 0 0% 60%`, `--border: 0 0% 20%` | Valores diferentes no `.dark` | Cores de texto, cards e borders incorretas |
| 5 | **Imagens dos cards de serviço** | 6 imagens WebP específicas (Lovable uploads) | Imagens genéricas do Unsplash | Cards completamente diferentes visualmente |
| 6 | **Rankings: logos reais** | 8 imagens WebP dos logos dos rankings | Texto plano com nomes | Seção irreconhecível |
| 7 | **Fonte display** | **DM Sans** (800 extrabold) | **Playfair Display** (serif) | Tipografia totalmente diferente |
| 8 | **border-radius: 0** | `--radius: 0rem` (cantos retos em tudo) | `--radius: 0.5rem` (cantos arredondados) | Visual mais "suave" que o original |

### 🟡 Médias (funciona mas difere)

| # | Item | Original | Atual |
|---|------|----------|-------|
| 9 | **Links reais nos cards** | Apontam para `site.endmkt.com/rankings`, etc | `href="#"` |
| 10 | **Links reais nas redes sociais** | Instagram, Facebook, LinkedIn com URLs reais | `href="#"` |
| 11 | **Rankings carousel** | Scroll horizontal nativo com `overflow-x-auto` | CSS animation `animate-scroll-left` |
| 12 | **Cookie banner cor** | `rgb(206, 16, 86)` | `hsl(340, 85%, 44%)` (ligeiramente diferente) |
| 13 | **Botão submit classe** | `btn-outline-primary-light` (classe custom) | Inline border/bg/color Tailwind |
| 14 | **Hero fallback image** | `hero-fallback-iVrZYZfY.webp` específica | Unsplash genérica |

### 🟢 Corretas (já batem)

- Estrutura geral das seções (hero → serviços → rankings → form → footer)
- Layout mobile-first com `max-w-md mx-auto`
- Cards com bg-image + gradient overlay + hover effects
- Formulário com 4 campos + ícones Lucide
- Cookie banner inferior fixo
- Parallax no hero
- Gradient overlays no hero (vertical + horizontal)
- Social icons com border circular
- Fade decorativo nas laterais do carousel

---

## Plano de Execução

### Fase 1 — Assets (download de imagens e vídeo)
1. Baixar o vídeo `animate.mp4` para `public/videos/`
2. Baixar `logo-end.webp` e `hero-fallback.webp` para `public/assets/`
3. Baixar 8 logos de rankings (.webp) para `public/assets/rankings/`
4. Baixar 6 imagens de cards (.webp) para `public/assets/services/`

### Fase 2 — Theme & Cores
5. Mudar CSS: colocar theme dark direto no `:root` (remover tema light e `.dark` class)
6. Atualizar CSS variables para os valores exatos do original
7. Alterar `--radius: 0rem` (cantos retos)
8. Adicionar `<html class="dark">` permanente ou remover sistema de temas

### Fase 3 — Tipografia
9. Trocar **Playfair Display** por **DM Sans** no Google Fonts import
10. Atualizar `tailwind.config.ts` → `fontFamily.display: ["DM Sans", "sans-serif"]`

### Fase 4 — Hero Section
11. Adicionar `<video>` autoplay/loop/muted/playsinline com source `animate.mp4`
12. Substituir hero image Unsplash por `hero-fallback.webp` como fallback
13. Substituir texto logo ("END.") por imagem logo (`logo-end.webp`)
14. Remover `<h1>` e usar `<img>` com alt="END Marketing Jurídico"

### Fase 5 — Cards de Serviço
15. Substituir URLs das imagens Unsplash pelas imagens WebP reais
16. Atualizar `href` dos cards para as URLs reais (`site.endmkt.com/...`)

### Fase 6 — Rankings
17. Substituir array de texto por array de objetos com `{ name, image }`
18. Usar `<img>` com as imagens WebP dos rankings ao invés de `<span>` texto
19. Mudar de CSS animation para scroll horizontal nativo (`overflow-x-auto`)

### Fase 7 — Redes Sociais & Links
20. Atualizar URLs das redes sociais (Instagram, Facebook, LinkedIn)

### Fase 8 — Detalhes finais
21. Ajustar cor exata do cookie banner (`#ce1056`)
22. Adicionar classe `btn-outline-primary-light` no CSS
23. Revisar responsividade mobile
24. Testar build e comparar visualmente

---

## Estimativa de Arquivos Afetados

| Arquivo | Mudanças |
|---------|----------|
| `src/index.css` | Theme dark no `:root`, variáveis CSS, classe btn |
| `src/pages/Index.tsx` | Hero com vídeo, logo img, cards images, rankings images, links, carousel |
| `tailwind.config.ts` | Font DM Sans, remover Playfair Display |
| `index.html` | Google Fonts URL (DM Sans), possível dark class |
| `public/videos/animate.mp4` | NOVO — vídeo hero |
| `public/assets/*.webp` | NOVOS — ~17 imagens |
