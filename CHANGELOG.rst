==========
Changelog
==========

+++++++++
v1.5.0 (15/12/2026)
+++++++++

**Added**

- Display tracking history in shipment list

+++++++++
v1.4.1 (10/12/2026)
+++++++++

**Fixed**

- Update international shipments message

+++++++++
v1.4.0 (16/11/2026)
+++++++++

**Added**

- Display slot ownership
- Display tracking history in dashboard

+++++++++
v1.3.9 (27/10/2026)
+++++++++

**Changed**

- Update dependencies

+++++++++
v1.3.8 (20/10/2026)
+++++++++

**Changed**

- Update dependencies

+++++++++
v1.3.7 (08/10/2026)
+++++++++

**Changed**

- Display ancestor details for sample

+++++++++
v1.3.6 (21/08/2026)
+++++++++

**Fixed**

- Fix getting user permissions

+++++++++
v1.3.5 (10/08/2026)
+++++++++

**Changed**

- Display session for inventory samples

+++++++++
v1.3.4 (13/07/2026)
+++++++++

**Added**

- Display comment length message

+++++++++
v1.3.3 (13/07/2026)
+++++++++

**Added**

- Display comment length limit

+++++++++
v1.3.2 (03/07/2026)
+++++++++

**Changed**

- Update dependencies, fix forms

+++++++++
v1.3.1 (15/06/2026)
+++++++++

**Fixed**

- Update Talos questions
- Use cassette for Talos sessions

+++++++++
v1.3.0 (03/06/2026)
+++++++++

**Added**

- Add endpoint for generating inventory dewar report
- Add new session types
- Allow multiple shuttles

**Fixed**

- Use TEM questions for Talos sessions

+++++++++
v1.2.0 (26/05/2026)
+++++++++

**Added**

- Separate pre-session forms

**Changed**

- Clear up dewar logistics page

+++++++++
v1.1.1 (29/04/2026)
+++++++++

**Changed**

- Update Node version

+++++++++
v1.1.0 (29/04/2026)
+++++++++

**Added**

- Allow user to specify session type
- Display Aquilos shuttle for FIB sessions

**Changed**

- Change "packages" to "dewars"

+++++++++
v1.0.0 (24/03/2026)
+++++++++

**Added**

- Display tag if sample is in inventory
- Narrow down shipping instructions based on user choice

+++++++++
v0.20.2 (12/03/2026)
+++++++++

**Changed**

- Swap out NextAuth for Better Auth

+++++++++
v0.20.1 (16/02/2026)
+++++++++

**Added**

- Add link to calendar in front page
- Display explicit error message if name of item is too long

**Changed**

- Display "delete" button instead of "remove" when item is to be deleted

+++++++++
v0.20.0 (16/01/2026)
+++++++++

**Changed**

- Make inventory items undeletable
- Remove capacity to create items in inventory
- Add manufacturer serial number field to dewar page 

+++++++++
v0.19.1 (09/12/2025)
+++++++++

**Fixed**

- Fixed link to dewar return page

+++++++++
v0.19.0 (17/12/2025)
+++++++++

**Added**

- Add link to atlas in shipment overview 
- Further instructions for pucks/grid boxes
- Updated pre-session information form 

**Removed**

- Remove international shipping message

**Fixed**

- Bump Next version

+++++++++
v0.18.1 (08/12/2025)
+++++++++

**Fixed**

- Bump Next version

+++++++++
v0.18.0 (25/11/2025)
+++++++++

**Added**

- Prevent users from continuing with unassigned items
- Add session shortcut links to frontpage
- Add page displaying all sample collections for a given proposal

+++++++++
v0.17.2 (05/11/2025)
+++++++++

**Changed**

- Update dewar form to ask for dewar manufacturer serial number

+++++++++
v0.17.1 (16/10/2025)
+++++++++

**Changed**

- Push samples to ISPyB when importing from a different session

+++++++++
v0.17.0 (09/10/2025)
+++++++++

**Added**

- Display grid box name and location when populating cassette positions

+++++++++
v0.16.0 (05/09/2025)
+++++++++

**Added**

- Add front page

+++++++++
v0.15.5 (27/08/2025)
+++++++++

**Fixed**

- Display grid information in cassette 

+++++++++
v0.15.4 (01/08/2025)
+++++++++

**Changed**

- Rename mentions of sample instances to grids

+++++++++
v0.15.3 (10/07/2025)
+++++++++

**Changed**

- Lock out edits for pre session information 24h before session

+++++++++
v0.15.2 (08/07/2025)
+++++++++

**Changed**

- Improve button disabling logic in sample collection overview
- Update tracking label instructions

**Fixed**

- Display error message if sample colleciton does not exist in submission page

+++++++++
v0.15.1 (30/06/2025)
+++++++++

**Changed**

- Update heading names
- Display session number in shipment overview

+++++++++
v0.15.0 (24/06/2025)
+++++++++

**Added**

- Sample information is now displayed in sample selection dialogue for grid box slots

+++++++++
v0.14.0 (13/06/2025)
+++++++++

**Added**

- Display dewar history
- Display asterisk for required fields

**Fixed**

- Fixed shipments not being updated

+++++++++
v0.13.1 (02/06/2025)
+++++++++

**Fixed**

- Docker image now uses UID for user
- Links to API resources now use a frontend-friendly link

+++++++++
v0.13.0 (08/05/2025)
+++++++++

**Added**

- Include warning for international shipments before shipping

+++++++++
v0.12.0 (25/04/2025)
+++++++++

**Added**

- Display ancestors/descendants of samples

+++++++++
v0.11.0 (17/04/2025)
+++++++++

**Added**

- Highlight grid boxes stored at eBIC

+++++++++
v0.10.2 (11/04/2025)
+++++++++

**Removed**

- Remove "no unassigned items" requirement

**Changed**

- Include additional tracking label instructions

+++++++++
v0.10.1 (07/03/2025)
+++++++++

**Removed**

- Removed "Save and edit" option in import samples page
- Removed "You can still edit your samples after you submitted" warning

**Fixed**

- Fixed typo in shipments link in "submitted"

+++++++++
v0.10.0 (28/02/2025)
+++++++++

**Added**

- Users can now automatically generate dewar code
- Users can add multiple items at once to containers without slots 

+++++++++
v0.9.0 (28/01/2025)
+++++++++

**Added**

- Add button for generating PDF reports of sample collection

**Changed**

- Replace measurement units
- Improve wording on help texts

+++++++++
v0.8.0 (10/01/2025)
+++++++++

**Added**

- Demark positions in storage dewars

**Fixed**

- Storage dewar title is now correctly displayed
- Prevent creating dewars in dewars
- Fix test typing errors

**Changed**

- Ignore samples in internal containers in inventory

+++++++++
v0.7.0 (10/12/2024)
+++++++++

**Added**

- Option to choose between skipping to pre-session or adding sample collection containers in sample import page
- Separate form for storage dewars

**Changed**

- Renamed "shipment" to "sample collection"
- Renamed application to Scaup

+++++++++
v0.6.3 (27/11/2024)
+++++++++

**Changed**

- Enabled caching for most server-side endpoints

+++++++++
v0.6.2 (18/11/2024)
+++++++++

**Added**

- Remove button now displays loading indicator when clicked
- Global 404 page

**Fixed**

- Canes can no longer have other canes as children
- Page title always gets updated on item creation in inventory items

+++++++++
v0.6.1 (05/11/2024)
+++++++++

**Fixed**

- Make footer readable
- Display detailed errors on failed item creation

+++++++++
v0.6.0 (22/10/2024)
+++++++++

**Added**

- Walk-ins now support optional dewar codes
- Editable dropdown for fields which take generic options
- Labels/shipment information page

**Changed**

- Grid box field names now better reflect reality
- CRUD operations are now performed server side for better performance
- Conflicting items are not resolved in the frontend anymore

**Fixed**

- Update URL with type of created object if type is not the default
- Conflicting cassette items can no longer overlap

+++++++++
v0.5.0 (23/09/2024)
+++++++++

**Added**

- "View data" button if sample is linked to a collection
- Cassette view (assign samples to cassette slots)

**Changed**

- Disabled dewar code field in inventory items


+++++++++
v0.4.0 (28/08/2024)
+++++++++

**Added**

- Inventory system
- More grid box types
- More puck types
- User can now import samples from other shipments in proposal

**Removed**

- :code:`FIB followed by Kryos` option in gridbox page

**Changed**

- Clean up front page

+++++++++
v0.3.0 (09/06/2024)
+++++++++

**Added**

- Users can now be redirected to SynchWeb to perform shipment requests
- Top level containers now accept "walk-in" type
- Name field is disabled if barcode is present for containers

**Changed**

- Paths that precede a session (`/proposals/{x}/sessions` for example) now redirect to PATo
- Shipments now belong to specific sessions, rather than proposals

**Fixed**

- Prevent crash on invalid name for samples
- Shipments list on session page is now updated correctly

+++++++++
v0.2.0 (06/06/2024)
+++++++++

**Added**

- Imaging conditions form

**Removed**

- Sample step no longer asks if grids are clipped

+++++++++
v0.1.0 (22/04/2024)
+++++++++

**Added**

- Extra detail to error messages
- Filter for invalid names
- Item types are now displayed next to item in tree
- Sample macromolecules now have their safety level displayed next to their names
- Shipments are now session specific

**Fixed**

- Unassigned item now updates properly once saved
- Edit button is no longer available if shipment has been booked
- Samples table now redirects to correct sample
- Selected item in URL is now highlighted correctly on page load
- "Create new item" now works as expected if autosaving item

+++++++++
v0.0.1 (27/03/2024)
+++++++++

**Added**

- User can now make multiple copies of sample when adding them 

**Fixed**

- Active item name is now included in form
