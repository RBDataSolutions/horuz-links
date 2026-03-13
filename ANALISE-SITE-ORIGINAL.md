# Análise Completa — site.endmkt.com/links

## 1. Visão Geral

**URL**: https://site.endmkt.com/links  
**Título**: Consultoria de Marketing Jurídico e Tecnologia | Excelência em Rankings Internacionais  
**Stack detectada**: React + Vite + Tailwind CSS (build Lovable.dev)  
**Idioma**: pt-BR  

---

## 2. Layout & Estrutura

O site é uma **single-page "Link in Bio"** com layout 100% dark, mobile-first, composta por 5 seções empilhadas verticalmente:

| # | Seção | Descrição |
|---|-------|-----------|
| 1 | **Hero** | Vídeo de fundo em loop + logo (imagem .webp) + tagline + ícones sociais |
| 2 | **Serviços** | 6 cards com imagem de fundo, título, descrição e seta |
| 3 | **Rankings** | Carrossel horizontal infinito com 8 logos de rankings (duplicados para loop) |
| 4 | **Formulário** | "Fale Conosco" com 4 campos + botão de envio |
| 5 | **Footer** | Linha simples "© 2026 END MKT" |
| — | **Cookie Banner** | Banner fixo no rodapé, fundo rosa/primary |

---

## 3. Design & Cores (CSS Variables)

### Tema Dark (único tema usado)
```
--background:          0 0% 0%        (preto puro #000000)
--foreground:          60 100% 97%    (branco creme #fffff0)
--card:                0 0% 11%       (cinza escuro #1c1c1c)
--card-foreground:     60 100% 97%
--popover:             0 0% 5%
--popover-foreground:  60 100% 97%
--primary:             340 85% 44%    (rosa/magenta #d01150 → rgb(208,17,80))
--primary-foreground:  60 100% 97%
--secondary:           0 0% 11%
--muted:               0 0% 11%
--muted-foreground:    0 0% 60%      (cinza médio #999)
--accent:              340 85% 44%   (mesmo que primary)
--border:              0 0% 20%      (cinza #333)
--input:               0 0% 15%
--ring:                340 85% 44%
--radius:              0rem          (SEM border-radius — cantos retos!)
```

### Cores especiais
- **Cookie banner background**: `rgb(206, 16, 86)` → `#ce1056`
- **Body background**: `rgb(0, 0, 0)` → preto puro
- **Body text color**: `rgb(128, 142, 163)` → cinza azulado (`--muted-foreground`)
- **Botão submit**: border `2px solid rgb(208, 17, 87)`, bg transparente, texto branco creme
- **Service card hover glow**: `hsl(340 85% 44% / 0.25)`
- **Gradient bottom line nos cards**: `from-transparent via-primary to-transparent`

---

## 4. Tipografia

### Fontes
| Uso | Fonte | Peso |
|-----|-------|------|
| **Display (headings)** | **DM Sans** | 800 (extrabold) |
| **Body (texto geral)** | **Inter** | 400, 500, 600, 700 |

> ⚠️ O site original usa **DM Sans** para headings, NÃO Playfair Display!

### Tamanhos
- H2 (títulos de seção): `24px` / `text-xl sm:text-2xl`, peso 800
- Tagline hero: `text-sm sm:text-base`
- Descrição cards: `text-xs sm:text-sm`
- Footer: `text-xs`

### Preconnects
- `fonts.googleapis.com`
- `fonts.gstatic.com`
- `cdn.fontshare.com`

---

## 5. Hero Section

### Estrutura
```
<section class="relative h-[50vh] min-h-[360px]">
  ├── Parallax container (absolute, z-0)
  │   ├── <img> fallback: hero-fallback.webp
  │   ├── <video autoplay loop muted playsinline>
  │   │     └── <source src="/videos/animate.mp4" type="video/mp4">
  │   ├── Gradient overlay (to top, preto → transparente → preto)
  │   └── Gradient overlay lateral (from-background/80 via-transparent to-background/80)
  └── Conteúdo central (z-10)
      ├── Logo END (imagem .webp, h-16 sm:h-20, drop-shadow-2xl)
      ├── Tagline (text-muted-foreground, max-w-xs)
      └── Social icons (Instagram, Facebook, LinkedIn)
</section>
```

### Vídeo de Fundo
- **URL**: `https://site.endmkt.com/videos/animate.mp4`
- **Atributos**: autoplay, loop, muted, playsinline
- **Fallback**: imagem `.webp` por baixo do vídeo
- **Parallax**: `transform: translateY(scrollY * velocidade)` ao rolar

### Logo
- **Tipo**: Imagem WebP (NÃO texto com CSS)
- **URL**: `https://site.endmkt.com/assets/logo-end-CB21IV05.webp`
- **Classes**: `h-16 sm:h-20 drop-shadow-2xl`

### Gradients sobre o vídeo
1. **Vertical**: `linear-gradient(to top, #000 0%, rgba(0,0,0,0.95) 20%, rgba(0,0,0,0.7) 50%, rgba(0,0,0,0.5) 70%, rgba(0,0,0,0.7) 100%)`
2. **Horizontal**: `from-background/80 via-transparent to-background/80`

---

## 6. Cards de Serviço

### 6 cards, cada um com:
- **Imagem de fundo** (WebP, hospedadas no Lovable uploads)
- **Gradient overlay**: `from-card via-card/90 to-card/30` → hover: `from-card/95 via-card/75 to-transparent`
- **Linha bottom animada**: 2px, gradiente primary, opacity 0→1 no hover
- **Ícone seta**: ArrowUpRight do Lucide, translação no hover
- **Altura**: `h-28 sm:h-32`
- **Container**: `max-w-md mx-auto`, gap-3

### Dados dos cards:
| # | Título | Descrição | URL | Imagem de fundo |
|---|--------|-----------|-----|-----------------|
| 1 | Rankings Jurídicos | Posicionamento nos principais rankings internacionais | site.endmkt.com/rankings | dd90a84e-0f1a-475e-aa74-9e729a184a8c.webp |
| 2 | Redes Sociais | Gestão estratégica de presença digital | site.endmkt.com/redes-sociais | 9c588c33-c442-4cf7-b21b-ab14a25ef680.webp |
| 3 | Branding & Design | Identidade visual e posicionamento de marca | site.endmkt.com/branding-design | 5f361a43-5c87-4b9a-94b4-c1e911d1e4b6.webp |
| 4 | Comunicação | Assessoria de imprensa e PR jurídico | site.endmkt.com/comunicacao | a1d5f453-2517-4524-8f65-eb6a7038c86e.webp |
| 5 | Tecnologia | Sites e softwares sob medida para o jurídico | site.endmkt.com/tecnologia | 1364b95b-2510-4330-981e-d5ff7623ac3a.webp |
| 6 | Desenvolvimento de Negócios | Estratégias para captação e retenção de clientes | site.endmkt.com/desenvolvimento-negocios | 1149d08e-86c1-48ab-bb2a-b20fd493161f.webp |

### URLs das imagens de fundo (Lovable uploads):
```
https://site.endmkt.com/lovable-uploads/dd90a84e-0f1a-475e-aa74-9e729a184a8c.webp
https://site.endmkt.com/lovable-uploads/9c588c33-c442-4cf7-b21b-ab14a25ef680.webp
https://site.endmkt.com/lovable-uploads/5f361a43-5c87-4b9a-94b4-c1e911d1e4b6.webp
https://site.endmkt.com/lovable-uploads/a1d5f453-2517-4524-8f65-eb6a7038c86e.webp
https://site.endmkt.com/lovable-uploads/1364b95b-2510-4330-981e-d5ff7623ac3a.webp
https://site.endmkt.com/lovable-uploads/1149d08e-86c1-48ab-bb2a-b20fd493161f.webp
```

---

## 7. Rankings Carousel

### Estrutura
- Scroll horizontal com `overflow-x-auto`, `scrollbar-width: none`
- **Gradientes de fade** nas laterais (left→transparent, right→transparent)
- **8 logos únicos**, duplicados para efeito de loop (total 16 itens)
- Cada logo: `shrink-0 w-36 sm:w-44`, border, opacity-60 → hover: opacity-90

### Logos dos Rankings (imagens WebP):
| # | Nome | URL |
|---|------|-----|
| 1 | Chambers and Partners | /assets/chambers-v2-BXKxbn_0.webp |
| 2 | The Legal 500 | /assets/legal500-v2-t9amslhq.webp |
| 3 | Leaders League | /assets/leaders-league-v2-_4Ms25aq.webp |
| 4 | IFLR1000 | /assets/iflr-v2-C702I5H-.webp |
| 5 | IP STARS | /assets/ipstars-v2-BgKbKzEj.webp |
| 6 | ITR World Tax | /assets/itr-world-v2-Bq2g_wgC.webp |
| 7 | Latin Lawyer | /assets/latin-lawyer-v2-BK6sBCqH.webp |
| 8 | Lexology Index | /assets/lexology-v2-CO8VWdr-.webp |

> ⚠️ O carrossel NO ORIGINAL não usa CSS animation (`animate-scroll-left`). Usa scroll nativo horizontal com fades.

---

## 8. Formulário "Fale Conosco"

### Campos
| Campo | Tipo | Placeholder | Ícone Lucide | maxLength |
|-------|------|-------------|--------------|-----------|
| Nome | text | Seu nome * | User | 100 |
| E-mail | email | Seu e-mail * | Mail | 255 |
| Empresa | text | Nome do escritório ou empresa * | Building2 | 200 |
| Mensagem | textarea (rows=4) | Como podemos ajudar? * | MessageSquare | 5000 |

### Botão Submit
- Classe: `btn-outline-primary-light`
- Estilo: border 2px primary, bg transparente, texto branco
- Ícone: Send (Lucide)
- Texto: "Enviar Mensagem"

### Decorações do form container
- 4 linhas gradiente nos borders (left, right, top, bottom): `from-transparent via-border/60 to-transparent`

---

## 9. Cookie Banner

- **Posição**: fixed bottom-0, z-50
- **Background**: `rgb(206, 16, 86)` (#ce1056)
- **Texto**: branco, link "Política de Privacidade" em preto com underline
- **Botão "Rejeitar"**: border white, bg transparent, texto branco
- **Botão "Entendido"**: bg black, border primary (#ce1056), texto branco

---

## 10. Redes Sociais

| Rede | URL |
|------|-----|
| Instagram | https://www.instagram.com/endmkt.consultoria?igsh=a2Zqa3pwcjM0Y3k2&utm_source=qr |
| Facebook | https://www.facebook.com/profile.php?id=61585545241775 |
| LinkedIn | https://www.linkedin.com/company/end-mkt/ |

### Estilo dos ícones sociais
- `w-10 h-10 rounded-full`
- `border border-border/60`
- `bg: rgb(17,17,17)` (#111)
- Hover: `bg-primary`, `border-primary`, `text-primary-foreground`

---

## 11. Animações & Interações

| Elemento | Animação |
|----------|----------|
| Hero conteúdo (logo, texto, ícones) | Fade-in com `style={{ opacity: 1, transform: 'none' }}` (já renderizado) |
| Cards de serviço | Fade-in com `style={{ opacity: 1, transform: 'none' }}` |
| Parallax do vídeo | `translateY()` baseado em scroll |
| Cards hover | Scale 110% no bg-image, glow shadow, linha bottom rosa |
| Social icons hover | Scale + bg primary |
| Submit button | Shine sweep via `::after` pseudo-element |
| Rankings hover | Opacity 60→90, border mais visível |

---

## 12. SEO & Meta Tags

```html
<meta name="description" content="Especialistas em rankings jurídicos internacionais...">
<meta name="keywords" content="marketing jurídico, rankings jurídicos, Chambers...">
<meta property="og:type" content="website">
<meta property="og:locale" content="pt_BR">
<meta property="og:image" content="...lovable.app preview...">
<meta name="twitter:card" content="summary_large_image">
```

---

## 13. Assets Necessários para Download

### Imagens
| Uso | URL completa |
|-----|--------------|
| Logo END | https://site.endmkt.com/assets/logo-end-CB21IV05.webp |
| Hero fallback | https://site.endmkt.com/assets/hero-fallback-iVrZYZfY.webp |
| Chambers | https://site.endmkt.com/assets/chambers-v2-BXKxbn_0.webp |
| Legal 500 | https://site.endmkt.com/assets/legal500-v2-t9amslhq.webp |
| Leaders League | https://site.endmkt.com/assets/leaders-league-v2-_4Ms25aq.webp |
| IFLR1000 | https://site.endmkt.com/assets/iflr-v2-C702I5H-.webp |
| IP STARS | https://site.endmkt.com/assets/ipstars-v2-BgKbKzEj.webp |
| ITR World Tax | https://site.endmkt.com/assets/itr-world-v2-Bq2g_wgC.webp |
| Latin Lawyer | https://site.endmkt.com/assets/latin-lawyer-v2-BK6sBCqH.webp |
| Lexology Index | https://site.endmkt.com/assets/lexology-v2-CO8VWdr-.webp |
| Card: Rankings | https://site.endmkt.com/lovable-uploads/dd90a84e-0f1a-475e-aa74-9e729a184a8c.webp |
| Card: Redes Sociais | https://site.endmkt.com/lovable-uploads/9c588c33-c442-4cf7-b21b-ab14a25ef680.webp |
| Card: Branding | https://site.endmkt.com/lovable-uploads/5f361a43-5c87-4b9a-94b4-c1e911d1e4b6.webp |
| Card: Comunicação | https://site.endmkt.com/lovable-uploads/a1d5f453-2517-4524-8f65-eb6a7038c86e.webp |
| Card: Tecnologia | https://site.endmkt.com/lovable-uploads/1364b95b-2510-4330-981e-d5ff7623ac3a.webp |
| Card: Dev Negócios | https://site.endmkt.com/lovable-uploads/1149d08e-86c1-48ab-bb2a-b20fd493161f.webp |

### Vídeo
| Uso | URL |
|-----|-----|
| Hero background | https://site.endmkt.com/videos/animate.mp4 |
