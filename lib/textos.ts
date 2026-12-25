import type { Idioma } from "./sitio";
type Par = [string, string];
/** Lista de espera: botón, explicación, campo, envío, resultados y letra chica. */
type Lista = { boton: string; explica: string; campo: string; ejemplo: string; enviar: string; enviando: string; listo: string; gracias: string; mal: string; error: string; nota: string };
export type Textos = {
  titulo: string; descripcion: string; ogAlt: string;
  nav: [string, string, string]; saltar: string; idioma: string; sugerencia: string;
  h1: Par; bajada: string; pista: string; isla: string;
  reloj: { etiqueta: string; fases: [string, string, string, string]; nombreFases: [string, string, string, string]; boton: string; construyendo: string; otra: string; lleno: string; gente: string; aviso: string };
  tienda: { pronto: string; enTienda: string; avisar: string; explica: string; asunto: string; lista: Lista };
  elige: { h: string; p: string; pide: string; frases: [string, string, string] };
  foco: { h: string; p: string };
  listo: { h: string; p: string };
  noche: { h: string; p: string; hora: string; ahora: string };
  catalogo: { h: string; p: string; todos: string; tarjetas: [string, string, string, string, string]; rarezas: [string, string, string, string]; nota: string };
  metodos: { h: string; p: string; minutos: string; tamanos: [string, string, string, string]; suman: string; suerte: string; libres: string };
  detalles: { h: string; lista: Par[] };
  precio: { h: string; p: string; no: string[]; una: string; nota: string };
  faq: { h: string; lista: Par[] };
  cierre: { h: string; p: string }; pie: { privacidad: string; soporte: string; hecho: string; };
  noEsta: Par;
};

const en: Textos = {
  titulo: "Fogata: a cozy focus timer that builds a village",
  descripcion: "Fogata is a Pomodoro and study timer for iPhone and iPad. Every focus session raises a building in your own 3D village. Pay once, no subscription, no ads.",
  ogAlt: "A small floating island with a campfire, cottages, a windmill and villagers",
  nav: ["Buildings", "Methods", "Price"], saltar: "Skip to content", idioma: "Language", sugerencia: "This page is also in English",
  h1: ["Your focus", "builds a village."],
  bajada: "Fogata is a study and work timer for iPhone and iPad. While you concentrate, Lumi and Tero raise a house. When the time is up, it’s yours.",
  pista: "Drag to spin", isla: "Fogata’s village in 3D: an island with a campfire, houses and villagers. Drag to spin it.",
  reloj: { etiqueta: "Study · Pomodoro 25/5", fases: ["Base", "Structure", "Roof", "Details"], nombreFases: ["Laying the foundations!", "Walls going up.", "Almost there, on to the roof.", "Last touches…"], boton: "Build something", construyendo: "Building…", otra: "Build another", lleno: "This island is full. Yours starts empty.", gente: "+{n} villagers", aviso: "25 minutes, sped up to 7 seconds" },
  tienda: { pronto: "Coming soon to iPhone and iPad", enTienda: "Get it on the App Store", avisar: "Email me when it’s out", explica: "Fogata is about to go to App Store review. Leave us a line and we’ll write to you once, on launch day.", asunto: "Tell me when Fogata is out",
    lista: { boton: "Join the waitlist", explica: "Leave your email and we’ll write to you on launch day. We may also invite you to try the beta before anyone else.", campo: "Your email", ejemplo: "you@email.com", enviar: "Count me in", enviando: "Sending…", listo: "You’re on the list.", gracias: "We’ll write when Fogata is ready. Lumi and Tero are already saving you a spot by the fire.", mal: "That email doesn’t look right.", error: "It didn’t go through. Try again in a moment.", nota: "Only for Fogata news. We store your email with Resend, and you can unsubscribe any time." } },
  elige: { h: "First, someone needs something.", p: "Before each session your villagers ask for shelter, food or a workshop. You pick a card in five seconds and start. Try one: that’s what they’ll build below.", pide: "Lumi asks", frases: ["The nights are cold…", "We’re hungry…", "The axe broke…"] },
  foco: { h: "Then you focus, and they work.", p: "Stakes, scaffolding, walls, roof. The build moves with your timer, so one glance tells you how much is left. Lock your phone and it carries on. Leave for another app and the site is abandoned, though you can always pick it up again." },
  listo: { h: "Time’s up. It stays.", p: "Each finished session leaves a building on the island and new neighbors who move in. A week of studying is something you can walk your eyes over." },
  noche: { h: "When it’s dark for you, it’s dark for them.", p: "The village follows your clock. Windows light up at dusk, crickets replace the birds, and the campfire gets the place to itself.", hora: "Time of day", ahora: "Use my time" },
  catalogo: { h: "36 buildings, and you don’t choose which.", p: "You choose the kind. The length of your session decides the size, and luck does the rest.", todos: "All", tarjetas: ["Shelter", "Food", "Explore", "Crafts", "Gathering"], rarezas: ["Common", "Uncommon", "Rare", "Legendary"], nota: "" },
  metodos: { h: "Study your way. Longer builds bigger.", p: "Pomodoro, 52/17, Ultradian, Animedoro, Flowtime or your own numbers. Move the slider to see what a session is worth.", minutos: "minutes of focus", tamanos: ["Small", "Medium", "Large", "Monumental"], suman: "New villagers", suerte: "Chance of each rarity", libres: "Also Flowtime, a free timer from 10 to 180 minutes, and custom blocks." },
  detalles: { h: "Made for the days you don’t feel like it.", lista: [
    ["A streak that forgives", "You save firewood as you go. Miss a day and it burns a log instead of your streak."],
    ["Breaks by the fire", "Between blocks everyone sits down around the campfire. So do you."],
    ["On your Lock Screen", "The countdown shows in the Live Activity and the Dynamic Island."],
    ["A chronicle of your day", "Total focus, what was built and who arrived, ready to share as an image."],
    ["Tags for each subject", "See how much of the week went to study, work, reading or languages."],
    ["Nobody leaves", "Quit halfway and you get a ruin you can rebuild. No dead plants, no guilt."]] },
  precio: { h: "Pay once. That’s the whole plan.", p: "One price for iPhone and iPad, with every method and every building included.", no: ["No subscription", "No ads", "No account", "No in-app purchases"], una: "one time", nota: "US price. It may vary by country." },
  faq: { h: "Before you ask", lista: [
    ["What is Fogata?", "A focus timer for iPhone and iPad that turns study and work sessions into a small 3D village. Each session you finish adds a building and new villagers."],
    ["Does it work with the Pomodoro technique?", "Yes. It includes classic Pomodoro (25/5) and long Pomodoro (50/10), plus 52/17, 112/26, Ultradian (90/20), Animedoro, Flowtime, a free timer and custom blocks."],
    ["What happens if I leave the app?", "Locking your phone is fine and the build goes on. If you switch to another app, the site is abandoned. You can restart it or leave it as a ruin, and nobody leaves the village."],
    ["Is there a subscription?", "No. You pay once, US$2.99, and there are no ads, accounts or in-app purchases."],
    ["Do I need an internet connection or an account?", "No account. The timer and your village live on your device."],
    ["Which languages does the app speak?", "English and Spanish for now. This website is available in eight languages."],
    ["Is there an Android version?", "Not yet. Fogata is for iPhone and iPad."]] },
  cierre: { h: "You made it to zero.", p: "That’s one block. Your island is still empty." },
  pie: { privacidad: "Privacy", soporte: "Support", hecho: "Made in Buenos Aires by" }, noEsta: ["Nothing built here yet.", "Back to the village"],
};

const es: Textos = {
  titulo: "Fogata: temporizador de estudio que construye un pueblo",
  descripcion: "Fogata es un temporizador Pomodoro para estudiar y concentrarte en iPhone y iPad. Cada sesión levanta un edificio en tu pueblo 3D. Pago único, sin suscripción ni anuncios.",
  ogAlt: "Una isla flotante con una fogata, casitas, un molino y aldeanos",
  nav: ["Edificios", "Métodos", "Precio"], saltar: "Ir al contenido", idioma: "Idioma", sugerencia: "Esta página también está en español",
  h1: ["Tu foco", "levanta un pueblo."],
  bajada: "Fogata es un temporizador de estudio y trabajo para iPhone y iPad. Mientras te concentras, Lumi y Tero levantan una casa. Cuando termina el tiempo, es tuya.",
  pista: "Arrastra para girar", isla: "El pueblo de Fogata en 3D: una isla con una fogata, casas y aldeanos. Arrastra para girarla.",
  reloj: { etiqueta: "Estudio · Pomodoro 25/5", fases: ["Cimientos", "Estructura", "Techo", "Detalles"], nombreFases: ["¡Arrancan los cimientos!", "Ya suben las paredes.", "Falta poco: vamos con el techo.", "Últimos detalles…"], boton: "Construir algo", construyendo: "Construyendo…", otra: "Construir otro", lleno: "Esta isla ya está llena. La tuya empieza vacía.", gente: "+{n} habitantes", aviso: "25 minutos, acelerados a 7 segundos" },
  tienda: { pronto: "Muy pronto en iPhone y iPad", enTienda: "Descargar en el App Store", avisar: "Avísenme cuando salga", explica: "Fogata está por entrar a revisión del App Store. Déjanos una línea y te escribimos una sola vez, el día del lanzamiento.", asunto: "Avísenme cuando salga Fogata",
    lista: { boton: "Sumarme a la lista", explica: "Deja tu correo y te escribimos el día del lanzamiento. Quizá también te invitemos a probar la beta antes que nadie.", campo: "Tu correo", ejemplo: "tu@correo.com", enviar: "Sumarme", enviando: "Enviando…", listo: "Ya estás en la lista.", gracias: "Te escribimos cuando Fogata esté lista. Lumi y Tero ya te guardan un lugar junto al fuego.", mal: "Ese correo no parece correcto.", error: "No se pudo enviar. Prueba de nuevo en un momento.", nota: "Sólo para novedades de Fogata. Guardamos tu correo con Resend y puedes darte de baja cuando quieras." } },
  elige: { h: "Primero, alguien necesita algo.", p: "Antes de cada sesión, tus aldeanos piden techo, comida o un taller. Eliges una tarjeta en cinco segundos y empiezas. Prueba una: eso van a construir más abajo.", pide: "Lumi pide", frases: ["Hace frío de noche…", "Tenemos hambre…", "Se rompió el hacha…"] },
  foco: { h: "Después te concentras, y ellos trabajan.", p: "Estacas, andamios, paredes, techo. La obra avanza con tu temporizador: con mirarla sabes cuánto falta. Bloquea el teléfono y sigue igual. Si te vas a otra app, queda abandonada, pero siempre puedes retomarla." },
  listo: { h: "Se acabó el tiempo. Eso queda.", p: "Cada sesión terminada deja un edificio en la isla y vecinos nuevos que se mudan. Una semana de estudio se vuelve algo que puedes recorrer con la mirada." },
  noche: { h: "Si para ti es de noche, para ellos también.", p: "El pueblo sigue tu reloj. Al atardecer se encienden las ventanas, los grillos reemplazan a los pájaros y la fogata se queda con todo el protagonismo.", hora: "Hora del día", ahora: "Usar mi hora" },
  catalogo: { h: "36 edificios, y no eliges cuál te toca.", p: "Tú eliges el tipo. La duración de la sesión decide el tamaño, y el resto es suerte.", todos: "Todos", tarjetas: ["Techo", "Comida", "Explorar", "Oficios", "Encuentro"], rarezas: ["Común", "Poco común", "Raro", "Legendario"], nota: "" },
  metodos: { h: "Estudia a tu manera. Más tiempo, más grande.", p: "Pomodoro, 52/17, Ultradiano, Animedoro, Flowtime o tus propios números. Mueve el control para ver cuánto vale una sesión.", minutos: "minutos de foco", tamanos: ["Chica", "Mediana", "Grande", "Monumental"], suman: "Habitantes nuevos", suerte: "Probabilidad de cada rareza", libres: "También Flowtime, un temporizador libre de 10 a 180 minutos y bloques personalizados." },
  detalles: { h: "Hecha para los días sin ganas.", lista: [
    ["Una racha que perdona", "Vas guardando leños. Si un día fallas, se quema un leño y no tu racha."],
    ["Descansos junto al fuego", "Entre bloques, todos se sientan alrededor de la fogata. Tú también."],
    ["En la pantalla bloqueada", "La cuenta regresiva aparece en la Live Activity y en la Dynamic Island."],
    ["La crónica de tu día", "Foco total, qué se construyó y quién llegó, lista para compartir como imagen."],
    ["Etiquetas por materia", "Mira cuánto de la semana fue para estudio, trabajo, lectura o idiomas."],
    ["Nadie se va", "Si abandonas a la mitad te queda una ruina que puedes reconstruir. Sin plantas muertas ni culpa."]] },
  precio: { h: "Pagas una vez. Ese es todo el plan.", p: "Un solo precio para iPhone y iPad, con todos los métodos y todos los edificios incluidos.", no: ["Sin suscripción", "Sin anuncios", "Sin cuenta", "Sin compras dentro de la app"], una: "una sola vez", nota: "Precio en Estados Unidos. Puede variar según el país." },
  faq: { h: "Antes de que preguntes", lista: [
    ["¿Qué es Fogata?", "Un temporizador de concentración para iPhone y iPad que convierte tus sesiones de estudio y trabajo en un pequeño pueblo 3D. Cada sesión terminada suma un edificio y habitantes nuevos."],
    ["¿Sirve para la técnica Pomodoro?", "Sí. Incluye Pomodoro clásico (25/5) y largo (50/10), además de 52/17, 112/26, Ultradiano (90/20), Animedoro, Flowtime, temporizador libre y bloques personalizados."],
    ["¿Qué pasa si salgo de la app?", "Bloquear el teléfono no afecta: la obra sigue. Si te vas a otra app, la obra queda abandonada. Puedes retomarla o dejarla como ruina, y nadie se va del pueblo."],
    ["¿Tiene suscripción?", "No. Pagas una sola vez, US$2,99, y no hay anuncios, cuentas ni compras dentro de la app."],
    ["¿Necesito internet o una cuenta?", "No hay cuentas. El temporizador y tu pueblo viven en tu dispositivo."],
    ["¿En qué idiomas está la app?", "Por ahora en español e inglés. Este sitio está en ocho idiomas."],
    ["¿Hay versión para Android?", "Todavía no. Fogata es para iPhone y iPad."]] },
  cierre: { h: "Llegaste a cero.", p: "Eso es un bloque. Tu isla sigue vacía." },
  pie: { privacidad: "Privacidad", soporte: "Soporte", hecho: "Hecho en Buenos Aires por" }, noEsta: ["Aquí todavía no se construyó nada.", "Volver al pueblo"],
};

const pt: Textos = {
  titulo: "Fogata: timer de estudo que constrói uma vila",
  descripcion: "Fogata é um timer Pomodoro para estudar e se concentrar no iPhone e iPad. Cada sessão ergue uma construção na sua vila 3D. Pagamento único, sem assinatura nem anúncios.",
  ogAlt: "Uma ilha flutuante com uma fogueira, casinhas, um moinho e moradores",
  nav: ["Construções", "Métodos", "Preço"], saltar: "Ir para o conteúdo", idioma: "Idioma", sugerencia: "Esta página também está em português",
  h1: ["Seu foco", "constrói uma vila."],
  bajada: "Fogata é um timer de estudo e trabalho para iPhone e iPad. Enquanto você se concentra, Lumi e Tero levantam uma casa. Quando o tempo acaba, ela é sua.",
  pista: "Arraste para girar", isla: "A vila do Fogata em 3D: uma ilha com fogueira, casas e moradores. Arraste para girar.",
  reloj: { etiqueta: "Estudo · Pomodoro 25/5", fases: ["Base", "Estrutura", "Telhado", "Detalhes"], nombreFases: ["Começando pela base!", "As paredes estão subindo.", "Falta pouco: agora o telhado.", "Últimos detalhes…"], boton: "Construir algo", construyendo: "Construindo…", otra: "Construir outra", lleno: "Esta ilha está cheia. A sua começa vazia.", gente: "+{n} moradores", aviso: "25 minutos, acelerados para 7 segundos" },
  tienda: { pronto: "Em breve para iPhone e iPad", enTienda: "Baixar na App Store", avisar: "Avisem quando sair", explica: "O Fogata está prestes a entrar em revisão na App Store. Mande uma linha e escrevemos uma única vez, no dia do lançamento.", asunto: "Avisem quando o Fogata sair",
    lista: { boton: "Entrar na lista", explica: "Deixe seu e-mail e escrevemos no dia do lançamento. Talvez também convidemos você para testar o beta antes de todo mundo.", campo: "Seu e-mail", ejemplo: "voce@email.com", enviar: "Quero entrar", enviando: "Enviando…", listo: "Você está na lista.", gracias: "Escreveremos quando o Fogata estiver pronto. Lumi e Tero já guardaram um lugar para você perto do fogo.", mal: "Esse e-mail não parece correto.", error: "Não foi possível enviar. Tente de novo em instantes.", nota: "Só para novidades do Fogata. Guardamos seu e-mail com o Resend e você pode cancelar quando quiser." } },
  elige: { h: "Primeiro, alguém precisa de algo.", p: "Antes de cada sessão, os moradores pedem abrigo, comida ou uma oficina. Você escolhe uma carta em cinco segundos e começa. Experimente: é isso que eles vão construir logo abaixo.", pide: "Lumi pede", frases: ["As noites são frias…", "Estamos com fome…", "O machado quebrou…"] },
  foco: { h: "Depois você foca, e eles trabalham.", p: "Estacas, andaimes, paredes, telhado. A obra avança com o timer: basta olhar para saber quanto falta. Bloqueie o celular e ela continua. Se você for para outro app, a obra fica abandonada, mas dá para retomar quando quiser." },
  listo: { h: "O tempo acabou. A casa fica.", p: "Cada sessão concluída deixa uma construção na ilha e novos vizinhos. Uma semana de estudo vira algo que dá para percorrer com os olhos." },
  noche: { h: "Se é noite para você, é noite para eles.", p: "A vila segue o seu relógio. As janelas se acendem no fim da tarde, os grilos entram no lugar dos pássaros e a fogueira toma conta da cena.", hora: "Hora do dia", ahora: "Usar minha hora" },
  catalogo: { h: "36 construções, e você não escolhe qual vem.", p: "Você escolhe o tipo. A duração da sessão define o tamanho, e o resto é sorte.", todos: "Todas", tarjetas: ["Abrigo", "Comida", "Explorar", "Ofícios", "Encontro"], rarezas: ["Comum", "Incomum", "Raro", "Lendário"], nota: "Os nomes aparecem em inglês, como no app." },
  metodos: { h: "Estude do seu jeito. Mais tempo, obra maior.", p: "Pomodoro, 52/17, Ultradiano, Animedoro, Flowtime ou os seus próprios números. Mova o controle para ver quanto vale uma sessão.", minutos: "minutos de foco", tamanos: ["Pequena", "Média", "Grande", "Monumental"], suman: "Novos moradores", suerte: "Chance de cada raridade", libres: "Também Flowtime, um timer livre de 10 a 180 minutos e blocos personalizados." },
  detalles: { h: "Feito para os dias sem vontade.", lista: [
    ["Uma sequência que perdoa", "Você vai guardando lenha. Se falhar um dia, queima uma tora e não a sua sequência."],
    ["Pausas perto do fogo", "Entre os blocos, todos se sentam ao redor da fogueira. Você também."],
    ["Na Tela Bloqueada", "A contagem aparece na Atividade ao Vivo e na Dynamic Island."],
    ["A crônica do seu dia", "Foco total, o que foi construído e quem chegou, pronta para compartilhar como imagem."],
    ["Etiquetas por matéria", "Veja quanto da semana foi para estudo, trabalho, leitura ou idiomas."],
    ["Ninguém vai embora", "Se você parar no meio, fica uma ruína que dá para reconstruir. Sem plantas mortas, sem culpa."]] },
  precio: { h: "Pague uma vez. O plano é só esse.", p: "Um preço único para iPhone e iPad, com todos os métodos e todas as construções.", no: ["Sem assinatura", "Sem anúncios", "Sem conta", "Sem compras no app"], una: "uma única vez", nota: "Preço nos Estados Unidos. Pode variar conforme o país." },
  faq: { h: "Antes que você pergunte", lista: [
    ["O que é o Fogata?", "Um timer de foco para iPhone e iPad que transforma sessões de estudo e trabalho em uma pequena vila 3D. Cada sessão concluída acrescenta uma construção e novos moradores."],
    ["Funciona com a técnica Pomodoro?", "Sim. Inclui o Pomodoro clássico (25/5) e o longo (50/10), além de 52/17, 112/26, Ultradiano (90/20), Animedoro, Flowtime, timer livre e blocos personalizados."],
    ["O que acontece se eu sair do app?", "Bloquear o celular não atrapalha: a obra continua. Se você for para outro app, ela fica abandonada. Dá para recomeçar ou deixar como ruína, e ninguém vai embora da vila."],
    ["Tem assinatura?", "Não. Você paga uma vez, US$ 2,99, e não há anúncios, contas nem compras no app."],
    ["Preciso de internet ou de uma conta?", "Não há contas. O timer e a sua vila ficam no seu aparelho."],
    ["Em quais idiomas está o app?", "Por enquanto, em inglês e espanhol. Este site está em oito idiomas."],
    ["Existe versão para Android?", "Ainda não. O Fogata é para iPhone e iPad."]] },
  cierre: { h: "Você chegou ao zero.", p: "Isso é um bloco. A sua ilha ainda está vazia." },
  pie: { privacidad: "Privacidade", soporte: "Suporte", hecho: "Feito em Buenos Aires por" }, noEsta: ["Nada foi construído aqui ainda.", "Voltar para a vila"],
};

const fr: Textos = {
  titulo: "Fogata : le minuteur de concentration qui bâtit un village",
  descripcion: "Fogata est un minuteur Pomodoro pour réviser et se concentrer sur iPhone et iPad. Chaque session construit un bâtiment de votre village en 3D. Achat unique, sans abonnement ni pub.",
  ogAlt: "Une île flottante avec un feu de camp, des maisonnettes, un moulin et des villageois",
  nav: ["Bâtiments", "Méthodes", "Prix"], saltar: "Aller au contenu", idioma: "Langue", sugerencia: "Cette page existe aussi en français",
  h1: ["Concentrez-vous,", "un village grandit."],
  bajada: "Fogata est un minuteur d’étude et de travail pour iPhone et iPad. Pendant que vous vous concentrez, Lumi et Tero construisent une maison. À la fin, elle est à vous.",
  pista: "Glissez pour tourner", isla: "Le village de Fogata en 3D : une île avec un feu de camp, des maisons et des villageois. Glissez pour la faire tourner.",
  reloj: { etiqueta: "Étude · Pomodoro 25/5", fases: ["Base", "Structure", "Toit", "Finitions"], nombreFases: ["On pose les fondations !", "Les murs montent.", "Bientôt fini, place au toit.", "Dernières finitions…"], boton: "Construire", construyendo: "En chantier…", otra: "Construire encore", lleno: "Cette île est pleine. La vôtre commence vide.", gente: "+{n} habitants", aviso: "25 minutes, accélérées en 7 secondes" },
  tienda: { pronto: "Bientôt sur iPhone et iPad", enTienda: "Télécharger dans l’App Store", avisar: "Prévenez-moi à la sortie", explica: "Fogata va bientôt passer en validation sur l’App Store. Laissez-nous un mot et nous vous écrirons une seule fois, le jour de la sortie.", asunto: "Prévenez-moi quand Fogata sort",
    lista: { boton: "Rejoindre la liste", explica: "Laissez votre e-mail et nous vous écrirons le jour de la sortie. Nous vous inviterons peut-être aussi à essayer la bêta en avant-première.", campo: "Votre e-mail", ejemplo: "vous@email.com", enviar: "Je m’inscris", enviando: "Envoi…", listo: "Vous êtes sur la liste.", gracias: "Nous vous écrirons quand Fogata sera prête. Lumi et Tero vous gardent déjà une place près du feu.", mal: "Cet e-mail ne semble pas correct.", error: "L’envoi a échoué. Réessayez dans un instant.", nota: "Uniquement pour les nouvelles de Fogata. Votre e-mail est conservé chez Resend et vous pouvez vous désinscrire à tout moment." } },
  elige: { h: "D’abord, quelqu’un a besoin de quelque chose.", p: "Avant chaque session, vos villageois demandent un abri, à manger ou un atelier. Vous choisissez une carte en cinq secondes et c’est parti. Essayez : c’est ce qu’ils construiront plus bas.", pide: "Lumi demande", frases: ["Les nuits sont froides…", "On a faim…", "La hache est cassée…"] },
  foco: { h: "Ensuite, vous vous concentrez et ils travaillent.", p: "Piquets, échafaudage, murs, toit. Le chantier avance avec le minuteur : un coup d’œil suffit pour savoir ce qu’il reste. Verrouillez le téléphone, il continue. Passez à une autre app et il est abandonné, mais vous pourrez toujours le reprendre." },
  listo: { h: "C’est fini. La maison reste.", p: "Chaque session terminée laisse un bâtiment sur l’île et de nouveaux voisins. Une semaine de révisions devient quelque chose que l’on peut parcourir du regard." },
  noche: { h: "S’il fait nuit chez vous, il fait nuit chez eux.", p: "Le village suit votre horloge. Les fenêtres s’allument au crépuscule, les grillons remplacent les oiseaux et le feu de camp prend toute la place.", hora: "Heure de la journée", ahora: "Mettre mon heure" },
  catalogo: { h: "36 bâtiments, et vous ne choisissez pas lequel.", p: "Vous choisissez le type. La durée de la session décide de la taille, la chance fait le reste.", todos: "Tous", tarjetas: ["Abri", "Nourriture", "Explorer", "Métiers", "Rencontre"], rarezas: ["Commun", "Peu commun", "Rare", "Légendaire"], nota: "Les noms sont en anglais, comme dans l’app." },
  metodos: { h: "Étudiez à votre façon. Plus long, plus grand.", p: "Pomodoro, 52/17, Ultradien, Animedoro, Flowtime ou vos propres durées. Déplacez le curseur pour voir ce que vaut une session.", minutos: "minutes de concentration", tamanos: ["Petite", "Moyenne", "Grande", "Monumentale"], suman: "Nouveaux habitants", suerte: "Probabilité de chaque rareté", libres: "Et aussi Flowtime, un minuteur libre de 10 à 180 minutes et des blocs personnalisés." },
  detalles: { h: "Pensée pour les jours sans envie.", lista: [
    ["Une série qui pardonne", "Vous mettez du bois de côté. Un jour manqué brûle une bûche, pas votre série."],
    ["Des pauses au coin du feu", "Entre deux blocs, tout le monde s’assoit autour du feu. Vous aussi."],
    ["Sur l’écran verrouillé", "Le compte à rebours s’affiche dans l’activité en direct et la Dynamic Island."],
    ["La chronique du jour", "Concentration totale, constructions et arrivées, à partager en image."],
    ["Des étiquettes par matière", "Voyez la part de la semaine consacrée à l’étude, au travail, à la lecture ou aux langues."],
    ["Personne ne s’en va", "Si vous arrêtez en route, il reste une ruine à rebâtir. Ni plante morte, ni culpabilité."]] },
  precio: { h: "Vous payez une fois. C’est tout.", p: "Un seul prix pour iPhone et iPad, avec toutes les méthodes et tous les bâtiments.", no: ["Sans abonnement", "Sans publicité", "Sans compte", "Sans achats intégrés"], una: "une seule fois", nota: "Prix aux États-Unis. Il peut varier selon le pays." },
  faq: { h: "Avant que vous demandiez", lista: [
    ["Qu’est-ce que Fogata ?", "Un minuteur de concentration pour iPhone et iPad qui transforme vos sessions d’étude et de travail en petit village 3D. Chaque session terminée ajoute un bâtiment et de nouveaux habitants."],
    ["Est-ce compatible avec la méthode Pomodoro ?", "Oui. L’app propose le Pomodoro classique (25/5) et long (50/10), ainsi que 52/17, 112/26, Ultradien (90/20), Animedoro, Flowtime, un minuteur libre et des blocs personnalisés."],
    ["Que se passe-t-il si je quitte l’app ?", "Verrouiller le téléphone ne pose pas de problème, le chantier continue. Si vous passez à une autre app, il est abandonné. Vous pouvez le relancer ou le laisser en ruine, et personne ne quitte le village."],
    ["Y a-t-il un abonnement ?", "Non. Vous payez une seule fois, 2,99 $US, sans publicité, sans compte et sans achats intégrés."],
    ["Faut-il une connexion ou un compte ?", "Pas de compte. Le minuteur et votre village restent sur votre appareil."],
    ["Quelles langues parle l’app ?", "L’anglais et l’espagnol pour l’instant. Ce site existe en huit langues."],
    ["Existe-t-il une version Android ?", "Pas encore. Fogata est prévue pour iPhone et iPad."]] },
  cierre: { h: "Vous êtes arrivé à zéro.", p: "Ça fait un bloc. Votre île, elle, est encore vide." },
  pie: { privacidad: "Confidentialité", soporte: "Assistance", hecho: "Fait à Buenos Aires par" }, noEsta: ["Rien n’est encore construit ici.", "Retour au village"],
};

const de: Textos = {
  titulo: "Fogata: Fokus-Timer, der ein Dorf baut",
  descripcion: "Fogata ist ein Pomodoro- und Lern-Timer für iPhone und iPad. Jede Fokuszeit baut ein Gebäude in deinem eigenen 3D-Dorf. Einmal zahlen, kein Abo, keine Werbung.",
  ogAlt: "Eine schwebende Insel mit Lagerfeuer, Häuschen, Windmühle und Dorfbewohnern",
  nav: ["Gebäude", "Methoden", "Preis"], saltar: "Zum Inhalt springen", idioma: "Sprache", sugerencia: "Diese Seite gibt es auch auf Deutsch",
  h1: ["Dein Fokus", "baut ein Dorf."],
  bajada: "Fogata ist ein Lern- und Arbeitstimer für iPhone und iPad. Während du dich konzentrierst, bauen Lumi und Tero ein Haus. Ist die Zeit um, gehört es dir.",
  pista: "Ziehen zum Drehen", isla: "Das Dorf von Fogata in 3D: eine Insel mit Lagerfeuer, Häusern und Bewohnern. Zum Drehen ziehen.",
  reloj: { etiqueta: "Lernen · Pomodoro 25/5", fases: ["Fundament", "Wände", "Dach", "Details"], nombreFases: ["Das Fundament kommt!", "Die Wände stehen bald.", "Fast fertig, jetzt das Dach.", "Letzte Handgriffe…"], boton: "Etwas bauen", construyendo: "Im Bau…", otra: "Noch eins bauen", lleno: "Diese Insel ist voll. Deine beginnt leer.", gente: "+{n} Bewohner", aviso: "25 Minuten, gerafft auf 7 Sekunden" },
  tienda: { pronto: "Bald für iPhone und iPad", enTienda: "Im App Store laden", avisar: "Schreibt mir zum Start", explica: "Fogata geht bald in die Prüfung für den App Store. Schreib uns kurz, dann melden wir uns genau einmal: am Starttag.", asunto: "Sagt Bescheid, wenn Fogata da ist",
    lista: { boton: "Auf die Warteliste", explica: "Lass deine E-Mail da und wir schreiben dir am Starttag. Vielleicht laden wir dich auch vorab zur Beta ein.", campo: "Deine E-Mail", ejemplo: "du@email.com", enviar: "Ich bin dabei", enviando: "Wird gesendet…", listo: "Du stehst auf der Liste.", gracias: "Wir schreiben dir, sobald Fogata fertig ist. Lumi und Tero halten dir schon einen Platz am Feuer frei.", mal: "Diese E-Mail sieht nicht richtig aus.", error: "Das hat nicht geklappt. Versuch es gleich noch einmal.", nota: "Nur für Neuigkeiten zu Fogata. Wir speichern deine E-Mail bei Resend, abmelden kannst du dich jederzeit." } },
  elige: { h: "Zuerst braucht jemand etwas.", p: "Vor jeder Fokuszeit wünschen sich deine Bewohner ein Dach, Essen oder eine Werkstatt. Du wählst in fünf Sekunden eine Karte und legst los. Probier es: Genau das bauen sie weiter unten.", pide: "Lumi wünscht", frases: ["Die Nächte sind kalt…", "Wir haben Hunger…", "Die Axt ist kaputt…"] },
  foco: { h: "Dann konzentrierst du dich, und sie arbeiten.", p: "Pflöcke, Gerüst, Wände, Dach. Der Bau wächst mit deinem Timer, ein Blick zeigt dir, wie viel noch fehlt. Sperr das iPhone, und es geht weiter. Wechselst du in eine andere App, bleibt die Baustelle liegen, du kannst sie aber jederzeit wieder aufnehmen." },
  listo: { h: "Die Zeit ist um. Das Haus bleibt.", p: "Jede beendete Fokuszeit hinterlässt ein Gebäude und neue Nachbarn. Aus einer Woche Lernen wird etwas, das du dir ansehen kannst." },
  noche: { h: "Ist es bei dir dunkel, ist es auch bei ihnen dunkel.", p: "Das Dorf folgt deiner Uhr. In der Dämmerung gehen die Fenster an, Grillen lösen die Vögel ab, und das Lagerfeuer hat seinen großen Auftritt.", hora: "Tageszeit", ahora: "Meine Uhrzeit" },
  catalogo: { h: "36 Gebäude, und welches kommt, entscheidest nicht du.", p: "Du wählst die Art. Die Dauer bestimmt die Größe, den Rest macht das Glück.", todos: "Alle", tarjetas: ["Dach", "Essen", "Erkunden", "Handwerk", "Treffpunkt"], rarezas: ["Gewöhnlich", "Ungewöhnlich", "Selten", "Legendär"], nota: "Die Namen stehen auf Englisch, wie in der App." },
  metodos: { h: "Lern, wie du willst. Länger baut größer.", p: "Pomodoro, 52/17, Ultradian, Animedoro, Flowtime oder eigene Zeiten. Schieb den Regler und sieh, was eine Fokuszeit wert ist.", minutos: "Minuten Fokus", tamanos: ["Klein", "Mittel", "Groß", "Monumental"], suman: "Neue Bewohner", suerte: "Chance je Seltenheit", libres: "Dazu Flowtime, ein freier Timer von 10 bis 180 Minuten und eigene Blöcke." },
  detalles: { h: "Gemacht für Tage ohne Lust.", lista: [
    ["Eine Serie, die verzeiht", "Du sammelst Brennholz. Verpasst du einen Tag, verbrennt ein Scheit statt deiner Serie."],
    ["Pausen am Feuer", "Zwischen den Blöcken setzen sich alle ans Lagerfeuer. Du auch."],
    ["Auf dem Sperrbildschirm", "Der Countdown läuft in der Live-Aktivität und in der Dynamic Island."],
    ["Die Chronik deines Tages", "Fokuszeit, neue Gebäude und wer eingezogen ist, als Bild zum Teilen."],
    ["Tags für jedes Fach", "Sieh, wie viel der Woche ins Lernen, Arbeiten, Lesen oder in Sprachen ging."],
    ["Niemand zieht weg", "Brichst du ab, bleibt eine Ruine, die du wieder aufbauen kannst. Keine toten Pflanzen, kein schlechtes Gewissen."]] },
  precio: { h: "Einmal zahlen. Das ist der ganze Plan.", p: "Ein Preis für iPhone und iPad, mit allen Methoden und allen Gebäuden.", no: ["Kein Abo", "Keine Werbung", "Kein Konto", "Keine In-App-Käufe"], una: "einmalig", nota: "Preis in den USA. Er kann je nach Land abweichen." },
  faq: { h: "Bevor du fragst", lista: [
    ["Was ist Fogata?", "Ein Fokus-Timer für iPhone und iPad, der aus Lern- und Arbeitszeiten ein kleines 3D-Dorf macht. Jede beendete Fokuszeit bringt ein Gebäude und neue Bewohner."],
    ["Funktioniert es mit der Pomodoro-Technik?", "Ja. Dabei sind der klassische Pomodoro (25/5) und der lange (50/10), außerdem 52/17, 112/26, Ultradian (90/20), Animedoro, Flowtime, ein freier Timer und eigene Blöcke."],
    ["Was passiert, wenn ich die App verlasse?", "Das iPhone zu sperren ist kein Problem, der Bau geht weiter. Wechselst du in eine andere App, bleibt die Baustelle liegen. Du kannst neu anfangen oder sie als Ruine lassen, und niemand verlässt das Dorf."],
    ["Gibt es ein Abo?", "Nein. Du zahlst einmal 2,99 US-Dollar. Es gibt keine Werbung, keine Konten und keine In-App-Käufe."],
    ["Brauche ich Internet oder ein Konto?", "Ein Konto gibt es nicht. Timer und Dorf liegen auf deinem Gerät."],
    ["Welche Sprachen spricht die App?", "Vorerst Englisch und Spanisch. Diese Website gibt es in acht Sprachen."],
    ["Gibt es eine Android-Version?", "Noch nicht. Fogata ist für iPhone und iPad."]] },
  cierre: { h: "Du bist bei null angekommen.", p: "Das war ein Block. Deine Insel ist noch leer." },
  pie: { privacidad: "Datenschutz", soporte: "Support", hecho: "Gemacht in Buenos Aires von" }, noEsta: ["Hier steht noch nichts.", "Zurück ins Dorf"],
};

const it: Textos = {
  titulo: "Fogata: il timer per studiare che costruisce un villaggio",
  descripcion: "Fogata è un timer Pomodoro per studiare e concentrarsi su iPhone e iPad. Ogni sessione costruisce un edificio nel tuo villaggio 3D. Paghi una volta, niente abbonamento né pubblicità.",
  ogAlt: "Un’isola sospesa con un falò, casette, un mulino e abitanti",
  nav: ["Edifici", "Metodi", "Prezzo"], saltar: "Vai al contenuto", idioma: "Lingua", sugerencia: "Questa pagina è disponibile anche in italiano",
  h1: ["Tu ti concentri,", "un villaggio cresce."],
  bajada: "Fogata è un timer per studio e lavoro su iPhone e iPad. Mentre ti concentri, Lumi e Tero tirano su una casa. Quando il tempo finisce, è tua.",
  pista: "Trascina per girare", isla: "Il villaggio di Fogata in 3D: un’isola con un falò, case e abitanti. Trascina per girarla.",
  reloj: { etiqueta: "Studio · Pomodoro 25/5", fases: ["Base", "Struttura", "Tetto", "Dettagli"], nombreFases: ["Si parte dalle fondamenta!", "I muri stanno salendo.", "Manca poco: tocca al tetto.", "Ultimi ritocchi…"], boton: "Costruisci qualcosa", construyendo: "Lavori in corso…", otra: "Costruisci ancora", lleno: "Quest’isola è piena. La tua parte vuota.", gente: "+{n} abitanti", aviso: "25 minuti, accelerati a 7 secondi" },
  tienda: { pronto: "Presto su iPhone e iPad", enTienda: "Scarica dall’App Store", avisar: "Scrivetemi quando esce", explica: "Fogata sta per entrare in revisione sull’App Store. Lasciaci due righe e ti scriveremo una volta sola, il giorno dell’uscita.", asunto: "Avvisatemi quando esce Fogata",
    lista: { boton: "Entra in lista", explica: "Lascia la tua email e ti scriviamo il giorno dell’uscita. Forse ti inviteremo anche a provare la beta prima di tutti.", campo: "La tua email", ejemplo: "tu@email.com", enviar: "Ci sto", enviando: "Invio…", listo: "Sei in lista.", gracias: "Ti scriveremo quando Fogata sarà pronta. Lumi e Tero ti tengono già un posto accanto al fuoco.", mal: "Questa email non sembra corretta.", error: "Invio non riuscito. Riprova tra un momento.", nota: "Solo per novità su Fogata. Conserviamo la tua email con Resend e puoi cancellarti quando vuoi." } },
  elige: { h: "Prima, qualcuno ha bisogno di qualcosa.", p: "Prima di ogni sessione gli abitanti chiedono un tetto, del cibo o una bottega. Scegli una carta in cinque secondi e parti. Provane una: è quello che costruiranno qui sotto.", pide: "Lumi chiede", frases: ["Di notte fa freddo…", "Abbiamo fame…", "Si è rotta l’ascia…"] },
  foco: { h: "Poi tu ti concentri e loro lavorano.", p: "Paletti, impalcature, muri, tetto. Il cantiere avanza con il timer: basta un’occhiata per sapere quanto manca. Blocca il telefono e va avanti lo stesso. Se passi a un’altra app resta abbandonato, ma puoi sempre riprenderlo." },
  listo: { h: "Tempo scaduto. La casa resta.", p: "Ogni sessione finita lascia un edificio sull’isola e nuovi vicini. Una settimana di studio diventa qualcosa da guardare." },
  noche: { h: "Se da te è buio, è buio anche da loro.", p: "Il villaggio segue il tuo orologio. Al tramonto si accendono le finestre, i grilli prendono il posto degli uccellini e il falò si prende la scena.", hora: "Ora del giorno", ahora: "Usa la mia ora" },
  catalogo: { h: "36 edifici, e non scegli tu quale arriva.", p: "Tu scegli il tipo. La durata decide la grandezza, il resto è fortuna.", todos: "Tutti", tarjetas: ["Riparo", "Cibo", "Esplorare", "Mestieri", "Incontro"], rarezas: ["Comune", "Non comune", "Raro", "Leggendario"], nota: "I nomi sono in inglese, come nell’app." },
  metodos: { h: "Studia a modo tuo. Più tempo, più grande.", p: "Pomodoro, 52/17, Ultradiano, Animedoro, Flowtime o i tuoi numeri. Muovi il cursore per vedere quanto vale una sessione.", minutos: "minuti di concentrazione", tamanos: ["Piccola", "Media", "Grande", "Monumentale"], suman: "Nuovi abitanti", suerte: "Probabilità di ogni rarità", libres: "Anche Flowtime, un timer libero da 10 a 180 minuti e blocchi personalizzati." },
  detalles: { h: "Fatta per i giorni senza voglia.", lista: [
    ["Una serie che perdona", "Metti da parte la legna. Se salti un giorno brucia un ceppo, non la tua serie."],
    ["Pause accanto al fuoco", "Tra un blocco e l’altro si siedono tutti attorno al falò. Anche tu."],
    ["Sulla schermata di blocco", "Il conto alla rovescia compare nell’attività in tempo reale e nella Dynamic Island."],
    ["La cronaca della giornata", "Concentrazione totale, edifici e nuovi arrivi, da condividere come immagine."],
    ["Etichette per materia", "Guarda quanta settimana è andata a studio, lavoro, lettura o lingue."],
    ["Nessuno se ne va", "Se molli a metà resta una rovina da ricostruire. Niente piante morte, niente sensi di colpa."]] },
  precio: { h: "Paghi una volta. Il piano è tutto qui.", p: "Un solo prezzo per iPhone e iPad, con tutti i metodi e tutti gli edifici.", no: ["Nessun abbonamento", "Nessuna pubblicità", "Nessun account", "Nessun acquisto in-app"], una: "una volta sola", nota: "Prezzo negli Stati Uniti. Può variare da paese a paese." },
  faq: { h: "Prima che tu lo chieda", lista: [
    ["Che cos’è Fogata?", "Un timer per concentrarsi su iPhone e iPad che trasforma le sessioni di studio e lavoro in un piccolo villaggio 3D. Ogni sessione finita aggiunge un edificio e nuovi abitanti."],
    ["Funziona con la tecnica del pomodoro?", "Sì. Include il Pomodoro classico (25/5) e quello lungo (50/10), oltre a 52/17, 112/26, Ultradiano (90/20), Animedoro, Flowtime, timer libero e blocchi personalizzati."],
    ["Cosa succede se esco dall’app?", "Bloccare il telefono va bene: il cantiere continua. Se passi a un’altra app resta abbandonato. Puoi ricominciare o lasciarlo in rovina, e nessuno lascia il villaggio."],
    ["C’è un abbonamento?", "No. Paghi una volta sola, 2,99 dollari USA, senza pubblicità, account o acquisti in-app."],
    ["Servono internet o un account?", "Nessun account. Il timer e il villaggio restano sul tuo dispositivo."],
    ["In che lingue è l’app?", "Per ora in inglese e spagnolo. Questo sito è disponibile in otto lingue."],
    ["Esiste una versione Android?", "Non ancora. Fogata è per iPhone e iPad."]] },
  cierre: { h: "Sei arrivato a zero.", p: "È un blocco. La tua isola è ancora vuota." },
  pie: { privacidad: "Privacy", soporte: "Assistenza", hecho: "Fatto a Buenos Aires da" }, noEsta: ["Qui non c’è ancora niente.", "Torna al villaggio"],
};

const ja: Textos = {
  titulo: "Fogata：集中すると村が育つ勉強タイマー",
  descripcion: "Fogataは、iPhoneとiPad向けのポモドーロ・勉強タイマーです。集中するたびに、あなただけの3Dの村に建物がひとつ増えます。買い切りで、サブスクも広告もありません。",
  ogAlt: "焚き火と小さな家、風車、村人たちがいる浮島",
  nav: ["建物", "メソッド", "価格"], saltar: "本文へ移動", idioma: "言語", sugerencia: "このページは日本語でもご覧いただけます",
  h1: ["集中すると、", "村が育つ。"],
  bajada: "Fogataは、iPhoneとiPadのための勉強・作業タイマーです。あなたが集中しているあいだ、ルミとテロが家を建てます。時間が来たら、その家はあなたのもの。",
  pista: "ドラッグで回す", isla: "Fogataの3Dの村。焚き火と家、村人のいる島です。ドラッグで回せます。",
  reloj: { etiqueta: "勉強 · ポモドーロ 25/5", fases: ["土台", "骨組み", "屋根", "仕上げ"], nombreFases: ["土台づくり、開始！", "壁ができてきたよ。", "あと少し、次は屋根。", "最後の仕上げ…"], boton: "何か建てる", construyendo: "建設中…", otra: "もうひとつ建てる", lleno: "この島はもういっぱい。あなたの島は、まだ空っぽ。", gente: "住人 +{n}", aviso: "25分を7秒に早送り" },
  tienda: { pronto: "iPhoneとiPadで近日公開", enTienda: "App Storeで入手", avisar: "公開したら知らせて", explica: "まもなくApp Storeの審査に提出します。一言メールをいただければ、公開日に一度だけお知らせします。", asunto: "Fogataが公開されたら知らせてください",
    lista: { boton: "ウェイトリストに登録", explica: "メールアドレスを登録すると、公開日にお知らせします。ひと足早くベータ版にご招待することもあります。", campo: "メールアドレス", ejemplo: "you@email.com", enviar: "登録する", enviando: "送信中…", listo: "登録できました。", gracias: "Fogataの準備ができたらメールします。ルミとテロが焚き火のそばに席を用意して待っています。", mal: "メールアドレスをご確認ください。", error: "送信できませんでした。少し待ってからもう一度お試しください。", nota: "Fogataのお知らせにのみ使います。アドレスはResendに保存され、いつでも配信停止できます。" } },
  elige: { h: "まず、誰かが何かを必要としている。", p: "集中の前に、村人が家や食べもの、工房をほしがります。カードを1枚選ぶだけ、5秒で始められます。ひとつ選んでみてください。この下で、それが建ちます。", pide: "ルミのお願い", frases: ["夜は冷えるね…", "おなかすいた…", "斧が壊れちゃった…"] },
  foco: { h: "あなたは集中、村人は工事。", p: "杭、足場、壁、屋根。工事はタイマーと一緒に進むので、ひと目で残り時間がわかります。画面をロックしても続きます。ほかのアプリに移ると工事は止まりますが、いつでも再開できます。" },
  listo: { h: "時間です。家は残ります。", p: "集中を終えるたびに、島に建物がひとつ残り、新しい住人がやって来ます。1週間の勉強が、眺められるかたちになります。" },
  noche: { h: "あなたが夜なら、村も夜。", p: "村はあなたの時計に合わせて動きます。夕暮れには窓に明かりが灯り、鳥の声は虫の音に変わり、焚き火が主役になります。", hora: "時刻", ahora: "現在時刻にする" },
  catalogo: { h: "建物は36種類。どれが建つかはお楽しみ。", p: "選べるのは種類だけ。大きさは集中時間で決まり、あとは運しだいです。", todos: "すべて", tarjetas: ["住まい", "食べもの", "探検", "工房", "広場"], rarezas: ["コモン", "アンコモン", "レア", "レジェンド"], nota: "建物名はアプリと同じ英語表記です。" },
  metodos: { h: "勉強法は自由。長いほど大きく建つ。", p: "ポモドーロ、52/17、ウルトラディアン、アニメドーロ、フロータイム、自分だけの設定も。スライダーを動かして、集中1回の価値を見てみましょう。", minutos: "分の集中", tamanos: ["小", "中", "大", "特大"], suman: "新しい住人", suerte: "レア度ごとの確率", libres: "ほかに、フロータイム、10〜180分のフリータイマー、カスタム設定があります。" },
  detalles: { h: "やる気の出ない日のために。", lista: [
    ["許してくれる連続記録", "続けるほど薪が貯まります。1日休んでも、燃えるのは薪だけ。記録は途切れません。"],
    ["休憩は焚き火のそばで", "ブロックの合間は、みんなで焚き火を囲みます。あなたも一緒に。"],
    ["ロック画面にも", "カウントダウンはライブアクティビティとDynamic Islandに表示されます。"],
    ["一日の記録", "合計集中時間、建てたもの、新しい住人。画像にしてシェアできます。"],
    ["科目ごとのタグ", "勉強、仕事、読書、語学。1週間の配分がわかります。"],
    ["誰もいなくならない", "途中でやめても、残るのは建て直せる遺跡。枯れた植物も、罪悪感もありません。"]] },
  precio: { h: "お支払いは一度だけ。", p: "iPhoneとiPadで共通の価格。すべてのメソッドと建物が含まれます。", no: ["サブスクなし", "広告なし", "アカウント不要", "アプリ内課金なし"], una: "買い切り", nota: "米国での価格です。国により異なる場合があります。" },
  faq: { h: "よくある質問", lista: [
    ["Fogataとは？", "勉強や作業の時間を小さな3Dの村に変える、iPhoneとiPad向けの集中タイマーです。集中を終えるたびに、建物と新しい住人が増えます。"],
    ["ポモドーロ・テクニックに対応していますか？", "はい。標準の25/5とロングの50/10に加え、52/17、112/26、ウルトラディアン（90/20）、アニメドーロ、フロータイム、フリータイマー、カスタム設定があります。"],
    ["アプリを離れるとどうなりますか？", "画面のロックは問題なく、工事は続きます。ほかのアプリに切り替えると工事は中断されます。やり直すことも、遺跡として残すこともでき、村人がいなくなることはありません。"],
    ["サブスクはありますか？", "ありません。2.99米ドルの買い切りで、広告、アカウント、アプリ内課金もありません。"],
    ["ネット接続やアカウントは必要ですか？", "アカウントは不要です。タイマーと村のデータは端末に保存されます。"],
    ["アプリの対応言語は？", "現在は英語とスペイン語です。このサイトは8言語でご覧いただけます。"],
    ["Android版はありますか？", "まだありません。iPhoneとiPad向けです。"]] },
  cierre: { h: "ゼロまで来ました。", p: "これで1ブロック。あなたの島は、まだ空っぽです。" },
  pie: { privacidad: "プライバシー", soporte: "サポート", hecho: "ブエノスアイレスで制作：" }, noEsta: ["ここにはまだ何も建っていません。", "村へ戻る"],
};

const ko: Textos = {
  titulo: "Fogata: 집중하면 마을이 자라는 공부 타이머",
  descripcion: "Fogata는 iPhone과 iPad를 위한 뽀모도로 공부 타이머입니다. 집중할 때마다 나만의 3D 마을에 건물이 하나씩 생깁니다. 한 번만 결제하고, 구독도 광고도 없습니다.",
  ogAlt: "모닥불과 작은 집, 풍차, 마을 사람들이 있는 떠 있는 섬",
  nav: ["건물", "방법", "가격"], saltar: "본문으로 이동", idioma: "언어", sugerencia: "이 페이지는 한국어로도 볼 수 있어요",
  h1: ["집중하면", "마을이 자랍니다."],
  bajada: "Fogata는 iPhone과 iPad를 위한 공부·작업 타이머입니다. 당신이 집중하는 동안 루미와 테로가 집을 짓습니다. 시간이 끝나면 그 집은 당신의 것이에요.",
  pista: "드래그해서 돌리기", isla: "Fogata의 3D 마을. 모닥불과 집, 마을 사람들이 있는 섬입니다. 드래그해서 돌려 보세요.",
  reloj: { etiqueta: "공부 · 뽀모도로 25/5", fases: ["기초", "뼈대", "지붕", "마무리"], nombreFases: ["기초 공사 시작!", "벽이 올라가고 있어요.", "거의 다 됐어요, 이제 지붕!", "마지막 손질…"], boton: "하나 지어 보기", construyendo: "짓는 중…", otra: "하나 더 짓기", lleno: "이 섬은 가득 찼어요. 당신의 섬은 아직 비어 있어요.", gente: "주민 +{n}", aviso: "25분을 7초로 빨리 감기" },
  tienda: { pronto: "iPhone과 iPad로 곧 출시", enTienda: "App Store에서 받기", avisar: "출시되면 알려 주세요", explica: "곧 App Store 심사에 제출합니다. 메일로 한 줄 남겨 주시면 출시일에 딱 한 번 알려 드릴게요.", asunto: "Fogata가 출시되면 알려 주세요",
    lista: { boton: "대기 명단 등록", explica: "이메일을 남겨 주시면 출시일에 알려 드릴게요. 베타 버전에 먼저 초대해 드릴 수도 있어요.", campo: "이메일", ejemplo: "you@email.com", enviar: "등록하기", enviando: "보내는 중…", listo: "명단에 등록되었어요.", gracias: "Fogata가 준비되면 메일을 보낼게요. 루미와 테로가 모닥불 옆자리를 맡아 두었어요.", mal: "이메일 주소를 확인해 주세요.", error: "전송하지 못했어요. 잠시 후 다시 시도해 주세요.", nota: "Fogata 소식에만 사용합니다. 이메일은 Resend에 보관되며 언제든 수신을 거부할 수 있어요." } },
  elige: { h: "먼저, 누군가 무언가를 필요로 해요.", p: "집중하기 전에 마을 사람들이 집이나 음식, 작업장을 부탁합니다. 카드 한 장을 고르면 5초 만에 시작돼요. 하나 골라 보세요. 바로 아래에서 그 건물을 짓습니다.", pide: "루미의 부탁", frases: ["밤은 추워요…", "배고파요…", "도끼가 부러졌어요…"] },
  foco: { h: "당신은 집중하고, 그들은 일합니다.", p: "말뚝, 비계, 벽, 지붕. 공사는 타이머와 함께 진행되어 한눈에 남은 시간을 알 수 있어요. 휴대폰을 잠가도 계속됩니다. 다른 앱으로 가면 공사가 멈추지만, 언제든 다시 이어 갈 수 있어요." },
  listo: { h: "시간이 끝나도 집은 남아요.", p: "집중을 마칠 때마다 섬에 건물 하나가 남고 새 이웃이 이사 옵니다. 일주일의 공부가 눈으로 볼 수 있는 풍경이 됩니다." },
  noche: { h: "당신이 밤이면, 마을도 밤이에요.", p: "마을은 당신의 시계를 따라갑니다. 해 질 녘이면 창문에 불이 켜지고, 새소리는 귀뚜라미 소리로 바뀌고, 모닥불이 주인공이 됩니다.", hora: "시간대", ahora: "내 시간으로" },
  catalogo: { h: "건물은 36가지, 무엇이 나올지는 비밀.", p: "종류만 고르세요. 크기는 집중 시간이 정하고, 나머지는 운입니다.", todos: "전체", tarjetas: ["집", "음식", "탐험", "공방", "모임"], rarezas: ["일반", "고급", "희귀", "전설"], nota: "건물 이름은 앱과 같이 영어로 표시됩니다." },
  metodos: { h: "내 방식대로 공부하기. 길수록 크게 짓습니다.", p: "뽀모도로, 52/17, 울트라디안, 애니메도로, 플로우타임, 나만의 설정까지. 슬라이더를 움직여 집중 한 번의 가치를 확인해 보세요.", minutos: "분 집중", tamanos: ["소형", "중형", "대형", "초대형"], suman: "새 주민", suerte: "희귀도별 확률", libres: "플로우타임, 10~180분 자유 타이머, 사용자 설정도 있어요." },
  detalles: { h: "하기 싫은 날을 위해 만들었어요.", lista: [
    ["너그러운 연속 기록", "집중할수록 장작이 쌓여요. 하루를 놓치면 기록 대신 장작 하나가 탑니다."],
    ["모닥불 옆의 휴식", "블록 사이에는 모두가 모닥불에 둘러앉아요. 당신도요."],
    ["잠금 화면에서도", "카운트다운이 실시간 현황과 Dynamic Island에 표시됩니다."],
    ["하루의 기록", "총 집중 시간, 지은 건물, 새 주민을 이미지로 공유하세요."],
    ["과목별 태그", "공부, 일, 독서, 언어에 한 주를 얼마나 썼는지 볼 수 있어요."],
    ["아무도 떠나지 않아요", "중간에 그만두면 다시 지을 수 있는 폐허가 남아요. 죽은 식물도, 죄책감도 없습니다."]] },
  precio: { h: "한 번만 결제하면 끝.", p: "iPhone과 iPad를 하나의 가격으로. 모든 방법과 건물이 포함됩니다.", no: ["구독 없음", "광고 없음", "계정 없음", "앱 내 구입 없음"], una: "한 번 결제", nota: "미국 기준 가격이며 국가에 따라 다를 수 있습니다." },
  faq: { h: "자주 묻는 질문", lista: [
    ["Fogata는 무엇인가요?", "공부와 작업 시간을 작은 3D 마을로 바꿔 주는 iPhone·iPad용 집중 타이머입니다. 집중을 마칠 때마다 건물과 새 주민이 늘어납니다."],
    ["뽀모도로 기법에 쓸 수 있나요?", "네. 기본 25/5와 긴 50/10은 물론 52/17, 112/26, 울트라디안(90/20), 애니메도로, 플로우타임, 자유 타이머, 사용자 설정이 있습니다."],
    ["앱을 나가면 어떻게 되나요?", "휴대폰을 잠그는 것은 괜찮아요. 공사는 계속됩니다. 다른 앱으로 전환하면 공사가 중단됩니다. 다시 시작하거나 폐허로 남겨 둘 수 있고, 마을을 떠나는 사람은 없습니다."],
    ["구독인가요?", "아니요. 2.99달러(미국)를 한 번만 결제하며 광고, 계정, 앱 내 구입이 없습니다."],
    ["인터넷이나 계정이 필요한가요?", "계정은 없습니다. 타이머와 마을은 기기에 저장됩니다."],
    ["앱은 어떤 언어를 지원하나요?", "현재는 영어와 스페인어입니다. 이 웹사이트는 8개 언어로 제공됩니다."],
    ["Android 버전이 있나요?", "아직 없습니다. Fogata는 iPhone과 iPad용입니다."]] },
  cierre: { h: "0까지 왔어요.", p: "이게 한 블록입니다. 당신의 섬은 아직 비어 있어요." },
  pie: { privacidad: "개인정보", soporte: "지원", hecho: "부에노스아이레스에서 만든 곳:" }, noEsta: ["아직 아무것도 짓지 않았어요.", "마을로 돌아가기"],
};

export const TEXTOS: Record<Idioma, Textos> = { en, es, pt, fr, de, it, ja, ko };
