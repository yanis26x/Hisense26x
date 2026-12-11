# custom-VIDAA

Launcher React pour contrôler une TV VIDAA et ouvrir ses applications ou entrées HDMI.

## pour push sur vercel
```sh
npx vercel --prod
```
https://hisense26x.vercel.app/

## Lancement

Depuis le dossier `custom-VIDAA`, lancer le serveur TV :

```sh
node server.cjs
```

Dans un deuxième terminal, depuis le même dossier :

```sh
npm run dev
```

Ouvrir l’adresse affichée par Vite. La TV doit être accessible sur le réseau local.

## Photo et message personnels

Après avoir lancé les deux serveurs, ouvre sur un téléphone connecté au même Wi-Fi l’adresse « Page de contrôle » affichée par `node server.cjs` (par exemple `http://192.168.1.20:3001/control`). Choisis une photo et/ou écris un message, puis appuie sur « Afficher sur la TV ». La mise à jour prend quelques secondes. Les informations sont conservées dans `.local-data/` sur l’ordinateur qui exécute le serveur. Utilise « Tout effacer » pour les retirer.

## Vérifications

```sh
npm run build
npm run lint
```
