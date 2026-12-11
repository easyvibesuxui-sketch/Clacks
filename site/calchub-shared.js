// CalcHub Shared JS — translations, state, utilities, setLang
const T={
en:{langName:"English",flag:"🇺🇸",navFin:"Finance",navHlt:"Health",navMth:"Math",navAll:"All Tools",heroBadge:"Free · Private · No Signup",heroTitle:"Smart Financial Calculators",heroSub1:"for Everyone",heroDesc:"Free, fast, and private. All calculations happen in your browser.",heroCta:"Explore Tools",statTools:"Free Tools",statLangs:"Languages",statPrivate:"Private",secFinance:"Finance Calculators",secHealth:"Health Calculators",toolMortgage:"Mortgage Calculator",descMortgage:"Monthly payments, total interest, amortization.",toolCreditcard:"Credit Card Payoff",descCreditcard:"Debt-free date and total interest paid.",toolLoan:"Loan Calculator",descLoan:"Personal, auto & student loan payments.",toolCompound:"Compound Interest",descCompound:"Watch your investments grow over time.",toolRetirement:"Retirement Calculator",descRetirement:"Plan your 401k, IRA and savings goals.",toolTax:"Tax Calculator",descTax:"Estimate income tax and paycheck.",toolSalary:"Salary Calculator",descSalary:"Hourly to annual, gross to net.",toolPercent:"Percentage Calculator",descPercent:"Discount, tip, increase and tax.",toolBmi:"BMI / TDEE Calculator",descBmi:"Body mass index and daily calorie needs.",mLoanAmt:"Loan Amount",mRate:"Annual Interest Rate (%)",mTerm:"Loan Term (Years)",mDown:"Down Payment",mMonthly:"Monthly Payment",mTotalInt:"Total Interest",mTotalCost:"Total Cost",mResTitle:"Your Results",uMetric:"Metric (cm/kg)",uImperial:"Imperial (ft/lbs)",bmiHeight:"Height (cm)",bmiWeight:"Weight (kg)",bmiAge:"Age",bmiGender:"Gender",gMale:"Male",gFemale:"Female",bmiYour:"Your BMI",bmiCat:"Category",bmiTDEE:"Daily Calories (TDEE)",bmiU:"Underweight",bmiN:"Normal weight",bmiO:"Overweight",bmiX:"Obese",ccBalance:"Current Balance",ccApr:"Annual Interest Rate (APR %)",ccPayment:"Monthly Payment",ccMonths:"Months to Pay Off",ccTotalInt:"Total Interest Paid",ccTotalPaid:"Total Paid",ccDate:"Payoff Date",btnCalc:"Calculate",resEmpty:"Enter values and click Calculate",footerPrivacy:"All calculations are performed locally in your browser. We never store your data.",footerCopy:"© 2026 myclacks. Free to use.",currency:"USD",currSym:"$",locale:"en-US",unitSystem:"imperial",mortDefault:{amount:300000,rate:7.5,term:30,down:60000},ccDefault:{balance:5000,apr:24.99,monthly:200}},
"en-CA":{langName:"English (CA)",flag:"🇨🇦",navFin:"Finance",navHlt:"Health",navMth:"Math",navAll:"All Tools",heroBadge:"Free · Private · No Signup",heroTitle:"Smart Financial Calculators",heroSub1:"for Everyone",heroDesc:"Free, fast, and private. All calculations happen in your browser.",heroCta:"Explore Tools",statTools:"Free Tools",statLangs:"Languages",statPrivate:"Private",secFinance:"Finance Calculators",secHealth:"Health Calculators",toolMortgage:"Mortgage Calculator",descMortgage:"Monthly payments, total interest, amortization.",toolCreditcard:"Credit Card Payoff",descCreditcard:"Debt-free date and total interest paid.",toolLoan:"Loan Calculator",descLoan:"Personal, auto & student loan payments.",toolCompound:"Compound Interest",descCompound:"Watch your investments grow over time.",toolRetirement:"RRSP / Retirement Calculator",descRetirement:"Plan your RRSP, TFSA and savings goals.",toolTax:"Tax Calculator",descTax:"Estimate income tax and take-home pay.",toolSalary:"Salary Calculator",descSalary:"Hourly to annual, gross to net.",toolPercent:"Percentage Calculator",descPercent:"Discount, tip, increase and tax.",toolBmi:"BMI / TDEE Calculator",descBmi:"Body mass index and daily calorie needs.",mLoanAmt:"Loan Amount",mRate:"Annual Interest Rate (%)",mTerm:"Loan Term (Years)",mDown:"Down Payment",mMonthly:"Monthly Payment",mTotalInt:"Total Interest",mTotalCost:"Total Cost",mResTitle:"Your Results",uMetric:"Metric (cm/kg)",uImperial:"Imperial (ft/lbs)",bmiHeight:"Height (cm)",bmiWeight:"Weight (kg)",bmiAge:"Age",bmiGender:"Gender",gMale:"Male",gFemale:"Female",bmiYour:"Your BMI",bmiCat:"Category",bmiTDEE:"Daily Calories (TDEE)",bmiU:"Underweight",bmiN:"Normal weight",bmiO:"Overweight",bmiX:"Obese",ccBalance:"Current Balance",ccApr:"Annual Interest Rate (APR %)",ccPayment:"Monthly Payment",ccMonths:"Months to Pay Off",ccTotalInt:"Total Interest Paid",ccTotalPaid:"Total Paid",ccDate:"Payoff Date",btnCalc:"Calculate",resEmpty:"Enter values and click Calculate",footerPrivacy:"All calculations are performed locally in your browser. We never store your data.",footerCopy:"© 2026 myclacks. Free to use.",currency:"CAD",currSym:"$",locale:"en-CA",unitSystem:"metric",mortDefault:{amount:700000,rate:5.5,term:25,down:140000},ccDefault:{balance:5000,apr:19.99,monthly:200}},
"en-GB":{langName:"English (UK)",flag:"🇬🇧",navFin:"Finance",navHlt:"Health",navMth:"Math",navAll:"All Tools",heroBadge:"Free · Private · No Signup",heroTitle:"Smart Financial Calculators",heroSub1:"for Everyone",heroDesc:"Free, fast, and private. All calculations happen in your browser.",heroCta:"Explore Tools",statTools:"Free Tools",statLangs:"Languages",statPrivate:"Private",secFinance:"Finance Calculators",secHealth:"Health Calculators",toolMortgage:"Mortgage Calculator",descMortgage:"Monthly payments, total interest, amortization.",toolCreditcard:"Credit Card Payoff",descCreditcard:"Debt-free date and total interest paid.",toolLoan:"Loan Calculator",descLoan:"Personal, auto & student loan payments.",toolCompound:"Compound Interest",descCompound:"Watch your investments grow over time.",toolRetirement:"Pension Calculator",descRetirement:"Plan your pension and ISA savings.",toolTax:"Tax Calculator",descTax:"Estimate income tax and take-home pay.",toolSalary:"Salary Calculator",descSalary:"Hourly to annual, gross to net.",toolPercent:"Percentage Calculator",descPercent:"Discount, tip, increase and tax.",toolBmi:"BMI / TDEE Calculator",descBmi:"Body mass index and daily calorie needs.",mLoanAmt:"Loan Amount",mRate:"Annual Interest Rate (%)",mTerm:"Loan Term (Years)",mDown:"Deposit",mMonthly:"Monthly Payment",mTotalInt:"Total Interest",mTotalCost:"Total Cost",mResTitle:"Your Results",uMetric:"Metric (cm/kg)",uImperial:"Imperial (ft/lbs)",bmiHeight:"Height (cm)",bmiWeight:"Weight (kg)",bmiAge:"Age",bmiGender:"Gender",gMale:"Male",gFemale:"Female",bmiYour:"Your BMI",bmiCat:"Category",bmiTDEE:"Daily Calories (TDEE)",bmiU:"Underweight",bmiN:"Normal weight",bmiO:"Overweight",bmiX:"Obese",ccBalance:"Current Balance",ccApr:"Annual Interest Rate (APR %)",ccPayment:"Monthly Payment",ccMonths:"Months to Pay Off",ccTotalInt:"Total Interest Paid",ccTotalPaid:"Total Paid",ccDate:"Payoff Date",btnCalc:"Calculate",resEmpty:"Enter values and click Calculate",footerPrivacy:"All calculations are performed locally in your browser. We never store your data.",footerCopy:"© 2026 myclacks. Free to use.",currency:"GBP",currSym:"£",locale:"en-GB",unitSystem:"metric",mortDefault:{amount:280000,rate:5.2,term:25,down:70000},ccDefault:{balance:3000,apr:22.9,monthly:150}},
fr:{langName:"Français",flag:"🇫🇷",navFin:"Finances",navHlt:"Santé",navMth:"Mathématiques",navAll:"Tous les outils",heroBadge:"Gratuit · Privé · Sans inscription",heroTitle:"Calculatrices financières intelligentes",heroSub1:"pour tous",heroDesc:"Gratuit, rapide et privé. Tous les calculs s'effectuent dans votre navigateur.",heroCta:"Explorer les outils",statTools:"Outils gratuits",statLangs:"Langues",statPrivate:"Privé",secFinance:"Calculatrices financières",secHealth:"Calculatrices santé",toolMortgage:"Calculatrice hypothécaire",descMortgage:"Mensualités, intérêts totaux, amortissement.",toolCreditcard:"Remboursement carte de crédit",descCreditcard:"Date de remboursement et intérêts totaux.",toolLoan:"Calculatrice de prêt",descLoan:"Prêt personnel, auto et étudiant.",toolCompound:"Intérêts composés",descCompound:"Observez la croissance de vos investissements.",toolRetirement:"Calculatrice retraite",descRetirement:"Planifiez votre retraite et épargne.",toolTax:"Calculatrice d'impôts",descTax:"Estimez vos impôts et salaire net.",toolSalary:"Calculatrice de salaire",descSalary:"Horaire en annuel, brut en net.",toolPercent:"Calculatrice de pourcentage",descPercent:"Réduction, pourboire, augmentation.",toolBmi:"Calculatrice IMC / TDEE",descBmi:"Indice de masse corporelle et besoins caloriques.",mLoanAmt:"Montant du prêt",mRate:"Taux d'intérêt annuel (%)",mTerm:"Durée (années)",mDown:"Apport initial",mMonthly:"Mensualité",mTotalInt:"Intérêts totaux",mTotalCost:"Coût total",mResTitle:"Vos résultats",uMetric:"Métrique (cm/kg)",uImperial:"Impérial (pi/lbs)",bmiHeight:"Taille (cm)",bmiWeight:"Poids (kg)",bmiAge:"Âge",bmiGender:"Sexe",gMale:"Homme",gFemale:"Femme",bmiYour:"Votre IMC",bmiCat:"Catégorie",bmiTDEE:"Calories quotidiennes (TDEE)",bmiU:"Insuffisance pondérale",bmiN:"Poids normal",bmiO:"Surpoids",bmiX:"Obésité",ccBalance:"Solde actuel",ccApr:"Taux annuel (APR %)",ccPayment:"Paiement mensuel",ccMonths:"Mois pour rembourser",ccTotalInt:"Intérêts totaux",ccTotalPaid:"Total payé",ccDate:"Date de remboursement",btnCalc:"Calculer",resEmpty:"Entrez des valeurs et cliquez sur Calculer",footerPrivacy:"Tous les calculs sont effectués localement dans votre navigateur. Nous ne stockons jamais vos données.",footerCopy:"© 2026 myclacks. Gratuit.",currency:"EUR",currSym:"€",locale:"fr-FR",unitSystem:"metric",mortDefault:{amount:250000,rate:4.2,term:20,down:50000},ccDefault:{balance:3000,apr:19.99,monthly:150}},
de:{langName:"Deutsch",flag:"🇩🇪",navFin:"Finanzen",navHlt:"Gesundheit",navMth:"Mathematik",navAll:"Alle Tools",heroBadge:"Kostenlos · Privat · Kein Konto",heroTitle:"Smarte Finanzrechner",heroSub1:"für alle",heroDesc:"Kostenlos, schnell und datenschutzkonform. Alle Berechnungen finden in Ihrem Browser statt.",heroCta:"Tools erkunden",statTools:"Kostenlose Tools",statLangs:"Sprachen",statPrivate:"Datenschutz",secFinance:"Finanzrechner",secHealth:"Gesundheitsrechner",toolMortgage:"Hypothekenrechner",descMortgage:"Monatliche Raten, Gesamtzinsen, Tilgungsplan.",toolCreditcard:"Kreditkarten-Tilgung",descCreditcard:"Schuldenfreies Datum und Gesamtzinsen.",toolLoan:"Kreditrechner",descLoan:"Privat-, Auto- und Studiendarlehen.",toolCompound:"Zinseszinsrechner",descCompound:"Beobachten Sie das Wachstum Ihrer Investitionen.",toolRetirement:"Rentenrechner",descRetirement:"Planen Sie Ihre Rente und Ersparnisse.",toolTax:"Steuerrechner",descTax:"Einkommensteuer und Nettogehalt schätzen.",toolSalary:"Gehaltsrechner",descSalary:"Stundenlohn in Jahresgehalt, brutto zu netto.",toolPercent:"Prozentrechner",descPercent:"Rabatt, Trinkgeld, Erhöhung und Steuer.",toolBmi:"BMI / TDEE Rechner",descBmi:"Körpermassindex und täglicher Kalorienbedarf.",mLoanAmt:"Darlehensbetrag",mRate:"Jahreszinssatz (%)",mTerm:"Laufzeit (Jahre)",mDown:"Anzahlung",mMonthly:"Monatliche Rate",mTotalInt:"Gesamtzinsen",mTotalCost:"Gesamtkosten",mResTitle:"Ihre Ergebnisse",uMetric:"Metrisch (cm/kg)",uImperial:"Imperial (Fuß/Pfund)",bmiHeight:"Größe (cm)",bmiWeight:"Gewicht (kg)",bmiAge:"Alter",bmiGender:"Geschlecht",gMale:"Männlich",gFemale:"Weiblich",bmiYour:"Ihr BMI",bmiCat:"Kategorie",bmiTDEE:"Tägliche Kalorien (TDEE)",bmiU:"Untergewicht",bmiN:"Normalgewicht",bmiO:"Übergewicht",bmiX:"Adipositas",ccBalance:"Aktueller Saldo",ccApr:"Jahreszinssatz (%)",ccPayment:"Monatliche Zahlung",ccMonths:"Monate bis zur Tilgung",ccTotalInt:"Gezahlte Gesamtzinsen",ccTotalPaid:"Gesamtbetrag",ccDate:"Tilgungsdatum",btnCalc:"Berechnen",resEmpty:"Werte eingeben und auf Berechnen klicken",footerPrivacy:"Alle Berechnungen erfolgen lokal in Ihrem Browser. Wir speichern niemals Ihre Daten.",footerCopy:"© 2026 myclacks. Kostenlos nutzbar.",currency:"EUR",currSym:"€",locale:"de-DE",unitSystem:"metric",mortDefault:{amount:280000,rate:4.0,term:20,down:56000},ccDefault:{balance:3000,apr:18.0,monthly:150}},
es:{langName:"Español",flag:"🇪🇸",navFin:"Finanzas",navHlt:"Salud",navMth:"Matemáticas",navAll:"Todas las herramientas",heroBadge:"Gratis · Privado · Sin registro",heroTitle:"Calculadoras financieras inteligentes",heroSub1:"para todos",heroDesc:"Gratis, rápido y privado. Todos los cálculos se realizan en tu navegador.",heroCta:"Explorar herramientas",statTools:"Herramientas gratis",statLangs:"Idiomas",statPrivate:"Privado",secFinance:"Calculadoras financieras",secHealth:"Calculadoras de salud",toolMortgage:"Calculadora hipotecaria",descMortgage:"Pagos mensuales, intereses y amortización.",toolCreditcard:"Pago de tarjeta de crédito",descCreditcard:"Fecha libre de deuda e intereses totales.",toolLoan:"Calculadora de préstamos",descLoan:"Préstamos personal, auto y estudiantil.",toolCompound:"Interés compuesto",descCompound:"Vea crecer sus inversiones con el tiempo.",toolRetirement:"Calculadora de jubilación",descRetirement:"Planifique su jubilación y ahorros.",toolTax:"Calculadora de impuestos",descTax:"Estime sus impuestos y sueldo neto.",toolSalary:"Calculadora de salario",descSalary:"Por hora a anual, bruto a neto.",toolPercent:"Calculadora de porcentaje",descPercent:"Descuento, propina, aumento e impuesto.",toolBmi:"Calculadora de IMC / TDEE",descBmi:"Índice de masa corporal y calorías diarias.",mLoanAmt:"Importe del préstamo",mRate:"Tasa de interés anual (%)",mTerm:"Plazo (años)",mDown:"Entrada inicial",mMonthly:"Pago mensual",mTotalInt:"Intereses totales",mTotalCost:"Coste total",mResTitle:"Sus resultados",uMetric:"Métrico (cm/kg)",uImperial:"Imperial (pies/libras)",bmiHeight:"Altura (cm)",bmiWeight:"Peso (kg)",bmiAge:"Edad",bmiGender:"Género",gMale:"Masculino",gFemale:"Femenino",bmiYour:"Su IMC",bmiCat:"Categoría",bmiTDEE:"Calorías diarias (TDEE)",bmiU:"Bajo peso",bmiN:"Peso normal",bmiO:"Sobrepeso",bmiX:"Obesidad",ccBalance:"Saldo actual",ccApr:"Tasa de interés anual (%)",ccPayment:"Pago mensual",ccMonths:"Meses para liquidar",ccTotalInt:"Intereses totales",ccTotalPaid:"Total pagado",ccDate:"Fecha de pago",btnCalc:"Calcular",resEmpty:"Ingrese valores y haga clic en Calcular",footerPrivacy:"Todos los cálculos se realizan localmente en tu navegador. Nunca almacenamos tus datos.",footerCopy:"© 2026 myclacks. Uso gratuito.",currency:"EUR",currSym:"€",locale:"es-ES",unitSystem:"metric",mortDefault:{amount:180000,rate:3.8,term:25,down:36000},ccDefault:{balance:3000,apr:20.0,monthly:150}},
it:{langName:"Italiano",flag:"🇮🇹",navFin:"Finanza",navHlt:"Salute",navMth:"Matematica",navAll:"Tutti gli strumenti",heroBadge:"Gratis · Privato · Senza registrazione",heroTitle:"Calcolatori finanziari intelligenti",heroSub1:"per tutti",heroDesc:"Gratis, veloce e privato. Tutti i calcoli avvengono nel tuo browser.",heroCta:"Esplora gli strumenti",statTools:"Strumenti gratuiti",statLangs:"Lingue",statPrivate:"Privato",secFinance:"Calcolatori finanziari",secHealth:"Calcolatori salute",toolMortgage:"Calcolatore mutuo",descMortgage:"Rate mensili, interessi totali, ammortamento.",toolCreditcard:"Rimborso carta di credito",descCreditcard:"Data di estinzione e interessi totali.",toolLoan:"Calcolatore prestiti",descLoan:"Prestiti personali, auto e studenti.",toolCompound:"Interesse composto",descCompound:"Guarda crescere i tuoi investimenti.",toolRetirement:"Calcolatore pensione",descRetirement:"Pianifica la tua pensione e risparmi.",toolTax:"Calcolatore tasse",descTax:"Stima le imposte e la busta paga.",toolSalary:"Calcolatore stipendio",descSalary:"Orario in annuale, lordo in netto.",toolPercent:"Calcolatore percentuale",descPercent:"Sconto, mancia, aumento e imposta.",toolBmi:"Calcolatore BMI / TDEE",descBmi:"Indice di massa corporea e fabbisogno calorico.",mLoanAmt:"Importo del prestito",mRate:"Tasso di interesse annuo (%)",mTerm:"Durata (anni)",mDown:"Acconto",mMonthly:"Rata mensile",mTotalInt:"Interessi totali",mTotalCost:"Costo totale",mResTitle:"I tuoi risultati",uMetric:"Metrico (cm/kg)",uImperial:"Imperiale (piedi/libbre)",bmiHeight:"Altezza (cm)",bmiWeight:"Peso (kg)",bmiAge:"Età",bmiGender:"Sesso",gMale:"Maschio",gFemale:"Femmina",bmiYour:"Il tuo BMI",bmiCat:"Categoria",bmiTDEE:"Calorie giornaliere (TDEE)",bmiU:"Sottopeso",bmiN:"Normopeso",bmiO:"Sovrappeso",bmiX:"Obesità",ccBalance:"Saldo attuale",ccApr:"Tasso annuo (%)",ccPayment:"Pagamento mensile",ccMonths:"Mesi per estinguere",ccTotalInt:"Interessi totali",ccTotalPaid:"Totale pagato",ccDate:"Data estinzione",btnCalc:"Calcola",resEmpty:"Inserisci i valori e clicca Calcola",footerPrivacy:"Tutti i calcoli vengono eseguiti localmente nel tuo browser. Non memorizziamo mai i tuoi dati.",footerCopy:"© 2026 myclacks. Uso gratuito.",currency:"EUR",currSym:"€",locale:"it-IT",unitSystem:"metric",mortDefault:{amount:200000,rate:4.5,term:20,down:40000},ccDefault:{balance:3000,apr:18.0,monthly:150}},
nl:{langName:"Nederlands",flag:"🇳🇱",navFin:"Financiën",navHlt:"Gezondheid",navMth:"Wiskunde",navAll:"Alle tools",heroBadge:"Gratis · Privé · Geen account",heroTitle:"Slimme financiële calculators",heroSub1:"voor iedereen",heroDesc:"Gratis, snel en privé. Alle berekeningen vinden plaats in uw browser.",heroCta:"Ontdek tools",statTools:"Gratis tools",statLangs:"Talen",statPrivate:"Privé",secFinance:"Financiële calculators",secHealth:"Gezondheids-calculators",toolMortgage:"Hypotheekcalculator",descMortgage:"Maandlasten, rente en aflossingsplan.",toolCreditcard:"Creditcard aflossing",descCreditcard:"Schuldenvrije datum en totale rente.",toolLoan:"Leningcalculator",descLoan:"Persoonlijke lening, auto en studieschuld.",toolCompound:"Samengestelde rente",descCompound:"Zie uw investeringen groeien.",toolRetirement:"Pensioencalculator",descRetirement:"Plan uw pensioen en spaardoelen.",toolTax:"Belastingcalculator",descTax:"Schat uw inkomstenbelasting en nettoloon.",toolSalary:"Salariscalculator",descSalary:"Uurloon naar jaarsalaris, bruto naar netto.",toolPercent:"Procentcalculator",descPercent:"Korting, fooi, verhoging en belasting.",toolBmi:"BMI / TDEE calculator",descBmi:"Lichaamsgewichtindex en dagelijkse caloriebehoefte.",mLoanAmt:"Leningbedrag",mRate:"Jaarlijkse rente (%)",mTerm:"Looptijd (jaar)",mDown:"Aanbetaling",mMonthly:"Maandelijkse betaling",mTotalInt:"Totale rente",mTotalCost:"Totale kosten",mResTitle:"Uw resultaten",uMetric:"Metrisch (cm/kg)",uImperial:"Imperiaal (voet/lbs)",bmiHeight:"Lengte (cm)",bmiWeight:"Gewicht (kg)",bmiAge:"Leeftijd",bmiGender:"Geslacht",gMale:"Man",gFemale:"Vrouw",bmiYour:"Uw BMI",bmiCat:"Categorie",bmiTDEE:"Dagelijkse calorieën (TDEE)",bmiU:"Ondergewicht",bmiN:"Normaal gewicht",bmiO:"Overgewicht",bmiX:"Obesitas",ccBalance:"Huidig saldo",ccApr:"Jaarlijkse rente (%)",ccPayment:"Maandelijkse betaling",ccMonths:"Maanden tot aflossing",ccTotalInt:"Totale rente betaald",ccTotalPaid:"Totaal betaald",ccDate:"Aflossingsdatum",btnCalc:"Berekenen",resEmpty:"Voer waarden in en klik op Berekenen",footerPrivacy:"Alle berekeningen vinden lokaal in uw browser plaats. Wij slaan nooit uw gegevens op.",footerCopy:"© 2026 myclacks. Gratis te gebruiken.",currency:"EUR",currSym:"€",locale:"nl-NL",unitSystem:"metric",mortDefault:{amount:280000,rate:4.1,term:30,down:56000},ccDefault:{balance:3000,apr:15.0,monthly:150}},
pl:{langName:"Polski",flag:"🇵🇱",navFin:"Finanse",navHlt:"Zdrowie",navMth:"Matematyka",navAll:"Wszystkie narzędzia",heroBadge:"Bezpłatne · Prywatne · Bez rejestracji",heroTitle:"Inteligentne kalkulatory finansowe",heroSub1:"dla każdego",heroDesc:"Bezpłatne, szybkie i prywatne. Wszystkie obliczenia odbywają się w Twojej przeglądarce.",heroCta:"Przeglądaj narzędzia",statTools:"Bezpłatne narzędzia",statLangs:"Języki",statPrivate:"Prywatność",secFinance:"Kalkulatory finansowe",secHealth:"Kalkulatory zdrowia",toolMortgage:"Kalkulator kredytu hipotecznego",descMortgage:"Miesięczne raty, odsetki i harmonogram.",toolCreditcard:"Spłata karty kredytowej",descCreditcard:"Data spłaty i łączne odsetki.",toolLoan:"Kalkulator pożyczki",descLoan:"Pożyczka osobista, auto i studencka.",toolCompound:"Procent składany",descCompound:"Obserwuj wzrost swoich inwestycji.",toolRetirement:"Kalkulator emerytalny",descRetirement:"Planuj emeryturę i oszczędności.",toolTax:"Kalkulator podatkowy",descTax:"Oblicz podatek dochodowy i wynagrodzenie netto.",toolSalary:"Kalkulator wynagrodzenia",descSalary:"Stawka godzinowa na roczną, brutto na netto.",toolPercent:"Kalkulator procentowy",descPercent:"Rabat, napiwek, wzrost i podatek.",toolBmi:"Kalkulator BMI / TDEE",descBmi:"Wskaźnik masy ciała i dzienne zapotrzebowanie.",mLoanAmt:"Kwota kredytu",mRate:"Roczna stopa procentowa (%)",mTerm:"Okres (lata)",mDown:"Wpłata własna",mMonthly:"Miesięczna rata",mTotalInt:"Łączne odsetki",mTotalCost:"Całkowity koszt",mResTitle:"Twoje wyniki",uMetric:"Metryczny (cm/kg)",uImperial:"Imperialny (stopa/funty)",bmiHeight:"Wzrost (cm)",bmiWeight:"Waga (kg)",bmiAge:"Wiek",bmiGender:"Płeć",gMale:"Mężczyzna",gFemale:"Kobieta",bmiYour:"Twoje BMI",bmiCat:"Kategoria",bmiTDEE:"Dzienne kalorie (TDEE)",bmiU:"Niedowaga",bmiN:"Prawidłowa waga",bmiO:"Nadwaga",bmiX:"Otyłość",ccBalance:"Bieżące saldo",ccApr:"Roczna stopa procentowa (%)",ccPayment:"Miesięczna płatność",ccMonths:"Miesięcy do spłaty",ccTotalInt:"Łączne odsetki",ccTotalPaid:"Łączna kwota",ccDate:"Data spłaty",btnCalc:"Oblicz",resEmpty:"Wprowadź wartości i kliknij Oblicz",footerPrivacy:"Wszystkie obliczenia są wykonywane lokalnie w Twojej przeglądarce. Nigdy nie przechowujemy Twoich danych.",footerCopy:"© 2026 myclacks. Bezpłatne użytkowanie.",currency:"PLN",currSym:"zł",locale:"pl-PL",unitSystem:"metric",mortDefault:{amount:450000,rate:8.5,term:25,down:90000},ccDefault:{balance:5000,apr:20.0,monthly:250}},
cs:{langName:"Čeština",flag:"🇨🇿",navFin:"Finance",navHlt:"Zdraví",navMth:"Matematika",navAll:"Všechny nástroje",heroBadge:"Zdarma · Soukromé · Bez registrace",heroTitle:"Chytré finanční kalkulačky",heroSub1:"pro každého",heroDesc:"Zdarma, rychle a soukromě. Všechny výpočty probíhají ve vašem prohlížeči.",heroCta:"Prozkoumat nástroje",statTools:"Bezplatné nástroje",statLangs:"Jazyky",statPrivate:"Soukromé",secFinance:"Finanční kalkulačky",secHealth:"Zdravotní kalkulačky",toolMortgage:"Hypoteční kalkulačka",descMortgage:"Měsíční splátky, úroky a splátkový plán.",toolCreditcard:"Splácení kreditní karty",descCreditcard:"Datum splacení a celkové zaplacené úroky.",toolLoan:"Kalkulačka půjčky",descLoan:"Osobní, auto a studentský úvěr.",toolCompound:"Složený úrok",descCompound:"Sledujte růst svých investic.",toolRetirement:"Důchodová kalkulačka",descRetirement:"Plánujte důchod a úspory.",toolTax:"Daňová kalkulačka",descTax:"Odhadněte daně a čistou mzdu.",toolSalary:"Kalkulačka mzdy",descSalary:"Hodinová na roční, hrubá na čistou.",toolPercent:"Procentní kalkulačka",descPercent:"Sleva, spropitné, nárůst a daň.",toolBmi:"Kalkulačka BMI / TDEE",descBmi:"Index tělesné hmotnosti a denní potřeba kalorií.",mLoanAmt:"Výše úvěru",mRate:"Roční úroková sazba (%)",mTerm:"Splatnost (roky)",mDown:"Záloha",mMonthly:"Měsíční splátka",mTotalInt:"Celkové úroky",mTotalCost:"Celkové náklady",mResTitle:"Vaše výsledky",uMetric:"Metrický (cm/kg)",uImperial:"Imperiální (stopy/libry)",bmiHeight:"Výška (cm)",bmiWeight:"Váha (kg)",bmiAge:"Věk",bmiGender:"Pohlaví",gMale:"Muž",gFemale:"Žena",bmiYour:"Vaše BMI",bmiCat:"Kategorie",bmiTDEE:"Denní kalorie (TDEE)",bmiU:"Podváha",bmiN:"Normální váha",bmiO:"Nadváha",bmiX:"Obezita",ccBalance:"Aktuální zůstatek",ccApr:"Roční úroková sazba (%)",ccPayment:"Měsíční splátka",ccMonths:"Měsíce do splacení",ccTotalInt:"Celkové zaplacené úroky",ccTotalPaid:"Celková zaplacená částka",ccDate:"Datum splacení",btnCalc:"Vypočítat",resEmpty:"Zadejte hodnoty a klikněte na Vypočítat",footerPrivacy:"Všechny výpočty probíhají lokálně ve vašem prohlížeči. Vaše data nikdy neukládáme.",footerCopy:"© 2026 myclacks. Zdarma.",currency:"CZK",currSym:"Kč",locale:"cs-CZ",unitSystem:"metric",mortDefault:{amount:4500000,rate:6.0,term:25,down:900000},ccDefault:{balance:30000,apr:18.0,monthly:1500}},
ru:{langName:"Русский",flag:"🇷🇺",navFin:"Финансы",navHlt:"Здоровье",navMth:"Математика",navAll:"Все инструменты",heroBadge:"Бесплатно · Конфиденциально · Без регистрации",heroTitle:"Умные финансовые калькуляторы",heroSub1:"для всех",heroDesc:"Бесплатно, быстро и конфиденциально. Все вычисления выполняются в вашем браузере.",heroCta:"Открыть инструменты",statTools:"Бесплатные инструменты",statLangs:"Языки",statPrivate:"Конфиденциально",secFinance:"Финансовые калькуляторы",secHealth:"Медицинские калькуляторы",toolMortgage:"Ипотечный калькулятор",descMortgage:"Ежемесячные платежи, проценты и план погашения.",toolCreditcard:"Погашение кредитной карты",descCreditcard:"Дата погашения и общие проценты.",toolLoan:"Кредитный калькулятор",descLoan:"Потребительский, автокредит и студенческий.",toolCompound:"Сложные проценты",descCompound:"Наблюдайте за ростом своих инвестиций.",toolRetirement:"Пенсионный калькулятор",descRetirement:"Планируйте пенсию и накопления.",toolTax:"Налоговый калькулятор",descTax:"Оцените подоходный налог и зарплату.",toolSalary:"Калькулятор зарплаты",descSalary:"Почасовая в годовую, брутто в нетто.",toolPercent:"Процентный калькулятор",descPercent:"Скидка, чаевые, рост и налог.",toolBmi:"Калькулятор ИМТ / TDEE",descBmi:"Индекс массы тела и суточная потребность в калориях.",mLoanAmt:"Сумма кредита",mRate:"Годовая процентная ставка (%)",mTerm:"Срок (лет)",mDown:"Первоначальный взнос",mMonthly:"Ежемесячный платёж",mTotalInt:"Общие проценты",mTotalCost:"Общая стоимость",mResTitle:"Ваши результаты",uMetric:"Метрическая (см/кг)",uImperial:"Имперская (фут/фунты)",bmiHeight:"Рост (см)",bmiWeight:"Вес (кг)",bmiAge:"Возраст",bmiGender:"Пол",gMale:"Мужской",gFemale:"Женский",bmiYour:"Ваш ИМТ",bmiCat:"Категория",bmiTDEE:"Суточные калории (TDEE)",bmiU:"Недостаточный вес",bmiN:"Нормальный вес",bmiO:"Избыточный вес",bmiX:"Ожирение",ccBalance:"Текущий баланс",ccApr:"Годовая процентная ставка (%)",ccPayment:"Ежемесячный платёж",ccMonths:"Месяцев до погашения",ccTotalInt:"Всего уплачено процентов",ccTotalPaid:"Всего уплачено",ccDate:"Дата погашения",btnCalc:"Рассчитать",resEmpty:"Введите значения и нажмите Рассчитать",footerPrivacy:"Все вычисления выполняются локально в вашем браузере. Мы никогда не храним ваши данные.",footerCopy:"© 2026 myclacks. Бесплатное использование.",currency:"RUB",currSym:"₽",locale:"ru-RU",unitSystem:"metric",mortDefault:{amount:5000000,rate:16.0,term:20,down:1000000},ccDefault:{balance:50000,apr:28.0,monthly:3000}},
uk:{langName:"Українська",flag:"🇺🇦",navFin:"Фінанси",navHlt:"Здоров'я",navMth:"Математика",navAll:"Всі інструменти",heroBadge:"Безкоштовно · Конфіденційно · Без реєстрації",heroTitle:"Розумні фінансові калькулятори",heroSub1:"для кожного",heroDesc:"Безкоштовно, швидко та конфіденційно. Всі обчислення виконуються у вашому браузері.",heroCta:"Відкрити інструменти",statTools:"Безкоштовні інструменти",statLangs:"Мови",statPrivate:"Конфіденційно",secFinance:"Фінансові калькулятори",secHealth:"Медичні калькулятори",toolMortgage:"Іпотечний калькулятор",descMortgage:"Щомісячні платежі, відсотки та план погашення.",toolCreditcard:"Погашення кредитної картки",descCreditcard:"Дата погашення та загальні відсотки.",toolLoan:"Кредитний калькулятор",descLoan:"Споживчий, автокредит та студентський.",toolCompound:"Складні відсотки",descCompound:"Спостерігайте за зростанням своїх інвестицій.",toolRetirement:"Пенсійний калькулятор",descRetirement:"Плануйте пенсію та заощадження.",toolTax:"Податковий калькулятор",descTax:"Оцініть прибутковий податок та зарплату.",toolSalary:"Калькулятор зарплати",descSalary:"Погодинна в річну, брутто в нетто.",toolPercent:"Відсотковий калькулятор",descPercent:"Знижка, чайові, ріст та податок.",toolBmi:"Калькулятор ІМТ / TDEE",descBmi:"Індекс маси тіла та добова потреба в калоріях.",mLoanAmt:"Сума кредиту",mRate:"Річна відсоткова ставка (%)",mTerm:"Строк (років)",mDown:"Перший внесок",mMonthly:"Щомісячний платіж",mTotalInt:"Загальні відсотки",mTotalCost:"Загальна вартість",mResTitle:"Ваші результати",uMetric:"Метрична (см/кг)",uImperial:"Імперська (фут/фунти)",bmiHeight:"Зріст (см)",bmiWeight:"Вага (кг)",bmiAge:"Вік",bmiGender:"Стать",gMale:"Чоловіча",gFemale:"Жіноча",bmiYour:"Ваш ІМТ",bmiCat:"Категорія",bmiTDEE:"Добові калорії (TDEE)",bmiU:"Недостатня вага",bmiN:"Нормальна вага",bmiO:"Надмірна вага",bmiX:"Ожиріння",ccBalance:"Поточний баланс",ccApr:"Річна відсоткова ставка (%)",ccPayment:"Щомісячний платіж",ccMonths:"Місяців до погашення",ccTotalInt:"Всього сплачено відсотків",ccTotalPaid:"Всього сплачено",ccDate:"Дата погашення",btnCalc:"Розрахувати",resEmpty:"Введіть значення та натисніть Розрахувати",footerPrivacy:"Всі обчислення виконуються локально у вашому браузері. Ми ніколи не зберігаємо ваші дані.",footerCopy:"© 2026 myclacks. Безкоштовне використання.",currency:"UAH",currSym:"₴",locale:"uk-UA",unitSystem:"metric",mortDefault:{amount:3000000,rate:20.0,term:15,down:600000},ccDefault:{balance:30000,apr:34.0,monthly:2000}},
bg:{langName:"Български",flag:"🇧🇬",navFin:"Финанси",navHlt:"Здраве",navMth:"Математика",navAll:"Всички инструменти",heroBadge:"Безплатно · Поверително · Без регистрация",heroTitle:"Умни финансови калкулатори",heroSub1:"за всеки",heroDesc:"Безплатно, бързо и поверително. Всички изчисления се извършват в браузъра.",heroCta:"Разгледай инструментите",statTools:"Безплатни инструменти",statLangs:"Езици",statPrivate:"Поверително",secFinance:"Финансови калкулатори",secHealth:"Здравни калкулатори",toolMortgage:"Калкулатор за ипотека",descMortgage:"Месечни вноски, лихви и погасителен план.",toolCreditcard:"Погасяване на кредитна карта",descCreditcard:"Дата на погасяване и общи лихви.",toolLoan:"Калкулатор за кредит",descLoan:"Потребителски, автомобилен и студентски.",toolCompound:"Сложна лихва",descCompound:"Следете растежа на инвестициите си.",toolRetirement:"Пенсионен калкулатор",descRetirement:"Планирайте пенсия и спестявания.",toolTax:"Данъчен калкулатор",descTax:"Изчислете данък и нетна заплата.",toolSalary:"Калкулатор на заплата",descSalary:"Почасова в годишна, бруто в нето.",toolPercent:"Процентен калкулатор",descPercent:"Отстъпка, бакшиш, увеличение и данък.",toolBmi:"Калкулатор ИТМ / TDEE",descBmi:"Индекс на телесна маса и дневни калории.",mLoanAmt:"Размер на кредита",mRate:"Годишна лихва (%)",mTerm:"Срок (години)",mDown:"Начална вноска",mMonthly:"Месечна вноска",mTotalInt:"Общи лихви",mTotalCost:"Обща стойност",mResTitle:"Вашите резултати",uMetric:"Метрична (см/кг)",uImperial:"Имперска (фут/фунта)",bmiHeight:"Ръст (см)",bmiWeight:"Тегло (кг)",bmiAge:"Възраст",bmiGender:"Пол",gMale:"Мъж",gFemale:"Жена",bmiYour:"Вашият ИТМ",bmiCat:"Категория",bmiTDEE:"Дневни калории (TDEE)",bmiU:"Поднормено тегло",bmiN:"Нормално тегло",bmiO:"Наднормено тегло",bmiX:"Затлъстяване",ccBalance:"Текущо салдо",ccApr:"Годишна лихва (%)",ccPayment:"Месечно плащане",ccMonths:"Месеци до погасяване",ccTotalInt:"Общо платени лихви",ccTotalPaid:"Общо платена сума",ccDate:"Дата на погасяване",btnCalc:"Изчисли",resEmpty:"Въведете стойности и кликнете Изчисли",footerPrivacy:"Всички изчисления се извършват локално в браузъра. Никога не съхраняваме вашите данни.",footerCopy:"© 2026 myclacks. Безплатно ползване.",currency:"BGN",currSym:"лв",locale:"bg-BG",unitSystem:"metric",mortDefault:{amount:200000,rate:5.5,term:20,down:40000},ccDefault:{balance:5000,apr:25.0,monthly:300}},
hr:{langName:"Hrvatski",flag:"🇭🇷",navFin:"Financije",navHlt:"Zdravlje",navMth:"Matematika",navAll:"Svi alati",heroBadge:"Besplatno · Privatno · Bez registracije",heroTitle:"Pametni financijski kalkulatori",heroSub1:"za svakoga",heroDesc:"Besplatno, brzo i privatno. Svi izračuni odvijaju se u vašem pregledniku.",heroCta:"Istražite alate",statTools:"Besplatni alati",statLangs:"Jezici",statPrivate:"Privatnost",secFinance:"Financijski kalkulatori",secHealth:"Zdravstveni kalkulatori",toolMortgage:"Kalkulator hipoteke",descMortgage:"Mjesečne rate, ukupne kamate i plan otplate.",toolCreditcard:"Otplata kreditne kartice",descCreditcard:"Datum otplate i ukupne kamate.",toolLoan:"Kalkulator kredita",descLoan:"Osobni, auto i studentski kredit.",toolCompound:"Složena kamata",descCompound:"Pratite rast svojih investicija.",toolRetirement:"Mirovinski kalkulator",descRetirement:"Planirajte mirovinu i štednju.",toolTax:"Porezni kalkulator",descTax:"Procijenite porez na dohodak i plaću.",toolSalary:"Kalkulator plaće",descSalary:"Satnica u godišnje, bruto u neto.",toolPercent:"Postotni kalkulator",descPercent:"Popust, napojnica, povećanje i porez.",toolBmi:"Kalkulator ITM / TDEE",descBmi:"Indeks tjelesne mase i dnevne kalorije.",mLoanAmt:"Iznos kredita",mRate:"Godišnja kamatna stopa (%)",mTerm:"Rok (godine)",mDown:"Predujam",mMonthly:"Mjesečna rata",mTotalInt:"Ukupne kamate",mTotalCost:"Ukupni trošak",mResTitle:"Vaši rezultati",uMetric:"Metrički (cm/kg)",uImperial:"Imperijalni (stopa/funte)",bmiHeight:"Visina (cm)",bmiWeight:"Težina (kg)",bmiAge:"Dob",bmiGender:"Spol",gMale:"Muški",gFemale:"Ženski",bmiYour:"Vaš ITM",bmiCat:"Kategorija",bmiTDEE:"Dnevne kalorije (TDEE)",bmiU:"Pothranjenost",bmiN:"Normalna težina",bmiO:"Prekomjerna težina",bmiX:"Pretilost",ccBalance:"Trenutni saldo",ccApr:"Godišnja kamatna stopa (%)",ccPayment:"Mjesečno plaćanje",ccMonths:"Mjeseci do otplate",ccTotalInt:"Ukupno plaćene kamate",ccTotalPaid:"Ukupni iznos",ccDate:"Datum otplate",btnCalc:"Izračunaj",resEmpty:"Unesite vrijednosti i kliknite Izračunaj",footerPrivacy:"Svi izračuni odvijaju se lokalno u vašem pregledniku. Nikada ne pohranjujemo vaše podatke.",footerCopy:"© 2026 myclacks. Besplatna upotreba.",currency:"EUR",currSym:"€",locale:"hr-HR",unitSystem:"metric",mortDefault:{amount:200000,rate:4.5,term:25,down:40000},ccDefault:{balance:5000,apr:20.0,monthly:300}},
};

let curLang='en', bmiUnit='metric';
const slavic={sk:'cs',sr:'hr',sl:'hr',mk:'bg',bs:'hr',be:'ru'};
const euMap={ro:'en',hu:'en',sv:'en',da:'en',fi:'en',et:'en',lv:'en',lt:'en',el:'en',mt:'en',pt:'es',ca:'es'};

function detectLang(){
  const nav=(navigator.language||'en-US').toLowerCase();
  const base=nav.split('-')[0];
  if(nav==='en-ca') return 'en-CA';
  if(['en-gb','en-au','en-nz'].includes(nav)) return 'en-GB';
  if(slavic[base]) return slavic[base];
  if(euMap[base]) return euMap[base];
  if(T[base]) return base;
  return 'en';
}

function fmt(amount,lc){
  const t=T[lc]||T.en;
  try{return new Intl.NumberFormat(t.locale,{style:'currency',currency:t.currency,maximumFractionDigits:0}).format(amount);}
  catch{return t.currSym+Math.round(amount).toLocaleString();}
}

function countUp(el,to,lc,duration=900){
  const start=performance.now();
  function step(now){
    const p=Math.min(Math.max((now-start)/duration,0),1);
    const eased=1-Math.pow(1-p,3);
    el.textContent=fmt(eased*to,lc);
    if(p<1) requestAnimationFrame(step);
    else el.textContent=fmt(to,lc);
  }
  requestAnimationFrame(step);
}

function showToast(flag,msg){
  const t=document.getElementById('toast');
  document.getElementById('tf').textContent=flag;
  document.getElementById('tm').textContent=msg;
  t.classList.add('show');
  setTimeout(()=>t.classList.remove('show'),3400);
}

function toggleMenu(){document.getElementById('lang-menu').classList.toggle('open')}
document.addEventListener('click',e=>{
  var lm=document.getElementById('lang-menu'); if(lm&&!e.target.closest('.lang-wrap')) lm.classList.remove('open');
});

// Currency prefix IDs that each page may or may not have
const ALL_CURR_IDS=['ms1','ms2','ls1','cis1','cis2','rs1','rs2','txs1','sls1','pcs1','pcs2','pcs3','cs1','cs2'];

function setLang(code,flag){
  const t=T[code]||T.en;
  curLang=code;
  document.documentElement.lang=code.split('-')[0];
  document.querySelectorAll('.lang-opt').forEach(el=>{
    const f=el.querySelector('.flg');
    el.classList.toggle('active',f&&f.textContent===flag);
  });
  (document.getElementById('cf')||{}).textContent=flag||t.flag;
  (document.getElementById('cn')||{}).textContent=t.langName;
  document.getElementById('lang-menu').classList.remove('open');
  document.querySelectorAll('[data-key]').forEach(el=>{
    const k=el.getAttribute('data-key');
    if(t[k]!==undefined) el.textContent=t[k];
  });
  const gs=document.getElementById('bg_');
  if(gs){gs.options[0].text=t.gMale;gs.options[1].text=t.gFemale;}
  ALL_CURR_IDS.forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=t.currSym;});
  // Mortgage defaults
  if(t.mortDefault){
    const ma=document.getElementById('ma');const md=document.getElementById('md');const mr=document.getElementById('mr');const mt=document.getElementById('mt');
    if(ma) ma.value=t.mortDefault.amount;
    if(md) md.value=t.mortDefault.down;
    if(mr) mr.value=t.mortDefault.rate;
    if(mt){let best=30;[10,15,20,25,30].forEach(y=>{if(Math.abs(y-t.mortDefault.term)<Math.abs(best-t.mortDefault.term))best=y;});mt.value=best;}
  }
  if(t.ccDefault){
    const cb=document.getElementById('cb');const ca=document.getElementById('ca');const cp=document.getElementById('cp');
    if(cb) cb.value=t.ccDefault.balance;
    if(ca) ca.value=t.ccDefault.apr;
    if(cp) cp.value=t.ccDefault.monthly;
  }
  if(typeof setBmi==='function') setBmi(t.unitSystem==='imperial'?'imperial':'metric');
  // Clear all result panels
  const empIcon={mort:'🏠',bmi:'⚖️',cc:'💳',loan:'💰',compound:'📈',retirement:'👴',tax:'📋',salary:'💼',pct:'%'};
  const empty=c=>`<div class="res-empty"><span class="ei">${empIcon[c]||'📊'}</span><span>${t.resEmpty||'Enter values and click Calculate'}</span></div>`;
  Object.keys(empIcon).forEach(c=>{const el=document.getElementById(c+'-res');if(el)el.innerHTML=empty(c);});
  if(typeof Motion!=='undefined'){const{animate}=Motion;animate('body',{opacity:[.8,1]},{duration:.3});}
}

// Shared header/footer builder
function buildHeader(activePage){
  return `<div id="toast"><span id="tf"></span><span id="tm"></span></div>
<header>
  <div class="hdr">
    <a class="logo" href="index.html"><span class="logo-box">m</span>myclacks</a>
    <nav>
      <a href="index.html#finance" data-key="navFin"${activePage==='finance'?' class="active"':''}>Finance</a>
      <a href="index.html#health" data-key="navHlt"${activePage==='health'?' class="active"':''}>Health</a>
      <a href="index.html#math" data-key="navMth"${activePage==='math'?' class="active"':''}>Math</a>
      <a href="index.html" data-key="navAll">All Tools</a>
    </nav>
    <div class="hdr-right">
      <div class="lang-wrap">
        <button class="lang-btn" id="lang-btn" onclick="toggleMenu()">
          <span id="cf">🇺🇸</span><span id="cn">English</span><span style="opacity:.5;font-size:11px">▾</span>
        </button>
        <div class="lang-menu" id="lang-menu">
          <div class="lang-opt" onclick="setLang('en','🇺🇸')"><span class="flg">🇺🇸</span> English (US)</div>
          <div class="lang-opt" onclick="setLang('en-CA','🇨🇦')"><span class="flg">🇨🇦</span> English (Canada)</div>
          <div class="lang-opt" onclick="setLang('en-GB','🇬🇧')"><span class="flg">🇬🇧</span> English (UK)</div>
          <div class="lang-div"></div>
          <div class="lang-opt" onclick="setLang('fr','🇫🇷')"><span class="flg">🇫🇷</span> Français</div>
          <div class="lang-opt" onclick="setLang('de','🇩🇪')"><span class="flg">🇩🇪</span> Deutsch</div>
          <div class="lang-opt" onclick="setLang('es','🇪🇸')"><span class="flg">🇪🇸</span> Español</div>
          <div class="lang-opt" onclick="setLang('it','🇮🇹')"><span class="flg">🇮🇹</span> Italiano</div>
          <div class="lang-opt" onclick="setLang('nl','🇳🇱')"><span class="flg">🇳🇱</span> Nederlands</div>
          <div class="lang-div"></div>
          <div class="lang-opt" onclick="setLang('pl','🇵🇱')"><span class="flg">🇵🇱</span> Polski</div>
          <div class="lang-opt" onclick="setLang('cs','🇨🇿')"><span class="flg">🇨🇿</span> Čeština</div>
          <div class="lang-opt" onclick="setLang('ru','🇷🇺')"><span class="flg">🇷🇺</span> Русский</div>
          <div class="lang-opt" onclick="setLang('uk','🇺🇦')"><span class="flg">🇺🇦</span> Українська</div>
          <div class="lang-opt" onclick="setLang('bg','🇧🇬')"><span class="flg">🇧🇬</span> Български</div>
          <div class="lang-opt" onclick="setLang('hr','🇭🇷')"><span class="flg">🇭🇷</span> Hrvatski</div>
        </div>
      </div>
    </div>
  </div>
</header>`;
}

function buildFooter(){
  return `<footer>
  <div class="ftr">
    <div class="flogo">m myclacks</div>
    <p class="fp"><span class="lk">🔒</span><span data-key="footerPrivacy">All calculations are performed locally in your browser. We never store your data.</span></p>
    <div class="flinks">
      <a href="index.html">Home</a>
      <a href="mortgage-calculator.html">Mortgage</a>
      <a href="loan-calculator.html">Loan</a>
      <a href="compound-interest-calculator.html">Compound Interest</a>
      <a href="retirement-calculator.html">Retirement</a>
      <a href="tax-calculator.html">Tax</a>
      <a href="salary-calculator.html">Salary</a>
      <a href="percentage-calculator.html">Percentage</a>
      <a href="bmi-calculator.html">BMI</a>
      <a href="credit-card-payoff.html">Credit Card</a>
      <a href="about.html">About Us</a>
      <a href="contact.html">Contact</a>
      <a href="privacy-policy.html">Privacy Policy</a>
      <a href="terms.html">Terms</a>
    </div>
    <p data-key="footerCopy">© 2026 myclacks. Free to use.</p>
  </div>
</footer>`;
}

// Page init
(function init(){
  const lang=detectLang();
  const t=T[lang]||T.en;
  curLang=lang;
  (document.getElementById('cf')||{}).textContent=t.flag;
  (document.getElementById('cn')||{}).textContent=t.langName;
  document.documentElement.lang=lang.split('-')[0];
  document.querySelectorAll('[data-key]').forEach(el=>{
    const k=el.getAttribute('data-key');
    if(t[k]!==undefined) el.textContent=t[k];
  });
  ALL_CURR_IDS.forEach(id=>{const el=document.getElementById(id);if(el)el.textContent=t.currSym;});
  if(t.mortDefault){
    const ma=document.getElementById('ma');const md=document.getElementById('md');const mr=document.getElementById('mr');const mt=document.getElementById('mt');
    if(ma) ma.value=t.mortDefault.amount;
    if(md) md.value=t.mortDefault.down;
    if(mr) mr.value=t.mortDefault.rate;
    if(mt){let best=30;[10,15,20,25,30].forEach(y=>{if(Math.abs(y-t.mortDefault.term)<Math.abs(best-t.mortDefault.term))best=y;});mt.value=best;}
  }
  if(t.ccDefault){
    const cb=document.getElementById('cb');const ca=document.getElementById('ca');const cp=document.getElementById('cp');
    if(cb) cb.value=t.ccDefault.balance;
    if(ca) ca.value=t.ccDefault.apr;
    if(cp) cp.value=t.ccDefault.monthly;
  }
  // entrance animation
  if(typeof Motion!=='undefined'){
    const{animate,inView,stagger}=Motion;
    const ease=[.16,1,.3,1];
    document.querySelectorAll('.calc-card').forEach(card=>{
      card.style.opacity='0';
      inView(card,()=>animate(card,{opacity:[0,1],y:[24,0]},{duration:.5,easing:ease}),{amount:0});
    });
    document.querySelectorAll('.tool-card').forEach((card,i)=>{
      card.style.opacity='0';
      inView(card,()=>animate(card,{opacity:[0,1],y:[20,0],scale:[.97,1]},{duration:.4,delay:i*.04,easing:ease}),{amount:0});
    });
  }
})();

// ─── Scroll Reveal ────────────────────────────────────────────────────────────
(function initReveal(){
  if(!('IntersectionObserver' in window)) {
    document.querySelectorAll('.reveal').forEach(el=>el.classList.add('visible'));
    return;
  }
  const obs=new IntersectionObserver(entries=>{
    entries.forEach(e=>{
      if(e.isIntersecting){ e.target.classList.add('visible'); obs.unobserve(e.target); }
    });
  },{threshold:.08,rootMargin:'0px 0px -40px 0px'});
  document.querySelectorAll('.reveal').forEach(el=>obs.observe(el));
})();

// ─── Cookie Consent Banner ────────────────────────────────────────────────────
(function initConsent(){
  var CONSENT_KEY = 'ch_cookie_consent';
  var CONSENT_VERSION = '1';

  // EU/EEA + UK timezone prefixes — show consent banner for these
  var euTzPrefixes = ['Europe/'];

  function isEuTimezone(){
    try {
      var tz = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
      return euTzPrefixes.some(function(p){ return tz.indexOf(p) === 0; });
    } catch(e){ return false; }
  }

  function getConsent(){
    try {
      var raw = localStorage.getItem(CONSENT_KEY);
      if(!raw) return null;
      var d = JSON.parse(raw);
      return d.v === CONSENT_VERSION ? d.choice : null;
    } catch(e){ return null; }
  }

  function setConsent(choice){
    try {
      localStorage.setItem(CONSENT_KEY, JSON.stringify({v: CONSENT_VERSION, choice: choice, ts: Date.now()}));
    } catch(e){}
  }

  function removeConsentBanner(){
    var el = document.getElementById('ch-consent');
    if(el) el.remove();
  }

  function handleAccept(){
    setConsent('accepted');
    removeConsentBanner();
    // Load AdSense now if it wasn't already loaded
    loadAdSense();
  }

  function handleDecline(){
    setConsent('declined');
    removeConsentBanner();
  }

  function loadAdSense(){
    // Only inject if not already present
    if(document.querySelector('script[src*="pagead2.googlesyndication.com/pagead/js"]')) return;
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-3313059686726592';
    s.crossOrigin = 'anonymous';
    document.head.appendChild(s);
  }

  function showBanner(){
    var banner = document.createElement('div');
    banner.id = 'ch-consent';
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.style.cssText = [
      'position:fixed', 'bottom:0', 'left:0', 'right:0', 'z-index:99999',
      'background:#1e293b', 'color:#f1f5f9', 'padding:16px 20px',
      'display:flex', 'flex-wrap:wrap', 'align-items:center', 'gap:12px',
      'font-family:"Noto Sans Georgian",-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif',
      'font-size:14px', 'line-height:1.5',
      'box-shadow:0 -2px 16px rgba(0,0,0,.25)'
    ].join(';');

    var text = document.createElement('p');
    text.style.cssText = 'margin:0;flex:1;min-width:200px';
    text.innerHTML = 'We use cookies to personalise ads and analyse traffic. '
      + '<a href="/privacy-policy.html" style="color:#a5b4fc;text-decoration:underline">Privacy Policy</a>';

    var btnWrap = document.createElement('div');
    btnWrap.style.cssText = 'display:flex;gap:8px;flex-shrink:0';

    var acceptBtn = document.createElement('button');
    acceptBtn.textContent = 'Accept';
    acceptBtn.style.cssText = [
      'background:#6366f1', 'color:#fff', 'border:none', 'border-radius:6px',
      'padding:8px 18px', 'font-size:14px', 'font-weight:600', 'cursor:pointer',
      'font-family:inherit'
    ].join(';');
    acceptBtn.addEventListener('click', handleAccept);

    var declineBtn = document.createElement('button');
    declineBtn.textContent = 'Decline';
    declineBtn.style.cssText = [
      'background:transparent', 'color:#94a3b8', 'border:1px solid #475569',
      'border-radius:6px', 'padding:8px 18px', 'font-size:14px',
      'font-weight:500', 'cursor:pointer', 'font-family:inherit'
    ].join(';');
    declineBtn.addEventListener('click', handleDecline);

    btnWrap.appendChild(acceptBtn);
    btnWrap.appendChild(declineBtn);
    banner.appendChild(text);
    banner.appendChild(btnWrap);
    document.body.appendChild(banner);
  }

  // Decision logic
  var existing = getConsent();

  if(existing === 'accepted'){
    // Previously accepted — AdSense already in <head>, nothing to do
    return;
  }

  if(existing === 'declined'){
    // Previously declined — remove any AdSense scripts that slipped in via <head>
    document.querySelectorAll('script[src*="pagead2.googlesyndication.com"]').forEach(function(s){ s.remove(); });
    return;
  }

  // No prior decision — show banner (for everyone, not just EU)
  // This is safest for AdSense approval: demonstrates proactive consent UX
  document.addEventListener('DOMContentLoaded', function(){
    showBanner();
  });
  // Fallback if DOMContentLoaded already fired
  if(document.readyState !== 'loading') showBanner();

})();
