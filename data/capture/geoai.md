---
about:
  label: GeoAI
  description: >-
    Open-source Python package by Qiusheng Wu that wraps the steps of applying
    machine learning to satellite and aerial imagery: finding data, cutting
    training tiles, training, and running a model.
  aliases:
    - geoai-py
    - opengeoai
  tags:
    - satellite
    - aerial imagery
    - machine learning
    - segmentation
    - land cover
    - change detection
    - Python
    - QGIS
tool:
  form: open-source Python package, with a QGIS plugin and a command line
  group: Mapping change from imagery
  homepage: 'https://opengeoai.org/'
  licence: MIT
  cost: free
domains:
  - places
  - ecology
open:
  source: open
  data: unknown
  api: 'yes'
  participation: open
  licence: MIT
  note: The code is at github.com/opengeos/geoai and installs from PyPI as geoai-py and from conda-forge as geoai. It downloads imagery from public catalogues; it publishes no data of its own.
evidence:
  verdict: 'inspectable'
  kind: 'A software package. It trains and runs models on imagery; it does not simulate a place.'
  runs: 'yes: it installs from PyPI (version 0.44.2, released 30 November 2026, the latest of 93 releases since August 2023). It was not installed or run for this entry.'
  method: 'yes: documentation with an interface reference and example notebooks, and a paper in the Journal of Open Source Software.'
  code: 'yes: github.com/opengeos/geoai exists, under the MIT licence.'
  data: 'unknown: it reads public imagery catalogues. Whether its pre-trained models and example data carry their own terms was not looked into.'
  used: 'unknown: no named use was looked for.'
  independent: 'partly: the paper was reviewed in the open by the journal. Every other source is the author''s.'
  checked: '2026-12-01'
provenance:
  origin: agent
  sources:
    - title: 'GeoAI: Artificial Intelligence for Geospatial Data (documentation home, opengeoai.org)'
      url: 'https://opengeoai.org/'
    - title: 'opengeos/geoai: LICENSE (GitHub)'
      url: 'https://raw.githubusercontent.com/opengeos/geoai/HEAD/LICENSE'
    - title: 'geoai-py (Python Package Index record)'
      url: 'https://pypi.org/pypi/geoai-py/json'
    - title: 'GeoAI: A Python package for integrating artificial intelligence with geospatial data analysis and visualization (Wu, Journal of Open Source Software 11(118), 9605, 2026): Crossref record'
      url: 'https://api.crossref.org/works/10.21105/joss.09605'
  created: '2026-12-01'
  reviewed: '2026-12-01'
  reviewed_by: 'Claude, from the four pages listed. The repository was confirmed to exist and its tags read; its code, the paper''s text, the book and the QGIS plugin were not read, and nothing was installed. The list of features is the project''s own. Anselm sent the site.'
  status: draft
---
GeoAI is a Python package for people who want to apply machine learning to satellite or aerial imagery without assembling the pieces themselves.[^1] Its author is Qiusheng Wu of the University of Tennessee, Knoxville.[^4] It does not offer a new model. It gathers existing ones and the steps around them behind one set of commands.

## What it covers

The project lists six things the package does:[^1]

1. Search for and download imagery and map data, from catalogues such as Microsoft's Planetary Computer, Earth Search, NASA and the US Geological Survey.
2. Prepare training data by cutting imagery into small tiles with their labels.
3. Train models to classify images, detect objects or outline features.
4. Run a trained model over new imagery.
5. Show results on an interactive map.
6. Do the same from inside QGIS, the open desktop mapping program, through a plugin, with no code.

Typical jobs it names are extracting building footprints, classifying land cover and detecting change between two dates.[^1] It builds on PyTorch and other open libraries, and can load several of the large pre-trained Earth observation models, among them Prithvi.[^1]

## Who it is for

The author's stated reason for writing it is that the existing tools are spread across general machine-learning libraries and specialist mapping packages, which makes the work hard to learn and hard to reproduce. He names TorchGeo, TerraTorch and SRAI as good foundations and says a simpler layer above them was missing.[^1] The intended users are mapping researchers without deep machine-learning experience, machine-learning practitioners new to map data, and teachers.[^1]

## How it runs

It installs with `pip install geoai-py` or from conda-forge, and needs Python 3.12 or later.[^1,3] It uses a graphics processor when one is present.[^1] The package index showed version 0.44.2, published on 30 November 2026, the latest of 93 releases since August 2023.[^3] There is also a command-line tool and a server that lets a language-model assistant call the package.[^1]

Code is under the MIT licence.[^2] A paper describing the package appeared in the Journal of Open Source Software in February 2026, and the author has published a book of worked examples.[^1,4] The project acknowledges support from NASA and from the US Geological Survey through AmericaView.[^1]

## For a model of a place

GeoAI produces the layers a model starts from: where the buildings are, what covers the ground, what changed. It sits alongside the pre-trained models on this wiki such as [Clay](/engines/earth-observation-and-ai/clay/), which turn imagery into embeddings, and can be the tool that turns those into a map. The wiki's [comparison of Earth embeddings](/articles/places/earth-embeddings-compared/) covers the choice of model.
