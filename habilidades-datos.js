/* Catálogo R145: habilidades y pasivas del juego. */
window.NINGEN_HEROES = [
  {
    "id": "arquero",
    "name": "Arquero",
    "portrait": "arquero.webp",
    "hp": 1700,
    "cost": [
      4,
      2,
      3
    ],
    "ranges": [
      7,
      0,
      6
    ],
    "role": "Tirador",
    "color": "#c7d292",
    "skills": [
      {
        "name": "SAGITTA EXILII",
        "detail": "⚡ 4 FE · Línea de visión · Alcance 7",
        "description": "Inflige 500 de daño a 1–3 casillas y 400 desde la cuarta. Empuja 2 casillas en línea recta. El primer personaje intercepta la flecha. Una Q por objetivo y turno. Los pasos bloqueados causan daño de colisión.",
        "clip": "arquero_q.mp4",
        "poster": "arquero_q.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "arquero-q-01.mp4"
          }
        ]
      },
      {
        "name": "TENSIO PERFECTUS",
        "detail": "⚡ 2 FE",
        "description": "Gana +100 de daño en Q y +2 FA durante este turno y su siguiente turno. Máximo una vez por turno. Volver a lanzarla renueva la duración, sin acumular el bono.",
        "clip": "arquero_w.mp4",
        "poster": "arquero_w.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "arquero-w-01.mp4"
          }
        ]
      },
      {
        "name": "ICTUS VECTORIALIS",
        "detail": "⚡ 3 FE · Sin línea de visión · Alcance 6 · Sin enfriamiento",
        "description": "Elige una casilla. Afecta hasta 2 personajes consecutivos desde el centro en cada dirección cardinal, sin diagonales. Desplaza cada cadena 2 casillas hacia afuera; si choca contra un muro, obstáculo o un tercer personaje, cada desplazado pierde 100 PV por casilla no recorrida; el personaje receptor pierde 100 PV. Los obstáculos no reciben daño por choque. Afecta aliados y enemigos.",
        "clip": "arquero_e.mp4",
        "poster": "arquero_e.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "arquero-e-01.mp4"
          }
        ]
      }
    ],
    "passive": {
      "name": "ICTUM ELEVATTA",
      "detail": "PASIVA",
      "description": "Los aliados adyacentes, sin diagonales, ganan +1 FA."
    }
  },
  {
    "id": "ogro",
    "name": "Ogro",
    "portrait": "ogro.webp",
    "hp": 2100,
    "cost": [
      5,
      2,
      1
    ],
    "ranges": [
      2,
      8,
      4
    ],
    "role": "Vanguardia",
    "color": "#d1ba64",
    "skills": [
      {
        "name": "IMPERATOR",
        "detail": "⚡ 5 FE · Línea de visión · Alcance 2",
        "description": "A 1 casilla: 800 de daño. A 2 casillas: 600 de daño (−200 por la distancia adicional). Pierde 100 de daño por cada FD gastado moviéndose en este turno, hasta un mínimo de 0. Recuperar FD no borra el gasto.",
        "clip": "ogro_q.mp4",
        "poster": "ogro_q.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "ogro-q-01.mp4"
          }
        ]
      },
      {
        "name": "GRAVITUM MÁXIMA",
        "detail": "⚡ 2 FE · Línea de visión · Alcance 8",
        "description": "Atrae al personaje hacia el Ogro hasta quedar adyacente, si el camino lo permite.",
        "clip": "ogro_w.mp4",
        "poster": "ogro_w.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "ogro-w-01.mp4"
          }
        ]
      },
      {
        "name": "ICTUS COLOSSUM",
        "detail": "⚡ 1 FE por casilla (máx. 4) · Alcance base 4",
        "description": "Inflige 100 de daño a 1 casilla y 200 a partir de 2. Si causa daño, el Ogro recupera 100 PV. Máximo 2 lanzamientos por turno entre todas las distancias.",
        "clip": "ogro_e.mp4",
        "poster": "ogro_e.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "ogro-e-01.mp4"
          }
        ]
      }
    ],
    "passive": {
      "name": "INDURATIO",
      "detail": "PASIVA",
      "description": "Recibe 100 menos de daño por cada ataque directo e indirecto recibido."
    }
  },
  {
    "id": "templario",
    "name": "El Templario",
    "portrait": "templario.webp",
    "hp": 1700,
    "cost": [
      4,
      2,
      6
    ],
    "ranges": [
      6,
      3,
      1
    ],
    "role": "Ejecutor",
    "color": "#f6b468",
    "skills": [
      {
        "name": "IMPETUS SANCTA",
        "detail": "⚡ 4 FE · Sin línea de visión · Alcance 6",
        "description": "Salta a una casilla libre de la misma fila o columna. Puede pasar sobre personajes y obstáculos intermedios. En tu siguiente turno la W acumula +100 de daño por golpe previo al mismo objetivo.",
        "clip": "templario_q.mp4",
        "poster": "templario_q.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "templario-q-01.mp4"
          }
        ]
      },
      {
        "name": "ICTUS SANCTUS",
        "detail": "⚡ 2 FE · Línea de visión · Alcance 3",
        "description": "250 de daño. Máximo 3 impactos por objetivo y turno. Tras saltar, en tu próximo turno inflige 250, 350 y 450 por objetivo.",
        "clip": "templario_w.mp4",
        "poster": "templario_w.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "templario-w-01.mp4"
          }
        ]
      },
      {
        "name": "IRAE INVICTA",
        "detail": "⚡ 6 FE · Línea de visión · Alcance 1 · CD 2",
        "description": "Inflige 600 de daño, o 1400 al usarla justo cuando termina su enfriamiento. El contador 3, 2, 1, 0 y el aura roja señalan el turno de potencia máxima. Primera E: 6 FE; desde el segundo lanzamiento: 4 FE.",
        "clip": "templario_e.mp4",
        "poster": "templario_e.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "templario-e-01.mp4"
          }
        ],
        "variants": [
          {
            "title": "Normal",
            "clip": "templario_e.mp4",
            "poster": "templario_e.webp",
            "gameplay": [
              {
                "title": "Jugada real",
                "file": "templario-e-01.mp4"
              }
            ]
          },
          {
            "title": "Cargada",
            "clip": "templario_e_cargada.mp4",
            "poster": "templario_e_cargada.webp",
            "gameplay": []
          }
        ]
      }
    ],
    "passive": {
      "name": "VOTUM ABSOLUTUM",
      "detail": "PASIVA",
      "description": "Al comenzar su turno, si no se movió desde su turno anterior, gana 1 FE y brilla suavemente. Puede superar el límite de cartas de 9 FE gracias a esta pasiva. No se activa al comenzar la partida."
    }
  },
  {
    "id": "monje",
    "name": "El Monje",
    "portrait": "monje.webp",
    "hp": 1700,
    "cost": [
      3,
      3,
      4
    ],
    "ranges": [
      4,
      1,
      5
    ],
    "role": "Control",
    "color": "#e2ac78",
    "skills": [
      {
        "name": "ICTUS INTERNUS",
        "detail": "⚡ 3 FE · Línea de visión · Alcance 4",
        "description": "Inflige 300 de daño. Máximo 2 lanzamientos por objetivo y turno.",
        "clip": "monje_q.mp4",
        "poster": "monje_q.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "monje-q-01.mp4"
          }
        ]
      },
      {
        "name": "IMPETUS TRANQUILLUS",
        "detail": "⚡ 3 FE · Línea de visión · Alcance 1",
        "description": "Empuja al objetivo 2 casillas en línea recta e inflige 400 de daño.",
        "clip": "monje_w.mp4",
        "poster": "monje_w.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "monje-w-01.mp4"
          }
        ]
      },
      {
        "name": "INTERRUPTO INTERNUS",
        "detail": "⚡ 4 FE · Línea de visión · Alcance 5",
        "description": "El objetivo pierde su próxima activación. El tornado permanece hasta que vuelve a tocarle actuar después del turno omitido. Una aplicación efectiva por partida. Si una protección secreta de La Tejedora anula el ataque, se gastan los FE, pero conservas el uso.",
        "clip": "monje_e.mp4",
        "poster": "monje_e.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "monje-e-01.mp4"
          }
        ]
      }
    ],
    "passive": {
      "name": "CONTRA ICTUM",
      "detail": "PASIVA",
      "description": "Cada vez que recibe daño directo de un enemigo, ese enemigo recibe 100 de daño."
    }
  },
  {
    "id": "verdad",
    "name": "La Verdad",
    "portrait": "verdad.webp",
    "hp": 1800,
    "cost": [
      2,
      4,
      3
    ],
    "ranges": [
      99,
      6,
      7
    ],
    "role": "Control",
    "color": "#f7e6c2",
    "skills": [
      {
        "name": "TRANSITORIO DIVINA",
        "detail": "⚡ 2 FE · Sin línea de visión · Alcance ∞",
        "description": "Elige cualquier personaje y una casilla adyacente, también diagonal. Lo desplaza una casilla; si choca con un muro, borde u otro personaje, aplica daño de colisión. Máximo 3 usos por turno.",
        "clip": "verdad_q.mp4",
        "poster": "verdad_q.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "verdad-q-01.mp4"
          }
        ]
      },
      {
        "name": "SENTENTIA ABSOLUTA",
        "detail": "⚡ 4 FE · Sin línea de visión · Alcance 6 · Línea recta",
        "description": "Inflige 400 de daño. Atraviesa muros y unidades. Solo misma fila o columna. Un ojo aparece sobre el objetivo.",
        "clip": "verdad_w.mp4",
        "poster": "verdad_w.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "verdad-w-01.mp4"
          }
        ]
      },
      {
        "name": "VERITAS INVICTA",
        "detail": "⚡ 3 FE · Línea de visión · Alcance 7",
        "description": "Un tornado horizontal sale de la palma. El objetivo pierde 1 FE hasta el final de su turno.",
        "clip": "verdad_e.mp4",
        "poster": "verdad_e.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "verdad-e-01.mp4"
          }
        ]
      }
    ],
    "passive": {
      "name": "PRAESENTIA ABSOLUTA",
      "detail": "PASIVA · Alcance 6",
      "description": "Anula una carta de cada tipo de bonificación de los enemigos dentro del aura, sin acumular dos auras. Si anula tu FF, puedes jugar otro para recuperar el bono. Al salir del aura o morir La Verdad conservas solo 1 FF. El borde gris solo lo ve su dueño. Los bonos se recuperan al salir del rango si el personaje sigue vivo."
    }
  },
  {
    "id": "umbral",
    "name": "El Umbral",
    "portrait": "umbral.webp",
    "hp": 1700,
    "cost": [
      3,
      2,
      4
    ],
    "ranges": [
      5,
      0,
      1
    ],
    "role": "Control",
    "color": "#dbd9f7",
    "skills": [
      {
        "name": "PERMUTATIO LIMITIS",
        "detail": "⚡ 3 FE · Sin línea de visión · Alcance 5 · Sin enfriamiento",
        "description": "Intercambia posición con el objetivo sin requerir visión. Máximo una vez por turno. Durante 1 segundo, el Umbral se cubre de blanco y el objetivo de negro.",
        "clip": "umbral_q.mp4",
        "poster": "umbral_q.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "umbral-q-01.mp4"
          }
        ]
      },
      {
        "name": "RESTAURATIUM",
        "detail": "⚡ 2 FE · Sin enfriamiento",
        "description": "Se cura 200 PDV, hasta su vida máxima, con un brillo blanco de cuerpo completo. Máximo 2 veces por turno.",
        "clip": "umbral_w.mp4",
        "poster": "umbral_w.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "umbral-w-01.mp4"
          }
        ]
      },
      {
        "name": "ALTERATIO LINEARIS",
        "detail": "⚡ 4 FE · Línea de visión · Alcance 1",
        "description": "Sobre sí mismo gana 1 FD. Sobre otro personaje inflige 400 de daño y empuja 1 casilla en línea recta.",
        "clip": "umbral_e.mp4",
        "poster": "umbral_e.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "umbral-e-01.mp4"
          }
        ]
      }
    ],
    "passive": {
      "name": "LIMITAE",
      "detail": "PASIVA",
      "description": "La frontera horizontal sigue al Umbral. Un enemigo pierde 200 PDV al cruzar de un lado al otro, incluso si la frontera se mueve. La propia fila es segura: llegar a ella o quedarse allí no causa daño. Contra el Ogro cada cruce quita 100 PDV. No afecta aliados."
    }
  },
  {
    "id": "tejedora",
    "name": "La Tejedora",
    "portrait": "tejedora.webp",
    "hp": 1400,
    "cost": [
      3,
      3,
      3
    ],
    "ranges": [
      6,
      5,
      6
    ],
    "role": "Protección",
    "color": "#ed93d3",
    "skills": [
      {
        "name": "RECRIPTIO SUBITA",
        "detail": "⚡ 3 FE · Sin línea de visión · Alcance 6",
        "description": "En tu propio turno, protege en secreto a un aliado (o a ti) hasta una ronda. El siguiente ataque enemigo dirigido a la ficha protegida se anula automáticamente; consume la protección y marca al atacante. Atraviesa obstáculos y unidades. Máximo 2 protecciones por ronda; no se acumulan sobre la misma ficha.",
        "clip": "tejedora_q_aliada.mp4",
        "poster": "tejedora_q_aliada.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "tejedora-q-01.mp4"
          }
        ],
        "variants": [
          {
            "title": "A un aliado",
            "clip": "tejedora_q_aliada.mp4",
            "poster": "tejedora_q_aliada.webp",
            "gameplay": [
              {
                "title": "Protección a un aliado",
                "file": "tejedora-q-ally-01.mp4"
              }
            ]
          },
          {
            "title": "A sí misma",
            "clip": "tejedora_q_propia.mp4",
            "poster": "tejedora_q_propia.webp",
            "gameplay": [
              {
                "title": "Protección propia",
                "file": "tejedora-q-01.mp4"
              }
            ]
          }
        ]
      },
      {
        "name": "ICTUS SILENSIN",
        "detail": "⚡ 3 FE · Sin línea de visión · Alcance 5",
        "description": "Inflige 300 de daño incluso detrás de muros y unidades. Si alcanzas un enemigo distinto al último que golpeaste con W, infliges 100 de daño adicional. Con FF activo, cada W suma otros 100: 400 al mismo objetivo y 500 al cambiar de enemigo, antes de mitigaciones.",
        "clip": "tejedora_w.mp4",
        "poster": "tejedora_w.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "tejedora-w-01.mp4"
          }
        ]
      },
      {
        "name": "DESTINUM ALTERATIO",
        "detail": "⚡ 3 FE · Línea de visión · Alcance 6",
        "description": "Roba 1 FD de la base del enemigo, aunque haya gastado todos sus FD actuales. Ganas 1 FD al instante, incluso sobre el tope de cartas. El enemigo inicia su próxima activación con 1 FD menos por cada robo, hasta agotar su base. La reducción vence al terminar esa activación.",
        "clip": "tejedora_e.mp4",
        "poster": "tejedora_e.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "tejedora-e-01.mp4"
          }
        ]
      }
    ],
    "passive": {
      "name": "FRACTAL DISSONANTIS",
      "detail": "PASIVA",
      "description": "Base: 6 FE y 3 FD renovados al comenzar la ronda. Un enemigo que active tu protección queda marcado con aura e hilo rosa visible para ambos equipos durante una ronda. Cada vez que le inflijas daño directo, recuperas 100 PV (hasta tu máximo) y ganas 2 FD sin límite de cartas. La marca no se consume al golpear. Todas tus acciones, incluidas Q y movimiento, se realizan exclusivamente en tu turno."
    }
  },
  {
    "id": "licanray",
    "name": "Licanray",
    "portrait": "licanray.webp",
    "hp": 1800,
    "cost": [
      3,
      3,
      1
    ],
    "ranges": [
      4,
      2,
      0
    ],
    "role": "Duelista",
    "color": "#78bffc",
    "skills": [
      {
        "name": "KILLER INSTINCT",
        "detail": "⚡ 3 FE · Línea de visión · Alcance 4",
        "description": "Salta hacia un enemigo quedando adyacente a él e inflige 300 de daño. Máximo 3 Q por turno y 2 por objetivo. Los FF se agregan al impacto.",
        "clip": "licanray_q.mp4",
        "poster": "licanray_q.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "licanray-q-01.mp4"
          }
        ]
      },
      {
        "name": "ICTUS DUPLEX",
        "detail": "⚡ 3 FE · Línea de visión · Alcance 2",
        "description": "400 de daño a 1 cuadro y 350 desde 2 cuadros. Máximo 2 usos por turno. Recupera 100 PV si hace perder vida. Los FF se agregan a ese golpe.",
        "clip": "licanray_w.mp4",
        "poster": "licanray_w.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "licanray-w-01.mp4"
          }
        ]
      },
      {
        "name": "IMPETUS FERALIS",
        "detail": "⚡ 1 FE",
        "description": "Gana 1 FD este turno. Máximo 3 usos por turno; este bono no es una carta. Un rayo azul cae sobre la espada de Licanray.",
        "clip": "licanray_e.mp4",
        "poster": "licanray_e.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "licanray-e-01.mp4"
          }
        ]
      }
    ],
    "passive": {
      "name": "Implacable",
      "detail": "PASIVA",
      "description": "Ignora Placable: los demás pagan +1 FD por cada paso que comienza pegado a un enemigo. Licanray paga solo el coste normal de movimiento."
    }
  },
  {
    "id": "faker",
    "name": "Faker",
    "portrait": "faker.webp",
    "hp": 1600,
    "cost": [
      2,
      3,
      1
    ],
    "ranges": [
      4,
      3,
      4
    ],
    "role": "Ilusionista",
    "color": "#a0d8dd",
    "skills": [
      {
        "name": "PHANTOM INFINITA",
        "detail": "⚡ 2 FE · Línea de visión · Alcance 4",
        "description": "Invoca un Espejismo de 100 PDV. Sin límite de Espejismos en juego; cada invocación exige FE, alcance y una casilla libre. Refleja únicamente habilidades de Faker, siguiendo el mismo vector y distancia. Cada rebote de una habilidad de daño suma 200 de daño a ese lanzamiento. Las habilidades ajenas solo rompen el cristal si lo golpean como objetivo o dentro de su área; pasar por su trayectoria visual no lo destruye. Se consume al reflejar o ser desplazado, excepto cuando refleja una invocación de Espejismo: en ese caso permanece. Los rebotes se pueden encadenar.",
        "clip": "faker_q.mp4",
        "poster": "faker_q.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "faker-q-01.mp4"
          }
        ]
      },
      {
        "name": "FALLACIA DECEPTIVA",
        "detail": "⚡ 3 FE · Línea de visión · Alcance 3 · Sin enfriamiento",
        "description": "W y E copiando W comparten máximo dos lanzamientos por turno. Inflige 300 de daño base, +200 por cada Espejismo en el que rebota esa misma habilidad. Los rebotes se acumulan: dos cristales = 700 de daño base, o 800 con FF disponible.",
        "clip": "faker_w.mp4",
        "poster": "faker_w.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "faker-w-01.mp4"
          }
        ]
      },
      {
        "name": "USURPATIO FURTIVA",
        "detail": "⚡ ? FE · Una vez por turno",
        "description": "Copia automáticamente la última Q o W que lanzó Faker por 1 FE menos. Q cuesta 1 FE y W cuesta 2 FE al copiarlas. La copia de W cuenta para su límite de dos usos.",
        "clip": "faker_e_q.mp4",
        "poster": "faker_e_q.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "faker-e-01.mp4"
          }
        ],
        "variants": [
          {
            "title": "Copia Q",
            "clip": "faker_e_q.mp4",
            "poster": "faker_e_q.webp",
            "gameplay": [
              {
                "title": "Jugada real",
                "file": "faker-e-01.mp4"
              }
            ]
          },
          {
            "title": "Copia W",
            "clip": "faker_e_w.mp4",
            "poster": "faker_e_w.webp",
            "gameplay": [
              {
                "title": "Copia de W",
                "file": "faker-e-w-01.mp4"
              }
            ]
          }
        ]
      }
    ],
    "passive": {
      "name": "VITA RESIDUAL",
      "detail": "PASIVA",
      "description": "La primera vez que debería morir, el cuerpo de Faker cae y permanece el zorro con 100 PDV. Una vez por partida."
    }
  },
  {
    "id": "profesor",
    "name": "El Profesor",
    "portrait": "profesor.webp",
    "hp": 1900,
    "cost": [
      3,
      3,
      4
    ],
    "ranges": [
      4,
      4,
      5
    ],
    "role": "Estratega",
    "color": "#a7bbee",
    "skills": [
      {
        "name": "RECRIPTIO ALTERATIO",
        "detail": "⚡ 3 FE · Línea de visión · Alcance 4",
        "description": "Marca al objetivo con una X. Su próxima habilidad cuesta +2 FE, sin acumular. Una Q por objetivo y turno. Se consume al lanzarla o vence al final de su próximo turno.",
        "clip": "profesor_q.mp4",
        "poster": "profesor_q.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "profesor-q-01.mp4"
          }
        ]
      },
      {
        "name": "SYLLOGISMUS ARCANA",
        "detail": "⚡ 3 FE · Línea de visión · Alcance 4",
        "description": "Inflige 300 de daño, o 400 si esta W ya dañó al mismo objetivo durante el turno. Máximo 2 usos por turno. FF potencia solo el primer lanzamiento que cause daño.",
        "clip": "profesor_w.mp4",
        "poster": "profesor_w.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "profesor-w-01.mp4"
          }
        ]
      },
      {
        "name": "DOCTRINA SUPREMA",
        "detail": "⚡ 4 FE · Sin línea de visión · Alcance 5",
        "description": "El objetivo gana 2 FE y 2 FD actuales, pudiendo superar el límite de bonificación de cartas (9 FE y 5 FD). El saldo extra dura hasta el fin de la ronda, incluso al iniciar su turno.",
        "clip": "profesor_e.mp4",
        "poster": "profesor_e.webp",
        "gameplay": [
          {
            "title": "Buff a La Verdad",
            "file": "profesor-e-01.mp4"
          }
        ]
      }
    ],
    "passive": {
      "name": "RATIO ABSOLUTA",
      "detail": "PASIVA",
      "description": "La primera habilidad del Profesor en cada turno propio cuesta 1 FE menos. Solo se aplica a él."
    }
  },
  {
    "id": "patriarca",
    "name": "El Patriarca",
    "portrait": "patriarca.webp",
    "hp": 1900,
    "cost": [
      3,
      4,
      4
    ],
    "ranges": [
      4,
      4,
      6
    ],
    "role": "Apoyo",
    "color": "#ffc66e",
    "skills": [
      {
        "name": "BUCKEN SANTIS",
        "detail": "⚡ 3 FE · Línea de visión · Alcance 4",
        "description": "Aliado +2 FD, puede superar el límite de cartas de 5 FD. Enemigo −1 FD. Dura hasta el final del turno del objetivo.",
        "clip": "patriarca_q.mp4",
        "poster": "patriarca_q.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "patriarca-q-01.mp4"
          }
        ]
      },
      {
        "name": "ANATHEMA EXILIARIS",
        "detail": "⚡ 4 FE · Sin línea de visión · Alcance 4",
        "description": "400 de daño base por enemigo. Elige el centro en línea recta. Cruz de 6 casillas: centro, dos hacia el Patriarca, una hacia delante y una a cada lado. Solo daña enemigos, atraviesa obstáculos.",
        "clip": "patriarca_w.mp4",
        "poster": "patriarca_w.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "patriarca-w-01.mp4"
          }
        ]
      },
      {
        "name": "SENTENTIA GENERIS",
        "detail": "⚡ 4 FE · Línea de visión · Alcance 6",
        "description": "Aliado +2 FA. Enemigo −1 FA hasta el final de su turno. Cada habilidad conserva al menos 1 casilla de alcance. Máximo una E por objetivo y turno.",
        "clip": "patriarca_e.mp4",
        "poster": "patriarca_e.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "patriarca-e-01.mp4"
          }
        ]
      }
    ],
    "passive": {
      "name": "POTESTA DIVINA",
      "detail": "PASIVA",
      "description": "Los aliados reciben 100 menos de daño de aliados. Cuando un aliado ataca a otro aliado, el atacante se cura 200 PDV."
    }
  },
  {
    "id": "pubi",
    "name": "One For Pubi",
    "portrait": "pubi.webp",
    "hp": 1500,
    "cost": [
      4,
      2,
      3
    ],
    "ranges": [
      3,
      5,
      4
    ],
    "role": "Sanador",
    "color": "#72d6e2",
    "skills": [
      {
        "name": "RESTAURATIO",
        "detail": "⚡ 4 FE · Línea de visión · Alcance 3",
        "description": "Cura 500 PDV. El lanzador pierde 100 de vida. Puede usarse sobre sí mismo solo 1 vez por turno.",
        "clip": "pubi_q.mp4",
        "poster": "pubi_q.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "pubi-q-01.mp4"
          }
        ]
      },
      {
        "name": "PULSUS VECTORIALIS",
        "detail": "⚡ 2 FE · Línea de visión · Alcance 5",
        "description": "Elige Empujar o Atraer. Inflige 100 de daño y desplaza 1 casilla en línea recta, con viento.",
        "clip": "pubi_w.mp4",
        "poster": "pubi_w.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "pubi-w-01.mp4"
          }
        ]
      },
      {
        "name": "ICTUS VITAE",
        "detail": "⚡ 3 FE · Línea de visión · Alcance 4",
        "description": "Inflige 200 de daño a enemigos o cura 200 PDV a aliados. Máximo 2 veces por turno entre ambos usos.",
        "clip": "pubi_e_roja.mp4",
        "poster": "pubi_e_roja.webp",
        "gameplay": [
          {
            "title": "Jugada real",
            "file": "pubi-e-01.mp4"
          }
        ],
        "variants": [
          {
            "title": "Daño",
            "clip": "pubi_e_roja.mp4",
            "poster": "pubi_e_roja.webp",
            "gameplay": [
              {
                "title": "Jugada real",
                "file": "pubi-e-01.mp4"
              }
            ]
          },
          {
            "title": "Curación",
            "clip": "pubi_e_verde.mp4",
            "poster": "pubi_e_verde.webp",
            "gameplay": []
          }
        ]
      }
    ],
    "passive": {
      "name": "RESONANTIA",
      "detail": "PASIVA",
      "description": "Al curar a un aliado (también a sí mismo), cura 100 PV a cada personaje adyacente ortogonal al objetivo, de cualquier equipo. No se encadena."
    }
  }
];
