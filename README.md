# END MKT Links Clone — Projeto de Estudo

Clone educacional da página de links do site [site.endmkt.com/links](https://site.endmkt.com/links), criado para aprender os conceitos de front-end utilizados.

## Como abrir

Basta abrir o `index.html` no navegador (duplo clique ou Live Server do VS Code).

---

## Estrutura do Projeto

```
endmkt-links-clone/
├── index.html      ← HTML principal (muito comentado)
├── styles.css      ← CSS customizado + documentação
├── script.js       ← JavaScript vanilla com explicações
├── assets/         ← Pasta para imagens locais (opcional)
└── README.md       ← Este arquivo
```

---

## Conceitos Aprendidos

### 1. Layout & Design
| Conceito | Onde ver |
|---|---|
| **Dark theme** com CSS Custom Properties | `tailwind.config` no `<head>` e `styles.css` |
| **Mobile-first** com Tailwind responsive (`sm:`) | Classes nos elementos HTML |
| **max-w-md mx-auto** para centralizar conteúdo | Seção de serviços |
| **Gradientes decorativos** nas bordas | Formulário (linhas com `bg-gradient-to-*`) |

### 2. Hero Section
| Conceito | Onde ver |
|---|---|
| **Vídeo de fundo** com fallback de imagem | `<video>` + `<img>` dentro do hero |
| **Parallax** via JS + `requestAnimationFrame` | `script.js` → `setupParallax()` |
| **Overlay gradiente** para legibilidade | `linear-gradient(to top, ...)` sobre o background |
| **z-index layers** (camadas sobrepostas) | Hero: z-0 (bg), z-10 (conteúdo) |

### 3. Cards de Serviço
| Conceito | Onde ver |
|---|---|
| **group hover** do Tailwind | `group` no `<a>` + `group-hover:*` nos filhos |
| **Background image com zoom** | `group-hover:scale-110` no div de imagem |
| **Linha de destaque** que aparece no hover | `h-[2px]` com `opacity-0 → group-hover:opacity-100` |
| **active:scale** para feedback de clique | `active:scale-[0.98]` no card |
| **Box shadow glow** rosa | `hover:shadow-[0_0_30px...]` |

### 4. Carrossel Infinito
| Conceito | Onde ver |
|---|---|
| **CSS-only infinite scroll** | `@keyframes scroll-left` + `translateX(-50%)` |
| **Duplicação de itens** para loop contínuo | Os 8 logos repetidos 2x no HTML |
| **Pausa no hover** | `hover:[animation-play-state:paused]` |
| **Fade nas bordas** | Divs com `bg-gradient-to-r/l` + `pointer-events-none` |

### 5. Formulário
| Conceito | Onde ver |
|---|---|
| **Ícones inline** dentro dos inputs | `absolute left-3` + `pl-10` no input |
| **group focus-within** | Ícone muda de cor quando input é focado |
| **Validação HTML5** | Atributos `required`, `maxlength`, `type="email"` |
| **Feedback visual de envio** | JS com loading spinner → sucesso |

### 6. JavaScript
| Conceito | Onde ver |
|---|---|
| **Intersection Observer** | `setupScrollAnimations()` — anima ao scroll |
| **Parallax com rAF** | `setupParallax()` — requestAnimationFrame |
| **localStorage** | `setupCookieBanner()` — persistência de preferência |
| **Event handling** | `handleSubmit()` — form sem reload |

### 7. Performance & Acessibilidade
| Conceito | Onde ver |
|---|---|
| **prefers-reduced-motion** | `styles.css` — desativa animações se SO pedir |
| **will-change** | Cards e parallax para hint de GPU |
| **passive event listeners** | Scroll event no parallax |
| **aria-label** | Links de redes sociais |
| **focus-visible** | Outline apenas via teclado |

---

## Tecnologias

- **HTML5** semântico
- **Tailwind CSS** (via CDN)
- **JavaScript** vanilla (sem frameworks)
- **Google Fonts** (Inter + Playfair Display)
- **SVG inline** (ícones Lucide)

---

## O que personalizar

1. Troque os links `href="#"` pelos seus URLs reais
2. Substitua as imagens Unsplash por imagens próprias
3. Altere a cor primária em `tailwind.config` (procure `hsl(340, 85%, 44%)`)
4. Adicione seu vídeo de fundo descomentando a tag `<video>`
5. Coloque logos reais dos rankings na seção carrossel
6. Conecte o formulário a um backend real (Supabase, Formspree, etc.)
