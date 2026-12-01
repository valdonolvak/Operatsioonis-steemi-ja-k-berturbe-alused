[← Labor 2: LVM](labor-02-lvm.md) · [Sisukord](../README.md)

## Labor 3. Failiserveri kettad LVM-iga: köitegrupp FAILISERVER

**Maht:** 4 kontakttundi (osad A–G ~170 min) + iseseisev töö (osa H ~20 min ja aruanne)
**Seotud peatükid:** [15 Failisüsteemid](../peatykid/15-failisusteemid.md) (15.8 Failihaldus Linuxis), [16 Salvestushaldus](../peatykid/16-salvestushaldus.md) (16.2 kõvaketaste korraldus), [17 Võrk](../peatykid/17-vork.md)
**Õppekava seos (moodul „IT valdkonna alusteadmised“):** ÕV1 IT-süsteemi põhikomponendid, ÕV2 operatsioonisüsteemi roll; toetab moodulit „Linux operatsioonisüsteemide haldus“
**Vaja läheb:** Windowsi arvuti, kuhu on paigaldatud VirtualBox 7.x, ja Debian 13 netinst ISO-tõmmis (`debian-13.x.x-amd64-netinst.iso`, [debian.org](https://www.debian.org/distrib/netinst)).

> 🖼️ **Kuvatõmmistest.** Juhendis olevad kuvatõmmised on joonistatud näidised (märge **NÄIDIS**). Need näitavad, milline peaks olema tulemus. Sinu väljundis on teised UUID-d, sõrmejäljed ja kellaajad – need ei ole vead.

Kooli failiserveris hoitakse dokumente, koolitöid ja muusikat. Igal andmeliigil on oma köide, et üks neist ei saaks teisi täis kirjutada. Algul piisab kahest kettast. Kui ruumi on vaja juurde, lisatakse kolmas ketas ja olemasolevaid köiteid suurendatakse **ilma andmeid tõstmata ja serverit peatamata**. Just seda võimaldab **LVM**.

### Mida selles laboris ehitad?

Ehitad failiserveri, mille kettaruum on kihiti üles ehitatud. Joonist loe **alt üles**:

![LVM-i seis pärast osa G: kaks ketast, köitegrupp FAILISERVER ja kolm loogilist köidet](../pildid/labor03-i-lvm-enne.svg)

*Joonis: labori esimese poole tulemus (pärast osa G).*

1. **Füüsilised köited (PV).** Serveril on kolm tühja 10 GB ketast. Algul võetakse kasutusele kaks: `/dev/sdb` ja `/dev/sdc`. Kolmas, `/dev/sdd`, on serveris olemas, kuid jääb esialgu reservi.
2. **Köitegrupp (VG).** Kaks ketast liidetakse üheks ~20 GB suuruseks mahutiks `FAILISERVER`. Edaspidi ei pea mõtlema, millisel kettal andmed füüsiliselt asuvad.
3. **Loogilised köited (LV).** Mahutist eraldatakse kolm köidet: `DOKUMENDID` (2 GB), `KOOLITOOD` (3 GB) ja `MUUSIKA` (4 GB). ~11 GB jääb teadlikult vabaks, et köiteid saaks hiljem suurendada.
4. **Ühenduspunktid.** Iga köide saab failisüsteemi ja ühendatakse samanimelisse kausta: `/mnt/DOKUMENDID`, `/mnt/KOOLITOOD` ja `/mnt/MUUSIKA`. Kasutaja jaoks on need tavalised kaustad. Ühendamine on püsiv ja toimib ka pärast taaskäivitust.

Labori teises pooles saab failiserveri ruum otsa. Lisad iseseisvalt köitegruppi kolmanda ketta ja suurendad kahte köidet nii, et server töötab edasi ja andmed jäävad alles. **Lõpptulemus** näeb välja selline:

![LVM-i seis pärast osa I: kolm ketast ja suurendatud köited](../pildid/labor03-j-lvm-parast.svg)

*Joonis: labori lõpptulemus (pärast osa I). Köitegrupp FAILISERVER on ~30 GB, DOKUMENDID ja KOOLITOOD on 5 GB, MUUSIKA on 4 GB ja ~16 GB on veel vaba.*

Serveriga suhtled oma Windowsi arvutist Windows Terminali kaudu. Server asub VirtualBoxi NAT-võrgus `IT-LABOR` ja SSH-ühendus jõuab temani pordisuunamise abil (vt [Laborikeskkond](#laborikeskkond)).

**Pärast laborit õppija:**

- loob VirtualBoxis NAT-võrgu ja pordisuunamise ning ühendub serverisse Windows Terminalist SSH-ga;
- seadistab Debianile staatilise IP-aadressi;
- loob LVM-i füüsilised köited, köitegrupi ja loogilised köited;
- loob failisüsteemid, ühendab need kaustadesse `/mnt/…` ja teeb ühendamise püsivaks;
- lisab köitegruppi uue ketta ja suurendab töötavaid köiteid.

### Mõisted

| Lühend / mõiste | Inglise keeles | Tähendus |
|---|---|---|
| **NAT** | *Network Address Translation* | võrguaadresside teisendamine – VirtualBoxi NAT-võrgu masinad pääsevad internetti hostarvuti aadressi kaudu |
| **NAT-võrk** | *NAT Network* | VirtualBoxi sisevõrk, kus mitu virtuaalmasinat näevad üksteist ja pääsevad ühise lüüsi kaudu internetti |
| **pordisuunamine** | *port forwarding* | reegel, mis suunab hostarvuti pordi (siin 2022) virtuaalmasina porti (siin 22) |
| **SSH** | *Secure Shell* | krüpteeritud kaugühendus serveri käsureale; vaikeport 22 |
| **lüüs** | *gateway* | ruuter, mille kaudu pääseb oma võrgust välja; NAT-võrgus alati 10.0.10.1 |
| **LVM** | *Logical Volume Manager* | loogiliste köidete haldur – Linuxi kiht ketaste ja failisüsteemide vahel |
| **PV** – füüsiline köide | *Physical Volume* | LVM-i jaoks ette valmistatud ketas (nt `/dev/sdb`) |
| **VG** – köitegrupp | *Volume Group* | ühest või mitmest PV-st koosnev ühine mahuti; siin `FAILISERVER` |
| **LV** – loogiline köide | *Logical Volume* | köitegrupist eraldatud osa, millele tehakse failisüsteem; siin `DOKUMENDID`, `KOOLITOOD` ja `MUUSIKA` |
| **PE** – füüsiline ulatus | *Physical Extent* | väikseim ühik (vaikimisi 4 MiB), millest LV kokku pannakse |
| **ext4** | *fourth extended filesystem* | Linuxi levinuim failisüsteem |
| **ühenduspunkt** | *mount point* | kaust, mille kaudu failisüsteem on kättesaadav (nt `/mnt/DOKUMENDID`) |
| **fstab** | *file systems table* | fail `/etc/fstab`, mis ütleb, millised failisüsteemid alglaadimisel ühendatakse |
| **UUID** | *Universally Unique Identifier* | failisüsteemi unikaalne tunnus, mis ei muutu, kui ketaste järjekord muutub |
| **VDI** | *VirtualBox Disk Image* | VirtualBoxi kettatõmmise failivorming |

### Laborikeskkond

![Laborikeskkond: Windowsi arvuti, NAT-võrk IT-LABOR ja server deb-failiserver nelja kettaga](../pildid/labor03-a-ulesehitus.svg)

*Joonis: Windows Terminal ühendub aadressile 127.0.0.1:2022. VirtualBox suunab ühenduse NAT-võrgus IT-LABOR serveri 10.0.10.10 porti 22. Serveril on OS-ketas `sda` ja kolm 10 GB andmeketast.*

| Seade | Väärtus |
|---|---|
| NAT-võrk | `IT-LABOR`, 10.0.10.0/24 |
| Lüüs ja DNS | 10.0.10.1 (VirtualBoxi NAT-ruuter) |
| Virtuaalmasin | `deb-failiserver`, Debian 13, 2 CPU, 2048 MB RAM |
| Serveri IP-aadress | 10.0.10.10/24 (staatiline) |
| Pordisuunamine | Windows 127.0.0.1:**2022** → 10.0.10.10:**22** |
| Kettad | `sda` 20 GB (OS), `sdb`, `sdc`, `sdd` à 10 GB (andmed) |
| Köitegrupp | `FAILISERVER` (algul `sdb` + `sdc`, hiljem lisandub `sdd`) |
| Loogilised köited | `DOKUMENDID` 2 GB → 5 GB, `KOOLITOOD` 3 GB → 5 GB, `MUUSIKA` 4 GB |

> ⚠️ **Kui oled teinud labori 1:** seal loodud NAT-võrk `LABOR` kasutab samuti hosti porti 2022. Kaks reeglit ei saa sama porti korraga kasutada. Lülita enne selle labori algust välja labori 1 virtuaalmasinad ja kustuta võrgust `LABOR` reegel `ssh-srv` (**Network Manager → NAT Networks → LABOR → Port Forwarding**) või vali selles laboris hosti pordiks 2023.

---

### Osa A. NAT-võrk IT-LABOR ja pordisuunamine (15 min)

**Graafilises liideses (VirtualBox 7.x):**

1. **File → Tools → Network Manager** (või `Ctrl+H`) → vahekaart **NAT Networks** → **Create**.
2. Määra:
   - **Name:** `IT-LABOR`
   - **IPv4 Prefix:** `10.0.10.0/24`
   - **Enable DHCP:** ✔ (jäta sisse – paigaldaja vajab võrguaadressi; osas D saab server staatilise aadressi)
3. Vahekaart **Port Forwarding** → **IPv4** → nupp **+** → lisa reegel:

| Name | Protocol | Host IP | Host Port | Guest IP | Guest Port |
|---|---|---|---|---|---|
| ssh-failiserver | TCP | 127.0.0.1 | 2022 | 10.0.10.10 | 22 |

4. **Apply**.

![NAT-võrgu IT-LABOR seaded ja pordisuunamise reegel](../pildid/labor03-b-nat-network.svg)

*Joonis: NAT-võrk IT-LABOR aadressivahemikuga 10.0.10.0/24 ja reegel, mis suunab Windowsi pordi 2022 serveri 10.0.10.10 porti 22.*

**Sama käsurealt (PowerShell Windowsis):**

```powershell
$vbm = "C:\Program Files\Oracle\VirtualBox\VBoxManage.exe"
& $vbm natnetwork add --netname IT-LABOR --network "10.0.10.0/24" --enable --dhcp on
& $vbm natnetwork modify --netname IT-LABOR --port-forward-4 "ssh-failiserver:tcp:[127.0.0.1]:2022:[10.0.10.10]:22"
& $vbm natnetwork list
```

| Rida | Selgitus |
|---|---|
| `$vbm = "…VBoxManage.exe"` | salvestab VirtualBoxi käsureatööriista asukoha muutujasse `$vbm`, et pikka teed ei peaks iga kord kirjutama |
| `& $vbm …` | `&` käivitab muutujas oleva programmi |
| `natnetwork add --netname IT-LABOR` | loob uue NAT-võrgu nimega `IT-LABOR` |
| `--network "10.0.10.0/24"` | võrgu aadressivahemik 10.0.10.0–10.0.10.255, võrgumask 255.255.255.0 (/24 = esimesed 24 bitti on võrguosa) |
| `--enable --dhcp on` | lülitab võrgu sisse ja jätab VirtualBoxi sisseehitatud DHCP (*Dynamic Host Configuration Protocol*) tööle |
| `natnetwork modify --netname IT-LABOR` | muudab olemasoleva võrgu seadeid |
| `--port-forward-4 "…"` | lisab IPv4 pordisuunamise reegli kujul `nimi:protokoll:[hosti IP]:hosti port:[külalise IP]:külalise port` |
| `ssh-failiserver:tcp:[127.0.0.1]:2022:[10.0.10.10]:22` | reegli nimi `ssh-failiserver`, protokoll TCP (*Transmission Control Protocol*), Windowsi aadress 127.0.0.1 port 2022 → serveri 10.0.10.10 port 22 |
| `natnetwork list` | näitab kõiki NAT-võrke ja nende seadeid – kontrolli, et `IT-LABOR` on olemas ja reegel on kirjas |

**Miks Host IP on `127.0.0.1`?** `127.0.0.1` (*localhost*) on arvuti aadress iseenda jaoks. Kui hosti IP jätta tühjaks, kuulab VirtualBox porti 2022 kõigil Windowsi võrguliidestel ja klassikaaslased saaksid sinu serverisse SSH-ga sisse logida. Nii on ühendus võimalik ainult sinu enda arvutist. See on rünnakupinna vähendamise lihtne näide (vt [ptk 24.4](../peatykid/24-kuberturbe-pohimoisted.md)).

---

### Osa B. Virtuaalmasin ja kolm lisaketast (20 min)

**Virtuaalmasina loomine:**

1. **Machine → New**:
   - **Name:** `deb-failiserver`
   - **ISO Image:** vali Debian 13 netinst ISO-tõmmis
   - ✔ **Skip Unattended Installation** (paigaldame ise, et näha valikuid)
2. **Hardware:** 2048 MB, 2 CPU. **Hard Disk:** 20 GB, VDI, *Dynamically allocated*. **Finish**.
3. **Settings → Network → Adapter 1:** *Attached to:* **NAT Network**, *Name:* **IT-LABOR**.

**Kolm 10 GB andmeketast.** Virtuaalmasin peab olema välja lülitatud.

**Graafilises liideses:** **Settings → Storage → Controller: SATA** → nupp **Adds hard disk** (kõvaketta ikoon plussiga) → **Create** → VDI, *Dynamically allocated*, nimi `failiserver-ketas1`, suurus **10 GB** → **Finish** → **Choose**. Korda sama nimedega `failiserver-ketas2` ja `failiserver-ketas3`.

**Sama käsurealt (PowerShell):**

```powershell
$vbm = "C:\Program Files\Oracle\VirtualBox\VBoxManage.exe"
$vm = "deb-failiserver"
$kaust = "$env:USERPROFILE\VirtualBox VMs\$vm"
& $vbm storagectl $vm --name "SATA" --portcount 5
foreach ($i in 1..3) {
    & $vbm createmedium disk --filename "$kaust\failiserver-ketas$i.vdi" --size 10240
    & $vbm storageattach $vm --storagectl "SATA" --port $i --device 0 --type hdd --medium "$kaust\failiserver-ketas$i.vdi"
}
& $vbm showvminfo $vm --machinereadable | Select-String "SATA"
```

| Rida | Selgitus |
|---|---|
| `$vm = "deb-failiserver"` | virtuaalmasina nimi muutujas – kasutatakse kõigis järgmistes käskudes |
| `$kaust = "$env:USERPROFILE\VirtualBox VMs\$vm"` | virtuaalmasina kaust (vaikimisi `C:\Users\<nimi>\VirtualBox VMs\deb-failiserver`); kettafailid pannakse sinna |
| `storagectl $vm --name "SATA" --portcount 5` | lubab SATA-kontrolleril (SATA – *Serial Advanced Technology Attachment*) 5 porti: 0 – OS-ketas, 1–3 – andmekettad, üks varuks. Kui kontrolleril on juba piisavalt porte, ei muuda käsk midagi |
| `foreach ($i in 1..3) { … }` | kordab plokki kolm korda, muutuja `$i` on järjest 1, 2 ja 3 |
| `createmedium disk --filename "…ketas$i.vdi" --size 10240` | loob dünaamiliselt kasvava kettatõmmise; suurus on megabaitides (10240 MB = 10 GB) |
| `storageattach $vm --storagectl "SATA" --port $i --device 0 --type hdd --medium "…"` | ühendab kettafaili SATA-kontrolleri porti `$i` kõvakettana (`hdd`) |
| `showvminfo $vm --machinereadable \| Select-String "SATA"` | näitab virtuaalmasina SATA-portidesse ühendatud kettaid – peab olema 4 `.vdi`-faili |

Linuxis näeb neid hiljem nii: port 0 → `sda`, port 1 → `sdb`, port 2 → `sdc`, port 3 → `sdd`.

---

### Osa C. Debiani paigaldus (35 min)

Käivita `deb-failiserver` ja vali menüüst **Install** (mitte *Graphical install* – nii on kiirem).

| Paigaldaja küsimus | Vastus | Selgitus |
|---|---|---|
| Language / Location / Keyboard | English / Estonia / Estonian | süsteemi keel jääb inglise keelseks – veateateid on nii lihtsam otsida |
| Hostname | `deb-failiserver` | serveri nimi |
| Domain name | `labor.lan` | sisevõrgu domeeninimi |
| Root password | jäta **tühjaks** | siis saab sinu tavakasutaja automaatselt `sudo` õigused |
| Full name / Username | sinu nimi / eesnimi väiketähtedega | edaspidi juhendis `kasutaja` |
| Partitioning method | *Guided – use entire disk* | lihtne paigutus ilma LVM-ita |
| Select disk | **`sda` (20 GB)** | ⚠️ vali kindlasti 20 GB ketas – andmekettad `sdb`–`sdd` peavad jääma puutumata |
| Partitioning scheme | *All files in one partition* | kõik ühel partitsioonil |
| Software selection | ainult ✔ **SSH server** ja ✔ **standard system utilities** | töölauakeskkonda serveris pole vaja |
| GRUB boot loader | Yes, `/dev/sda` | alglaadur paigaldatakse OS-kettale |

Pärast taaskäivitust logi VirtualBoxi aknas sisse ja kontrolli võrku:

```bash
ip -br a
```

| Käsk | Selgitus |
|---|---|
| `ip -br a` | näitab võrguliideseid lühikujul (`-br` = *brief*): nimi, olek, IP-aadress. VirtualBoxis on liidese nimi tavaliselt `enp0s3`. Praegu on aadress DHCP-st (nt 10.0.10.4) |

---

### Osa D. Staatiline IP-aadress 10.0.10.10 (20 min)

Server peab olema alati samal aadressil, sest pordisuunamise reegel saadab ühendused just aadressile 10.0.10.10. Tee see osa **VirtualBoxi aknas**, mitte SSH kaudu, sest võrgu muutmisel katkeks SSH-ühendus.

```bash
sudo cp /etc/network/interfaces /etc/network/interfaces.bak
sudo nano /etc/network/interfaces
```

| Käsk | Selgitus |
|---|---|
| `sudo cp … interfaces.bak` | teeb seadistusfailist varukoopia – vea korral saad algse taastada |
| `sudo nano /etc/network/interfaces` | avab võrguseadistuse tekstiredaktoris `nano` administraatori õigustes |

Asenda liidese `enp0s3` read (`allow-hotplug enp0s3` ja `iface enp0s3 inet dhcp`) järgmistega. Kui `ip -br a` näitas liidesel teist nime, kasuta seda.

```
# Silmusliides (loopback) – jäta alles
auto lo
iface lo inet loopback

# IT-LABOR võrgu liides staatilise aadressiga
auto enp0s3
iface enp0s3 inet static
    address 10.0.10.10/24
    gateway 10.0.10.1
    dns-nameservers 10.0.10.1 1.1.1.1
```

| Rida | Selgitus |
|---|---|
| `auto lo` / `iface lo inet loopback` | silmusliides 127.0.0.1, mille kaudu arvuti suhtleb iseendaga – jäta alles |
| `auto enp0s3` | tõsta liides alglaadimisel automaatselt üles |
| `iface enp0s3 inet static` | IPv4 (`inet`) aadress määratakse käsitsi (`static`), mitte DHCP-st |
| `address 10.0.10.10/24` | serveri aadress ja võrgumask (/24 = 255.255.255.0) |
| `gateway 10.0.10.1` | vaikelüüs ehk VirtualBoxi NAT-ruuter, mille kaudu pääseb internetti |
| `dns-nameservers 10.0.10.1 1.1.1.1` | DNS-serverid (DNS – *Domain Name System*): esmalt VirtualBoxi lüüs, varuks 1.1.1.1 |

Salvesta (`Ctrl+O`, `Enter`) ja välju (`Ctrl+X`). Debiani netinst-paigalduses ei ole paketti `resolvconf`, mis rida `dns-nameservers` loeks, seepärast kirjuta DNS-serverid ka otse faili:

```bash
printf "nameserver 10.0.10.1\nnameserver 1.1.1.1\n" | sudo tee /etc/resolv.conf
sudo reboot
```

| Käsk | Selgitus |
|---|---|
| `printf "nameserver 10.0.10.1\nnameserver 1.1.1.1\n"` | väljastab kaks rida; `\n` on reavahetus |
| `\| sudo tee /etc/resolv.conf` | `tee` kirjutab sisendi faili administraatori õigustes (tavaline `>` ei töötaks koos `sudo`-ga, sest ümbersuunamise teeb sinu enda kest) |
| `sudo reboot` | taaskäivitus – nii kaob vana DHCP-aadress kindlasti ja uus seadistus rakendub |

Kontrolli pärast taaskäivitust:

```bash
ip -br a                    # enp0s3 UP 10.0.10.10/24
ip r                        # default via 10.0.10.1
ping -c 3 10.0.10.1         # lüüs vastab
ping -c 3 deb.debian.org    # internet ja DNS töötavad
```

| Käsk | Selgitus |
|---|---|
| `ip -br a` | liidesel `enp0s3` peab olema 10.0.10.10/24 |
| `ip r` | marsruutimistabel; rida `default via 10.0.10.1` on vaikelüüs |
| `ping -c 3 10.0.10.1` | saadab lüüsile kolm ICMP-päringut (ICMP – *Internet Control Message Protocol*) |
| `ping -c 3 deb.debian.org` | kontrollib korraga internetti ja nimelahendust. Kui lüüs vastab, aga see mitte, on viga DNS-is |

---

### Osa E. SSH-ühendus Windows Terminalist (15 min)

Windows 10 ja 11 sisaldavad OpenSSH klienti. Ava Windowsis **Windows Terminal** (PowerShell) ja ühendu:

```powershell
ssh -p 2022 kasutaja@127.0.0.1
```

| Osa | Selgitus |
|---|---|
| `ssh` | Windowsi OpenSSH klient |
| `-p 2022` | ühendu Windowsi porti 2022; VirtualBox suunab selle edasi serveri 10.0.10.10 porti 22 |
| `kasutaja@127.0.0.1` | sinu kasutajanimi serveris `@` Windowsi enda aadress (pordisuunamine kuulab aadressil 127.0.0.1) |

Esimesel ühendusel küsitakse: *„The authenticity of host … can't be established … Are you sure you want to continue connecting?“* Nii näitab SSH serveri **võtme sõrmejälge** (*host key fingerprint*). Kirjuta `yes`. Edaspidi kontrollib SSH iga kord, et server pole vahetunud. Kui sõrmejälg kunagi ootamatult muutub, võib keegi olla ühenduse vahel (MITM – *Man-in-the-Middle*). Seejärel sisesta parool.

Kontrolli, et oled õiges masinas:

```bash
hostnamectl
ip -br a
ip r
```

| Käsk | Selgitus |
|---|---|
| `hostnamectl` | näitab serveri nime (`deb-failiserver`) ja operatsioonisüsteemi versiooni |
| `ip -br a` / `ip r` | serveri aadress 10.0.10.10/24 ja vaikelüüs 10.0.10.1 |

![SSH-ühendus Windows Terminalist ja serveri võrguseaded](../pildid/labor03-c-ip-ssh.svg)

*Joonis: Windows Terminal ühendub pordi 2022 kaudu, kasutaja kinnitab serveri võtme sõrmejälje ja server näitab aadressi 10.0.10.10/24 ning vaikelüüsi 10.0.10.1.*

Ülejäänud labori teed **SSH kaudu Windows Terminalis**. Nii saad käske kopeerida ja kuvatõmmiseid teha.

---

### Osa F. LVM: füüsilised köited, köitegrupp FAILISERVER ja loogilised köited (30 min)

#### F1. Ketaste tuvastamine ja LVM-i tööriistad

```bash
lsblk
sudo apt update
sudo apt install -y lvm2
```

| Käsk | Selgitus |
|---|---|
| `lsblk` | näitab plokkseadmeid puuna (*list block devices*): `sda` 20G koos partitsioonidega ning `sdb`, `sdc` ja `sdd` 10G ilma partitsioonideta |
| `sudo apt update` | laadib Debiani pakihoidlast värske pakettide nimekirja |
| `sudo apt install -y lvm2` | paigaldab LVM-i tööriistad (`pvcreate`, `vgcreate`, `lvcreate` jt); `-y` vastab kinnitusküsimusele automaatselt „jah“. Kui pakett on juba olemas, ei muutu midagi |

![lsblk: kolm uut 10 GB ketast](../pildid/labor03-d-lsblk.svg)

*Joonis: `sda` on OS-ketas partitsioonidega, `sdb`, `sdc` ja `sdd` on tühjad 10 GB kettad.*

**Kontrolli suuruse järgi**, et `sdb`, `sdc` ja `sdd` on tõesti uued 10 GB kettad. Ära kunagi käivita LVM-i käske kettal `sda` – seal on operatsioonisüsteem.

#### F2. Füüsilised köited ja köitegrupp (algul kaks ketast)

```bash
sudo pvcreate /dev/sdb /dev/sdc
sudo vgcreate FAILISERVER /dev/sdb /dev/sdc
sudo pvs
sudo vgs
```

| Käsk | Selgitus |
|---|---|
| `pvcreate /dev/sdb /dev/sdc` | märgistab kaks ketast LVM-i füüsilisteks köideteks: ketta algusesse kirjutatakse LVM-i päis |
| `vgcreate FAILISERVER /dev/sdb /dev/sdc` | loob köitegrupi nimega `FAILISERVER` ja liidab sinna mõlemad kettad. Ruumi on nüüd ~20 GB, nagu oleks see üks suur ketas |
| `pvs` | ülevaade füüsilistest köidetest: millisesse VG-sse iga ketas kuulub (`VG`), suurus (`PSize`) ja vaba ruum (`PFree`) |
| `vgs` | ülevaade köitegruppidest: PV-de arv (`#PV`), suurus (`VSize`) ja vaba ruum (`VFree`) |

LVM-i nimed on tõstutundlikud: `FAILISERVER` ja `failiserver` on kaks eri nime. Kirjuta nimed alati suurtähtedega, täpselt nagu juhendis.

`/dev/sdd` jääb praegu köitegrupist välja. Selle lisad iseseisvalt osas H.

#### F3. Loogilised köited DOKUMENDID, KOOLITOOD ja MUUSIKA

```bash
sudo lvcreate -n DOKUMENDID -L 2G FAILISERVER
sudo lvcreate -n KOOLITOOD -L 3G FAILISERVER
sudo lvcreate -n MUUSIKA -L 4G FAILISERVER
sudo lvs FAILISERVER
sudo vgs
```

| Käsk | Selgitus |
|---|---|
| `lvcreate -n DOKUMENDID -L 2G FAILISERVER` | loob köitegrupist `FAILISERVER` loogilise köite nimega (`-n`, *name*) `DOKUMENDID` ja suurusega (`-L`, *size*) 2 GB |
| `lvcreate -n KOOLITOOD -L 3G FAILISERVER` | teine köide, 3 GB |
| `lvcreate -n MUUSIKA -L 4G FAILISERVER` | kolmas köide, 4 GB |
| `lvs FAILISERVER` | näitab köitegrupi loogilisi köiteid ja nende suurusi (`LSize`) |
| `vgs` | `VFree` peab olema ~11 GB: 20 GB − (2 + 3 + 4) GB |

![PV-de, köitegrupi FAILISERVER ja kolme loogilise köite loomine](../pildid/labor03-e-pv-vg-lv.svg)

*Joonis: köitegrupp FAILISERVER on ~20 GB, sellest on kolmele köitele antud 9 GB ja ~11 GB on vaba.*

Iga köide on kättesaadav kahe nime all, mis viitavad samale seadmele: `/dev/FAILISERVER/DOKUMENDID` ja `/dev/mapper/FAILISERVER-DOKUMENDID`.

Hea tava on kogu ruumi mitte kohe ära jagada. Vaba ruumi saab hiljem anda just sellele köitele, mis täis hakkab saama.

---

### Osa G. Failisüsteemid, kaustad `/mnt/…` ja püsiv ühendamine (35 min)

#### G1. Failisüsteem ja ühenduspunktid

```bash
sudo mkfs.ext4 -L DOKUMENDID /dev/FAILISERVER/DOKUMENDID
sudo mkfs.ext4 -L KOOLITOOD /dev/FAILISERVER/KOOLITOOD
sudo mkfs.ext4 -L MUUSIKA /dev/FAILISERVER/MUUSIKA
sudo mkdir -p /mnt/DOKUMENDID /mnt/KOOLITOOD /mnt/MUUSIKA
ls -l /mnt
```

| Käsk | Selgitus |
|---|---|
| `mkfs.ext4 -L DOKUMENDID /dev/FAILISERVER/DOKUMENDID` | loob köitele ext4-failisüsteemi ja annab sellele sildi (`-L`, *label*). Köide on nagu tühi ketas – enne failisüsteemi loomist ei saa sinna faile panna |
| järgmised kaks `mkfs.ext4` | sama köidetele `KOOLITOOD` ja `MUUSIKA` |
| `mkdir -p /mnt/DOKUMENDID /mnt/KOOLITOOD /mnt/MUUSIKA` | loob kolm ühenduspunkti köidetega samade nimedega; `-p` ei anna viga, kui kaust on juba olemas |
| `ls -l /mnt` | kontroll: kaustas `/mnt` on kolm uut kausta |

#### G2. Püsiv ühendamine – `/etc/fstab`

Käsk `mount` kehtiks ainult taaskäivituseni. Seepärast lisame read kohe faili `/etc/fstab`. Kasuta **UUID-d**, mitte seadme nime: kui ketaste järjekord muutub, jääb UUID samaks.

```bash
sudo blkid /dev/FAILISERVER/DOKUMENDID /dev/FAILISERVER/KOOLITOOD /dev/FAILISERVER/MUUSIKA
sudo cp /etc/fstab /etc/fstab.bak
echo "# LVM failiserveri köited – labor 3" | sudo tee -a /etc/fstab
for lv in DOKUMENDID KOOLITOOD MUUSIKA; do
  uuid=$(sudo blkid -s UUID -o value /dev/FAILISERVER/$lv)
  echo "UUID=$uuid  /mnt/$lv  ext4  defaults,nofail  0  2" | sudo tee -a /etc/fstab
done
tail -4 /etc/fstab
```

| Rida | Selgitus |
|---|---|
| `sudo blkid …` | näitab köidete UUID-d, silte ja failisüsteemi tüüpi – vaata, milline UUID kuulub millisele köitele |
| `sudo cp /etc/fstab /etc/fstab.bak` | varukoopia: vigane `fstab` võib alglaadimise peatada |
| `echo "# …" \| sudo tee -a /etc/fstab` | lisab faili lõppu kommentaarirea; `tee -a` (*append*) lisab faili lõppu ega kirjuta faili üle |
| `for lv in DOKUMENDID KOOLITOOD MUUSIKA; do` | kordab tsükli sisu kolm korda; muutuja `$lv` on järjest iga köite nimi |
| `uuid=$(sudo blkid -s UUID -o value /dev/FAILISERVER/$lv)` | loeb köite UUID muutujasse `uuid`: `-s UUID` näitab ainult UUID-d, `-o value` ainult väärtust ilma sildita |
| `echo "UUID=$uuid  /mnt/$lv  ext4  defaults,nofail  0  2" \| sudo tee -a /etc/fstab` | koostab `fstab`-i rea ja lisab selle faili lõppu |
| `done` | tsükli lõpp |
| `tail -4 /etc/fstab` | näitab faili 4 viimast rida: kommentaar ja kolm uut rida |

`fstab`-i rea väljad:

| Väli | Väärtus | Selgitus |
|---|---|---|
| 1 | `UUID=…` | milline failisüsteem ühendatakse |
| 2 | `/mnt/DOKUMENDID` | kuhu see ühendatakse |
| 3 | `ext4` | failisüsteemi tüüp |
| 4 | `defaults,nofail` | tavalised valikud; `nofail` – kui köide puudub, käivitub server ikkagi (muidu jääks alglaadimine hooldusrežiimi) |
| 5 | `0` | `dump`-varundusprogramm seda ei varunda (ajalooline väli) |
| 6 | `2` | failisüsteemi kontrolli järjekord alglaadimisel: 1 = juurfailisüsteem, 2 = muud, 0 = ära kontrolli |

#### G3. Kontroll enne taaskäivitust

```bash
sudo systemctl daemon-reload
sudo mount -a
sudo findmnt --verify
df -hT /mnt/DOKUMENDID /mnt/KOOLITOOD /mnt/MUUSIKA
echo "Labor 3 – fail loodi enne suurendamist" | sudo tee /mnt/DOKUMENDID/proov.txt
sudo reboot
```

| Käsk | Selgitus |
|---|---|
| `systemctl daemon-reload` | systemd loeb muudetud `fstab`-i uuesti |
| `mount -a` | ühendab kõik `fstab`-is olevad failisüsteemid, mis pole veel ühendatud. Kui siin tuleb viga, paranda see enne taaskäivitust |
| `findmnt --verify` | kontrollib `fstab`-i süntaksit ja seda, kas UUID-d on olemas |
| `df -hT …` | näitab köidete suurust ja täituvust (`-h` loetavad ühikud, `-T` failisüsteemi tüüp). Ext4 enda andmestruktuurid võtavad natuke ruumi, seepärast näitab `df` veidi vähem kui 2, 3 ja 4 GB |
| `echo … \| sudo tee /mnt/DOKUMENDID/proov.txt` | loob testfaili; osas I kontrollid, et see on pärast köite suurendamist alles |
| `sudo reboot` | lõplik kontroll. Ühendu pärast taaskäivitust uuesti SSH-ga ja käivita `df -hT /mnt/*` |

![fstab-i read ja ühendatud failisüsteemid pärast taaskäivitust](../pildid/labor03-f-fstab-df.svg)

*Joonis: pärast taaskäivitust on fstab-is kolm UUID-ga rida, `findmnt --verify` ei leia vigu ja kõik kolm köidet on ühendatud kaustadesse `/mnt/…`.*

![LVM-i seis pärast osa G](../pildid/labor03-i-lvm-enne.svg)

*Joonis: köitegrupis FAILISERVER on kaks ketast ja kolm loogilist köidet. Ketas `sdd` on serveris olemas, kuid köitegrupis veel mitte.*

---

### Osa H. Iseseisev töö: kolmas ketas köitegruppi FAILISERVER (20 min)

Failiserveri kasutajad vajavad rohkem ruumi. **Lisa ketas `/dev/sdd` köitegruppi `FAILISERVER` iseseisvalt.** Kasuta osa F käske ja LVM-i juhendit (`man vgextend`).

**Nõuded:**

1. `/dev/sdd` on LVM-i füüsiline köide.
2. `/dev/sdd` kuulub köitegruppi `FAILISERVER`.
3. `sudo vgs` näitab köitegrupil `FAILISERVER` **3 PV-d** ja suurust ~30 GB, vaba ruumi on ~21 GB.
4. Olemasolevad köited ja failid jäävad puutumata.

**Vihjed:**

- Mõtle, millise kahe sammuga lisasid kettad osas F2. Esimene samm on sama, teise jaoks on eraldi käsk, mis köitegruppi **laiendab** (*extend*).
- Enne käsku kontrolli `lsblk`-ga, et `sdd` on tõesti tühi 10 GB ketas.
- Kontrolli tulemust käskudega `sudo pvs` ja `sudo vgs`.

<details>
<summary>Kontrolli oma lahendust (ava alles pärast proovimist)</summary>

```bash
sudo pvcreate /dev/sdd
sudo vgextend FAILISERVER /dev/sdd
sudo pvs
sudo vgs
```

| Käsk | Selgitus |
|---|---|
| `pvcreate /dev/sdd` | märgistab kolmanda ketta LVM-i füüsiliseks köiteks |
| `vgextend FAILISERVER /dev/sdd` | lisab füüsilise köite olemasolevasse köitegruppi `FAILISERVER`. Köited ja andmed jäävad puutumata, köitegrupi vaba ruum kasvab 10 GB võrra |
| `pvs` | `/dev/sdd` kuulub nüüd VG-sse `FAILISERVER` ja on täiesti vaba (`PFree` <10.00g) |
| `vgs` | `#PV` = 3, `VSize` ~30 GB, `VFree` ~21 GB |

![Kolmanda ketta lisamine köitegruppi](../pildid/labor03-g-vgextend.svg)

*Joonis: pärast `vgextend`-i on köitegrupis FAILISERVER kolm ketast ja ~21 GB vaba ruumi.*

</details>

---

### Osa I. Köidete suurendamine töö ajal (15 min)

Köitegrupis on nüüd ~21 GB vaba ruumi. Suurenda köidet `DOKUMENDID` **3 GB** võrra (2 → 5 GB) ja köidet `KOOLITOOD` **2 GB** võrra (3 → 5 GB). Köiteid ei pea selleks lahti ühendama.

```bash
df -h /mnt/DOKUMENDID /mnt/KOOLITOOD
sudo lvextend -r -L +3G /dev/FAILISERVER/DOKUMENDID
sudo lvextend -r -L +2G /dev/FAILISERVER/KOOLITOOD
df -h /mnt/DOKUMENDID /mnt/KOOLITOOD /mnt/MUUSIKA
cat /mnt/DOKUMENDID/proov.txt
sudo lvs FAILISERVER
sudo vgs
```

| Käsk | Selgitus |
|---|---|
| `df -h /mnt/DOKUMENDID /mnt/KOOLITOOD` | suurused enne: ~2 GB ja ~3 GB |
| `lvextend -r -L +3G /dev/FAILISERVER/DOKUMENDID` | suurendab köidet 3 GB võrra. `+` tähendab „lisa juurde“: `-L +3G` annab 2 + 3 = 5 GB, aga `-L 3G` (ilma plussita) tähendaks „tee köide 3 GB suuruseks“. `-r` (*resizefs*) suurendab kohe ka failisüsteemi |
| `lvextend -r -L +2G /dev/FAILISERVER/KOOLITOOD` | suurendab köidet `KOOLITOOD` 2 GB võrra: 3 + 2 = 5 GB |
| `df -h …` | suurused pärast: `DOKUMENDID` ja `KOOLITOOD` ~5 GB, `MUUSIKA` jäi 4 GB-ks |
| `cat /mnt/DOKUMENDID/proov.txt` | osas G loodud fail on alles – andmed ei kadunud ega liikunud |
| `lvs FAILISERVER` | köidete uued suurused LVM-i vaates |
| `vgs` | köitegrupis on vaba ~16 GB: 30 − (5 + 5 + 4) GB |

**Miks `-r` on oluline?** Köide ja failisüsteem on kaks eri kihti. `lvextend` ilma `-r`-ita suurendab ainult köidet ja `df` näitab endiselt vana suurust, sest failisüsteem ei tea uuest ruumist. Siis tuleb failisüsteem eraldi suurendada käsuga `sudo resize2fs /dev/FAILISERVER/DOKUMENDID`.

![Köidete DOKUMENDID ja KOOLITOOD suurendamine](../pildid/labor03-h-lvextend.svg)

*Joonis: `lvextend -r` suurendab köidet ja failisüsteemi ühe käsuga. `df` näitab uusi suurusi, testfail on alles ja köitegrupis on vaba ~16 GB.*

![LVM-i seis pärast osa I](../pildid/labor03-j-lvm-parast.svg)

*Joonis: köitegrupis FAILISERVER on kolm ketast. DOKUMENDID ja KOOLITOOD on suurendatud 5 GB-ni, MUUSIKA on endiselt 4 GB.*

> 💡 **Suurendamine on lihtne, vähendamine mitte.** Ext4-failisüsteemi saab suurendada töö ajal, kuid vähendamiseks tuleb see lahti ühendada ja vea korral võivad andmed kaduda. XFS-i ei saa üldse vähendada. Seepärast anna köitele algul pigem vähem ruumi ja suurenda vajaduse järgi.

---

### Veaotsing

| Sümptom | Põhjus / lahendus |
|---|---|
| `ssh: connect to host 127.0.0.1 port 2022: Connection refused` | pordisuunamise reegel puudub või on vigane – kontrolli `VBoxManage natnetwork list`. Kontrolli ka, et virtuaalmasina võrguks on **NAT Network IT-LABOR** |
| SSH-ühendus aegub (*timed out*) | serveri aadress ei ole 10.0.10.10 – kontrolli VirtualBoxi aknas `ip -br a`; või SSH-server pole paigaldatud: `sudo apt install openssh-server` |
| `Port 2022 is already in use` või reeglit ei saa lisada | port on hõivatud teise NAT-võrgu reegliga (nt labor 1 `LABOR`) – kustuta see reegel või kasuta porti 2023 |
| `ping deb.debian.org`: *Temporary failure in name resolution* | DNS puudub – kontrolli faili `/etc/resolv.conf` |
| `pvcreate: command not found` | pakett `lvm2` pole paigaldatud – `sudo apt install lvm2` |
| `pvcreate`: *Device /dev/sdd excluded by a filter* | kettal on vana partitsioonitabel; kontrolli, et see on õige ketas, ja puhasta: `sudo wipefs -a /dev/sdd` |
| `Volume group "failiserver" not found` | LVM-i nimed on tõstutundlikud – kirjuta `FAILISERVER` |
| `lvcreate` / `lvextend`: *Insufficient free space* | köitegrupis pole piisavalt ruumi – kontrolli `sudo vgs` |
| `df` näitab pärast `lvextend`-i vana suurust | `-r` jäi ära – käivita `sudo resize2fs /dev/FAILISERVER/DOKUMENDID` |
| `mount -a`: *can't find UUID* | UUID-s on viga – kontrolli `sudo blkid` ja paranda `/etc/fstab` |
| server jääb alglaadimisel hooldusrežiimi | vigane `fstab` – logi sisse, taasta `sudo cp /etc/fstab.bak /etc/fstab` ja taaskäivita |

---

### Kontrollküsimused

1. Mis vahe on NAT-võrgul ja pordisuunamisel? Miks ei saa Windowsist ühenduda otse aadressile 10.0.10.10?
2. Miks on pordisuunamise reeglis hosti IP-ks 127.0.0.1? Mis juhtuks, kui see väli jääks tühjaks?
3. Selgita oma sõnadega PV, VG ja LV erinevust. Too igapäevaelust analoogia.
4. Mis vahe on käskudel `vgcreate` ja `vgextend`?
5. Mis vahe on valikutel `lvextend -L +3G` ja `lvextend -L 3G`? Mis juhtuks köitega `DOKUMENDID` (2 GB), kui kasutada teist varianti?
6. Miks on vaja suurendada nii köidet kui ka failisüsteemi? Mida teeb valik `-r`?
7. Miks kasutatakse failis `/etc/fstab` UUID-d, mitte nime `/dev/sdb`? Mida teeb valik `nofail`?
8. Köitegrupis FAILISERVER on kolm ketast. Mis juhtub andmetega, kui üks ketas rikki läheb? Kuidas seda riski vähendada (vt [ptk 16.2](../peatykid/16-salvestushaldus.md))?

---

### Esitamine

Aruanne kuvatõmmistega:

1. VirtualBoxi NAT-võrgu `IT-LABOR` seaded ja pordisuunamise reegel.
2. Windows Terminal: SSH-ühendus `ssh -p 2022 kasutaja@127.0.0.1` ja `ip -br a` väljund (10.0.10.10/24).
3. `lsblk` enne LVM-i.
4. `sudo pvs`, `sudo vgs` ja `sudo lvs FAILISERVER` pärast osa F.
5. `tail -4 /etc/fstab` ja `df -hT /mnt/*` pärast taaskäivitust.
6. Iseseisev osa H: `sudo pvs` ja `sudo vgs` pärast kolmanda ketta lisamist.
7. `df -h /mnt/*` enne ja pärast osa I ning `cat /mnt/DOKUMENDID/proov.txt`.
8. Vastused kontrollküsimustele 4, 5 ja 8.

### Hindamiskriteeriumid

| Tase | Kriteeriumid |
|---|---|
| **Lävend (arvestatud)** | NAT-võrk ja pordisuunamine töötavad, SSH-ühendus Windowsist toimib; köitegrupp `FAILISERVER` ja kolm loogilist köidet õigete suurustega on loodud ning ühenduvad pärast taaskäivitust kaustadesse `/mnt/…`; aruandes on punktid 1–5 |
| **Hea** | lisaks on kolmas ketas iseseisvalt köitegruppi lisatud ning `DOKUMENDID` ja `KOOLITOOD` on suurendatud 5 GB-ni andmeid kaotamata; aruandes on punktid 6–7 |
| **Väga hea** | lisaks vastab põhjendatult kontrollküsimustele 4, 5 ja 8 ning selgitab, miks üle mitme ketta jaotatud köitegrupp vajab RAID-i (*Redundant Array of Independent Disks*) või varundust |

---

### Viited

- Debian Wiki. [LVM](https://wiki.debian.org/LVM)
- Debian Wiki. [NetworkConfiguration](https://wiki.debian.org/NetworkConfiguration)
- Oracle. [VirtualBox User Manual](https://www.virtualbox.org/manual/) – NAT Network ja VBoxManage natnetwork
- `man lvm`, `man pvcreate`, `man vgcreate`, `man vgextend`, `man lvcreate`, `man lvextend`, `man fstab`

[← Labor 2: LVM](labor-02-lvm.md) · [Sisukord](../README.md)
