// Teemakataloog: kat OS/KT/MUU; tunnid t = täiskasvanud, n = noored (akadeemilised tunnid); prio = soovitusjärjekord kategooria sees
window.TEEMAD = [
 {
  "id": "KH",
  "nr": "–",
  "pealkiri": "Kordamine ja lõpphindamine",
  "kat": "MUU",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 0,
  "eeldab": [],
  "alateemad": [
   "kursuse kokkuvõte",
   "lõputest või praktiline arvestus",
   "tagasiside kursusele"
  ],
  "materjal": [],
  "jrk": 999
 },
 {
  "id": "01",
  "nr": "1",
  "pealkiri": "Windowsi ajalugu",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 1,
  "eeldab": [],
  "alateemad": [
   "MS-DOS",
   "Esimesed Windowsi versioonid",
   "Windows NT",
   "NT-põhised Windowsi versioonid",
   "Windows Server"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/01-windowsi-ajalugu.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/01-ajajoon.html"
   ],
   [
    "test",
    "../interaktiivne/01-test.html"
   ]
  ],
  "jrk": 2
 },
 {
  "id": "02",
  "nr": "2",
  "pealkiri": "Operatsioonisüsteemi ülesanded",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 3,
  "eeldab": [],
  "alateemad": [
   "Arvuti ülesehitusest",
   "Operatsioonisüsteemi kesksed ülesanded"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/02-os-i-ulesanded.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/02-os-ulesanded.html"
   ],
   [
    "test",
    "../interaktiivne/02-test.html"
   ]
  ],
  "jrk": 3
 },
 {
  "id": "03",
  "nr": "3",
  "pealkiri": "Windowsi põhimõisted",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 10,
  "eeldab": [
   "02"
  ],
  "alateemad": [
   "Windows API",
   ".NET",
   "Objektid ja pidemed",
   "Windows töötab kahes režiimis",
   "Programm, protsess ja lõim",
   "Teenused, funktsioonid ja rutiinid",
   "Unicode"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/03-pohimoisted.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/03-pohimoisted.html"
   ],
   [
    "test",
    "../interaktiivne/03-test.html"
   ]
  ],
  "jrk": 4
 },
 {
  "id": "04a",
  "nr": "4.1–4.11",
  "pealkiri": "Windowsi arhitektuur",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 4
  },
  "prio": 11,
  "eeldab": [
   "03"
  ],
  "alateemad": [
   "Windows NT disainieesmärgid",
   "Windowsi ülesehitus",
   "Kasutajarežiim",
   "Tuumarežiim",
   "Käivitava süsteemi teenused",
   "Tuum",
   "Riistvara abstraktsioonikiht (HAL)",
   "Draiverid",
   "Akna- ja graafikasüsteem",
   "Süsteemiprotsessid",
   "Virtualiseerimispõhine turve (VBS)"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/04-arhitektuur.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/04-arhitektuur.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/kasutaja-ja-tuumareziim.html"
   ],
   [
    "test",
    "../interaktiivne/04-test.html"
   ]
  ],
  "jrk": 5
 },
 {
  "id": "04b",
  "nr": "4.12",
  "pealkiri": "Arvuti alglaadimine toitenupust töölauani",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 2,
  "eeldab": [],
  "alateemad": [
   "UEFI ja Secure Boot",
   "alglaadur ja tuuma käivitamine",
   "alglaadimine võrgust (PXE)"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/04-arhitektuur.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/alglaadimine.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/pxe-alglaadimine.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/paigaldus-yle-vorgu.html"
   ],
   [
    "test",
    "../interaktiivne/04-test.html"
   ]
  ],
  "jrk": 6
 },
 {
  "id": "L1",
  "nr": "Labor 1",
  "pealkiri": "Labor: Debiani paigaldus üle võrgu (PXE) VirtualBoxis",
  "kat": "OS",
  "tunnid": {
   "t": 4,
   "n": 4
  },
  "prio": 7,
  "eeldab": [
   "04b"
  ],
  "alateemad": [
   "NAT-võrk ja DHCP",
   "TFTP ja netboot",
   "paigaldus üle võrgu"
  ],
  "materjal": [
   [
    "labor",
    "../laborid/labor-01-pxe-paigaldus.html"
   ]
  ],
  "jrk": 7
 },
 {
  "id": "05",
  "nr": "5",
  "pealkiri": "Süsteemimehhanismid",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 20,
  "eeldab": [
   "04a"
  ],
  "alateemad": [
   "Katkestused",
   "Erindid",
   "Objektihaldur",
   "32-bitised rakendused 64-bitises süsteemis ja ARM64"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/05-susteemimehhanismid.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/05-susteemimehhanismid.html"
   ],
   [
    "test",
    "../interaktiivne/05-test.html"
   ]
  ],
  "jrk": 8
 },
 {
  "id": "06",
  "nr": "6",
  "pealkiri": "Andmehaldus: register ja konfiguratsioonihaldur",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 19,
  "eeldab": [
   "03"
  ],
  "alateemad": [
   "Register",
   "Konfiguratsioonihaldur",
   "Seadistuse haldus tänapäeval"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/06-register.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/06-register.html"
   ],
   [
    "test",
    "../interaktiivne/06-test.html"
   ]
  ],
  "jrk": 9
 },
 {
  "id": "07",
  "nr": "7",
  "pealkiri": "Protsessid, lõimed ja tööd",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 4
  },
  "prio": 4,
  "eeldab": [
   "02"
  ],
  "alateemad": [
   "Protsessid",
   "Lõimed",
   "Kiud",
   "Tööd",
   "Protsessihaldur",
   "Mitmeülesandelisus",
   "Protsessidevaheline suhtlus"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/07-protsessid-ja-loimed.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/07-protsessid.html"
   ],
   [
    "test",
    "../interaktiivne/07-test.html"
   ]
  ],
  "jrk": 10
 },
 {
  "id": "08",
  "nr": "8",
  "pealkiri": "Lõimede sünkroniseerimine",
  "kat": "OS",
  "tunnid": {
   "t": 4,
   "n": 4
  },
  "prio": 17,
  "eeldab": [
   "07"
  ],
  "alateemad": [
   "Koostöötavad lõimed",
   "Konkureerivad lõimed",
   "Kriitiline piirkond",
   "Vastastikune välistamine ja aatomikäsud",
   "Semafor",
   "Mutex",
   "Sündmus",
   "Tüüpilised vead",
   "Sünkroniseerimismehhanismid Windowsis"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/08-sunkroniseerimine.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/08-sunkroniseerimine.html"
   ],
   [
    "test",
    "../interaktiivne/08-test.html"
   ]
  ],
  "jrk": 11
 },
 {
  "id": "09",
  "nr": "9",
  "pealkiri": "Protsesside planeerimine ühel protsessoril",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 15,
  "eeldab": [
   "07"
  ],
  "alateemad": [
   "Protsessori vabatahtlik ja sunnitud loovutamine",
   "Mitte-eelistav planeerimine",
   "Eelistav planeerimine",
   "Planeerimine eri operatsioonisüsteemides",
   "Kontekstivahetus",
   "Kvant",
   "Planeerimine Windowsis"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/09-planeerimine-uhel-protsessoril.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/09-planeerimine.html"
   ],
   [
    "test",
    "../interaktiivne/09-test.html"
   ]
  ],
  "jrk": 12
 },
 {
  "id": "10",
  "nr": "10",
  "pealkiri": "Planeerimine mitmel protsessoril",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 22,
  "eeldab": [
   "09"
  ],
  "alateemad": [
   "Mitmetuumalised protsessorid",
   "Mitme protsessori organiseerimine",
   "Sümmeetriline multitöötlus",
   "Mitu protsessorit ja sünkroniseerimine",
   "Planeerimine mitmel protsessoril",
   "Mitmetöötlus Windowsis"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/10-planeerimine-mitmel-protsessoril.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/10-mitu-protsessorit.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/planeerimine-mitmel-tuumal.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/vale-jagamine.html"
   ],
   [
    "test",
    "../interaktiivne/10-test.html"
   ]
  ],
  "jrk": 13
 },
 {
  "id": "11",
  "nr": "11",
  "pealkiri": "Ummikud",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 23,
  "eeldab": [
   "08"
  ],
  "alateemad": [
   "Ummikute näited",
   "Ummiku tekkimise tingimused",
   "Kuidas OS ummikuid käsitleb",
   "Tööriistad ummikute leidmiseks"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/11-ummikud.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/11-ummikud.html"
   ],
   [
    "test",
    "../interaktiivne/11-test.html"
   ]
  ],
  "jrk": 14
 },
 {
  "id": "12",
  "nr": "12",
  "pealkiri": "Mäluhaldus",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 4
  },
  "prio": 5,
  "eeldab": [
   "07"
  ],
  "alateemad": [
   "Saalimine",
   "Mälumudelid",
   "Virtuaalmälu",
   "Mäluhaldus Windowsis",
   "Mäluhaldur",
   "Kuhjahaldur",
   "Pinud"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/12-maluhaldus.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/12-maluhaldus.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/maluhaldus.html"
   ],
   [
    "test",
    "../interaktiivne/12-test.html"
   ]
  ],
  "jrk": 15
 },
 {
  "id": "13",
  "nr": "13",
  "pealkiri": "Vahemälu",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 21,
  "eeldab": [
   "12"
  ],
  "alateemad": [
   "Põhimõisted",
   "Vahemälude hierarhia",
   "Vahemäluhaldur",
   "Vahemälud mujal Windowsis",
   "Vahemälu ja turvalisus"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/13-vahemalu.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/13-vahemalu.html"
   ],
   [
    "test",
    "../interaktiivne/13-test.html"
   ]
  ],
  "jrk": 16
 },
 {
  "id": "14",
  "nr": "14",
  "pealkiri": "Sisend ja väljund",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 4
  },
  "prio": 16,
  "eeldab": [
   "04a"
  ],
  "alateemad": [
   "S/V probleemid",
   "Plokkseadmed ja märkseadmed",
   "Andmevood",
   "S/V vigade käsitlemine",
   "Sünkroonne ja asünkroonne S/V",
   "Puhvri kasutamine",
   "Küsitlus",
   "Katkestused",
   "Otsemälupöördus",
   "S/V-seadmete draiverid",
   "S/V Windowsis",
   "S/V-haldur",
   "Plug and Play haldur",
   "Toitehaldur"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/14-sisend-valjund.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/14-sisend-valjund.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/kysitlus-katkestus-dma.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/faili-lugemine-irp.html"
   ],
   [
    "test",
    "../interaktiivne/14-test.html"
   ]
  ],
  "jrk": 17
 },
 {
  "id": "15a",
  "nr": "15.1–15.7",
  "pealkiri": "Failisüsteemid Windowsis",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 4
  },
  "prio": 6,
  "eeldab": [],
  "alateemad": [
   "FAT",
   "NTFS",
   "ReFS ja Dev Drive",
   "SSD-ketaste tugi",
   "Optiliste ketaste ja tõmmisfailide failisüsteemid",
   "Pilvefailid",
   "Faili elutsükkel Windowsis: salvestamine, avamine ja kustutamine"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/15-failisusteemid.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/15-failisusteemid.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/logi-ja-kirjutamisel-kopeerimine.html"
   ],
   [
    "test",
    "../interaktiivne/15-test.html"
   ]
  ],
  "jrk": 18
 },
 {
  "id": "15b",
  "nr": "15.8–15.10",
  "pealkiri": "Failihaldus Linuxis ja macOS-is, võrdlus",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 9,
  "eeldab": [
   "15a"
  ],
  "alateemad": [
   "Failihaldus Linuxis",
   "Failihaldus macOS-is",
   "Võrdlus: salvestamine, avamine ja kustutamine"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/15-failisusteemid.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/faili-salvestamine-ntfs-ext4-apfs.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/faili-kustutamine.html"
   ]
  ],
  "jrk": 19
 },
 {
  "id": "16",
  "nr": "16",
  "pealkiri": "Salvestushaldus",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 12,
  "eeldab": [
   "15a"
  ],
  "alateemad": [
   "Salvestamine kettal",
   "Kõvaketaste korraldus",
   "Andmete salvestamine serverites",
   "Varundus"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/16-salvestushaldus.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/16-salvestushaldus.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/raid.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/varundus.html"
   ],
   [
    "test",
    "../interaktiivne/16-test.html"
   ]
  ],
  "jrk": 20
 },
 {
  "id": "L2",
  "nr": "Labor 2",
  "pealkiri": "Labor: kettahaldus Linuxis – LVM kahe lisakettaga",
  "kat": "OS",
  "tunnid": {
   "t": 4,
   "n": 4
  },
  "prio": 25,
  "eeldab": [
   "15a"
  ],
  "alateemad": [
   "füüsilised köited ja köitegrupp",
   "loogilised köited ja fstab",
   "RAID ja varunduse arutelu"
  ],
  "materjal": [
   [
    "labor",
    "../laborid/labor-02-lvm.html"
   ]
  ],
  "jrk": 21,
  "alternatiiv": "L3"
 },
 {
  "id": "L3",
  "nr": "Labor 3",
  "pealkiri": "Labor: failiserveri kettad LVM-iga (FAILISERVER)",
  "kat": "OS",
  "tunnid": {
   "t": 4,
   "n": 4
  },
  "prio": 8,
  "eeldab": [
   "15a"
  ],
  "alateemad": [
   "NAT-võrk ja SSH",
   "köitegrupp ja kolm köidet",
   "ketta lisamine ja köidete suurendamine"
  ],
  "materjal": [
   [
    "labor",
    "../laborid/labor-03-lvm-failiserver.html"
   ]
  ],
  "jrk": 22,
  "alternatiiv": "L2"
 },
 {
  "id": "17",
  "nr": "17",
  "pealkiri": "Võrguvõimalused Windowsis",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 4
  },
  "prio": 13,
  "eeldab": [],
  "alateemad": [
   "Võrguteenused",
   "Võrgu-API-d",
   "Võrgudraiverid Windowsis",
   "Autentimine võrgus: NTLM-ist Kerberoseni"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/17-vork.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/17-vork.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/paketi-teekond.html"
   ],
   [
    "test",
    "../interaktiivne/17-test.html"
   ]
  ],
  "jrk": 23
 },
 {
  "id": "18",
  "nr": "18",
  "pealkiri": "Windowsi turvalisus",
  "kat": "KT",
  "tunnid": {
   "t": 4,
   "n": 4
  },
  "prio": 2,
  "eeldab": [],
  "alateemad": [
   "Turvalisus arvutisüsteemides",
   "Turvalisus Windows NT-s",
   "Turvamehhanismid Windowsis",
   "Kaitse nuhkvara ja pahavara eest",
   "Viirusekaitse",
   "Windowsi tulemüür",
   "Windows Update"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/18-turvalisus.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/18-turvalisus.html"
   ],
   [
    "test",
    "../interaktiivne/18-test.html"
   ]
  ],
  "jrk": 24
 },
 {
  "id": "19",
  "nr": "19",
  "pealkiri": "Kui Windows jookseb kokku",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 18,
  "eeldab": [
   "04a"
  ],
  "alateemad": [
   "Sinisest ekraanist mustani",
   "Mõned põhjused, miks Windows jookseb kokku",
   "Windowsi töökindluse algatus",
   "Mälutõmmised süsteemikrahhi korral",
   "Tõrkeotsingu metoodika",
   "Võrdlus: Linux ja macOS"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/19-krahhid.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/19-krahhid.html"
   ],
   [
    "test",
    "../interaktiivne/19-test.html"
   ]
  ],
  "jrk": 25
 },
 {
  "id": "20",
  "nr": "20",
  "pealkiri": "Virtualiseerimine, konteinerid ja WSL",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 4
  },
  "prio": 14,
  "eeldab": [],
  "alateemad": [
   "Hüperviisorid",
   "Hyper-V arhitektuur",
   "Konteinerid",
   "Windows Sandbox",
   "Windowsi alamsüsteem Linuxile (WSL)",
   "Pilvearvutid"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/20-virtualiseerimine-konteinerid-wsl.html"
   ]
  ],
  "jrk": 26
 },
 {
  "id": "21",
  "nr": "21",
  "pealkiri": "Tehisintellekt operatsioonisüsteemis",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 24,
  "eeldab": [],
  "alateemad": [
   "Miks AI jõuab operatsioonisüsteemi",
   "Riistvara: NPU ja Copilot+ arvutid",
   "AI-funktsioonid Windowsis",
   "AI arendaja jaoks",
   "AI-agendid ja Model Context Protocol",
   "AI süsteemihalduses",
   "Privaatsus ja regulatsioon"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/21-tehisintellekt.html"
   ]
  ],
  "jrk": 27
 },
 {
  "id": "22",
  "nr": "22",
  "pealkiri": "Küberturve tänapäeva Windowsis",
  "kat": "KT",
  "tunnid": {
   "t": 2,
   "n": 4
  },
  "prio": 4,
  "eeldab": [
   "24"
  ],
  "alateemad": [
   "Ohumaastik",
   "Null-usaldus",
   "Windowsi karmistamine",
   "Logid ja tuvastamine",
   "Intsidendile reageerimine",
   "AI küberturbes – mõlemal pool",
   "Eesti nõuded"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/22-kuberturve.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/null-usaldus.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/logidest-ryndeni.html"
   ]
  ],
  "jrk": 28
 },
 {
  "id": "23",
  "nr": "23",
  "pealkiri": "Windows, Linux ja macOS võrdluses",
  "kat": "OS",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 14.5,
  "eeldab": [],
  "alateemad": [
   "Kolm süsteemi 2026. aasta sügisel",
   "Päritolu ja arhitektuur",
   "Koondtabel",
   "Failisüsteemi puu",
   "Õigusemudel",
   "Tarkvara paigaldus ja uuendused",
   "Käsurea vasted"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/23-windows-linux-macos.html"
   ]
  ],
  "jrk": 29
 },
 {
  "id": "24",
  "nr": "24",
  "pealkiri": "Küberturbe põhimõisted ja ründevektorid",
  "kat": "KT",
  "tunnid": {
   "t": 4,
   "n": 4
  },
  "prio": 1,
  "eeldab": [],
  "alateemad": [
   "Infoturve, küberturve ja ründajad",
   "Turvaomadused: CIA kolmik",
   "Vara, oht, nõrkus, ekspluit ja risk",
   "Ründepind",
   "Ründevektorid",
   "Ründe käik: Cyber Kill Chain ja MITRE ATT&CK",
   "Võrgu- ja rakenduseründed",
   "Kaitse kihtidena"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/24-kuberturbe-pohimoisted.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/24-sql-syst-ja-xss.html"
   ],
   [
    "test",
    "../interaktiivne/24-test.html"
   ]
  ],
  "jrk": 30
 },
 {
  "id": "25",
  "nr": "25",
  "pealkiri": "Krüptograafia ajalugu ja põhimõisted",
  "kat": "KT",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 5,
  "eeldab": [],
  "alateemad": [
   "Põhimõisted",
   "Kerckhoffsi printsiip",
   "Ajalugu",
   "Kaasaegse krüptograafia kaart",
   "Juhuslikkus: krüptograafia nähtamatu alus",
   "Mida krüptograafia ei lahenda"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/25-kruptograafia-ajalugu.html"
   ],
   [
    "test",
    "../interaktiivne/25-test.html"
   ]
  ],
  "jrk": 31
 },
 {
  "id": "26",
  "nr": "26",
  "pealkiri": "Sümmeetriline krüpteerimine",
  "kat": "KT",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 6,
  "eeldab": [
   "25"
  ],
  "alateemad": [
   "Põhimõte ja võtmejagamise probleem",
   "Plokk- ja voošifrid",
   "AES",
   "Töörežiimid",
   "Võtmed tulevad juhuslikkusest või paroolist",
   "Võtmehaldus ja võtmehierarhia",
   "Sümmeetriline krüpteerimine Windowsis"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/26-summeetriline-kruptograafia.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/26-aes.html"
   ],
   [
    "test",
    "../interaktiivne/26-test.html"
   ]
  ],
  "jrk": 32
 },
 {
  "id": "27",
  "nr": "27",
  "pealkiri": "Räsimine, sool ja paroolide hoidmine",
  "kat": "KT",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 3,
  "eeldab": [
   "25"
  ],
  "alateemad": [
   "Räsifunktsiooni omadused",
   "Räsimine ei ole krüpteerimine",
   "Paroolide hoidmine",
   "Terviklus: kontrollsumma ja HMAC",
   "Muud räside kasutusalad"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/27-rasimine-ja-paroolid.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/27-murdmisaeg.html"
   ],
   [
    "test",
    "../interaktiivne/27-test.html"
   ]
  ],
  "jrk": 33
 },
 {
  "id": "28",
  "nr": "28",
  "pealkiri": "Asümmeetriline krüptograafia ja Diffie–Hellmani võtmevahetus",
  "kat": "KT",
  "tunnid": {
   "t": 2,
   "n": 4
  },
  "prio": 7,
  "eeldab": [
   "26"
  ],
  "alateemad": [
   "Võtmepaar",
   "Diffie–Hellmani võtmevahetus",
   "RSA",
   "Elliptkõverad ja võtmepikkused",
   "Hübriidkrüpteerimine",
   "Asümmeetriline krüptograafia igapäevas"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/28-asummeetriline-kruptograafia.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/28-arvutused.html"
   ],
   [
    "test",
    "../interaktiivne/28-test.html"
   ]
  ],
  "jrk": 34
 },
 {
  "id": "29",
  "nr": "29",
  "pealkiri": "Digiallkiri, sertifikaadid, PKI ja TLS",
  "kat": "KT",
  "tunnid": {
   "t": 2,
   "n": 4
  },
  "prio": 8,
  "eeldab": [
   "27",
   "28"
  ],
  "alateemad": [
   "Digiallkiri",
   "Sertifikaadid ja usaldusahel",
   "TLS ja HTTPS",
   "Eesti e-identiteet"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/29-digiallkiri-pki-tls.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/29-pki.html"
   ],
   [
    "test",
    "../interaktiivne/29-test.html"
   ]
  ],
  "jrk": 35
 },
 {
  "id": "30",
  "nr": "30",
  "pealkiri": "Postkvantkrüptograafia ja krüptograafia tulevik",
  "kat": "KT",
  "tunnid": {
   "t": 2,
   "n": 2
  },
  "prio": 10,
  "eeldab": [
   "28"
  ],
  "alateemad": [
   "Kvantarvuti lühidalt",
   "Miks tegeleda sellega juba täna",
   "Mida kvantarvuti murrab",
   "NIST-i standardid",
   "Hübriidne üleminek",
   "Krüptopaindlikkus ja üleminekuplaan"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/30-postkvantkruptograafia.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/kvant-vs-klassika.html"
   ]
  ],
  "jrk": 36
 },
 {
  "id": "31",
  "nr": "31",
  "pealkiri": "Küberturbe õigus- ja juhtimisraamistik",
  "kat": "KT",
  "tunnid": {
   "t": 2,
   "n": 4
  },
  "prio": 9,
  "eeldab": [
   "24"
  ],
  "alateemad": [
   "Nõuete kaart",
   "Küberturvalisuse seadus ja NIS2",
   "Isikuandmete kaitse",
   "Intsidendist teavitamine",
   "Standardid ja raamistikud",
   "Riskijuhtimine",
   "IT-spetsialisti seaduslikud ja eetilised piirid"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/31-oigus-ja-juhtimisraamistik.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/31-oigus.html"
   ],
   [
    "test",
    "../interaktiivne/31-test.html"
   ]
  ],
  "jrk": 37
 },
 {
  "id": "32",
  "nr": "32",
  "pealkiri": "Postkvantkrüptograafia matemaatika, algoritmid ja tehnoloogiad",
  "kat": "KT",
  "tunnid": {
   "t": 4,
   "n": 4
  },
  "prio": 11,
  "eeldab": [
   "30"
  ],
  "alateemad": [
   "Mis teeb ülesande kvantkindlaks",
   "Võred: geomeetria, mis jääb kvantarvutile raskeks",
   "ML-KEM: võtmekapseldus sammhaaval",
   "Võrepõhised allkirjad: ML-DSA ja FN-DSA",
   "Räsipõhised allkirjad: turvalisus ainult räsifunktsioonist",
   "Koodipõhine krüptograafia: vead kui saladus",
   "Murtud algoritmid ja uued kandidaadid",
   "Sümmeetriline krüptograafia ja eeljagatud võtmed",
   "Kvantvõtmejaotus: füüsika matemaatika asemel",
   "Kus postkvantkrüptograafia täna töötab",
   "Kuidas algoritmi valida"
  ],
  "materjal": [
   [
    "peatükk",
    "../peatykid/32-postkvant-algoritmid.html"
   ],
   [
    "interaktiivne leht",
    "../interaktiivne/32-postkvant.html"
   ],
   [
    "animatsioon",
    "../animatsioonid/kvant-vs-klassika.html"
   ],
   [
    "test",
    "../interaktiivne/32-test.html"
   ]
  ],
  "jrk": 38
 }
];
