# Nova Automation - NOVA X9 website (React + Vite)

## Chalane ka tarika
1. Node.js install karo (20.19 ya naya, LTS): https://nodejs.org
2. Is folder mein terminal kholo
3. `npm install`
4. `npm run dev`  -> terminal mein jo link aaye use browser mein kholo

Live website banane ke liye: `npm run build`. `dist` folder ko hosting par daalo.

## Kya kahan badalna hai
| Kya | File |
| --- | --- |
| Naam, text, specs, menu, footer links | `src/data/content.js` |
| Colors, fonts, buttons | `src/styles/global.css` |
| Kisi section ka layout | `src/components/<Section>.jsx` aur `.css` |
| Button dabane par kya ho | `src/components/Modal.jsx` |
| Photos | `src/assets/` (same naam se replace karo) |

Note: robot ke haath par "NOVA X9" `hero.jpg` photo ke andar hai, `content.js` se nahi badlega.
Banner ke kuch heading text `Banners.jsx` aur `Industries.jsx` mein hain.
