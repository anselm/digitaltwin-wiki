---
about:
  depiction: twins/nsw-spatial-digital-twin.jpg
  label: NSW Spatial Digital Twin
  description: >-
    The New South Wales government's 3D and 4D map viewer and data-sharing
    portal for the state, used by agencies and councils for planning, asset
    management and emergency response.
  tags:
    - New South Wales
    - state government
    - 3D visualisation
    - spatial data
    - collaboration portal
twin:
  pace: both
  role: both
  reach: bioregion
  tier: 1
  place: 'New South Wales, Australia'
  scale: region
  operational: operational
  homepage: 'https://www.nsw.gov.au/departments-and-agencies/spatial-services/publications-and-reports/nsw-spatial-digital-twin'
open:
  source: unknown
  data: partly
  api: 'yes'
  participation: partly
  note: >-
    The SDT Explorer viewer is free to use; the Spatial Collaboration Portal
    holds 1,000+ datasets with API access and downloads subject to the
    sharing permissions each data owner sets.
domains: [places]
evidence:
  verdict: 'inspectable'
  kind: 'A state map viewer and data-sharing portal. The statements about simulation and real-time feeds are the makers and were not verified.'
  runs: 'yes: the SDT Explorer viewer answers. It was not watched rendering.'
  method: 'partly: a products and services catalogue, promotional in tone. No technical documentation was found.'
  code: 'no: no repository was found.'
  data: 'partly: a public directory lists map services, but the folder marked public asked for a token and an anonymous search of the portal returned nothing.'
  used: 'partly: the makers catalogue names one case, a site assessment for the Department of Education. No independent source was found.'
  checked: '2026-11-30'
  note: 'The verdict is weak: the viewer is public, most data sits behind permissions and there is no code.'
provenance:
  origin: agent
  sources:
    - title: 'NSW Spatial Digital Twin | NSW Government'
      url: 'https://www.nsw.gov.au/departments-and-agencies/spatial-services/publications-and-reports/nsw-spatial-digital-twin'
    - title: 'NSW Spatial Digital Twin: Product and Services Catalogue (NSW Digital Twin 25, PDF)'
      url: 'https://www.nsw.gov.au/sites/default/files/noindex/resources/NSW-Digital-Twin-25.pdf'
    - title: 'Spatial Services | NSW Government'
      url: 'https://www.nsw.gov.au/departments-and-agencies/spatial-services'
    - title: 'SDT Explorer, reached from the former viewer address nsw.digitaltwin.terria.io (a permanent redirect, checked 2026-10-24)'
      url: 'https://nsw.digitaltwin.terria.io'
  created: '2026-10-18'
  reviewed: '2026-10-18'
  reviewed_by: 'Claude, from the sources listed'
  status: draft
---
DCS Spatial Services runs the NSW Spatial Digital Twin.[^2,3] DCS Spatial Services is the New South Wales government's spatial data and surveying authority.[^3] The twin is a set of connected products:[^2]

- the SDT Explorer, a browser viewer for 2D, 3D and 4D spatial data, with terrain, buildings and infrastructure, cadastre, property boundaries and aerial imagery[^2]
- the Spatial Collaboration Portal, for agencies, councils and industry to manage and deliver data together[^2]
- SDT Stories, for map-based narratives[^2]
- customised twins, web maps, apps and dashboards built for agencies on request[^2]

4D here means 3D over time. The cadastre is the official record of land parcels. The older viewer address nsw.digitaltwin.terria.io now redirects to the Explorer at portal.spatial.nsw.gov.au.[^3,4]

The listed uses are urban planning and development, asset and infrastructure management, environmental monitoring, public engagement and emergency incident management.[^2] Real-time feeds come from IoT sensors (devices that report over the internet), traffic and environmental monitoring.[^2]

The Explorer is free.[^2] The Collaboration Portal holds more than 1,000 datasets covering the 21 themes of the Foundation Spatial Data Framework, reachable through customer APIs.[^2] Each contributing organisation sets the sharing permissions for downloads and API access, so some data is open and some is not.[^2] Agencies, councils and private organisations can upload and share their own datasets through the portal.[^2]
