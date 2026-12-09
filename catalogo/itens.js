/* =========================================================
   CATÁLOGO MASTER SOUD — CONTEÚDO
   Para adicionar um trabalho novo:
   1. Coloque o vídeo/foto em /catalogo/midia/ e a capa em /catalogo/capas/
   2. Copie uma linha de "itens" da categoria certa e troque os dados.
   tipo: "video" ou "foto"   |   tag: Destaque, Processo, Resultado,
   Antes e depois, Feedback, Relatório, Residencial...
   ========================================================= */
window.CATALOGO = {
  mostrarPrecos: true,
  atualizado: "Dezembro de 2026",

  categorias: [
    {
      id: "volante",
      nome: "Capa de volante",
      curto: "Volantes",
      icone: "wheel",
      titulo: "Volante novo de novo",
      resumo: "Volante descascado, gasto ou grudando na mão? A gente reveste sob medida e ele volta a ter cara de carro novo.",
      opcoes: [
        {
          nome: "Semissintética",
          destaque: "Prático e rápido",
          tempo: "≈ 30 minutos",
          itens: [
            "Costura feita à mão",
            "Capa embutida nas laterais e embaixo",
            "Acabamento cromado",
            "Não precisa tirar o volante do carro"
          ]
        },
        {
          nome: "Premium couro legítimo",
          destaque: "Acabamento de fábrica",
          tempo: "≈ meio dia",
          selo: "Mais durável",
          itens: [
            "Couro legítimo costurado na máquina",
            "Volante desmontado: retiramos comandos e acabamentos",
            "Costura premium até o meio do volante",
            "Durabilidade média de 10 anos"
          ]
        }
      ],
      cuidados: [
        "Limpe com pano levemente úmido e sabão neutro.",
        "Evite álcool, silicone e produtos à base de solvente.",
        "Com o carro no sol, use protetor de para-brisa: o couro dura muito mais."
      ],
      itens: [
        { tipo: "video", src: "/social/master-soud-anuncio-capa-volante.mp4", capa: "/catalogo/capas/master-soud-anuncio-capa-volante.webp", titulo: "Volante descascado? A gente resolve", tag: "Destaque" },
        { tipo: "video", src: "/social/ms-01-capa-volante-gol-g7.mp4", capa: "/catalogo/capas/ms-01-capa-volante-gol-g7.webp", titulo: "Gol G7: capa costurada à mão", tag: "Processo" },
        { tipo: "video", src: "/social/ms-12-capa-volante-recuperacao.mp4", capa: "/catalogo/capas/ms-12-capa-volante-recuperacao.webp", titulo: "Recuperação de volante, passo a passo", tag: "Antes e depois" },
        { tipo: "video", src: "/social/ms-10-capa-volante-preco-justo.mp4", capa: "/catalogo/capas/ms-10-capa-volante-preco-justo.webp", titulo: "Volkswagen com capa nova", tag: "Resultado" },
        { tipo: "video", src: "/social/ms-06-capa-volante-horario.mp4", capa: "/catalogo/capas/ms-06-capa-volante-horario.webp", titulo: "Hyundai com capa sob medida", tag: "Resultado" }
      ]
    },

    {
      id: "insulfilme",
      nome: "Insulfilme",
      curto: "Insulfilme",
      icone: "film",
      titulo: "Menos calor, mais privacidade",
      resumo: "Aplicador autorizado Windowblue e Window Premium. Película com garantia, aplicada com cuidado em cada detalhe do seu carro.",
      opcoes: [
        {
          nome: "Película Profissional",
          destaque: "Ótimo custo-benefício",
          preco: "R$ 230",
          itens: [
            "Escolha da tonalidade com o aplicador",
            "Acabamento limpo, sem bolhas"
          ]
        },
        {
          nome: "Window Premium",
          destaque: "4 portas + vidro traseiro",
          preco: "R$ 350",
          selo: "Mais pedida",
          itens: [
            "Proteção contra calor e raios UV",
            "Com para-brisa: total de R$ 630"
          ]
        }
      ],
      legenda: [
        ["G5", "a mais escura, privacidade total"],
        ["G20", "escura, equilíbrio entre visão e privacidade"],
        ["G35", "mais clara, boa para quem dirige à noite"],
        ["Windowblue incolor", "quase não muda a cor do vidro, mas barra o calor"]
      ],
      cuidados: [
        "Evite abaixar os vidros nos primeiros 3 dias.",
        "Não limpe o lado de dentro do vidro por 7 dias.",
        "Pontinhos de água ou leve embaçado somem sozinhos na secagem.",
        "Para limpar depois, use pano macio e água com sabão neutro, sem nada abrasivo."
      ],
      itens: [
        { tipo: "video", src: "/social/master-soud-anuncio-insulfilm-garantia.mp4", capa: "/catalogo/capas/master-soud-anuncio-insulfilm-garantia.webp", titulo: "Carro virando um forno? Tem solução", tag: "Destaque" },
        { tipo: "video", src: "/social/master-soud-anuncio-insulfilm.mp4", capa: "/catalogo/capas/master-soud-anuncio-insulfilm.webp", titulo: "Insulfilm em Aparecida de Goiânia", tag: "Destaque" },
        { tipo: "video", src: "/social/ms-19-windowblue-90-calor.mp4", capa: "/catalogo/capas/ms-19-windowblue-90-calor.webp", titulo: "Windowblue: muito menos calor", tag: "Resultado" },
        { tipo: "video", src: "/social/ms-18-windowblue-resultado.mp4", capa: "/catalogo/capas/ms-18-windowblue-resultado.webp", titulo: "Windowblue: resultado final", tag: "Resultado" },
        { tipo: "video", src: "/social/ms-16-windowblue-incolor-g20.mp4", capa: "/catalogo/capas/ms-16-windowblue-incolor-g20.webp", titulo: "Windowblue incolor + G20", tag: "Resultado" },
        { tipo: "video", src: "/social/ms-08-lacrado-g5-premium.mp4", capa: "/catalogo/capas/ms-08-lacrado-g5-premium.webp", titulo: "Carro todo lacrado com G5 Premium", tag: "Resultado" },
        { tipo: "video", src: "/social/ms-13-bmw-g35-g5.mp4", capa: "/catalogo/capas/ms-13-bmw-g35-g5.webp", titulo: "BMW com G35 e G5", tag: "Resultado" },
        { tipo: "video", src: "/social/ms-11-hrv-g35-g5.mp4", capa: "/catalogo/capas/ms-11-hrv-g35-g5.webp", titulo: "HR-V com G35 e G5", tag: "Processo" },
        { tipo: "video", src: "/social/ms-14-premium-g5-g35.mp4", capa: "/catalogo/capas/ms-14-premium-g5-g35.webp", titulo: "Premium G5 nas laterais, G35 na frente", tag: "Resultado" },
        { tipo: "video", src: "/social/ms-03-g5-lateral-g35-parabrisa.mp4", capa: "/catalogo/capas/ms-03-g5-lateral-g35-parabrisa.webp", titulo: "G5 nas laterais e G35 no para-brisa", tag: "Processo" },
        { tipo: "video", src: "/social/ms-07-pelicula-g20-garantia.mp4", capa: "/catalogo/capas/ms-07-pelicula-g20-garantia.webp", titulo: "Película G20 com garantia", tag: "Processo" },
        { tipo: "video", src: "/social/ms-17-van-g5-privacidade.mp4", capa: "/catalogo/capas/ms-17-van-g5-privacidade.webp", titulo: "Van com G5: privacidade total", tag: "Resultado" },
        { tipo: "video", src: "/social/ms-02-privacidade-insulfilm.mp4", capa: "/catalogo/capas/ms-02-privacidade-insulfilm.webp", titulo: "Privacidade sem mudar o carro", tag: "Resultado" },
        { tipo: "video", src: "/social/ms-15-qualidade-preco-justo.mp4", capa: "/catalogo/capas/ms-15-qualidade-preco-justo.webp", titulo: "Detalhe que faz diferença", tag: "Resultado" },
        { tipo: "video", src: "/social/ms-20-insulfilm-residencial.mp4", capa: "/catalogo/capas/ms-20-insulfilm-residencial.webp", titulo: "Insulfilm residencial e comercial", tag: "Residencial" }
      ]
    },

    {
      id: "outros",
      nome: "Outros serviços",
      curto: "Outros",
      icone: "bolt",
      titulo: "Tudo para o seu carro num lugar só",
      resumo: "Som, multimídia, elétrica, limpeza e acessórios. Fala com a gente que encaixamos no mesmo dia do seu insulfilme ou volante.",
      servicos: [
        { icone: "speaker", nome: "Som automotivo e multimídia", link: "/som-automotivo-e-multimidia-aparecida-de-goiania.html" },
        { icone: "camera", nome: "Câmera e sensor de ré" },
        { icone: "alarm", nome: "Alarme e bloqueador antifurto", link: "/eletrica-automotiva-aparecida-de-goiania.html" },
        { icone: "lock", nome: "Vidro e trava elétrica", link: "/eletrica-automotiva-aparecida-de-goiania.html" },
        { icone: "window", nome: "Recuperação de máquina de vidro e fechadura" },
        { icone: "bulb", nome: "Lâmpadas LED: venda e instalação" },
        { icone: "headlight", nome: "Polimento de farol" },
        { icone: "clean", nome: "Limpeza de teto e higienização interna" },
        { icone: "layers", nome: "Plotagem de soleira e coluna" },
        { icone: "wrench", nome: "Elétrica em geral e acessórios", link: "/eletrica-automotiva-aparecida-de-goiania.html" },
        { icone: "house", nome: "Insulfilm residencial e comercial", link: "/residencial.html" }
      ],
      cuidados: [
        "Mande o modelo e o ano do carro no WhatsApp para um orçamento certeiro.",
        "Serviços elétricos e de som são testados na hora, na sua frente.",
        "Atendemos também a domicílio em Aparecida de Goiânia e região."
      ],
      itens: [
        { tipo: "video", src: "/social/ms-09-higienizacao-gol-g5.mp4", capa: "/catalogo/capas/ms-09-higienizacao-gol-g5.webp", titulo: "Higienização interna no Gol G5", tag: "Processo" }
      ]
    }
  ]
};
