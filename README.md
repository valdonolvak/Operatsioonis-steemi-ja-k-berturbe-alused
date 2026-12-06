# Operatsioonisüsteemide alused Windowsi näitel (2026)

## Sissejuhatus ##
See õppematerjal annab operatsioonisüsteemide (OS) teooria alused Windowsi näitel ning on ajakohastatud 2026. aasta seisu järgi. Materjal järgib Einar Kroghi õpiku *An Introduction to Windows Operating System* (2. tr, Bookboon 2017) peatükkide ülesehitust ja õppematerjali on täiendatud sellega, mis on vahepeal muutunud. Lisatud on Windows 11, Windows Server 2025, virtualiseerimispõhine turve, tehisintellekt (AI) operatsioonisüsteemis ja tänapäevase küberturbe peatükid.

 **Iga peatükk sisaldab** teooriat, jooniseid, näidet, kokkuvõtet, kontroll- ja valikküsimusi, praktilist ülesannet, kahte iseseisvat ülesannet ning viiteid. Peatükkides 4, 7, 12, 15 ja 18 võrreldakse lisaks Windowsi Linuxi ja macOS-iga. III osa praktilised tööd tehakse Windowsi arvutis WSL-i abil. WSL (_Windows Subsystem for Linux_) võimaldab Windowsi sees avada Linuxi terminali ja kasutada seal Linuxi käske, ilma et peaks Windowsi asemele Linuxi paigaldama. Kasutada tuleb Ubuntu või Kali Linuxi keskkonda.

**Seotud materjalid:** [Peamised küberohud: teooria, ründevektorid ja praktika](https://github.com/valdonolvak/kyberturvalisus/blob/main/K%C3%BCberturbe_alused/Peamised%20k%C3%BCberohud%20teooria%2C%20r%C3%BCndevektorid%20ja%20praktika.md) · [Küberhügieeni 12 põhimõtet](https://github.com/valdonolvak/kyberturvalisus/blob/main/K%C3%BCberh%C3%BCgieeni%2012%20p%C3%B5him%C3%B5tet%20%E2%80%93%20%C3%B5ppematerjal%20n%C3%A4idete%20ja%20anal%C3%BC%C3%BCsiga.md)

## Sisukord

- [Sissejuhatus](peatykid/00-sissejuhatus.md)

### I osa. Algse õpiku teemad (ptk 1–19)

1. [Windowsi ajalugu](peatykid/01-windowsi-ajalugu.md)
2. [Operatsioonisüsteemi ülesanded](peatykid/02-os-i-ulesanded.md)
3. [Windowsi põhimõisted](peatykid/03-pohimoisted.md)
4. [Windowsi arhitektuur](peatykid/04-arhitektuur.md)
5. [Süsteemimehhanismid](peatykid/05-susteemimehhanismid.md)
6. [Andmehaldus: register ja konfiguratsioonihaldur](peatykid/06-register.md)
7. [Protsessid, lõimed ja tööd](peatykid/07-protsessid-ja-loimed.md)
8. [Lõimede sünkroniseerimine](peatykid/08-sunkroniseerimine.md)
9. [Protsesside planeerimine ühel protsessoril](peatykid/09-planeerimine-uhel-protsessoril.md)
10. [Planeerimine mitmel protsessoril](peatykid/10-planeerimine-mitmel-protsessoril.md)
11. [Ummikud](peatykid/11-ummikud.md)
12. [Mäluhaldus](peatykid/12-maluhaldus.md)
13. [Vahemälu](peatykid/13-vahemalu.md)
14. [Sisend ja väljund](peatykid/14-sisend-valjund.md)
15. [Failisüsteemid Windowsis](peatykid/15-failisusteemid.md)
16. [Salvestushaldus](peatykid/16-salvestushaldus.md)
17. [Võrguvõimalused Windowsis](peatykid/17-vork.md)
18. [Windowsi turvalisus](peatykid/18-turvalisus.md)
19. [Kui Windows jookseb kokku](peatykid/19-krahhid.md)

### II osa. Uued OS-i teemad (ptk 20–23)

20. [UUS: Virtualiseerimine, konteinerid ja WSL](peatykid/20-virtualiseerimine-konteinerid-wsl.md)
21. [UUS: Tehisintellekt operatsioonisüsteemis](peatykid/21-tehisintellekt.md)
22. [UUS: Küberturve tänapäeva Windowsis](peatykid/22-kuberturve.md)
23. [UUS: Windows, Linux ja macOS võrdluses](peatykid/23-windows-linux-macos.md)

### III osa. Küberturbe alused (ptk 24–32)

24. [UUS: Küberturbe põhimõisted ja ründevektorid](peatykid/24-kuberturbe-pohimoisted.md)
25. [UUS: Krüptograafia ajalugu ja põhimõisted](peatykid/25-kruptograafia-ajalugu.md)
26. [UUS: Sümmeetriline krüpteerimine](peatykid/26-summeetriline-kruptograafia.md)
27. [UUS: Räsimine, sool ja paroolide hoidmine](peatykid/27-rasimine-ja-paroolid.md)
28. [UUS: Asümmeetriline krüptograafia ja Diffie–Hellmani võtmevahetus](peatykid/28-asummeetriline-kruptograafia.md)
29. [UUS: Digiallkiri, sertifikaadid, PKI ja TLS](peatykid/29-digiallkiri-pki-tls.md)
30. [UUS: Postkvantkrüptograafia ja krüptograafia tulevik](peatykid/30-postkvantkruptograafia.md)
31. [UUS: Küberturbe õigus- ja juhtimisraamistik](peatykid/31-oigus-ja-juhtimisraamistik.md)
32. [UUS: Postkvantkrüptograafia matemaatika, algoritmid ja tehnoloogiad](peatykid/32-postkvant-algoritmid.md)

### Laborid

Praktilised tööd VirtualBoxis. Iga labor sisaldab samm-sammulist juhendit, käskude selgitusi, kontrollküsimusi ja hindamiskriteeriume.

1. [Debiani paigaldus üle võrgu (PXE) VirtualBoxis](laborid/labor-01-pxe-paigaldus.md) · peatükk 4.12
2. [Kettahaldus Linuxis: LVM kahe lisakettaga](laborid/labor-02-lvm.md) · peatükid 15 ja 16
3. [Failiserveri kettad LVM-iga: köitegrupp FAILISERVER](laborid/labor-03-lvm-failiserver.md) · peatükid 15–17

### Lisad

- [Valikküsimuste vastused](peatykid/vastused.md)
- [Sõnastik](peatykid/sonastik.md)
- [Allikad ja lisalugemine](peatykid/allikad.md)

## Õpetajale: kursuse planeerija

[Kursuse planeerija](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/planeerija/) aitab koostada selle materjali põhjal kursuse: vali kontakttundide maht (nt 40, 60 või 80 ak tundi), küberturbe osakaal ja sihtrühm (noored või täiskasvanud) ning teemad. Planeerija arvutab, kui palju mahtu on veel vaba, kontrollib teemade eeldusi ja koostab paaristundide järjekorra koos materjalide linkidega. Plaani saab salvestada faili ja välja printida.

## Animatsioonid

Animeeritud joonised asuvad kaustas [`animatsioonid/`](animatsioonid/). SVG-failid mängivad peatükkides automaatselt; juhtnuppudega lehtedel saab animatsiooni peatada, liikuda sammhaaval ja muuta kiirust.

- [Arvuti alglaadimine toitenupust töölauani](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/alglaadimine.html) · peatükk 4.12
- [PXE: kuidas arvuti võrgust käivitub](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/pxe-alglaadimine.html) · peatükk 4.12
- [Paigaldus üle võrgu: Windowsi WDS ja Linux kõrvuti](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/paigaldus-yle-vorgu.html) · peatükk 4.12
- [Kasutajarežiim ja tuumarežiim: kuidas rakendus tuumalt teenust küsib](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/kasutaja-ja-tuumareziim.html) · peatükk 4.4
- [Virtuaalmälu: aadressi tõlkimine ja leheviga](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/maluhaldus.html) · peatükk 12.3
- [Küsitlus, katkestused ja DMA: kes kopeerib andmed mällu?](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/kysitlus-katkestus-dma.html) · peatükk 14.7–14.9
- [Faili lugemine Windowsis: IRP, katkestus, ISR ja DPC](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/faili-lugemine-irp.html) · peatükk 14.11
- [RAID 0, 1 ja 5: mis juhtub, kui ketas rikneb](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/raid.html) · peatükk 16.2
- [Varundus: täis, inkrementaalne ja diferentsiaalne](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/varundus.html) · peatükk 16.4
- [Kuhu planeerija lõime paneb: P-tuumad, E-tuumad ja afiinsus](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/planeerimine-mitmel-tuumal.html) · peatükk 10.2
- [Vale jagamine: kuidas üks vahemälurida kaks tuuma aeglaseks teeb](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/vale-jagamine.html) · peatükk 10.4
- [Toitekatkestus keset muudatust: logi ja kirjutamisel kopeerimine](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/logi-ja-kirjutamisel-kopeerimine.html) · peatükk 15.2
- [Faili salvestamine: NTFS, ext4 ja APFS kõrvuti](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/faili-salvestamine-ntfs-ext4-apfs.html) · peatükk 15.10
- [Faili kustutamine: mis kaob ja millal](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/faili-kustutamine.html) · peatükk 15.10
- [Paketi teekond: mis juhtub, kui avad veebilehe](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/paketi-teekond.html) · peatükk 17
- [Null-usaldus: sama kasutaja, neli erinevat otsust](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/null-usaldus.html) · peatükk 22.2
- [Logidest ründe jutt: RDP-rünnak sündmuste ID-de kaupa](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/logidest-ryndeni.html) · peatükk 22
- [Klassikaline ja postkvantkrüptograafia: kus ja millal murdumine toimub](https://valdonolvak.github.io/Operatsioonis-steemi-ja-k-berturbe-alused/animatsioonid/kvant-vs-klassika.html) · peatükk 32

## Litsents ja allikad

Materjal järgib Einar Kroghi õpiku *An Introduction to Windows Operating System* (2. tr, Bookboon 2017) sisukorda; tekst on ajakohastatud 2026. aasta seisu järgi. Allikad on iga peatüki lõpus ja koondatult failis [allikad.md](peatykid/allikad.md).

Seis: detsember 2026.
