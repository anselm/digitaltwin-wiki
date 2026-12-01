---
about:
  label: 'GEDI'
  description: >-
    NASA's laser instrument on the International Space Station, which measures
    forest canopy height and vertical structure in 25 metre footprints between
    51.6 degrees north and south. Biomass estimates are derived from it.
  aliases:
    - 'Global Ecosystem Dynamics Investigation'
  tags:
    - lidar
    - canopy height
    - biomass
    - forest structure
    - carbon
    - NASA
datasource:
  coverage: 'land between 51.6° N and 51.6° S, sampled along tracks and not wall to wall'
  resolution: 'footprints about 25 m across, 60 m apart along a track and 600 m between tracks; gridded products at 1 km'
  cadence: 'April 2019 to March 2023 and from April 2024; nothing was collected between 17 March 2023 and 24 April 2024'
  access: 'free download; lower-level products from NASAs LP DAAC, canopy height grids and biomass from the ORNL DAAC; canopy height also in Google Earth Engine'
  format: 'HDF5 for footprint products; cloud-optimised GeoTIFF for gridded ones'
  homepage: 'https://gedi.umd.edu/'
domains:
  - ecology
  - climate
open:
  source: 'unknown'
  data: 'open'
  api: 'yes'
  participation: 'unknown'
  licence: 'public domain under NASAs open data policy (CC0 unless marked otherwise)'
  note: 'NASAs data-use guidance asks users to cite the data.'
evidence:
  verdict: 'inspectable'
  kind: 'A measurement dataset. It observes; it does not simulate.'
  runs: 'yes: the products are listed for free download at two NASA data centres. No file was downloaded for this entry.'
  method: 'yes: product guides and a 2020 paper describe the instrument and the processing.'
  code: 'unknown: processing code was not looked for.'
  data: 'yes: open and free, in the public domain under NASAs policy.'
  used: 'partly: a conference abstract describes its biomass estimates being assimilated into a carbon model across North America.'
  independent: 'partly: a NASA mission, documented by the mission team.'
  checked: '2026-12-01'
relations:
  - predicate: answers
    target: questions/land-use-change
provenance:
  origin: agent
  sources:
    - title: 'GEDI: mission overview (University of Maryland)'
      url: 'https://gedi.umd.edu/mission/mission-overview/'
    - title: 'GEDI: instrument specifications'
      url: 'https://gedi.umd.edu/instrument/specifications/'
    - title: 'GEDI: mission timeline'
      url: 'https://gedi.umd.edu/mission/timeline/'
    - title: 'GEDI: data products and download'
      url: 'https://gedi.umd.edu/dataproducts/download/'
    - title: 'GEDI L2A Elevation and Height Metrics, version 2 (NASA Common Metadata Repository record)'
      url: 'https://cmr.earthdata.nasa.gov/search/collections.umm_json?short_name=GEDI02_A&version=002'
    - title: 'GEDI L4A Footprint Level Aboveground Biomass Density, version 3: user guide (ORNL DAAC)'
      url: 'https://daac.ornl.gov/GEDI/guides/GEDI_L4A_AGB_Density_V3.html'
    - title: 'GEDI L4B Gridded Aboveground Biomass Density, version 2.1 (NASA Earthdata catalogue)'
      url: 'https://www.earthdata.nasa.gov/data/catalog/ornl-cloud-gedi-l4b-gridded-biomass-v2-1-2299-2.1'
    - title: 'Data use guidance (NASA Earthdata)'
      url: 'https://www.earthdata.nasa.gov/engage/open-data-services-software-policies/data-use-guidance'
    - title: 'GEDI L2A raster canopy top height, version 2 (Earth Engine Data Catalog)'
      url: 'https://developers.google.com/earth-engine/datasets/catalog/LARSE_GEDI_GEDI02_A_002_MONTHLY'
  created: '2026-12-01'
  reviewed: '2026-12-01'
  reviewed_by: 'Claude, from findings gathered by a research agent that opened the pages listed and quoted each; four quotations on coverage, footprint, the pause and free access were rechecked against the live pages. No data file was downloaded. Whether the instrument is collecting today is not stated on any page read.'
  status: draft
---
GEDI, the Global Ecosystem Dynamics Investigation, is a laser instrument on the International Space Station that measures the height and vertical structure of forests.[^1] It is led by the University of Maryland with NASA's Goddard Space Flight Center; the principal investigator is Ralph Dubayah.[^1]

## What it measures

Three lasers fire 242 times a second and produce eight parallel tracks of observations.[^1,2] Each pulse lights a spot about 25 metres across, and the returning signal records where in the canopy the light was reflected: the top, the layers below it, and the ground.[^2] From that come canopy height, canopy cover, the vertical profile of leaf area, and surface elevation.[^1]

It samples and does not map. Footprints are 60 metres apart along a track and tracks are 600 metres apart, and the instrument sees only between 51.6 degrees north and south, the limits of the station's orbit.[^2] Forest north of that line, which includes most of the boreal forest, is outside it.

## Products

| Level | What it holds | Resolution |
| --- | --- | --- |
| L1B | Located and corrected laser waveforms | 25 m footprint |
| L2A | Ground elevation, canopy top height and relative height measures | 25 m footprint |
| L2B | Canopy cover, plant area and foliage height diversity | 25 m footprint |
| L3 | Mean canopy height and ground elevation, with footprint counts | 1 km grid |
| L4A | Aboveground biomass density with a standard error | 25 m footprint |
| L4B | Mean aboveground biomass density | 1 km grid |

Canopy height comes from L2A and L3, and biomass from L4A and L4B.[^5,6,7]

## The record and its gaps

GEDI was launched on 5 December 2018 and its data begin in April 2019.[^3,5] It was moved into storage on the station on 17 March 2023 and reinstalled on 22 April 2024; no data were acquired from 17 March 2023 to 24 April 2024.[^3,5] The version 2 records of the lower-level products end on 10 July 2025 and are marked complete, while version 3 of the footprint biomass product is marked active.[^5,6] No page read says whether the instrument is collecting now.

## Getting it

All products are free.[^4] The lower levels are at NASA's Land Processes data centre and the gridded heights and biomass at the Oak Ridge data centre.[^4] Canopy height is also in [Google Earth Engine](/platforms/google-earth-engine/) as monthly rasters.[^9] Data from NASA-led missions are in the public domain unless marked otherwise, and users are asked to cite them.[^8]

## Cautions

- **Biomass is modelled, not measured.** The gridded product's own description says footprint biomass values "are modeled in a process subject to error".[^7] The models were calibrated on about 11,700 simulated waveforms from 24 countries.[^6]
- **A one-kilometre mean rests on a sample** of footprints inside the cell, and its uncertainty reflects that.[^7]
- **Dense canopy can hide the ground.** Quality flags apply a stricter threshold over tropical evergreen forest, and version 3 changed how the ground is found there.[^6]
- **Deciduous forest** models were calibrated only on data from trees in leaf.[^6]

## For a model of a forest

GEDI gives what a forest model most lacks at the start: how tall the forest is and how much it holds, place by place. The wiki's entries on [ED2](/engines/ecosystems-and-land/ed2/) and [PEcAn](/engines/ecosystems-and-land/pecan/) each cite work that used it, to set a model's starting forest and to correct a running one.
