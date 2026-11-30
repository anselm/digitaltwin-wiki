---
about:
  depiction: twins/boston-3d-smart-model.jpg
  label: Boston 3D Smart Model
  description: >-
    The City of Boston Planning Department's GIS Lab maintains a citywide 3D model of terrain, groundplan and buildings, used for planning and published for download in the public domain.
  tags:
    - Boston
    - city model
    - planning
    - open data
    - SketchUp
twin:
  pace: slow
  role: argument
  reach: community
  tier: 2
  place: 'Boston, Massachusetts, United States'
  scale: city
  operational: operational
  homepage: 'https://www.bostonplans.org/3d-data-maps/3d-smart-model'
open:
  source: partly
  data: open
  api: unknown
  participation: unknown
  licence: 'Open Data Commons Public Domain Dedication and License (PDDL)'
  note: >-
    The model is downloadable by tile in open formats and as SketchUp
    under the PDDL; the citySchema stewardship architecture it is managed
    with is described as open source.
domains: [places]
evidence:
  verdict: 'inspectable'
  kind: 'A 3D dataset of the city with a viewer. Nothing is simulated.'
  runs: 'yes: the public web viewer answers and its listing was updated in November 2026. It was not watched rendering.'
  method: 'yes: a published data documentation covers tiling, coordinates, the data dictionary and levels of detail.'
  code: 'no: the city calls its citySchema tooling open source, but no repository was found.'
  data: 'yes: tiles download from the planning agency under the Open Data Commons Public Domain Dedication and License.'
  used: 'unknown: only the agencys general statements were found, with no named case.'
  checked: '2026-11-30'
provenance:
  origin: agent
  sources:
    - title: '3D Smart Model | Bostonplans.org'
      url: 'https://www.bostonplans.org/3d-data-maps/3d-smart-model'
    - title: 'About 3D | Bostonplans.org'
      url: 'https://www.bostonplans.org/3d-data-maps/3d-smart-model/about-3d'
    - title: '3D Data Download | Bostonplans.org'
      url: 'https://www.bostonplans.org/3d-data-maps/3d-smart-model/3d-data-download'
    - title: 'Model Room | Bostonplans.org'
      url: 'https://www.bostonplans.org/3d-data-maps/model-room'
  created: '2026-10-18'
  reviewed: '2026-10-18'
  reviewed_by: 'Claude, from the sources listed'
  status: draft
---
The City of Boston Planning Department took over the staff and responsibilities of the Boston Planning & Development Agency.[^1] Its GIS Lab maintains the model, which has three components: terrain, groundplan and 3D building models.[^3] It began with the city's 2011 planimetric data (flat map outlines of buildings and other features) and is updated regularly from urban design models, CyberCity 3D and lidar.[^2] The lab manages it through the citySchema model stewardship process, a 3D model architecture and digital asset management system developed by Paul Cote (cityschema.org).[^2] The city calls citySchema open source.[^2]

The city uses it to let planners, policymakers and the public see proposed development in 3D and assess its effects.[^2] A citywide view is online, and there is also a physical model room.[^2,4]

The whole model can be downloaded, divided into tiles.[^3] Each component comes in open data formats, and each tile also has an all-in-one SketchUp model of all three.[^3] A citywide SketchUp tile grid places the tiles.[^3] The data is released under the Open Data Commons Public Domain Dedication and License (PDDL).[^3]
