# Úvod do AI v roce 2026 – průvodní slovo

Značky: **[▶]** = další klik (další slajd nebo další prvek na slajdu). *Kurzíva* = pokyn pro vás, nečte se. Čas v závorce = délka bloku při klidném tempu. Celkem cca 35 min + 5 min otázky.

---

## Blok 1 · Začátek (cca 5,5 min)

### S1 · Úvod do AI v roce 2026
Dobrý den. Jmenuji se Tomáš a jsem softwarový inženýr. Pracuji na programovacím jazyce F# a umělou inteligenci používám každý den. Ne jako hračku, ale jako kolegu, se kterým stavím software.

Dneska vám chci ukázat, jak AI funguje. Ne aplikace, kterou máte v mobilu, ale to, co je uvnitř. A pak, co s tím můžete dělat vy.

Rovnou vám dám slib. Na konci hodiny budete vědět, jak si za zhruba pět set korun měsíčně pořídit seniorního softwarového inženýra, který navíc přečetl celou Wikipedii. Je to přirovnání, ale za chvíli uvidíte, proč ho používám.

Ale začneme od začátku. Od mozku.

[▶]

### S2 · AI = Artificial Intelligence
Umělá inteligence není nová věc. Od kdy myslíte, že se jí vědci věnují? *(Nechat hádat.)*

[▶]

Od padesátých let.

[▶]

V roce 1950 napsal Alan Turing článek, který začíná otázkou: můžou stroje myslet? A v roce 1955 skupina vědců poprvé použila pojem „artificial intelligence“. Mysleli si, že za jedno léto vyřeší velkou část problému. Trvalo to sedmdesát let a hotovo není dodnes. Mezi tím přišly takzvané AI zimy: lidé byli zklamaní, peníze na výzkum došly a o umělé inteligenci se léta skoro nemluvilo. Neuronové sítě byly dlouho považované za slepou uličku. Pomohly jim až rychlejší počítače, víc dat a lepší způsoby, jak sítě učit.

Zvedněte ruku, kdo tento týden použil ChatGPT, Gemini nebo něco podobného.

*(Počkat.)*

Skoro všichni. A kdo to použil na úkol do školy? …To nemusíte hlásit.

[▶]

Tomu, co používáte, se odborně říká LLM. Víte někdo, co ta zkratka znamená? *(Nechat hádat.)*

[▶]

Large Language Model, velký jazykový model. A jeho skutečná superschopnost je jedna: rozumí jazyku. Rozumí tomu, co myslíte, i když to napíšete špatně, česky, anglicky, napůl. Všechno ostatní, co dnes uvidíte, jsme kolem téhle schopnosti postavili.

[▶]

### S3 · Lidský neuron
Vědci se od začátku snažili napodobit mozek. Tak se podívejme, jak funguje jeden neuron.

Dendrity, ty větvičky vlevo, sbírají signály od ostatních neuronů. Tělo buňky je sečte. Když je součet dost velký, neuron vystřelí a signál běží po axonu dál. Na konci jsou synapse, spojení s dalšími neurony. A každá synapse má nějakou sílu. Některá spojení jsou silná, jiná slabá.

Učení v mozku je hlavně tohle: synapse mění svou sílu. Když se něco opakovaně učíte, některá spojení zesílí. Kolik neuronů máte v hlavě? *(Nechat hádat.)*

[▶]

Asi 86 miliard. A kolik je mezi nimi spojení, synapsí? *(Nechat hádat.)*

[▶]

Zhruba 100 bilionů. To číslo si zapamatujte, ještě se k němu vrátíme.

[▶]

### S4 · Umělý neuron
A tady je počítačová kopie, z roku 1943. Místo elektrických signálů máme čísla. Každé číslo se vynásobí vahou. Váha je ta síla synapse. Všechno se sečte, a když je výsledek dost velký, výstup je jednička. Jinak nula.

Násobit, sčítat, rozhodnout. Nic víc. Žádné myšlení, jen aritmetika. V roce 1958 přišel Perceptron, první neuron, který se váhy dokázal sám naučit z příkladů. Tehdy o tom psaly noviny, že stroj se brzy naučí chodit, mluvit a mít vědomí. Trochu předběhly dobu.

[▶]

### S5 · Neuronová síť, deep learning
Když takových neuronů spojíte hodně do vrstev, máte neuronovou síť. Každá čára je jedna váha, jedno číslo. A ta žlutá vlna je signál, který prochází sítí zleva doprava.

„Deep learning“, hluboké učení, znamená jen jedno: hodně vrstev. Dlouho to nefungovalo, protože počítače byly slabé a dat bylo málo. Zlom přišel v roce 2012. Síť AlexNet rozeznávala obrázky, třeba kočku od psa, mnohem líp než všechno předtím. A trénovala se na dvou herních grafických kartách.

Takže vlastně vy, hráči, jste financovali vývoj AI. Grafické karty, které byly vyrobené pro hry, se ukázaly jako ideální na tohle počítání. Od té doby platí recept: víc vrstev, víc dat, víc grafických karet.

Jenže síť umí počítat jen s čísly. Tak jak z vaší zprávy v chatu uděláme čísla?

[▶]

---

## Blok 2 · Uvnitř modelu (cca 8 min)

*Slajdy 6–15: slajd jen ukazujte, mluvte příběh. Čísla na slajdech nečtěte.*

### S6 · Text → čísla
Model nečte písmena ani slova. Čte tokeny. Token je kousek textu. Často celé slovo, někdy jen jeho část, někdy mezera s písmenem. A každý kousek má své číslo.

Tohle je skutečný výstup tokenizéru, který používá ChatGPT. Nic z toho jsem si nevymyslel. Věta „How many r's are in strawberry?“ má osm tokenů. Model nedostane text. Dostane osm čísel. Slovo „token“ budete slyšet pořád, protože se v nich počítá i cena: platí se za každý token.

[▶]

### S7 · Proč je počítání písmen těžké
A teď ten slavný případ. V roce 2024 se celý internet smál, že se AI zeptali, kolik je ve slově „strawberry“ písmen „r“, a ona sebevědomě odpověděla: dvě. Jsou tři.

Proč? Protože model to slovo nevidí jako s-t-r-a-w-b-e-r-r-y. Vidí číslo 101 830. S mezerou před slovem je to jeden token. Bez mezery se stejné slovo rozpadne na tři: st, raw, berry. A z čísla pravopis přímo nevyčtete. Je to, jako kdybych se vás zeptal, kolik písmen „r“ je ve slově, které vám pošlu jen jako číslo v tabulce.

Dnešní modely to už většinou zvládnou, protože si slovo samy rozepíšou nebo si spustí kód. Ale ten důvod si zapamatujte: tokeny jsou čísla.

[▶]

### S8 · Kolik je různých tokenů
Každý model má svůj slovník tokenů. Některé mají kolem padesáti tisíc kousků, jiné kolem dvou set tisíc. Neplést s velikostí samotného modelu, to je jiné číslo.

[▶]

A tady je zajímavost pro nás. Stejná otázka má v angličtině šest tokenů a v češtině devět. Tokenizéry vznikaly hlavně na angličtině, takže česká slova se rozsekají na víc kousků. Za tokeny se platí, takže čeština je dražší a model s ní má o trochu víc práce. I emoji jahody jsou dva tokeny, protože i emoji se rozřeže na kousky.

[▶]

### S9 · Token → vektor
Číslo tokenu je ale jen adresa. Něco jako číslo popisné. Model se s ním podívá do obrovské tabulky. Každý token v ní má svůj řádek, a ten řádek je vektor: seznam tisíců čísel. Ta čísla popisují, co token znamená.

[▶]

A k tomu, že slovo může být seznam čísel s významem, hodně přispěl jeden Čech.

[▶]

### S10 · Tomáš Mikolov
Tomáš Mikolov. Vystudoval v Brně na VUT. V roce 2010 tam postavil neuronovou síť, která předpovídá další slovo ve větě. To je přesně to, co dělá každý dnešní jazykový model. Takže kus základů ChatGPT vznikl v Brně.

Pak šel do Googlu a v roce 2013 ukázal, že slova zapsaná jako vektory mají v sobě význam.

[▶]

Můžete s nimi dokonce počítat. Vezmete vektor „král“, odečtete „muž“, přičtete „žena“… a co vyjde?

[▶]

Nejbližší slovo je „královna“. Tohle jsem si sám spočítal na skutečných datech. Nikdo modelu neřekl, co je král nebo hlavní město. Vyčetl si to sám z toho, jak se slova používají.

[▶]

### S11 · Počítání s významem
Tady je to vidět i na obrázku. Ty šipky mají stejný směr: od muže k ženě, od krále ke královně. A vpravo od země k hlavnímu městu: Francie k Paříži, Itálie k Římu, Německo k Berlínu. A když stejnou šipku přiložíte k Česku? *(Nechat hádat.)*

[▶]

Praha. Význam je v těch číslech schovaný jako směr.

[▶]

### S12 · Vrstva = tabulka vah
Takže text už máme převedený na seznamy čísel. Ty teď pošleme do sítě. Tady je ta malá síť z minula, jen zapsaná jinak. Všechny čáry, které vedou do neuronu A, jsou jeden sloupec čísel. Do neuronu B druhý sloupec. Jedna vrstva je jedna tabulka. Matematici tomu říkají matice. Z obrázku se stala tabulka.

[▶]

### S13 · Inference = násobení čísel
Když se modelu na něco zeptáte, říká se tomu inference. A ta je opravdu hlavně počítání. Vstup jsou čísla z předchozí vrstvy. Váhy jsou naučené a během odpovědi se nemění. Výsledek jde do další vrstvy.

[▶]

První výstup: dvakrát nula celá pět, plus jedna krát jedna, plus tři krát nula. Vyjde dva.

[▶]

Druhý výstup stejně, jen s druhým sloupcem. Vyjde čtyři a půl. Tahle dvě čísla jdou do další vrstvy a tam se to celé opakuje.

[▶]

Pořád stejný pohyb: řádek krát sloupec, a pak všechno sečíst. Víte, jak se tomu v matematice říká? *(Nechat hádat.)*

[▶]

Skalární součin. Pro každý sloupec jeden.

[▶]

Skutečné modely mají ještě pár kroků navíc, ale jádro je tohle. Žádná magie. Jen strašně moc násobení, na grafických kartách, které umí tisíce takových výpočtů najednou.

[▶]

### S14 · Měřítko
A teď jak moc. Plocha každého čtverce je počet vah. První malá síť na čtení číslic měla šedesát tisíc vah.

[▶]

GPT-3 v roce 2020 měl sto sedmdesát pět miliard.

[▶]

Největší otevřený model dneška, Kimi K3, má dva biliony osm set miliard vah.

Pamatujete na těch sto bilionů synapsí v mozku? Mozek má pořád asi třicet šestkrát víc. A pozor: větší neznamená automaticky chytřejší. Velikost modelů od OpenAI, Anthropicu nebo Googlu je mimochodem tajná.

[▶]

### S15 · Transformer
Zatím jsme sledovali jeden token, jak jde nahoru vrstvami. Jenže věta má tokenů hodně. Co je propojí?

V roce 2017 přišel v Googlu nápad, kterému se říká transformer. Používá ho skoro každý dnešní jazykový model. To T v GPT znamená právě transformer.

Klíčová věc je „attention“, pozornost. Každý token se dívá na ostatní tokeny ve větě.

[▶]

Příklad: „Pavel vyhrál závod. Petr mu pogratuloval.“ Komu pogratuloval? Pavlovi. Vy to víte okamžitě. Model to ví díky attention: slovo „mu“ se podívá zpátky a najde Pavla.

A ty věže? Výška je počet vrstev. Šířka je počet čísel ve vektoru jednoho tokenu. GPT-1 v roce 2018 měl 768 čísel, Kimi K3 má 7 168.

Tenhle blok, pozornost a tabulky, se pak opakuje. Kimi K3 ho má devadesát třikrát nad sebou.

[▶]

A každý token v konverzaci má vlastní takovou věž. Stojí vedle sebe. Attention je jediné místo, kde se věže dívají na sebe. Kolik věží se vejde vedle sebe, tomu se říká kontextové okno. Proto je i chat s AI jednou „plný“ a začne zapomínat začátek.

Dobře. Takže víme, jak model počítá. Ale odkud ty miliardy vah vůbec vzal?

[▶]

---

## Blok 3 · Učení (cca 2 min)

### S16 · Nakrmit ho vším
Z textů. Z obrovského množství textů. Wikipedie, Reddit, GitHub, knihy, velké části webu. Každý model se učí na trochu jiném výběru.

Model DeepSeek V4 se učil na 32 bilionech tokenů. To je asi čtyři a půl tisíce celých anglických Wikipedií.

Kdybyste to chtěli přečíst vy, osm hodin denně, každý den včetně víkendů, kolik let by vám to trvalo? *(Nechat hádat.)*

[▶]

Zhruba 550 tisíc let. Homo sapiens přitom existuje asi 300 tisíc let. Takže žádný člověk nikdy nepřečetl tolik, kolik přečetl tenhle model. Mimochodem, jestli se smí na textech z internetu trénovat bez souhlasu autorů, se dodnes řeší u soudů.

[▶]

### S17 · Učení = hádej, porovnej, uprav
A jak se z toho textu učí? Úloha je stejná jako u Mikolova v Brně: předpověz, co přijde dál. Další token.

Model dostane „Hlavní město Česka je…“ a tipne si.

[▶]

Paříž. Špatně. Porovná to se správnou odpovědí. Chybu pošle zpátky sítí a každou váhu trochu upraví. Tomu se říká backpropagation. Znovu.

[▶]

Ta oranžová vlna je ta úprava. Brno. Špatně. Znovu.

[▶]

Vltava. Špatně. Znovu.

[▶]

Praha. Správně. Ve skutečnosti to není jedna věta, ale miliardy různých vět, a každá trochu posune váhy.

Je to jako učení na test, kde si po každé otázce hned zkontrolujete odpověď. Jen se to opakuje bilionkrát. A všechny ty znalosti skončí ve vahách, v těch číslech. Proto říkám, že model přečetl celou Wikipedii.

[▶]

### S18 · Osmdesát let výzkumu
A tady je celá ta cesta na jednom slajdu. Od prvního umělého neuronu v roce 1943 po transformer v roce 2017. Osmdesát let. Většinu té doby to vypadalo, že to nikam nevede. A pak se to během pár let rozjelo.

[▶]

---

## Blok 4 · Od laboratoře k vám (cca 4 min)

### S19 · AI, kterou můžete používat
Teď se z laboratoře přesuneme do praxe. Tady je, jak se AI dostala k lidem. Každý tenhle krok používá stejný druh modelu, jen jinak zapojený.

[▶]

### S20 · GitHub Copilot, 2021
První věc, kterou masově používali programátoři, byl v roce 2021 GitHub Copilot. Je to vlastně našeptávač, jako když vám mobil nabízí další slovo. Píšete kód a šedě vám nabídne pokračování. Nejdřív název funkce, pak celý řádek, pak celý blok kódu. Zmáčknete Tab a je to tam.

Programátoři byli zaskočení, jak často to trefilo. Napíšete jen název funkce, třeba „počet dní do Vánoc“, a Copilot sám doplní, jak to spočítat. Nepochopil zadání v lidském smyslu. Jen viděl na GitHubu milionkrát podobný kód a ví, co obvykle následuje. Ale pořád je to jen „předpověz další tokeny“. Nic víc.

[▶]

### S21 · ChatGPT
A pak 30. listopadu 2022 přišel ChatGPT. Skoro přesně před čtyřmi lety. Včera měl narozeniny.

[▶] [▶]

Kolik lidí ho podle vás zkusilo za prvních pět dní? *(Nechat hádat.)*

[▶]

Milion. Model nebyl úplně nový. Nová byla forma: chat. Zeptáte se, dostanete odpověď, a můžete se doptat. Školy tehdy řešily, jestli ho zakázat. Dneska ho používáte skoro všichni. Lidi s ním psali básně, slohovky, e-maily, recepty. A poprvé si běžný člověk mohl s počítačem normálně povídat.

[▶]

### S22 · Jeden token po druhém
Když čekáte a vypadá to, že ChatGPT přemýšlí, děje se tohle. Model vyrobí vždycky jen jeden token. Ten se přidá ke vstupu a celé to jde do modelu znovu. Další token. Znovu. Stovky, tisíce kol. Každé kolo je to násobení matic, které jsme viděli.

Váhy se při tom nemění. Mění se jen vstup: vaše zpráva a odpověď, kterou zatím napsal. Když ve vstupu není dnešní datum, model ho sám nezjistí. Proto ty první verze nevěděly, jaký je dnes den. Je to jako člověk, který spal od doby, kdy skončilo jeho učení, a teď odpovídá plynule, ale o dnešku neví nic. A když něco neví, umí plynule vymyslet nesmysl. Tomu se říká halucinace a dělají to i dnešní modely.

[▶]

### S23 · LLM + vyhledávání
Takže se k modelu přidal vyhledávač. V roce 2023 to udělal Bing, koncem roku 2024 ChatGPT pro všechny. Zeptáte se, kdo včera vyhrál zápas. Systém to vyhledá, model si přečte výsledky a odpoví i s odkazy.

Model se nic nového nenaučil. Jen dostal čerstvé informace do vstupu. Už to není jeden model, je to systém. A tohle byl obrovský skok. Najednou se dal použít na aktuální věci: zprávy, ceny, jízdní řády, otevírací doby. Najednou to nebyla jen chytrá encyklopedie z minulého roku. A pořád se může splést, takže zdroje kontrolujte.

Jenže vyhledávání je vlastně nástroj. Model si o něj řekl a někdo ho spustil. A tady začíná ta nejzajímavější část.

[▶]

---

## Blok 5 · Harness (cca 5 min)

### S24 · Kdo mačká tlačítka?
Model umí říct: „potřebuju vyhledat tohle“. Ale kdo to vyhledání opravdu udělá?

Grafická karta v datacentru jen spočítá odpověď modelu. Sama neotevře váš soubor, nespustí program, nespustí Photoshop a nepošle e-mail.

[▶]

A přitom chceme přesně tohle: pracovat se soubory, přeložit kód do programu, spustit ho, upravit fotku, poslat e-mail.

[▶]

To musí dělat obyčejný program. Na vašem počítači, nebo v cloudu. Ten program dává modelu nástroje: vyhledávač, kalkulačku, Excel, kalendář, e-mail. Jak se říká programu, který model s nástroji propojuje?

[▶]

### S25 · Harness?
Harness. Víte někdo, co to slovo znamená?

*(Nechat hádat, max. 20 sekund.)*

[▶]

### S26 · Harness = postroj
Postroj. Kůň má obrovskou sílu. Ale bez postroje jen běhá po louce. S postrojem, otěžemi a vozem z té síly máte užitečnou práci.

[▶]

A tady je kůň jazykový model. Obrovská síla, rozumí jazyku, zná skoro všechno. Harness je program kolem něj. Dává mu soubory, terminál, nástroje a web. A taky ho drží na uzdě: ptá se vás na povolení. A z toho je najednou inženýr. Teď se podíváme, jak to funguje uvnitř.

[▶]

### S27 · Model si může říct o nástroj
Tohle je skoro skutečný kód harnessu. Nemusíte rozumět Pythonu, sledujte vpravo, co se děje. Je to smyčka.

Pošlu modelu prosbu: „Přidej do mé hry skok.“

[▶]

Model odpoví a v odpovědi je speciální značka: „prosím, spusť nástroj, přečti soubor game.js“. Harness značku uvidí, soubor přečte a výsledek pošle modelu zpátky.

[▶]

Model chce soubor upravit. Harness ho upraví.

[▶]

Model chce spustit testy. Harness je spustí. Testy prošly.

[▶]

Model už žádný nástroj nechce a napíše: „Hotovo.“

Model sám nic nespouští. Jen si říká. Všechno dělá harness. A tahle smyčka může běžet desítky minut a udělat stovky kroků.

[▶]

Model, nástroje a tahle smyčka dohromady, tomu se říká agent. A malá ochutnávka na konec: nástrojem může být i jiný agent. Model si zavolá dalšího agenta a dá mu úkol, jako šéf kolegovi. Takhle se velká práce dělí mezi víc agentů najednou.

[▶]

### S28 · Harnessy pro programování
Tady jsou dnešní harnessy pro programování. Claude Code od Anthropicu, Codex od OpenAI, Antigravity od Googlu a GitHub Copilot, ten používám já každý den. Všechny umí číst a upravovat soubory, pracovat v terminálu, sestavit a otestovat program, hledat na webu, pamatovat si a pouštět další agenty. Oproti obyčejnému chatu vidí celý váš projekt a pracují samy desítky minut. Když se něco rozbije, přečtou si chybu a zkusí to opravit. A mají nastavitelná oprávnění: u mazání nebo odesílání si nastavte, ať se vás ptají.

[▶]

### S29 · Senior softwarový inženýr
Takže moje shrnutí AI v roce 2026: máte k dispozici seniorního softwarového inženýra…

[▶]

…který navíc přečetl celou Wikipedii. Nespí, nemá špatnou náladu a čeká, až mu řeknete, co má dělat. Jako každý kolega se ale může splést. Takže vaše nová dovednost je dvojí: jasně říct, co chcete, a zkontrolovat, co dostanete. Dobré zadání hodně pomáhá. Ale musíte taky poznat, jestli je výsledek správně. Úplně jako s lidmi.

[▶]

---

## Blok 6 · Co s tím (cca 4 min)

### S30 · Osobní software
Tohle jsem opravdu dělal. Na slajdu je moje zadání: najdi nejlepší kombinaci ze sedmi lodí, šesti přístavů a pěti letišť. Jeden dospělý, dvě děti, konec října, a loď musí mít aquapark.

Řekl jsem to AI normálně, jako cestovní kanceláři. Ona hledala plavby a letenky, porovnala ceny, naplánovala každé město a spojila letadlo, loď a městskou dopravu do jednoho plánu. Nakonec mi postavila mobilní aplikaci, kde je u každého přístavu, jak se dostat do centra.

A nebylo to napoprvé. Několikrát jsem musel říct: „Ne, tahle loď v říjnu vůbec nepluje.“ Upřesnil jsem zadání a jelo se dál. Vy řídíte, AI maká.

Tomu říkám osobní software. Program pro jednoho člověka, na jeden týden. Dřív by vám ho nikdo nenapsal, bylo by to moc drahé. Teď si ho postavíte za večer.

Ale nejvíc mě baví jiná věc.

[▶]

### S31 · Svět dospělých
Vítejte ve světě dospělých. Je plný nudné práce. Formuláře. E-maily. Prezentace. Byrokracie. Plánování. Reporty.

[▶]

Skoro všechno z toho se dá automatizovat.

[▶]

Svět potřebuje software a automatizaci.

[▶]

Jen to nevěděl, nebo to bylo moc drahé. Vezměte si firmy tady kolem, i ty velké továrny v okolí. Plánování směn, objednávky materiálu, papírování, koordinace, komunikace s lidmi, pohovory. Firma si dřív nemohla dovolit zaplatit programátora, aby jí napsal software na míru. Teď ho můžete postavit vy.

Příklad. Vedoucí ve výrobě každý týden ručně přepisuje směny z papíru do tabulky a pak to posílá e-mailem. Dvě hodiny týdně. Za rok sto hodin. S AI mu postavíte jednoduchou aplikaci za odpoledne. Nebo personalistka, která po každém pohovoru píše zápis. Nebo malá firma, která odpovídá pořád na stejné e-maily.

Vy přijdete do práce s čerstvýma očima. Uvidíte, jak otravná ta práce je, a můžete přijít s tím, že to jde jinak. To je vaše výhoda.

[▶]

### S32 · Co si nechat a co svěřit AI
*(Ukázat na citát a nechat dočíst.)* „Člověka AI nenahradíš.“ Staré kanibalské rčení. *(Pauza na smích.)*

Ale vážně. Musíte se rozhodnout, kterou část inteligence si necháte. Váš vkus. Váš úsudek. Řeč těla: jak lidé mluví, nejen co říkají. A důvěru.

[▶]

Zbytek může připravit AI a vy to zkontrolujete. Představte si pohovor. Vy sledujete člověka, jeho reakce, jestli mu věříte. AI z povolené nahrávky připraví návrh zápisu. Vy si ho přečtete a opravíte, co nesedí. Hodnocení člověka a rozhodnutí zůstává na vás.

A jak kontrolovat? U programu: vyzkoušejte ho sami, zkuste i hloupé vstupy. U textu: projděte čísla, jména a data a porovnejte s originálem.

Tři pravidla. Nahrávat jen se souhlasem. Citlivé informace nedávat ven. A důležité kroky schvalovat sami.

[▶]

---

## Blok 7 · Závěr (cca 3 min + 5 min otázky)

### S33 · Vánoční přání
A teď vánoční přání. Až se vás doma zeptají, co chcete k Vánocům, řekněte: předplatné harnessu. Začněte GitHub Copilotem: pro ověřené studenty je zdarma. Claude Pro nebo ChatGPT Plus stojí dvacet dolarů měsíčně, tedy zhruba pět set korun. To je ten seniorní inženýr, kterého jsem slíbil na začátku. Pozor na věk: Claude je až od osmnácti, ChatGPT do osmnácti jen se souhlasem rodičů. Takže je to dárek, o kterém rodiče musí vědět.

A co s tím první měsíc? Vyberte si jednu otravnou věc doma. Rodinný kalendář. Seznam nákupů. Rozpočet na dovolenou. Fotky z mobilu, které nikdo neroztřídil. Řekněte AI, co chcete, a nechte ji to postavit. Nevadí, když to napoprvé nebude dokonalé.

[▶]

### S34 · Vlastní hra
A pak si postavte něco svého. Snili jste někdy o vlastní hře? Tak do toho.

Letos v listopadu vyšlo GTA 6. Vývoj trval třináct let a potřebujete PlayStation 5 nebo Xbox. Vy si můžete dneska večer udělat hru, která běží v prohlížeči i na starém notebooku, na mapě vašeho města nebo vaší školy. Jen kraďte nápady, ne auta.

Jak to vypadá? Napíšete: „Chci hru, kde jezdím autem po mapě našeho města a sbírám body.“ Za pár minut si ji zahrajete. Pak řeknete: „Přidej policii. Přidej počasí. Ať je to rychlejší.“ A ono to dělá. Modely jsou v tomhle opravdu dobré: drží se vašich nápadů.

Nebo si postavte plánovač pro rodinu, pomozte rodinné firmě, nebo si udělejte doučovatele na zkoušky, který vás vyzkouší z vašich vlastních poznámek.

A i kdybyste nechtěli dělat nic s počítači: tahle dovednost se hodí v každé práci. Není to vyhozený čas. Ten, kdo to umí ovládat, má náskok.

[▶]

### S35 · Otázky
Máte otázky?

*(5 minut.)*

[▶]

### S36 · Váš seniorní inženýr čeká
Takže na závěr znovu: váš seniorní inženýr čeká. Stačí mu říct, co má dělat. Děkuju.
