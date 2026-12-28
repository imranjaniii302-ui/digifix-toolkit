# digifix Toolkit

Black/red toolkit app ke features yahan se aate hain. Sirf apni apps/products, koi hacking feature nahi.

## Naya feature add karna (sirf owner, koi coding nahi)

1. `incoming` folder kholo.
2. Jo bhi folder ya zip hai, waisa hi dal do. Naam jo zip ka hoga, Toolkit mein usi naam ka button lag jayega.
   - `my-notes.zip` dala to button: **MY NOTES**
   - Zip ke andar `index.html` hai to button dabate hi wohi khulega.
   - `index.html` nahi hai to black/red design page khud ban jayegi, andar ki files ke button ke sath.
3. Commit kar do. GitHub khud accept kar lega.
4. Toolkit app khulte hi naya button khud aa jayega.

Chaho to zip ke andar `feature.json` rakh kar apna naam/link de sakte ho, lazmi nahi:

```json
{"name": "DIGIFIX NOTES", "desc": "Write notes easily", "url": "https://example.com"}
```

## Feature delete karna (sirf owner)

`incoming` mein folder/zip dalo jis ke andar `feature.json` mein ye ho:

```json
{"delete": "MY NOTES"}
```

## Access

Repo public hai taake app features parh sake aur pages khul saken, lekin push sirf owner
(imranjaniii302-ui) kar sakta hai. Koi aur feature add/delete nahi kar sakta.
