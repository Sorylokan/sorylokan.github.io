---
title: Scanner
project: scanner
permalink: /work/scanner/
num: 8
category: tools
tagline: Scan barcodes and QR codes with your phone or webcam, then copy them all at once.
mark: S
needs: A browser and a camera
links:
  - label: Open the scanner
    url: /tools/scanner/
---

Point your camera at a barcode or a QR code: it's read, added to a list, and your phone vibrates. Scan as many as you need, then copy them one by one or all at once.

It runs entirely in your browser. Nothing is sent anywhere, and there's nothing to install. Works best on a phone.

## How it works

1. Open the scanner and tap **Activer la caméra** (the interface is in French).
2. Allow camera access when your browser asks.
3. Place a code inside the frame. Each code read appears in the list below.
4. Use **Copier** next to a code, or **Tout copier** for the whole list.

## Supported codes

QR codes, Data Matrix, PDF417 and Aztec, plus the usual barcodes: EAN-13, EAN-8, UPC-A, UPC-E, Code 128, Code 39, ITF and Codabar.

## Good to know

- It uses your browser's built-in barcode detection when there is one, and falls back on the ZXing library otherwise.
- If the camera is already used by another app or tab, close it and try again.
- Camera access needs a secure page, which the site is: no setup on your side.
