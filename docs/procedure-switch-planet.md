# Procédure — Switch Planet

## 1. IP du PC

- IP : `192.168.0.100`
- Masque : `255.255.255.0`
- Passerelle : `192.168.0.100`

## 2. Connexion interface web

Ouvrir `192.168.0.100` dans le navigateur.

- ID : `Admin`
- MDP initial : `Sw` + 6 derniers caractères de l’adresse MAC
- Nouveau MDP : `Azerty13.`

## 3. Management → System info

Name : `SwplotX`

## 4. IP Config (switch)

- IP : `10.1.X.2`
- Gateway : `10.1.X.1`
- **Apply**

## 5. Changer l’IP du PC

- IP : `10.1.X.3`
- Masque : `255.255.255.248`
- Passerelle : `10.1.X.1`

Retourner sur l’interface du switch.

## 6. VLAN → Switching

- Créer VLAN `XX`
- Aller dans **Port to VLAN**
- Sélectionner le VLAN
- Untag ports **1–3**
- Tag port **8**
