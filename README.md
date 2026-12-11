# DealUp — smart download link

One link for both stores. The page checks the visitor's device:

| Device | Goes to |
| --- | --- |
| Android | Google Play — https://play.google.com/store/apps/details?id=com.dealup.zeronine.ai |
| iPhone / iPad | App Store — https://apps.apple.com/in/app/dealup/id6800830848 |
| Desktop / other | Page with both download buttons |

`404.html` is a copy of `index.html`, so any path under the site (e.g. `/invite/abc`) also redirects.

To change a store link, edit `ANDROID_URL` / `IOS_URL` at the top of `index.html`, then copy it over `404.html`.
