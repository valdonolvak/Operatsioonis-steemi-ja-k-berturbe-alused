[← 31. UUS: Küberturbe õigus- ja juhtimisraamistik](31-oigus-ja-juhtimisraamistik.md) · [Sisukord](../README.md)

## 32. UUS: Postkvantkrüptograafia matemaatika, algoritmid ja tehnoloogiad

Peatükk 30 näitas, **miks** on postkvantkrüptograafiat (PQC – *post-quantum cryptography*) vaja ja **millal** üleminekuga alustada. See peatükk vaatab kapoti alla: millistel matemaatilistel ülesannetel uued algoritmid põhinevad, kuidas need sammhaaval töötavad ja millistes protokollides ning toodetes neid täna kasutatakse.

Postkvantalgoritmid ei vaja kvantarvutit. Need on tavaline tarkvara, mis kasutab liitmist, korrutamist ja räsifunktsioone samamoodi nagu RSA (*Rivest–Shamir–Adleman*) või AES (*Advanced Encryption Standard*). Erinevus on selles, et nende aluseks olevaid ülesandeid ei oska lahendada ka kvantarvuti.

**Pärast peatüki läbimist õppija:**

- selgitab, mis teeb matemaatilise ülesande kvantarvuti suhtes raskeks, ja nimetab viis postkvantkrüptograafia perekonda;
- kirjeldab võre, LWE (*Learning With Errors*) ülesande ja moodulvõrede põhimõtet ning seda, kuidas ML-KEM (*Module-Lattice-Based Key-Encapsulation Mechanism*) ja ML-DSA (*Module-Lattice-Based Digital Signature Algorithm*) neid kasutavad;
- selgitab räsipõhiste allkirjade (Lamport, Winternitz, Merkle puu, SLH-DSA – *Stateless Hash-Based Digital Signature Algorithm*) tööpõhimõtet ning olekuga ja olekuta allkirjade erinevust;
- kirjeldab koodipõhist krüptograafiat (McEliece, HQC – *Hamming Quasi-Cyclic*) ning seda, mida õpetasid murtud algoritmid SIKE ja Rainbow;
- eristab postkvantkrüptograafiat kvantvõtmejaotusest ja hindab mõlema sobivust;
- leiab, kus postkvantalgoritmid on täna kasutusel (TLS, SSH, VPN, Windows, sõnumirakendused), ja valib olukorrale sobiva algoritmi.

### 32.1 Mis teeb ülesande kvantkindlaks

Kogu avaliku võtme krüptograafia põhineb **ühesuunalisel funktsioonil**: ühes suunas on arvutus lihtne, tagasi raske. RSA-s on lihtne korrutada kaks algarvu, kuid raske korrutist teguriteks lahutada. Elliptkõveratel on lihtne arvutada punkti k-kordne, kuid raske leida k-d.

Shori algoritm murrab need, sest mõlemas on peidus **perioodiline struktuur** (ptk 30.3). Kvantarvuti on perioodide leidmises erakordselt hea. Postkvantkrüptograafia valib teadlikult ülesanded, milles sellist struktuuri ei ole. Nende vastu on parim teadaolev kvantrünnak kas Groveri-tüüpi ruutjuurkiirendus või üldse mitte midagi.

Oluline piirang: **ühegi krüptoalgoritmi turvalisust ei ole matemaatiliselt tõestatud.** Usaldus tuleb sellest, et maailma parimad krüptoanalüütikud on aastaid või aastakümneid püüdnud ülesannet lahendada ja ei ole suutnud. Seetõttu on oluline, kui vana ja hästi uuritud on ülesanne, millele algoritm tugineb.

![postkvantkrüptograafia viis perekonda](../pildid/32-a.png)

Joonis: viis matemaatilist perekonda, millest postkvantalgoritmid on ehitatud. Roheline tähendab standardit, oranž kavandit, kandidaati või riiklikku soovitust, punane murtud algoritmi.

Tabelis on lisaks kasutatud lühendid FN-DSA (*FFT over NTRU-Lattice-Based Digital Signature Algorithm*; FFT – *Fast Fourier Transform*; NTRU – *N-th degree Truncated polynomial Ring Units*), LMS (*Leighton–Micali Signatures*), XMSS (*eXtended Merkle Signature Scheme*), UOV (*Unbalanced Oil and Vinegar*) ja SIKE (*Supersingular Isogeny Key Encapsulation*).

| Perekond | Raske ülesanne | Näited | Tugevus | Nõrkus |
| --- | --- | --- | --- | --- |
| Võred | lähima võrepunkti leidmine, LWE | ML-KEM, ML-DSA, FN-DSA, FrodoKEM | kiire, mõõdukad võtmed | suhteliselt noor (u 30 aastat) |
| Räsid | räsifunktsiooni pööramine | SLH-DSA, LMS, XMSS | kõige konservatiivsem | ainult allkirjad, suured allkirjad |
| Veaparanduskoodid | juhusliku lineaarkoodi dekodeerimine | Classic McEliece, HQC | McEliece on murdmata 1978. aastast | suured võtmed |
| Mitmemõõtmelised polünoomid | ruutvõrrandisüsteemi lahendamine | UOV, MAYO | väga väikesed allkirjad | väga suured avalikud võtmed, Rainbow murti |
| Isogeeniad | elliptkõverate vaheliste teisenduste leidmine | SQIsign (SIKE murti) | väikseimad võtmed ja allkirjad | aeglane, kõige vähem uuritud |

**Turvatasemed.** NIST (*National Institute of Standards and Technology*) ei mõõda postkvantalgoritmide tugevust bittides, vaid võrdleb neid sümmeetrilise krüptograafiaga:

| NIST-i tase | Rünnak on vähemalt nii raske kui… | Näide |
| --- | --- | --- |
| 1 | AES-128 võtme leidmine | ML-KEM-512, SLH-DSA-128 |
| 2 | SHA-256 (SHA – *Secure Hash Algorithm*) kokkupõrke leidmine | ML-DSA-44 |
| 3 | AES-192 võtme leidmine | ML-KEM-768, ML-DSA-65 |
| 4 | SHA-384 kokkupõrke leidmine | – |
| 5 | AES-256 võtme leidmine | ML-KEM-1024, ML-DSA-87 |

Tavakasutuseks soovitatakse taset 3. Riigisaladuste ja väga pika säilitusajaga andmete jaoks kasutatakse taset 5.

![Animatsioon: klassikaline ja postkvantkrüptograafia, kus ja millal murdumine toimub](../animatsioonid/kvant-vs-klassika.svg)

**Animatsioon:** [Klassikaline ja postkvantkrüptograafia: kus ja millal murdumine toimub](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/kvant-vs-klassika.html) võrdleb RSA-d ja ECC-d (*Elliptic Curve Cryptography*) ML-KEM-i ja ML-DSA-ga. See näitab, kuidas ründaja salvestab liiklust juba täna, millise kvantarvuti võimekuse juures murdub esimesena ECC ja seejärel RSA ning miks postkvantalgoritmid ja hübriidvõtmevahetus vastu peavad.

### 32.2 Võred: geomeetria, mis jääb kvantarvutile raskeks

**Võre** (*lattice*) on punktide võrgustik, mis tekib, kui liita mõne baasivektori täisarvulisi kordseid. Tasandil on võre nagu ruuduline või kaldus vihikuleht: kaks baasivektorit **b₁** ja **b₂** ning punktid kujul 3·**b₁** − 2·**b₂**.

![võre, hea ja halb baas, lähim võrepunkt](../pildid/32-b.png)

Joonis: sama võret saab kirjeldada **hea baasiga** (lühikesed, peaaegu risti vektorid) ja **halva baasiga** (pikad, peaaegu paralleelsed vektorid). Hea baasiga on lihtne leida punktile **t** lähim võrepunkt, halva baasiga peaaegu võimatu, kui mõõtmeid on sadu.

Võrede kaks põhiülesannet:

- **SVP** (*Shortest Vector Problem*, lühima vektori ülesanne): leia võre lühim nullist erinev vektor;
- **CVP** (*Closest Vector Problem*, lähima vektori ülesanne): leia antud punktile lähim võrepunkt.

Kahes mõõtmes lahendab need joonlauaga. Krüptograafias kasutatakse aga **sadu kuni tuhat mõõdet**. Parimad teadaolevad algoritmid (LLL – *Lenstra–Lenstra–Lovász*, 1982; BKZ – *Block Korkine–Zolotarev*) leiavad ainult ligikaudse vastuse ja nende tööaeg kasvab mõõtmete arvuga eksponentsiaalselt. Kvantarvuti annab neile vaid väikese kiirenduse, sest võres ei ole perioodilist struktuuri, mida Shori algoritm vajab.

**Lõks ehk tagauks.** Avaliku võtme krüptograafia vajab ülesannet, mis on kõigile raske, kuid võtme omanikule lihtne. Võredel on see loomulik: omanik teab head baasi, kõik teised ainult halba. Sama võre, erinev teadmine.

#### LWE: võrrandid, millele on lisatud müra

Oded Regev näitas 2005. aastal, et võrede raskust saab kasutada lihtsa võrrandisüsteemi kaudu. **LWE** (*Learning With Errors*, õppimine vigadega) on järgmine ülesanne:

- salajane vektor **s** koosneb n arvust vahemikus 0…q−1;
- avalikult on teada palju ridu **a**ᵢ ja tulemusi bᵢ = **a**ᵢ · **s** + eᵢ (mod q);
- iga eᵢ on väike juhuslik viga, näiteks −2, −1, 0, 1 või 2.

Ilma veata lahendaks Gaussi meetod süsteemi hetkega. Vigadega muutub iga võrrand „peaaegu õigeks“ ja Gaussi meetod võimendab vead nii suureks, et tulemus on prügi. Geomeetriliselt on b = A·s + e punkt, mis asub võrepunkti A·s lähedal. Salajase s leidmine on seega CVP. Regev tõestas, et keskmise juhusliku LWE ülesande lahendamine on vähemalt sama raske kui teatud võreülesannete **halvima juhu** lahendamine. Selline tõestus on krüptograafias haruldane ja annab võrepõhistele algoritmidele tugeva teoreetilise aluse.

#### Ring ja moodul: kuidas võtmed väiksemaks teha

Puhas LWE vajab suurt juhuslikku maatriksit A, mistõttu on võtmed sadu kilobaite. Lahendus on asendada arvud **polünoomidega**:

- **Ring-LWE**: üks element on polünoom kujul c₀ + c₁X + … + c₂₅₅X²⁵⁵, kus kordajad on arvud mod q ja X²⁵⁶ = −1. Üks polünoom kannab 256 arvu ja selle struktuur lubab maatriksi asendada ühe polünoomiga;
- **Module-LWE** (moodul-LWE): kompromiss puhta LWE ja Ring-LWE vahel. Maatriks koosneb väikesest arvust polünoomidest, näiteks 3×3. Turvataset saab tõsta, kui suurendada maatriksi mõõtu k, ilma algoritmi muutmata.

ML-KEM-is on n = 256 ja q = 3329, k on 2, 3 või 4. Polünoomide korrutamiseks kasutatakse **NTT-d** (*Number Theoretic Transform*, arvuteoreetiline teisendus). See on FFT täisarvuline versioon, mis teeb korrutamise väga kiireks. Seetõttu on ML-KEM sageli kiirem kui elliptkõveratel põhinev võtmevahetus.

**NTRU** (1996) on vanem võrepõhine perekond, millel põhineb allkirjaalgoritm FN-DSA (endine Falcon) ja OpenSSH-s alates 2022. aastast kasutatud võtmevahetus sntrup761.

> 🖱️ **Proovi ise:** [LWE labor](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/interaktiivne/32-postkvant.html#lwe). Krüpteeri bitte, muuda vea suurust ja vaata, millal dekrüpteerimine eksib ning miks Gaussi meetod veaga võrrandeid ei lahenda. [Võre ja baas](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/interaktiivne/32-postkvant.html#vore): klõpsa võrel punkti ja võrdle, kuidas hea ja halb baas lähimat võrepunkti leiavad. Sama LWE katse on ka praktilise ülesande skriptis `lwe_mangu.py`.

### 32.3 ML-KEM: võtmekapseldus sammhaaval

ML-KEM (FIPS 203 – *Federal Information Processing Standards*) on võtmekapseldusmehhanism ehk **KEM** (*Key Encapsulation Mechanism*). Selle eesmärk on, et kaks osapoolt saaksid ühise 32-baidise saladuse, millest tuletatakse AES-i või ChaCha20 seansivõti.

![ML-KEM: võtme loomine, kapseldamine ja avamine](../pildid/32-c.png)

Joonis: ML-KEM-i kolm sammu. Jaan loob võtmepaari, Mari kapseldab saladuse Jaani avaliku võtmega ja Jaan avab kapsli. Väikesed vead (e, e₁, e₂) kaovad ümardamisel.

**1. Võtme loomine (Jaan).**

- Genereeri 32-baidine seeme ρ ja tuleta sellest SHAKE128 (SHA-3 perekonna laiendatava väljundiga funktsioon) abil maatriks **A**. Maatriksit ennast ei saadeta, piisab seemnest.
- Vali väikeste kordajatega polünoomivektorid **s** (salajane võti) ja **e** (viga).
- Arvuta **t** = **A**·**s** + **e**.
- Avalik võti on (**t**, ρ), privaatvõti **s**.

**2. Kapseldamine (Mari).**

- Vali juhuslik 32-baidine sõnum m.
- Vali väikesed **r**, **e₁** ja e₂.
- Arvuta **u** = **A**ᵀ·**r** + **e₁** ja v = **t**ᵀ·**r** + e₂ + ⌈q/2⌉·m.
- Kapsel ehk šifritekst on (**u**, v). Ühine saladus K tuletatakse m-ist ja avalikust võtmest räsifunktsiooniga.

**3. Avamine (Jaan).**

- Arvuta v − **s**ᵀ·**u**. Asenda **t** ja **u** ning näed, et alles jääb ⌈q/2⌉·m + (**e**ᵀ**r** + e₂ − **s**ᵀ**e₁**).
- Sulgudes olev osa on väikeste arvude korrutiste summa ehk väike. Iga kordaja on kas 0 lähedal (bitt 0) või q/2 lähedal (bitt 1). Ümardamine annab tagasi m-i.

Ründaja näeb **t**, **u** ja v-d, kuid ei tea **s**-i ega **r**-i. Kummagi leidmine on Module-LWE ülesanne.

**Pakkimine ja dekrüpteerimise viga.** Šifriteksti väiksemaks tegemiseks visatakse kordajate madalamad bitid ära. See lisab veidi müra. Teoreetiliselt võib müra kogusumma kord olla nii suur, et ümardamine annab vale biti. ML-KEM-768 puhul on selle tõenäosus umbes 2⁻¹⁶⁴ ehk praktikas null.

**Fujisaki–Okamoto teisendus.** Ülaltoodud skeem on turvaline passiivse pealtkuulaja vastu (CPA – *Chosen-Plaintext Attack*). Aktiivne ründaja võiks aga saata Jaanile tuhandeid veidi muudetud kapsleid ja jälgida, kas Jaan saab nendega ühenduse püsti. Iga vastus lekitaks infot **s**-i kohta. FO-teisendus (*Fujisaki–Okamoto*) teeb skeemi turvaliseks ka sellise rünnaku vastu (CCA – *Chosen-Ciphertext Attack*):

1. Jaan avab kapsli ja saab m′.
2. Jaan **krüpteerib m′ uuesti** sama juhuslikkusega, mille saab m′-ist tuletada.
3. Kui tulemus ei ole bitihaaval sama kapsel, mille Mari saatis, tagastab Jaan veateate asemel juhusliku näiva võtme, mis on tuletatud salajasest väärtusest z (**kaudne tagasilükkamine**, *implicit rejection*).

Ründaja ei saa nii teada, kas muudetud kapsel „õnnestus“: mõlemal juhul saab ta võtme, mis ei sobi.

| Parameetrikomplekt | k | NIST-i tase | Avalik võti | Kapsel | Privaatvõti | Ühine saladus |
| --- | --- | --- | --- | --- | --- | --- |
| ML-KEM-512 | 2 | 1 | 800 B | 768 B | 1632 B | 32 B |
| ML-KEM-768 | 3 | 3 | 1184 B | 1088 B | 2400 B | 32 B |
| ML-KEM-1024 | 4 | 5 | 1568 B | 1568 B | 3168 B | 32 B |

### 32.4 Võrepõhised allkirjad: ML-DSA ja FN-DSA

**ML-DSA** (FIPS 204, endine CRYSTALS-Dilithium) põhineb meetodil **Fiat–Shamir katkestustega** (*Fiat–Shamir with aborts*, Vadim Lyubashevsky 2009). Selle eelkäija on Schnorri allkiri elliptkõveratel. Idee on näidata, et tead salajast **s**-i, ilma seda avaldamata:

1. **Kohustus.** Allkirjastaja valib juhusliku maskeeriva vektori **y** ja arvutab **w** = **A**·**y**. **w** kõrgemad bitid on kohustus.
2. **Väljakutse.** Väljakutse c arvutatakse räsifunktsiooniga **w** kõrgematest bittidest ja sõnumist. Allkirjastaja ei saa c-d ette teada ega valida.
3. **Vastus.** **z** = **y** + c·**s₁**. Allkiri on (**z**, c) koos väikese vihjega.
4. **Kontroll.** Kontrollija arvutab **A**·**z** − c·**t** ≈ **w**, leiab kõrgemad bitid ja kontrollib, kas räsi annab sama c.

**Miks „katkestustega“?** **z** = **y** + c·**s₁** on veidi nihutatud **s₁** suunas. Paljudest allkirjadest saaks ründaja statistika abil **s₁**-e tuletada. Seetõttu kontrollib allkirjastaja, kas **z** kordajad jäävad kindlatesse piiridesse. Kui mitte, viskab ta tulemuse ära ja alustab uue **y**-ga (**tagasilükkamisvalim**, *rejection sampling*). Keskmiselt kulub allkirja kohta 4–5 katset. Alles jäävad ainult allkirjad, mille jaotus on **s₁**-st sõltumatu.

| Parameetrikomplekt | NIST-i tase | Avalik võti | Allkiri | Privaatvõti |
| --- | --- | --- | --- | --- |
| ML-DSA-44 | 2 | 1312 B | 2420 B | 2560 B |
| ML-DSA-65 | 3 | 1952 B | 3309 B | 4032 B |
| ML-DSA-87 | 5 | 2592 B | 4627 B | 4896 B |

**FN-DSA** (endine Falcon, kavandatav FIPS 206) kasutab teistsugust lähenemist: **räsi ja allkirjasta** NTRU-võres. Privaatvõti on võre **hea baas**. Allkirjastaja räsib sõnumi punktiks ja leiab hea baasi abil selle lähedalt võrepunkti. Allkiri on lühike vahevektor. Kontrollija näeb ainult halba baasi, kuid saab kontrollida, et vektor on lühike ja sobib räsiga. Et allkirjad ei lekiks head baasi, kasutatakse spetsiaalset Gaussi jaotusega valimit.

FN-DSA-512 allkiri on umbes 666 baiti ja avalik võti 897 baiti ehk ML-DSA-st märgatavalt väiksem. Hind on keerukus: Gaussi valim kasutab ujukomaarvutust, mida on raske teha konstantse ajaga ja külgkanalikindlalt. NIST teatas 2026. aastal, et võtab arvesse uusi täisarvulisi teostusi ja muudab seetõttu FIPS 206 avaldamise kava ([NIST PQC foorum](https://groups.google.com/a/list.nist.gov/g/pqc-forum/c/7z-y5qp-W2Y/m/a11CmUsuBQAJ)).

### 32.5 Räsipõhised allkirjad: turvalisus ainult räsifunktsioonist

Räsipõhiste allkirjade turvalisus tugineb **ainult räsifunktsioonile** (SHA-256, SHAKE256). Kui räsifunktsioon on turvaline, on ka allkiri turvaline. Selline eeldus on väiksem kui ühelgi teisel avaliku võtme algoritmil. Seetõttu peetakse neid kõige konservatiivsemaks valikuks.

**Lamporti ühekordne allkiri** (Leslie Lamport, 1979):

1. Loo 256 juhuslike saladuste paari (aᵢ, bᵢ). Avalik võti on kõigi saladuste räsid.
2. Allkirjastamiseks arvuta sõnumi SHA-256 räsi. Iga biti kohta avalikusta paarist üks saladus: bitt 0 → aᵢ, bitt 1 → bᵢ.
3. Kontrollija räsib avalikustatud saladused ja võrdleb neid avaliku võtmega.

Allkiri on **ühekordne**: igas allkirjas avalikustatakse pool saladustest. Kahe erineva sõnumi allkirjast saab ründaja juba paljude paaride mõlemad pooled ja võib võltsida kolmandale sõnumile allkirja.

> 🖱️ **Proovi ise:** [Lamporti allkiri](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/interaktiivne/32-postkvant.html#lamport). Allkirjasta kaks sõnumit sama võtmega ja proovi seejärel ründajana kolmandat sõnumit võltsida.

**Winternitzi allkiri** (WOTS – *Winternitz One-Time Signature*) teeb allkirja väiksemaks **räsiahelate** abil. Iga saladust räsitakse järjest kuni 15 korda. Räsi jagatakse 4-bitisteks numbriteks d (0…15). Numbri d allkirjastamiseks avalikustatakse ahela d-s lüli. Kontrollija räsib seda veel 15 − d korda ja peab jõudma avaliku võtmeni. Kontrollsumma tagab, et ründaja ei saa numbreid suurendada. Üks saladus katab nüüd 4 bitti ühe asemel.

**Merkle puu** (Ralph Merkle, 1979) lahendab ühekordsuse probleemi:

![Merkle puu ja ühekordsed võtmed](../pildid/32-d.png)

Joonis: Merkle puu lehtedes on tuhanded ühekordsed avalikud võtmed. Iga sõlm on kahe alumise sõlme räsi. Juur on allkirjastaja avalik võti (32 baiti). Allkiri sisaldab ühekordset allkirja, selle avalikku võtit ja **autentimisteed**: naabersõlmed, millega kontrollija saab arvutada juureni.

Puuga kaasneb oluline küsimus: **kust teab allkirjastaja, millist lehte järgmiseks kasutada?**

- **Olekuga allkirjad** (*stateful*) – LMS (RFC 8554, RFC – *Request for Comments*) ja XMSS (RFC 8391), NIST SP 800-208 (SP – *Special Publication*). Allkirjastaja peab arvestust, millised lehed on kasutatud. Kui sama lehte kasutatakse kaks korda (nt virtuaalmasina hetktõmmise taastamise või varukoopiast taastatud HSM-i – *Hardware Security Module* – tõttu), võib turvalisus kaduda. Need sobivad hästi **püsivara ja tarkvara allkirjastamiseks**, kus allkirju on vähe ja võtit hoitakse ühes kontrollitud seadmes. USA NSA (*National Security Agency*) CNSA 2.0 (*Commercial National Security Algorithm Suite 2.0*) nõuab püsivara allkirjastamisel just neid.
- **Olekuta allkiri** – **SLH-DSA** (FIPS 205, endine SPHINCS+). See ehitab hiiglasliku puude puu (**hüperpuu**). Kasutatav leht valitakse pseudojuhuslikult sõnumi räsi järgi, seega ei pea olekut meeles pidama. Kõige alumisel tasemel on mõnekordne allkiri FORS (*Forest Of Random Subsets*), mis talub ka juhuslikku kordumist. Hind on allkirja suurus ja aeglane allkirjastamine.

| Parameetrikomplekt | NIST-i tase | Avalik võti | Allkiri | Omadus |
| --- | --- | --- | --- | --- |
| SLH-DSA-SHA2-128s | 1 | 32 B | 7856 B | väike allkiri, aeglane allkirjastamine |
| SLH-DSA-SHA2-128f | 1 | 32 B | 17 088 B | kiire allkirjastamine, suur allkiri |
| SLH-DSA-SHA2-256s | 5 | 64 B | 29 792 B | kõrgeim tase |

„s“ tähendab *small* (väike allkiri) ja „f“ *fast* (kiire allkirjastamine). Iga taseme jaoks on variandid SHA-2 ja SHAKE räsifunktsiooniga, kokku 12 komplekti.

### 32.6 Koodipõhine krüptograafia: vead kui saladus

**Veaparanduskoodid** on igapäevased: need parandavad vigu QR-koodis, CD-plaadil, Wi-Fi-s ja SSD-kettal. Kood lisab andmetele liiasust, et vastuvõtja suudaks vead parandada. Mõne koodi jaoks on olemas tõhus dekodeerimisalgoritm. **Juhusliku** lineaarkoodi dekodeerimine on aga NP-raske (NP – *nondeterministic polynomial time*; Berlekamp, McEliece ja van Tilborg, 1978).

**McEliece krüptosüsteem** (Robert McEliece, 1978):

- Privaatvõti on Goppa kood, millel on tõhus dekodeerija.
- Avalik võti on sama kood **segatud kujul**: see näeb välja nagu juhuslik kood.
- Krüpteerimiseks muudetakse sõnum koodsõnaks ja lisatakse **teadlikult t viga** (bitid pööratakse ümber).
- Ainult privaatvõtme omanik tunneb koodi struktuuri ja suudab vead parandada.

McEliece on üle 45 aasta vastu pidanud nii klassikalisele kui ka kvantkrüptoanalüüsile. Tema puudus on avaliku võtme suurus: **Classic McEliece** avalik võti on 261 120 baiti kuni üle 1 MB, kapsel see-eest ainult 96–208 baiti. NIST ei valinud seda oma standardiks, kuid Saksamaa BSI (*Bundesamt für Sicherheit in der Informationstechnik*) soovitab seda koos võrepõhise FrodoKEM-iga konservatiivse valikuna. See sobib olukorda, kus avalik võti jagatakse üks kord ja kasutatakse kaua, näiteks VPN-i (*Virtual Private Network*) püsiühenduses.

**HQC** kasutab **kvaasitsüklilisi** koode: maatriks tekib ühe rea nihutamisel, seega piisab ühe rea salvestamisest. Avalik võti on umbes 2,2 kB ja kapsel umbes 4,5 kB (tase 1). NIST valis HQC 2025. aasta märtsis ML-KEM-i varuvariandiks. Selle eesmärk on, et kui võredes leitakse nõrkus, oleks olemas teisel matemaatikal põhinev standard. Standard ilmub FIPS 207-na ja selle lõplik versioon on oodata 2027. aastal ([NIST](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption)).

### 32.7 Murtud algoritmid ja uued kandidaadid

Postkvantkrüptograafia lühike ajalugu on näidanud, et uus algoritm võib langeda ootamatult ja ilma kvantarvutita.

**Rainbow** (mitmemõõtmelised polünoomid). Mitmemõõtmeline krüptograafia põhineb **MQ-ülesandel** (*Multivariate Quadratic*): lahenda süsteem kümnetest ruutvõrranditest kümnete kuni sadade tundmatutega lõplikus korpuses. Üldjuhul on see NP-raske. Rainbow oli NIST-i konkursi finalist. 2022. aastal murdis Ward Beullens selle parameetrid tavalise sülearvutiga umbes 53 tunniga. Põhjus ei olnud MQ-ülesanne, vaid Rainbow kihiline struktuur, mis lekitas lisainfot. Lihtsam ja vanem **UOV** (1999) on endiselt murdmata. Selle allkirjad on väga väikesed (umbes 100 baiti), kuid avalikud võtmed sadu kilobaite (pakitult kümneid).

**SIKE** (isogeeniad). **Isogeenia** on teisendus ühelt elliptkõveralt teisele. Ülesanne „leia kahe kõvera vaheline isogeenia“ tundus kvantkindel ja andis väikseimad võtmed. 2022. aasta juulis murdsid Wouter Castryck ja Thomas Decru SIKE ühe protsessorituumaga umbes tunniga. Ka siin ei olnud põhjus isogeeniaülesanne ise, vaid lisainfo, mida protokoll avalikustas. Isogeeniatel põhinev allkiri **SQIsign** kasutab teistsugust konstruktsiooni ja on endiselt kandidaat.

**Õppetunnid:**

1. Murdmised tabasid **konkreetset konstruktsiooni**, mitte põhiülesannet. Mida lihtsam konstruktsioon, seda parem.
2. Uue algoritmi küpsemiseks kulub aastaid avalikku analüüsi.
3. Seetõttu kasutatakse üleminekul **hübriidi** (ptk 30.5) ja NIST hoiab varuvariante teisel matemaatikal.

**NIST-i lisaallkirjade konkurss.** Et allkirjad ei sõltuks ainult võredest, kuulutas NIST 2022. aastal välja lisakonkursi. 2026. aasta mais pääses kolmandasse vooru üheksa kandidaati: FAEST, HAWK, MAYO, MQOM, QR-UOV, SDitH, SNOVA, SQIsign ja UOV ([NIST](https://www.nist.gov/news-events/news/2026/05/nine-candidates-advance-third-round-additional-digital-signatures-pqc)). Sama aasta juulis võttis HAWK-i meeskond oma algoritmi tagasi, kui Anthropicu tehisintellektimudel leidis selles matemaatilise nõrkuse. Osa kandidaate (FAEST, MQOM, SDitH) kasutab nullteadmustõestusi: allkirjastaja tõestab, et teab näiteks AES-võtit, seda avaldamata. Kolmas voor kestab umbes kaks aastat.

### 32.8 Sümmeetriline krüptograafia ja eeljagatud võtmed

Sümmeetriline krüptograafia ja räsid ei vaja uusi algoritme, piisab pikematest võtmetest ja räsidest (ptk 30.3):

- krüpteerimiseks AES-256 või ChaCha20;
- räsiks SHA-384, SHA-512 või SHA-3;
- sõnumi autentimiseks HMAC-SHA-384 (HMAC – *Hash-based Message Authentication Code*).

CNSA 2.0 nõuab riigisaladuste kaitseks AES-256, SHA-384 või SHA-512, ML-KEM-1024, ML-DSA-87 ning püsivara allkirjastamiseks LMS-i või XMSS-i.

**Eeljagatud võti kui ajutine kvantkaitse.** Kui kaks osapoolt jagavad juba turvaliselt sümmeetrilist saladust, ei saa kvantarvuti seda avalikust liiklusest tuletada. Seda kasutab näiteks WireGuard: valikuline **PSK** (*Pre-Shared Key*) segatakse elliptkõverate võtmevahetusse. Kui PSK edastati turvaliselt (mitte e-postiga), on salvestatud liiklus kaitstud ka kvantarvuti eest. Projekt **Rosenpass** automatiseerib selle: see loob postkvantalgoritmidega (Classic McEliece ja ML-KEM) iga paari minuti järel uue PSK ja annab selle WireGuardile.

### 32.9 Kvantvõtmejaotus: füüsika matemaatika asemel

**QKD** (*Quantum Key Distribution*, kvantvõtmejaotus) kasutab võtme loomiseks üksikuid footoneid. Tuntuim protokoll on **BB84** (Charles Bennett ja Gilles Brassard, 1984):

1. Saatja saadab footoneid juhuslikult valitud polarisatsiooniga ühes kahest baasist (+ või ×).
2. Vastuvõtja mõõdab iga footonit juhuslikult valitud baasis.
3. Avalikul kanalil võrreldakse, **millist baasi** kasutati (mitte tulemusi). Alles jäävad ainult bitid, kus baasid kattusid.
4. Kvantfüüsika järgi muudab pealtkuulaja mõõtmine footoni olekut. Osa bitte võrreldakse avalikult: kui vigade osakaal on liiga suur, kuulati pealt ja võti visatakse ära.

QKD turvalisus põhineb füüsikaseadustel, mitte arvutusliku raskuse eeldusel. Praktikas on piiranguid palju:

- see vajab spetsiaalset riistvara ja fiiberliini või satelliiti; fiibris on ulatus ilma vahejaamadeta umbes 100 km;
- pikematel vahemaadel vajavad vahejaamad **usaldust**, sest neis on võti avatud kujul;
- avalik kanal tuleb **autentida**, selleks on vaja ikkagi kas eeljagatud võtit või postkvantallkirja;
- päris seadmeid on rünnatud teostuse vigade kaudu, näiteks detektorite pimestamisega laseriga;
- see jagab ainult võtme, mitte ei allkirjasta.

USA NSA, Prantsusmaa ANSSI (*Agence nationale de la sécurité des systèmes d'information*), Saksamaa BSI ja Suurbritannia NCSC (*National Cyber Security Centre*) soovitavad enamikus olukordades kasutada QKD asemel postkvantkrüptograafiat. Euroopa Liit ehitab siiski QKD katsevõrku EuroQCI (*European Quantum Communication Infrastructure*) riikide kõige kriitilisemate ühenduste jaoks.

| | Postkvantkrüptograafia | Kvantvõtmejaotus |
| --- | --- | --- |
| Turvalisuse alus | matemaatiline raskus | füüsikaseadused ja seadmete kvaliteet |
| Riistvara | olemasolevad arvutid | footoniallikad, detektorid, fiiber |
| Ulatus | piiramatu (internet) | u 100 km fiibris ilma vahejaamata |
| Allkirjad | jah | ei |
| Hind | tarkvarauuendus | kõrge |

### 32.10 Kus postkvantkrüptograafia täna töötab

| Valdkond | Lahendus | Seis 2026. aasta lõpus |
| --- | --- | --- |
| Veeb (TLS 1.3 – *Transport Layer Security*) | hübriid X25519MLKEM768 | brauserites ja suurtes sisuedastusvõrkudes vaikimisi sees |
| SSH (*Secure Shell*) | sntrup761x25519-sha512, mlkem768x25519-sha256 | OpenSSH-s vaikimisi alates versioonist 9.0, ML-KEM vaikimisi alates 10.0 |
| IPsec (*Internet Protocol Security*) / IKEv2 (*Internet Key Exchange version 2*) | lisavõtmevahetused ML-KEM-iga (RFC 9370) | tootjate uutes versioonides, tuleb sageli eraldi sisse lülitada |
| WireGuard | PSK, Rosenpass | lisatarkvara |
| Windows | ML-KEM ja ML-DSA CNG-s (*Cryptography API: Next Generation*) | üldkättesaadav Windows 11-s ja Windows Server 2025-s |
| Sõnumirakendused | Signal PQXDH (*Post-Quantum Extended Diffie–Hellman*) ja kolmikratas, Apple iMessage PQ3 | vaikimisi sees |
| Sertifikaadid ja PKI (*Public Key Infrastructure*) | ML-DSA, komposiitsertifikaadid | standardid valmimas, avalik veeb kasutab veel klassikalisi |

**SSH.** OpenSSH on pakkunud postkvantvõtmevahetust vaikimisi alates 2022. aastast, versioonis 9.9 lisandus `mlkem768x25519-sha256` ja versioonis 10.0 sai sellest vaikevalik ([OpenSSH](https://www.openssh.com/pq.html)). Alates versioonist 10.1 hoiatab klient iga ühenduse juures, mis postkvantvõtmevahetust ei kasuta:

```
** WARNING: connection is not using a post-quantum key exchange algorithm.
** This session may be vulnerable to "store now, decrypt later" attacks.
```

Hoiatus ilmub sageli vanemate võrguseadmete, Windowsi sisseehitatud SSH-serveri või vanade Linuxi serverite puhul. Lahendus on server uuendada, mitte hoiatus välja lülitada.

**Windows.** Microsoft tegi 2025. aasta novembri uuendusega ML-KEM-i ja ML-DSA üldkättesaadavaks Windows 11-s (24H2, 25H2) ja Windows Server 2025-s CNG teekide ja sertifikaatide funktsioonide kaudu; samad algoritmid on ka .NET 10-s ([Microsoft](https://techcommunity.microsoft.com/t5/microsoft-security-community/post-quantum-cryptography-apis-now-generally-available-on/ba-p/4469093)). 2026. aasta jooksul lisandusid AD CS-i (*Active Directory Certificate Services*) ML-DSA sertifikaadid ja hübriidne ML-KEM Schanneli TLS 1.3-s, mis on vaikimisi välja lülitatud ([Encryption Consulting](https://www.encryptionconsulting.com/microsoft-pqc-roadmap-windows-11-windows-server-2025/)).

**Sertifikaadid on raskem osa.** TLS-käepigistuses on tavaliselt 2–3 sertifikaati ja mitu allkirja. ML-DSA-ga kasvaks see kümnete kilobaitideni. Lahendusi on mitu:

- **komposiitsertifikaat**: ühes sertifikaadis on kaks võtit ja kaks allkirja (nt ML-DSA-65 + ECDSA – *Elliptic Curve Digital Signature Algorithm*); kehtib, kui mõlemad allkirjad kehtivad;
- **kaks paralleelset sertifikaati**: server saadab kliendile selle, mida klient toetab;
- **puhas ML-DSA**: kõige lihtsam, kuid kaotab hübriidi kaitse;
- **Merkle puu sertifikaadid**: Google ja Cloudflare katsetavad lahendust, kus üksikute allkirjade asemel tõendatakse sertifikaati Merkle puu autentimisteega.

**Teostuse vead.** Hea algoritm võib halvas teostuses lekkida. 2023.–2024. aastal leiti mitmest Kyberi teostusest viga **KyberSlash**: jagamistehte kestus sõltus salajasest väärtusest ja ajastuse mõõtmisega sai võtme kätte. Seetõttu:

- ära kirjuta krüptoalgoritme ise, kasuta auditeeritud teeke (OpenSSL 3.5+, BoringSSL, AWS-LC, SymCrypt, liboqs);
- uuenda teeke, sest parandused tulevad sinna;
- eelista FIPS-sertifitseeritud mooduleid, kui seda nõuab regulatsioon.

### 32.11 Kuidas algoritmi valida

| Olukord | Soovitus | Põhjus |
| --- | --- | --- |
| Veebiserver, SSH, VPN | hübriid X25519 + ML-KEM-768 | kaitse salvesta-nüüd-rünnaku vastu, hübriid kaitseb uue algoritmi vea eest |
| Riigisaladus, väga pikk säilitus | ML-KEM-1024, AES-256 | NIST-i tase 5, CNSA 2.0 |
| Kasutaja- ja serverisertifikaadid | ML-DSA-65 (üleminekul komposiit ECDSA-ga) | NIST-i peamine allkiri |
| Püsivara ja alglaaduri allkiri | LMS või XMSS, alternatiiv SLH-DSA | ainult räsi turvalisus, allkirju on vähe |
| Pikaajaline arhiiv, notariaalne allkiri | SLH-DSA | kõige konservatiivsem, suurus ei ole probleem |
| Väga piiratud ribalaius (IoT – *Internet of Things*) | FN-DSA (kui FIPS 206 on valmis) | väikseimad standardiseeritud allkirjad |
| Pikaajaline püsiv VPN-tunnel | ML-KEM + Classic McEliece või PSK | kaks erinevat matemaatikat |

> 🖱️ **Proovi ise:** [võtmete, kapslite ja allkirjade suurused](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/interaktiivne/32-postkvant.html#suurused). Võrdle klassikalisi ja postkvantalgoritme logaritmilisel ja lineaarsel skaalal.

### Näide: haigla krüptograafia ülevaatus

Haigla IT-osakond koostab peatüki 30 meetodil krüpto-inventuuri ja peab iga süsteemi jaoks algoritmi valima.

**Patsiendiportaal (TLS).** Veebiserver töötab Ubuntu 26.04-l OpenSSL 3.5-ga. Brauserid kasutavad juba X25519MLKEM768-t ja serveri poolel muudatust vaja ei ole. Sertifikaat jääb esialgu ECDSA-ks, sest avalik veeb ei toeta veel ML-DSA sertifikaate.

**Haiglatevaheline IPsec-tunnel.** Tunnel on aastaid püsiv ja kannab terviseandmeid, mille kaitse peab kestma aastakümneid. Tulemüüri uus tarkvaraversioon toetab IKEv2 lisavõtmevahetust ML-KEM-1024-ga. Lisaks seadistatakse mõlema otsa vahel eeljagatud võti, mis viiakse kohale füüsiliselt. Nii peaks ründaja murdma nii ECDH (*Elliptic Curve Diffie–Hellman*), ML-KEM-i kui ka PSK.

**Meditsiiniseadmete püsivara.** Tootja allkirjastab püsivara LMS-iga. Haigla lisab hankelepingusse nõude, et seadmete alglaadur kontrolliks postkvantallkirja.

**Pildiarhiiv (30 aastat).** Arhiivifailid krüpteeritakse AES-256-ga. Võtmed hoitakse HSM-is, mille tootja on lubanud ML-KEM-i toe järgmises püsivaras.

**Sisemine PKI.** Windows Server 2025 AD CS-is luuakse testkeskkonnas ML-DSA vahe-CA (CA – *Certificate Authority*) ja proovitakse, millised rakendused selliseid sertifikaate juba toetavad.

### Kokkuvõte

- Postkvantalgoritmid töötavad tavaarvutites ja põhinevad ülesannetel, millel puudub Shori algoritmile vajalik perioodiline struktuur.
- Võred (ML-KEM, ML-DSA, FN-DSA) tuginevad LWE ülesandele: võrranditele, millele on lisatud väike viga. Moodulvõred ja NTT teevad need kiireks ja võtmed mõõdukaks.
- ML-KEM kasutab Fujisaki–Okamoto teisendust aktiivsete rünnete vastu. ML-DSA kasutab Fiat–Shamiri katkestustega, et allkiri ei lekiks salajast võtit.
- Räsipõhised allkirjad (LMS, XMSS, SLH-DSA) on kõige konservatiivsemad. Olekuga variandid on ohtlikud, kui sama lehte kasutatakse kaks korda.
- Koodipõhine McEliece on murdmata 1978. aastast, kuid suurte võtmetega. HQC on ML-KEM-i varuvariant.
- SIKE ja Rainbow murti tavaarvutitega. Seetõttu kasutatakse üleminekul hübriide ja eri matemaatikal põhinevaid varuvariante.
- QKD põhineb füüsikal, kuid vajab eririistvara ja autenditud kanalit. Enamikus olukordades on PQC praktilisem.
- Postkvantvõtmevahetus on veebis, SSH-s ja Windowsis juba kasutusel. Sertifikaatide üleminek on alles algamas.

### Kontrollküsimused

1. Miks ei piisa uues algoritmis lihtsalt pikemast RSA-võtmest? Milline omadus peab postkvantalgoritmi aluseks oleval ülesandel olema?
2. Mis on võre ning mis vahe on hea ja halva baasi vahel? Kuidas on see seotud avaliku ja privaatvõtmega?
3. Selgita LWE ülesannet. Miks muudab väike viga Gaussi meetodi kasutuks?
4. Mis vahe on puhtal LWE-l, Ring-LWE-l ja Module-LWE-l? Miks valiti ML-KEM-i jaoks moodulvõred?
5. Kirjelda ML-KEM-i kapseldamist ja avamist. Miks saab Jaan biti tagasi, kuigi arvutustes on vead?
6. Milleks on Fujisaki–Okamoto teisendus ja mida tähendab kaudne tagasilükkamine?
7. Miks lükkab ML-DSA allkirjastaja osa allkirju tagasi ja alustab uuesti?
8. Miks on Lamporti allkiri ühekordne? Kuidas Merkle puu selle probleemi lahendab?
9. Mis vahe on olekuga (LMS, XMSS) ja olekuta (SLH-DSA) räsiallkirjal? Millal on olekuga allkiri ohtlik?
10. Mis õppetunni andsid SIKE ja Rainbow murdmised?
11. Miks ei asenda kvantvõtmejaotus postkvantkrüptograafiat?
12. Kuidas saab WireGuardi eeljagatud võti kaitsta salvesta-nüüd-rünnaku eest?

### Valikküsimused

1. Millisel matemaatilisel ülesandel põhineb ML-KEM? a) suurte arvude tegurdamisel b) moodulvõrede LWE ülesandel c) elliptkõvera diskreetsel logaritmil d) räsifunktsiooni kokkupõrkel
2. Milline algoritm tugineb ainult räsifunktsiooni turvalisusele? a) ML-DSA b) HQC c) SLH-DSA d) FN-DSA
3. Mis juhtub, kui olekuga räsiallkirjas (LMS) kasutatakse sama ühekordset võtit kaks korda? a) allkiri muutub pikemaks b) ründaja võib saada võimaluse allkirju võltsida c) midagi, see on lubatud d) avalik võti muutub
4. Miks valis NIST HQC ML-KEM-i varuvariandiks? a) HQC on kiirem b) HQC põhineb teistsugusel matemaatikal (veaparanduskoodid) c) HQC-l on väiksemad võtmed d) HQC on kvantkrüptograafia
5. Mis on QKD peamine praktiline piirang? a) see ei tööta Windowsis b) see vajab eririistvara, piiratud ulatusega fiiberit ja autenditud kanalit c) Shori algoritm murrab selle d) see töötab ainult allkirjadega

### Praktiline ülesanne

**Postkvantalgoritmid seestpoolt.** Tööd tehakse WSL-is (*Windows Subsystem for Linux*) Ubuntu 26.04 või Kali Linuxiga. Python 3 on seal olemas, OpenSSL peab olema vähemalt 3.5 (`openssl version`).

**1. LWE mänguversioon.** Salvesta fail `lwe_mangu.py` ja käivita `python3 lwe_mangu.py`. Skript loob väikese LWE võtmepaari (8 mõõdet, q = 97), krüpteerib viis bitti ja proovib seejärel salajast vektorit Gaussi meetodiga leida nii ilma veata kui ka veaga.

```python
# lwe_mangu.py – LWE mänguversioon (Regevi skeem, 2005)
import random

n, q, m = 8, 97, 20                  # mõõde, moodul, võrrandite arv

def skalaar(a, s):
    return sum(x * y for x, y in zip(a, s)) % q

# 1. Võtmed: salajane vektor s ja avalik võti (A, b), kus b = A·s + e (mod q)
s = [random.randrange(q) for _ in range(n)]
A = [[random.randrange(q) for _ in range(n)] for _ in range(m)]
e = [random.choice([-1, 0, 1]) for _ in range(m)]          # väike viga
b = [(skalaar(A[i], s) + e[i]) % q for i in range(m)]

# 2. Krüpteerimine: vali juhuslik alamhulk ridu ja liida need kokku
def krupteeri(bitt):
    valik = [i for i in range(m) if random.random() < 0.5]
    u = [sum(A[i][j] for i in valik) % q for j in range(n)]
    v = (sum(b[i] for i in valik) + bitt * (q // 2)) % q
    return u, v

# 3. Dekrüpteerimine: v - u·s = (vigade summa) + bitt·q/2
def dekrupteeri(u, v):
    jaak = (v - skalaar(u, s)) % q
    return 0 if min(jaak, q - jaak) < q // 4 else 1

for bitt in [0, 1, 1, 0, 1]:
    u, v = krupteeri(bitt)
    print(f"bitt {bitt} -> šifritekst v={v:2d} -> dekrüpteeritud {dekrupteeri(u, v)}")
print("Salajane s:", s)
print("Vead e:    ", e)

# 4. Rünnak: lahenda n võrrandit Gaussi meetodiga (mod q)
def gauss(read, parem):
    M = [rida[:] + [p] for rida, p in zip(read, parem)]
    for k in range(n):
        p = next((i for i in range(k, n) if M[i][k] % q), None)
        if p is None:
            return None                      # võrrandid pole sõltumatud
        M[k], M[p] = M[p], M[k]
        inv = pow(M[k][k], -1, q)
        M[k] = [x * inv % q for x in M[k]]
        for i in range(n):
            if i != k:
                M[i] = [(x - M[i][k] * y) % q for x, y in zip(M[i], M[k])]
    return [M[i][n] for i in range(n)]

ilma_veata = [skalaar(A[i], s) for i in range(m)]
for algus in range(m - n + 1):               # otsi n sõltumatut võrrandit
    read = A[algus:algus + n]
    if gauss(read, ilma_veata[algus:algus + n]):
        print("Rünnak ilma veata:", gauss(read, ilma_veata[algus:algus + n]))
        print("Rünnak veaga:     ", gauss(read, b[algus:algus + n]))
        break
```

Skripti olulised kohad:

- `b = A·s + e` on avalik võti. Ilma `e`-ta oleks see tavaline lineaarvõrrandisüsteem.
- `krupteeri` liidab juhuslikult valitud read kokku. Vigade summa jääb väikeseks (kuni 20), sest iga viga on −1, 0 või 1.
- `dekrupteeri` lahutab `u·s`. Alles jääb vigade summa (bitt 0) või vigade summa + 48 (bitt 1). Kui jääk on lähemal nullile kui q/4, on bitt 0.
- `gauss` on tavaline Gaussi elimineerimine, kus jagamise asemel korrutatakse pöördelemendiga mod q (`pow(x, -1, q)`).

**2. Lamporti allkiri.** Salvesta fail `lamport.py` ja käivita.

```python
# lamport.py – Lamporti ühekordne allkiri (1979): ainult räsifunktsioon
import hashlib, os

H = lambda x: hashlib.sha256(x).digest()

# Võtmed: 256 paari juhuslikke saladusi; avalik võti = nende räsid
salajane = [(os.urandom(32), os.urandom(32)) for _ in range(256)]
avalik = [(H(a), H(b)) for a, b in salajane]

def bitid(sonum):
    d = H(sonum)
    return [(d[i // 8] >> (7 - i % 8)) & 1 for i in range(256)]

def allkirjasta(sonum):
    # iga räsi biti kohta avalikustatakse paarist üks saladus
    return [salajane[i][bitt] for i, bitt in enumerate(bitid(sonum))]

def kontrolli(sonum, allkiri):
    return all(H(allkiri[i]) == avalik[i][bitt] for i, bitt in enumerate(bitid(sonum)))

sonum = b"Otsus nr 12"
allkiri = allkirjasta(sonum)
print("Allkiri kehtib:", kontrolli(sonum, allkiri))
print("Võltsitud sõnum kehtib:", kontrolli(b"Otsus nr 13", allkiri))
print("Avaliku võtme suurus:", 256 * 2 * 32, "baiti; allkirja suurus:", 256 * 32, "baiti")
```

- `bitid` muudab SHA-256 räsi 256 bitiks: `d[i // 8]` valib baidi ja `>> (7 - i % 8) & 1` selle baidi õige biti.
- `allkirjasta` valib iga biti kohta paarist ühe saladuse.
- `kontrolli` räsib iga avalikustatud saladuse ja võrdleb seda avaliku võtme vastava räsiga.

**3. SLH-DSA ja ML-DSA võrdlus OpenSSL-is.**

```bash
echo 'Otsus nr 12' > otsus.txt
for alg in ML-DSA-65 SLH-DSA-SHA2-128s SLH-DSA-SHA2-128f; do
  openssl genpkey -algorithm $alg -out $alg.key
  openssl pkey -in $alg.key -pubout -out $alg.pub
  /usr/bin/time -f "$alg allkirjastamine: %e s" \
    openssl pkeyutl -sign -rawin -inkey $alg.key -in otsus.txt -out $alg.sig
  openssl pkeyutl -verify -rawin -pubin -inkey $alg.pub -in otsus.txt -sigfile $alg.sig
done
ls -l *.pub *.sig
```

- `for alg in …` kordab samu käske kolme algoritmiga.
- `genpkey` loob privaatvõtme, `pkey -pubout` eraldab sellest avaliku võtme.
- `/usr/bin/time -f` mõõdab allkirjastamise aega (koos OpenSSL-i käivitusega).
- `ls -l` näitab avalike võtmete ja allkirjade suurusi baitides.

Vasta:

1. Käivita `lwe_mangu.py` mitu korda. Kas dekrüpteerimine õnnestus alati? Kas Gaussi meetod leidis ilma veata õige `s`-i ja veaga mitte?
2. Muuda `lwe_mangu.py`-s viga suuremaks: `random.choice([-5, -3, 0, 3, 5])`. Mis juhtub dekrüpteerimisega ja miks? Kuidas on see seotud ML-KEM-i dekrüpteerimise vea tõenäosusega?
3. Allkirjasta `lamport.py`-s sama võtmega teine sõnum. Mitu saladuspaari on nüüd mõlemalt poolt avalikud? (Vihje: loenda bitid, mis kahes räsis erinevad.)
4. Võrdle ML-DSA-65, SLH-DSA-128s ja SLH-DSA-128f avaliku võtme ja allkirja suurust ning allkirjastamise aega. Millist kasutaksid püsivara allkirjastamiseks ja millist TLS-sertifikaadis?

### Iseseisvad ülesanded

**1. Algoritmiperekonna ülevaade.** Vali üks perekond: võred, räsid, koodid, mitmemõõtmelised polünoomid või isogeeniad. Kirjelda 1–2 leheküljel aluseks olevat ülesannet, kõige olulisemat algoritmi, selle võtme ja allkirja või kapsli suurust, teadaolevaid rünnakuid ning kasutust 2026. aastal. **Esita:** kirjeldus koos vähemalt kolme allikaviitega, millest üks on NIST-i või IETF-i (*Internet Engineering Task Force*) dokument.

**2. Postkvantvõimekuse kaardistus.** Kontrolli oma õppelabori või kodu seadmetes, milliseid postkvantalgoritme need toetavad: `ssh -Q kex` Linuxis ja WSL-is, OpenSSH serveri `ssh -v` väljund, brauseris [pq.cloudflareresearch.com](https://pq.cloudflareresearch.com/), Windowsis versioon (`winver`) ja OpenSSH versioon (`ssh -V`), ruuteri või tulemüüri tootja dokumentatsioon. **Esita:** tabel (seade, tarkvara versioon, postkvantvõtmevahetus jah või ei, allkirjad jah või ei) ja kolm soovitust koos põhjendusega peatüki 32.11 tabeli põhjal.

### Viited

- NIST. [FIPS 203: ML-KEM](https://csrc.nist.gov/pubs/fips/203/final); [FIPS 204: ML-DSA](https://csrc.nist.gov/pubs/fips/204/final); [FIPS 205: SLH-DSA](https://csrc.nist.gov/pubs/fips/205/final) (2024).
- NIST. [SP 800-208: Recommendation for Stateful Hash-Based Signature Schemes](https://csrc.nist.gov/pubs/sp/800/208/final) (2020).
- NIST (2025). [NIST Selects HQC as Fifth Algorithm for Post-Quantum Encryption](https://www.nist.gov/news-events/news/2025/03/nist-selects-hqc-fifth-algorithm-post-quantum-encryption).
- NIST (2026). [Nine Candidates Advance to the Third Round of the Additional Digital Signatures](https://www.nist.gov/news-events/news/2026/05/nine-candidates-advance-third-round-additional-digital-signatures-pqc).
- IETF (2026). [RFC 9958: Post-Quantum Cryptography for Engineers](https://datatracker.ietf.org/doc/rfc9958/).
- OpenSSH. [Post-Quantum Cryptography](https://www.openssh.com/pq.html).
- Microsoft (2025). [Post-Quantum Cryptography APIs Now Generally Available on Microsoft Platforms](https://techcommunity.microsoft.com/t5/microsoft-security-community/post-quantum-cryptography-apis-now-generally-available-on/ba-p/4469093).
- Regev, O. (2005). On Lattices, Learning with Errors, Random Linear Codes, and Cryptography. *STOC 2005*.
- Beullens, W. (2022). [Breaking Rainbow Takes a Weekend on a Laptop](https://eprint.iacr.org/2022/214). *CRYPTO 2022*.
- Castryck, W., Decru, T. (2022). [An Efficient Key Recovery Attack on SIDH](https://eprint.iacr.org/2022/975). *EUROCRYPT 2023*.
- Bernstein, D. J., Lange, T. (2017). Post-quantum cryptography. *Nature*, 549, 188–194.

> 🧪 **Test:** [peatüki 32 interaktiivne test](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/interaktiivne/32-test.html).

---

[← 31. UUS: Küberturbe õigus- ja juhtimisraamistik](31-oigus-ja-juhtimisraamistik.md) · [Sisukord](../README.md)
