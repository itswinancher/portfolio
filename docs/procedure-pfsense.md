# Procédure — pfSense

## 1. Premier démarrage — interfaces

Repérer les cartes réseau (adresses MAC). VLANs ? → `n`.

- WAN : nom de la carte (ex. `em0`) ou `a` pour auto
- LAN : deuxième carte (ex. `em1`) — active le pare-feu et le NAT
- Pas d’autre interface → Entrée, confirmer avec `y`

## 2. Menu console

Noter l’IP LAN affichée (accès web, souvent `192.168.1.1`).

Si le réseau du labo est différent : option **2** du menu pour changer l’IP.

## 3. Interface web

Depuis un PC sur le LAN : `https://<IP_LAN>`

Le WAN, branché sur la box / modem, récupère une IP en DHCP — Internet côté LAN une fois connecté.
