# digifix Toolkit

Public toolkit repository for digifix Toolkit.

## Download

- Android APK (v1.0): https://github.com/imranjaniii302-ui/digifix-toolkit/releases/download/v1.0/digifix-toolkit.apk
- Releases: https://github.com/imranjaniii302-ui/digifix-toolkit/releases
- Website: https://imranjaniii302-ui.github.io/digifix-toolkit/

## Features

See `features.json` for the 10 feature buttons.

## Auto-accept incoming zip

Upload a `.zip` file to `incoming/`. The `Auto-accept incoming zip` workflow runs `tools/accept.py`, safely extracts the zip contents into the repository root, and commits the accepted files. The uploaded zip is kept; nothing is deleted.
