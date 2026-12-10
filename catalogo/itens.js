/* =========================================================
   CATÁLOGO MASTER SOUD — CONTEÚDO (sem preços)
   Links:  /catalogo/insulfilme/   e   /catalogo/volante/
   Para adicionar um trabalho novo:
   1. Vídeo/foto em /catalogo/midia/ e a capa em /catalogo/capas/
   2. Copie uma linha de "itens" da categoria certa e troque os dados.
   tipo: "video" ou "foto"  |  tag: Destaque, Processo, Resultado,
   Antes e depois, Feedback, Relatório, Residencial...
   ========================================================= */
window.CATALOGO = {
  atualizado: "Dezembro de 2026",

  categorias: [
    {
      id: "insulfilme",
      link: "/catalogo/insulfilme/",
      nome: "Insulfilme",
      icone: "film",
      tituloA: "Menos calor,",
      tituloB: "mais privacidade.",
      resumo: "Vídeos reais de películas aplicadas na nossa oficina. Assista, compare as tonalidades e veja de perto o acabamento de cada carro.",
      chips: ["Aplicador autorizado Windowblue", "Window Premium", "Película com garantia"],
      marquee: ["Windowblue", "Window Premium", "G5", "G20", "G35", "Proteção UV", "Menos calor", "Privacidade", "Acabamento sem bolhas", "Garantia"],
      garantia: "Aplicador autorizado Windowblue e Window Premium. A garantia varia conforme a película: a G20, por exemplo, tem 4 anos.",
      opcoesTitulo: "Opções de película",
      opcoes: [
        {
          nome: "Película Profissional",
          destaque: "Ótimo custo-benefício",
          icone: "film",
          itens: [
            "Para carros hatch e sedan",
            "Você escolhe a tonalidade com o aplicador",
            "Acabamento limpo, sem bolhas"
          ]
        },
        {
          nome: "Window Premium",
          destaque: "Quatro portas + vidro traseiro",
          selo: "Mais pedida",
          icone: "shield",
          itens: [
            "Para carros hatch e sedan",
            "Proteção contra calor e raios UV",
            "Pode incluir também o para-brisa"
          ]
        }
      ],
      legenda: [
        ["G5", "A mais escura. Privacidade total."],
        ["G20", "Escura, com equilíbrio entre visão e privacidade."],
        ["G35", "Mais clara, boa para quem dirige muito à noite."],
        ["Windowblue incolor", "Quase não muda a cor do vidro, mas barra o calor."]
      ],
      cuidados: [
        "Evite abaixar os vidros nos primeiros 3 dias.",
        "Não limpe o lado de dentro do vidro por 7 dias.",
        "Pontinhos de água ou leve embaçado somem sozinhos na secagem.",
        "Depois, limpe com pano macio e água com sabão neutro, sem nada abrasivo."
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
      id: "volante",
      visual: true, // página focada em fotos e vídeos, com pouco texto
      link: "/catalogo/volante/",
      nome: "Capa de volante",
      icone: "wheel",
      tituloA: "Volante novo",
      tituloB: "de novo.",
      resumo: "Fotos e vídeos reais de volantes que revestimos sob medida. Veja o processo, o acabamento da costura e o resultado final em cada carro.",
      chips: ["Costura à mão ou na máquina", "Couro legítimo", "Sob medida para o seu volante"],
      marquee: ["Costura à mão", "Couro legítimo", "Acabamento cromado", "Sob medida", "Volante descascado", "Volante gasto", "Durabilidade", "Pegada firme"],
      garantia: "A capa Premium em couro legítimo tem durabilidade média de 10 anos. Qualquer problema, é só chamar a gente.",
      vitrines: [
        {
          id: "premium",
          tag: "Premium couro",
          eyebrow: "Em destaque · Premium",
          titulo: "Capa premium em couro legítimo",
          texto: "Couro legítimo costurado na máquina. Retiramos o volante do carro, todos os comandos e acabamentos, e fazemos uma costura premium até o meio do volante. Acabamento de fábrica, com durabilidade média de 10 anos.",
          selos: ["Couro legítimo", "Costura premium", "Durabilidade ≈ 10 anos"],
          estilo: "gold"
        },
        {
          id: "semissintetica",
          tag: "Semissintética",
          eyebrow: "Em destaque",
          titulo: "Capa semissintética",
          texto: "Costura feita à mão, capa embutida nas laterais e embaixo e acabamento cromado. Fica pronta em cerca de 30 minutos, sem tirar o volante do carro.",
          selos: ["Costura à mão", "Acabamento cromado", "Pronta em ≈ 30 min"]
        }
      ],
      opcoesTitulo: "Os dois tipos de capa",
      opcoes: [
        {
          nome: "Semissintética",
          destaque: "Prática e rápida",
          tempo: "cerca de 30 minutos",
          icone: "wheel",
          itens: [
            "Costura feita à mão",
            "Capa embutida nas laterais esquerda, direita e embaixo",
            "Acabamento cromado",
            "Não precisa tirar o volante do carro"
          ]
        },
        {
          nome: "Premium couro legítimo",
          destaque: "Acabamento de fábrica",
          tempo: "cerca de meio dia",
          selo: "Mais durável",
          icone: "shield",
          itens: [
            "Couro legítimo, costurado na máquina",
            "Retiramos o volante do carro, todos os comandos e acabamentos",
            "Costura premium até o meio do volante",
            "Durabilidade média de 10 anos"
          ]
        }
      ],
      cuidados: [
        "Limpe com pano levemente úmido e sabão neutro.",
        "Evite álcool, silicone e produtos à base de solvente.",
        "Com o carro no sol, use protetor de para-brisa: o revestimento dura muito mais."
      ],
      itens: [
        { tipo: "foto", src: "/catalogo/midia/vol-prem-01.jpg", capa: "/catalogo/capas/vol-prem-01.webp", titulo: "Volkswagen Amarok em couro legítimo", tag: "Premium couro" },
        { tipo: "foto", src: "/catalogo/midia/vol-prem-02.jpg", capa: "/catalogo/capas/vol-prem-02.webp", titulo: "Hyundai: costura premium", tag: "Premium couro" },
        { tipo: "foto", src: "/catalogo/midia/vol-prem-03.jpg", capa: "/catalogo/capas/vol-prem-03.webp", titulo: "Nissan com couro legítimo", tag: "Premium couro" },
        { tipo: "foto", src: "/catalogo/midia/vol-prem-04.jpg", capa: "/catalogo/capas/vol-prem-04.webp", titulo: "Porsche: couro perfurado", tag: "Premium couro" },
        { tipo: "foto", src: "/catalogo/midia/vol-prem-05.jpg", capa: "/catalogo/capas/vol-prem-05.webp", titulo: "Ford: couro com detalhes em carbono", tag: "Premium couro" },
        { tipo: "foto", src: "/catalogo/midia/vol-prem-06.jpg", capa: "/catalogo/capas/vol-prem-06.webp", titulo: "Fiat Pulse: volante em couro", tag: "Premium couro" },
        { tipo: "foto", src: "/catalogo/midia/vol-prem-07.jpg", capa: "/catalogo/capas/vol-prem-07.webp", titulo: "Volkswagen: detalhe da costura", tag: "Premium couro" },
        { tipo: "foto", src: "/catalogo/midia/vol-prem-08.jpg", capa: "/catalogo/capas/vol-prem-08.webp", titulo: "Chevrolet com couro legítimo", tag: "Premium couro" },
        { tipo: "foto", src: "/catalogo/midia/vol-prem-09.jpg", capa: "/catalogo/capas/vol-prem-09.webp", titulo: "Volantes desmontados, prontos para instalar", tag: "Premium couro" },
        { tipo: "video", src: "/catalogo/midia/vol-semi-01.mp4", capa: "/catalogo/capas/vol-semi-01.webp", titulo: "Volkswagen com capa semissintética", tag: "Semissintética" },
        { tipo: "video", src: "/catalogo/midia/vol-semi-02.mp4", capa: "/catalogo/capas/vol-semi-02.webp", titulo: "Chevrolet com capa semissintética", tag: "Semissintética" },
        { tipo: "video", src: "/catalogo/midia/vol-semi-03.mp4", capa: "/catalogo/capas/vol-semi-03.webp", titulo: "Hyundai: costura feita à mão", tag: "Semissintética" },
        { tipo: "video", src: "/catalogo/midia/vol-semi-04.mp4", capa: "/catalogo/capas/vol-semi-04.webp", titulo: "Toyota com capa semissintética", tag: "Semissintética" },
        { tipo: "video", src: "/catalogo/midia/vol-semi-05.mp4", capa: "/catalogo/capas/vol-semi-05.webp", titulo: "Fiat com capa semissintética", tag: "Semissintética" },
        { tipo: "video", src: "/catalogo/midia/vol-semi-06.mp4", capa: "/catalogo/capas/vol-semi-06.webp", titulo: "Ford com capa semissintética", tag: "Semissintética" },
        { tipo: "video", src: "/catalogo/midia/vol-semi-07.mp4", capa: "/catalogo/capas/vol-semi-07.webp", titulo: "Fiat: acabamento cromado", tag: "Semissintética" },
        { tipo: "video", src: "/catalogo/midia/vol-semi-08.mp4", capa: "/catalogo/capas/vol-semi-08.webp", titulo: "Hyundai: capa embutida nas laterais", tag: "Semissintética" },
        { tipo: "video", src: "/catalogo/midia/vol-semi-09.mp4", capa: "/catalogo/capas/vol-semi-09.webp", titulo: "Hyundai: pegada firme e acabamento limpo", tag: "Semissintética" },
        { tipo: "video", src: "/catalogo/midia/vol-semi-10.mp4", capa: "/catalogo/capas/vol-semi-10.webp", titulo: "Fiat: volante com cara de novo", tag: "Semissintética" },
        { tipo: "video", src: "/social/master-soud-anuncio-capa-volante.mp4", capa: "/catalogo/capas/master-soud-anuncio-capa-volante.webp", titulo: "Volante descascado? A gente resolve", tag: "Destaque" },
        { tipo: "video", src: "/social/ms-01-capa-volante-gol-g7.mp4", capa: "/catalogo/capas/ms-01-capa-volante-gol-g7.webp", titulo: "Gol G7: capa costurada à mão", tag: "Processo" },
        { tipo: "video", src: "/social/ms-12-capa-volante-recuperacao.mp4", capa: "/catalogo/capas/ms-12-capa-volante-recuperacao.webp", titulo: "Recuperação de volante, passo a passo", tag: "Antes e depois" },
        { tipo: "video", src: "/social/ms-10-capa-volante-preco-justo.mp4", capa: "/catalogo/capas/ms-10-capa-volante-preco-justo.webp", titulo: "Volkswagen com capa nova", tag: "Resultado" },
        { tipo: "video", src: "/social/ms-06-capa-volante-horario.mp4", capa: "/catalogo/capas/ms-06-capa-volante-horario.webp", titulo: "Hyundai com capa sob medida", tag: "Resultado" }
      ]
    }
  ]
};
