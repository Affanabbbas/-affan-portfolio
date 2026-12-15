# Globe Portfolio Template

A static portfolio with a rotating globe, responsive navigation, research timeline, searchable projects, and animated featured cards. Alex Rivera and the project descriptions are fictional examples.

[Try the live demo on desktop or mobile](https://madil45.github.io/globe-portfolio-template/)

## Start your site

1. Select **Use this template → Create a new repository** on GitHub.
2. Open **Settings → Pages** in your new repository. Choose **Deploy from a branch**, select **main** and **/(root)**, then save.
3. Open the site address displayed in Pages settings after the deployment finishes.

## Preview locally

Open `index.html` in a browser, or run `python3 -m http.server 8000` from the repository and visit `http://localhost:8000`. No build or package installation is required.

## Personalize

- Edit `index.html` for the browser title, introduction, About biography, interests and email link.
- Replace `assets/samples/avatar.svg` with your portrait and update both portrait paths and alt text in `index.html`.
- Edit `content.js` for project cards and research entries. Duplicate an example object and give each project a unique ID. Set `featured: true` to show it on Home. Use your own image paths, descriptions, link labels and URLs. Enter plain text; escape HTML-sensitive characters when needed.
- Keep images inside the repository and use relative paths so links work on project and account Pages sites.

## Reuse

Original template code and sample illustrations are provided under the MIT license. Bundled libraries, fonts and imagery retain their own terms and credits.

## Acknowledgments

- The Earth surface and clouds use [NASA’s Blue Marble](https://science.nasa.gov/resource/blue-marble/), with imagery by Reto Stöckli, NASA Goddard Space Flight Center. The surface texture comes from the [three-globe example assets](https://github.com/vasturiano/three-globe/tree/master/example/img). NASA’s [Global Imagery Browse Services](https://nasa-gibs.github.io/gibs-api-docs/) supplies the regional shaded-relief imagery.
- [EOxCloudless](https://cloudless.eox.at/) by [EOX IT Services GmbH](https://eox.at/) (Contains modified Copernicus Sentinel data 2016). Used under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- The interactive globe uses [MapLibre GL JS](https://maplibre.org/). The headings use Instrument Serif. Both licenses are included in the assets directory.
