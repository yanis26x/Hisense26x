# custom-VIDAA

Menu Hisense26x avec navigation visuelle, musique et galerie de photos. Les tuiles du menu principal sont actuellement une maquette et ne lancent pas encore les applications ou les entrées HDMI.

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

Ouvrir l’adresse affichée par Vite pour accéder au menu principal. La TV doit être accessible sur le réseau local.

## Photo et message personnels

Après avoir lancé les deux serveurs, ouvre sur un téléphone connecté au même Wi-Fi l’adresse « Page de contrôle » affichée par `node server.cjs` (par exemple `http://192.168.1.20:3001/control`). La page de contrôle est toujours accessible, mais le nouveau menu principal n’affiche pas encore les photos ou messages envoyés depuis cette page.

## Vérifications

```sh
npm run build
npm run lint
```
