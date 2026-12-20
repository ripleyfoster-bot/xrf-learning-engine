/* Why reasons for EEM Level 3 Revision: one for every missing-word item and question.
   Key = item id (module.f# missing word, module.q# question); value = [reason, source].
   Source = the course chapter the reason comes from (Ripley's decision, 18 Dec 2026); handbook page numbers stay in the course record.
   Written from the reader chapters only. Add new entries at the END of each module's block. */
self.COURSE_WHY = {
  // ---------- Module One: Age, nature and characteristics ----------
  'm1.f0': ['A traditional building is generally one built before 1919, with walls typically of solid stone, earth or brick, or a timber frame with infill.', 'Building age and dating'],
  'm1.f1': ['Polite architecture follows a national style and is built with a particular style in mind. Vernacular follows local traditions and local materials.', 'Building age and dating'],
  'm1.f2': ['Georgian windows were vertical rather than horizontal, and usually sash windows.', 'Building age and dating'],
  // CHECK: R13: BRE RdSAP 10 specification, read 20 Dec 2026 (corrects D1 p64). Time-limited.
  'm1.f3': ['RdSAP groups building age into bands, and Band A covers all the oldest buildings: before 1900 in England and Wales, before 1919 in Scotland and Northern Ireland.', 'Building age and dating'],
  'm1.f4': ['The Gothic Revival influenced Victorian buildings: pointed arched door surrounds and windows, contrasting materials and irregular fronts and plans.', 'Building age and dating'],
  'm1.q0': ['A traditional building is generally one built before 1919, with external walls typically of solid stone, earth or brick, or a timber frame with infill panels. Not every traditional building is listed.', 'Building age and dating'],
  'm1.q1': ['Polite architecture follows a national style rather than a local one, built with a particular style in mind, such as Georgian or neoclassical.', 'Building age and dating'],
  'm1.q2': ['Medieval runs to the later 16th century; Pre-Georgian to the late 17th; Georgian from the early 18th to the early 19th; Victorian after 1840; Edwardian from the late 19th into the 20th century.', 'Building age and dating'],
  'm1.q3': ['Georgian buildings had vertical, usually sash, windows, classical symmetry, lower roof pitches with more slate, and two or more full storeys. Open halls are medieval and mock-Tudor is Edwardian.', 'Building age and dating'],
  // CHECK: R13: BRE RdSAP 10 specification, read 20 Dec 2026 (corrects D1 p64). Time-limited.
  'm1.q4': ['Only Band A covers all the oldest buildings (in RdSAP 10, before 1900 in England and Wales, before 1919 in Scotland and Northern Ireland), which greatly limits the defaults for older and traditional buildings. RdSAP has been criticised for overestimating energy demand in pre-1919 buildings.', 'Building age and dating'],
  'm1.q5': ['The five main ways are historic environment records, historic maps, the owners, public records and archives, and close study of the building fabric.', 'Building age and dating'],
  'm1.q6': ['A refronted building often keeps its earlier rear elevation unaltered, and this gives important clues for dating it.', 'Building age and dating'],
  'm1.q7': ['Cof Cymru is Cadw\'s record of national historic assets in Wales. Canmore is the Scottish catalogue, and the National Heritage List for England is the English register.', 'Building age and dating'],
  'm1.f5': ['Scheduling protects nationally important archaeological sites, and works to a scheduled monument need Scheduled Monument Consent.', 'Heritage values, significance and designations'],
  'm1.f6': ['An Article 4 Direction removes certain permitted development rights, bringing those changes under planning control.', 'Heritage values, significance and designations'],
  'm1.f7': ['The curtilage is the area around the listed building; protection covers boundary walls and other structures within it.', 'Heritage values, significance and designations'],
  'm1.f8': ['The Heritage Impact Assessment results in a heritage impact statement, submitted with applications so decision-makers can weigh up the risks and benefits.', 'Heritage values, significance and designations'],
  'm1.f9': ['Evidential value is how far the fabric shows how and when the building was made, used and changed: the story of the building itself.', 'Heritage values, significance and designations'],
  'm1.q8': ['Listing is not meant to stop change. It signals a special interest to be considered in planning, so that change does not harm historic fabric or significance.', 'Heritage values, significance and designations'],
  'm1.q9': ['A local list does not by itself add planning controls. Local conservation policies let the authority take the interest into account when permission is needed.', 'Heritage values, significance and designations'],
  'm1.q10': ['The unit covers national listing, scheduling, local listing and conservation areas, plus others such as World Heritage Sites and AONBs. Article 4 Directions are a planning power, and EPCs and building control are not designations.', 'Heritage values, significance and designations'],
  'm1.q11': ['Works that count as development, such as altering or extending, may need planning permission. Maintenance and repair works generally do not.', 'Heritage values, significance and designations'],
  'm1.q12': ['Communal value is how a building matters to people, for example through its part in cultural or public life. For historic pubs or libraries this is plain from their character and purpose.', 'Heritage values, significance and designations'],
  'm1.q13': ['Significance is assessed first. The Heritage Impact Assessment then checks how the proposals affect it, and results in a heritage impact statement submitted with planning and Listed Building Consent applications.', 'Heritage values, significance and designations'],
  // CHECK: D1 p26 abbreviates it as "NP4": written as NPF4 (typo). Expert to confirm.
  'm1.q14': ['The policies are the NPPF in England, Planning Policy Wales in Wales, and NPF4 in Scotland.', 'Heritage values, significance and designations'],
  'm1.q15': ['Conservation area controls generally affect proposals for changes to the outside, both to buildings and to the wider streetscape, such as removing trees.', 'Heritage values, significance and designations'],
  'm1.f10': ['The benefit of the holistic view is that it helps to identify measures that are suitable, proportionate, effective and sustainable.', 'Conservation principles and the whole building approach'],
  'm1.f11': ['Matching materials: patch repairs to a slate roof should use replacement slates of a similar colour, texture and thickness.', 'Conservation principles and the whole building approach'],
  // CHECK: The five short tenet names are our own labels; D1 p28 gives the tenets as bullets.
  'm1.f12': ['Reversibility means changes can be undone without significant harm to the original fabric; lime pointing is the example given.', 'Conservation principles and the whole building approach'],
  'm1.f13': ['Energy efficiency measures are most likely to affect the evidential and aesthetic value of a building, inside and out.', 'Conservation principles and the whole building approach'],
  'm1.f14': ['Maintenance is a condition for energy efficiency improvements, so good repair should always come before further measures are considered.', 'Conservation principles and the whole building approach'],
  'm1.q16': ['Conservation is the process of managing change so that the best interests of both the building and the people who use it are protected.', 'Conservation principles and the whole building approach'],
  // CHECK: Factor list (N1.10) built from D1 p30 text and its photo caption.
  'm1.q17': ['The approach considers use, occupants\' needs and behaviour, the building\'s own characteristics, alterations over time, and its context and location, not the fabric alone.', 'Conservation principles and the whole building approach'],
  'm1.q18': ['No two buildings are exactly the same, and what works in one may not work in another, even when they seem similar. The approach is site specific.', 'Conservation principles and the whole building approach'],
  // CHECK: The five short tenet names are our own labels; D1 p28 gives the tenets as bullets.
  'm1.q19': ['Minimum change means the works that change the materials and character least; replacing only the rotten timber is the example given.', 'Conservation principles and the whole building approach'],
  'm1.q20': ['New systems and fabric that are hard to maintain are at risk of poor maintenance, which over time reduces how well the measures perform.', 'Conservation principles and the whole building approach'],
  'm1.q21': ['The four principles cover protecting special qualities, decisions based on understanding, the historic environment as a shared resource, and informed, active participation. Conservation manages change; it does not forbid it.', 'Conservation principles and the whole building approach'],
  'm1.q22': ['Mortar samples are compared with the original lime mortar so that the repair is like for like and keeps the breathable performance of the building.', 'Conservation principles and the whole building approach'],
  'm1.f15': ['Early cavity walls used larger bricks or ceramic ties across the cavity, and cast-iron wall ties from the 1860s.', 'Construction and materials'],
  'm1.f16': ['Windows were generally oak until the mid-18th century, after which painted softwood became popular.', 'Construction and materials'],
  'm1.f17': ['The infill panel was daub, made of lime and mud, applied onto wattle: thin slats or woven sticks.', 'Construction and materials'],
  'm1.f18': ['Slate was regional until the early 19th century; after that it was widely available in standard sizes.', 'Construction and materials'],
  'm1.f19': ['Suspended timber floors usually rest on brick or stone piers, with the space beneath ventilated by grilles.', 'Construction and materials'],
  'm1.q23': ['No headers on the face can show a cavity. However, this is not always true, because some cavity walls use headers to tie across the cavity.', 'Construction and materials'],
  'm1.q24': ['Drilling through a mortar joint and looking with a borescope is sometimes the only way to correctly identify a cavity.', 'Construction and materials'],
  'm1.q25': ['Early cavity walls were tied with larger bricks across the cavity, ceramic wall ties, or cast-iron wall ties from the 1860s.', 'Construction and materials'],
  'm1.q26': ['Roof structures developed from heavy oak to thinner softwood timbers; by the Victorian period, iron trusses and steel were in use.', 'Construction and materials'],
  'm1.q27': ['Grilles in the outside walls just below floor level ventilate the space beneath, keeping the floor dry and free of rot and insect attack.', 'Construction and materials'],
  'm1.q28': ['Close-studded frames set the timbers close together, and were used where timber was plentiful and display was important.', 'Construction and materials'],
  'm1.q29': ['Limewash or lime render was common until the mid-19th century, when exposed materials became fashionable.', 'Construction and materials'],
  'm1.q30': ['Chimney pots were particularly popular from the Victorian period onwards, made of clay and mass produced using moulds, in many designs.', 'Construction and materials'],
  'm1.f20': ['Vapour moves from higher vapour pressure (normally the inside) to lower vapour pressure (the outside).', 'How traditional buildings handle heat and moisture'],
  'm1.f21': ['Relative humidity shows how close the air is to saturation; at 100% RH it cannot hold more moisture without condensing.', 'How traditional buildings handle heat and moisture'],
  'm1.f22': ['Approved Document C of the building regulations maps four exposure zones across the UK, based on wind-driven rain.', 'How traditional buildings handle heat and moisture'],
  'm1.f23': ['Condensation is water changing from vapour to liquid, and it happens at the dew point.', 'How traditional buildings handle heat and moisture'],
  'm1.f24': ['Moisture changes thermal performance: a wet material conducts heat more easily than one in balance with its surroundings.', 'How traditional buildings handle heat and moisture'],
  'm1.q31': ['When sun falls on a wetted elevation, vapour can be driven inwards and condense in cooler parts of the fabric. This is called reverse condensation.', 'How traditional buildings handle heat and moisture'],
  'm1.q32': ['Moisture moves as vapour by diffusion, as vapour carried in moving air, and as liquid water by capillary action or gravity.', 'How traditional buildings handle heat and moisture'],
  'm1.q33': ['Warmer air can hold more moisture, so a reduction in temperature means an increase in relative humidity.', 'How traditional buildings handle heat and moisture'],
  'm1.q34': ['In traditional buildings, interstitial condensation can occur where internal wall insulation meets a masonry wall, or within the thickness of a mass masonry wall.', 'How traditional buildings handle heat and moisture'],
  'm1.q35': ['In situ testing shows brick and stone often have lower thermal conductivity than thought, so adding insulation may not give the expected benefit, creating a performance gap.', 'How traditional buildings handle heat and moisture'],
  'm1.q36': ['Applying an impermeable material such as cement mortar changes how traditional materials perform and can lead to damage to the fabric.', 'How traditional buildings handle heat and moisture'],
  'm1.q37': ['Convection is heat carried by a moving gas or liquid; warmer molecules become less dense and rise. Warm air rising is the example given.', 'How traditional buildings handle heat and moisture'],
  'm1.q38': ['High humidity creates good conditions for pests and fungi, and can make insulation less effective where condensation forms on its cold side, most often in lofts.', 'How traditional buildings handle heat and moisture'],
  // CHECK: D1 p21 says high thermal inertia = heats up and cools down slowly; D1 glossary p134 defines thermal inertia as the speed heat passes through a material. Expert to confirm wording.
  'm1.q39': ['A building with high thermal inertia heats up and cools down slowly.', 'How traditional buildings handle heat and moisture'],
  'm1.f25': ['The blower door method measures airtightness at a relatively high pressure of 50 Pa.', 'Heating, ventilation and airtightness'],
  'm1.f26': ['Stack ventilation brings cool air in low and lets warm air out high; the height difference is called the column of air.', 'Heating, ventilation and airtightness'],
  'm1.f27': ['In a hybrid heat pump, the heat pump does most of the heating and the boiler covers the coldest weather.', 'Heating, ventilation and airtightness'],
  'm1.f28': ['MVHR uses a heat exchanger with supply and extract fans, so the energy in heated air is not exhausted outside.', 'Heating, ventilation and airtightness'],
  'm1.f29': ['Closable internal grilles are not permitted where the grille supplies air for combustion, as for flueless fires, open fires and stoves.', 'Heating, ventilation and airtightness'],
  'm1.q40': ['Flueless gas appliances leave the products of combustion, including water vapour, in the room, and need permanently open grilles that let cold air in.', 'Heating, ventilation and airtightness'],
  'm1.q41': ['Biomass boilers have a slow thermal response, which is why thermal stores are sometimes used.', 'Heating, ventilation and airtightness'],
  'm1.q42': ['The most common places are around openings, junctions between structural elements, joints between walling components, gaps in membranes and linings, service penetrations and defects.', 'Heating, ventilation and airtightness'],
  'm1.q43': ['Running both tests reduces problems caused by pressurisation and reflects natural air leakage more accurately.', 'Heating, ventilation and airtightness'],
  'm1.q44': ['Smoke tests show leakage paths visually but give no measurement. They are often used when a building misses its air permeability target, to plan repairs.', 'Heating, ventilation and airtightness'],
  'm1.q45': ['Natural ventilation works where occupants understand and engage with it. In practice, windows commonly stay closed in cold weather, so spaces are not ventilated.', 'Heating, ventilation and airtightness'],
  'm1.q46': ['The pulse method uses a lower pressure difference of 4 Pa, closer to the conditions a building normally experiences.', 'Heating, ventilation and airtightness'],
  'm1.q47': ['Permanently open vents must not be covered without specialist advice and other ventilation. Painted-over vents are blocked, vents can be significant, and low-level grilles serve basements and sub-floors.', 'Heating, ventilation and airtightness'],
  'm1.q48': ['CHP suits larger buildings or sites, or district heating, with constant demand. The building\'s energy profile must be understood to specify it.', 'Heating, ventilation and airtightness'],
  'm1.q49': ['MVHR uses a heat exchanger so the energy in heated or conditioned air is not exhausted outside; it is a building services energy efficiency measure.', 'Heating, ventilation and airtightness'],
  'm1.f30': ['Thermal conductivity is a material\'s ability to conduct heat, expressed in W/mK. The U-value is expressed in W/m²K.', 'Defects, decay and alterations'],
  'm1.f31': ['Cavity walls go back further than many assume: early cavity walls date from the 1820s.', 'Defects, decay and alterations'],
  'm1.f32': ['Visible signs of damp in walls include tide marks, salt deposits, staining, mould or blistering paint.', 'Defects, decay and alterations'],
  'm1.f33': ['Soft sandstone decays when saturated and through the action of salts; moisture triggers a range of decay mechanisms.', 'Defects, decay and alterations'],
  'm1.f34': ['Asbestos is a serious health hazard, and there is no safe limit for breathing in its fibres.', 'Defects, decay and alterations'],
  'm1.q50': ['For most early cavity walls, cavity fill will always be unsuitable. The wall should be treated as a solid wall: insulated internally, externally, or not at all.', 'Defects, decay and alterations'],
  'm1.q51': ['A moisture meter is not effective for measuring the moisture content of masonry, and salts can make readings invalid.', 'Defects, decay and alterations'],
  'm1.q52': ['No external wall insulation should go on until the gutter and downpipe are repaired and the wall has dried out. The cause must be fixed, not only the symptom.', 'Defects, decay and alterations'],
  'm1.q53': ['Overheating can happen when a building is over-insulated, when internal insulation undermines the thermal inertia of mass walls, or when solar gain is not addressed.', 'Defects, decay and alterations'],
  'm1.q54': ['Loft insulation keeps heat in the rooms below but makes the loft colder. Without more ventilation, condensation risk on roof timbers rises.', 'Defects, decay and alterations'],
  'm1.q55': ['Insulation of any type that gets wet becomes less effective, because its higher thermal conductivity lets more heat through.', 'Defects, decay and alterations'],
  // CHECK: Replaced the freeze and thaw order question at Stage 10: D1 p39 gives no sequence.
  'm1.q56': ['Freeze and thaw cycles can decay stone and brick, which is why keeping traditional fabric free of excess moisture is critical.', 'Defects, decay and alterations'],
  'm1.q57': ['For retrofit, radon matters most when floors are being insulated; extra protection and adequate ventilation are then needed.', 'Defects, decay and alterations'],
  'm1.q58': ['Where structural movement has happened, it must be established whether it is ongoing or historic. A structural engineer should diagnose it and decide on repair or monitoring.', 'Defects, decay and alterations'],
  'm1.q59': ['Thermal conductivity does not depend on thickness. The U-value does: it is the thermal transmittance of a given thickness.', 'Defects, decay and alterations'],
  'm1.f35': ['Many professional advisers use conservation accreditation schemes to show they have the relevant skills and expertise.', 'Specialists and further investigation'],
  'm1.f36': ['Non-invasive specialist methods such as thermography are used where opening up is not allowed or permission is unclear.', 'Specialists and further investigation'],
  'm1.f37': ['Investigation and testing help explain gaps in the information, so it is always prudent to investigate existing systems first.', 'Specialists and further investigation'],
  'm1.f38': ['Where an RdSAP assessment differs greatly from in-use meter data, the model can be extended with full SAP, PHPP or IES modelling.', 'Specialists and further investigation'],
  'm1.q60': ['A key learning point is knowing the limits of one\'s own professional competence, and how and when to seek specialist advice.', 'Specialists and further investigation'],
  // CHECK: D1 p6 lists a building services consultant; p34 says building services engineer. Both kept in the chapter as one item.
  'm1.q61': ['The list includes heritage consultants, structural engineers, ecologists, archaeologists, independent damp and timber consultants and conservators, among others.', 'Specialists and further investigation'],
  'm1.q62': ['Invasive investigation opens up the fabric, for example to confirm insulation or damp timber, and involves some damage to the existing fabric.', 'Specialists and further investigation'],
  'm1.q63': ['Excess humidity may come from ineffective or defective ventilation, for example because it was commissioned incorrectly or poorly maintained.', 'Specialists and further investigation'],
  'm1.q64': ['The list includes condition surveys, keyhole investigation, opening up, testing and monitoring, moisture risk assessment, services, archaeological, ecological and overheating assessments.', 'Specialists and further investigation'],
  'm1.q65': ['When there is not enough evidence to recommend repairs or measures, further specialist analysis is needed to understand the building\'s condition first.', 'Specialists and further investigation'],
  // CHECK: R1: GOV.UK and Welsh Government TPO guidance, read 20 Dec 2026. Scotland not confirmed.
  'm1.f39': ['A Tree Preservation Order is made by the local planning authority to protect trees, groups of trees or woodlands for their amenity.', 'Heritage values, significance and designations'],
  // CHECK: R1: GOV.UK and Welsh Government TPO guidance, read 20 Dec 2026. Scotland not confirmed.
  'm1.q66': ['Without written consent it is an offence to cut down, top, lop, uproot, wilfully damage or wilfully destroy a protected tree, unless an exception applies.', 'Heritage values, significance and designations'],
  // CHECK: R2: Historic England and Cadw guidance, read 20 Dec 2026. Scotland not checked.
  'm1.q67': ['Exempt denominations do not need Listed Building Consent from the local planning authority for their listed places of worship in use, because their own scrutiny is at least equivalent. Planning permission can still be needed.', 'Heritage values, significance and designations'],
  // CHECK: R3: Historic England and Cadw Conservation Principles, read 20 Dec 2026.
  'm1.f40': ['Restoration is returning a place to a known earlier state; Cadw treats it as normally acceptable only under set conditions.', 'Conservation principles and the whole building approach'],
  // CHECK: R5: BSI published summary, read 20 Dec 2026. Revision in development: time-limited.
  'm1.q68': ['BS 7913:2013 is the Guide to the conservation of historic buildings. BS EN 16883 covers the energy performance of historic buildings; BS 5250 moisture; BS 8631 adaptation to climate change.', 'Conservation principles and the whole building approach'],
  // CHECK: R5: PAS 2035:2023 clause 7.3.4, read 20 Dec 2026.
  'm1.q69': ['PAS 2035 requires a significance assessment following BS 7913 for traditional and protected dwellings.', 'Conservation principles and the whole building approach'],
  // CHECK: R3: Historic England and Cadw Conservation Principles, read 20 Dec 2026.
  'm1.q70': ['Integrity is the wholeness and intactness of a place and the survival and condition of its elements. Authenticity is about the attributes that most truthfully reflect its heritage values.', 'Conservation principles and the whole building approach'],
  // CHECK: R4: Historic England HEAG094, read 20 Dec 2026. No plain definition of specific heat capacity in the approved sources.
  'm1.f41': ['Thick traditional walls absorb, store and release heat slowly; how they do this depends on mass, density, specific heat capacity and thermal conductivity.', 'How traditional buildings handle heat and moisture'],
  // ---------- Module Two: Evaluating the options ----------
  // CHECK: D1 p86 quotes HES guidance (up to 80%). Figure from a 2024 handbook: confirm current.
  'm2.f0': ['Historic Environment Scotland guidance suggests well-done draughtproofing can cut unwanted air infiltration by up to 80%.', 'Fabric measures and materials'],
  'm2.f1': ['Between-rafter insulation typically needs a 50 mm ventilation gap between the insulation and the sarking board or felt.', 'Fabric measures and materials'],
  // CHECK: D1 p85: IWI moisture risk rises more rapidly below 0.8 W/m2K. Expert to confirm wording.
  'm2.f2': ['The risk from IWI rises more quickly below a U-value of 0.8 W/m²K.', 'Fabric measures and materials'],
  'm2.f3': ['Party walls must be considered: IWI should run 1 m along internal walls from the external wall.', 'Fabric measures and materials'],
  'm2.f4': ['Reducing energy demand, often called sufficiency, is the first of the three pillars and the first step in developing proposals.', 'Fabric measures and materials'],
  'm2.q0': ['High intervention causes irreversible change, carries high risk, needs specialist input and is highly likely to need LBC in listed buildings.', 'Fabric measures and materials'],
  'm2.q1': ['Reducing energy demand (sufficiency) is the first pillar of the energy transition and the first step, before any other measure.', 'Fabric measures and materials'],
  'm2.q2': ['The existing window is not draughtproofed, to avoid condensation between the two, and both systems stay operable for ventilation.', 'Fabric measures and materials'],
  'm2.q3': ['EWI changes appearance, uses vapour-permeable systems on traditional walls, needs fittings removed and refixed, and needs defects and damp dealt with first.', 'Fabric measures and materials'],
  'm2.q4': ['For most early cavity walls, CWI will always be unsuitable; they can be insulated externally or internally instead.', 'Fabric measures and materials'],
  'm2.q5': ['Floor airtightness, insulation between joists and insulation over the floor can all raise overheating risk where summer ventilation or thermal inertia is lost. Tiles and removable rugs help keep rooms cooler.', 'Fabric measures and materials'],
  'm2.q6': ['Typically, a 50 mm ventilation gap is needed between insulation fitted between the rafters and the underside of the sarking board or felt, where present.', 'Fabric measures and materials'],
  'm2.q7': ['Non-permeable and petrochemical-based products can carry a higher risk of hazardous gases, VOCs and particulates, harming indoor air quality.', 'Fabric measures and materials'],
  // CHECK: D1 p97: hybrid boiler typically runs below 10°C outside. Expert to confirm.
  'm2.f5': ['A hybrid ASHP works with a boiler that typically runs when the outside temperature falls below 10°C.', 'Services and renewables'],
  'm2.f6': ['Panels are most efficient facing south at 30 degrees from horizontal, so viability depends on location and orientation.', 'Services and renewables'],
  // CHECK: D1 p98: small turbine up to 15 m tall. Expert to confirm.
  'm2.f7': ['A small turbine powering two typical heat emitters can be up to 15 m tall, which can make planning approval difficult.', 'Services and renewables'],
  // CHECK: Time-limited (D1 2024): BioLPG described as an emerging fuel. Confirm current.
  'm2.f8': ['BioLPG is chemically identical to LPG, so it works with existing LPG plant.', 'Services and renewables'],
  'm2.q8': ['Every ASHP has an outdoor unit whose noise must be considered. GSHPs and WSHPs make no outside noise, because the heat pump sits inside.', 'Services and renewables'],
  'm2.q9': ['A hybrid improves environmental performance and cuts CO2, but net zero is not possible with this heating technology alone.', 'Services and renewables'],
  'm2.q10': ['The four points are installation impact on fabric, the energy demand of older buildings (defrost), groundworks, and ASHP noise. Radiators for heat pumps are on average bigger.', 'Services and renewables'],
  'm2.q11': ['PV generation is seasonal and weather dependent, and peaks may not match heat demand, so space for battery storage is needed.', 'Services and renewables'],
  'm2.q12': ['Renewables are the third pillar, after sufficiency and efficiency; earlier stages reduce demand and support a proportionate choice of technology.', 'Services and renewables'],
  'm2.q13': ['Hydro is only viable with a natural water source on site with enough head and flow rate, and the turbine is chosen to suit them.', 'Services and renewables'],
  'm2.q14': ['Lighting controls can switch lights on only when people are present and work with natural daylight.', 'Services and renewables'],
  'm2.f9': ['Where secondary glazing is fitted, the existing window is not draughtproofed, to avoid condensation in the space between.', 'How measures interact and adapt to the building'],
  'm2.f10': ['Detailing round openings decides whether insulation is continuous: IWI must cover the reveals.', 'How measures interact and adapt to the building'],
  'm2.f11': ['Secondary glazing usually reduces heating or cooling demand, but poorly designed secondary glazing can increase cooling demand.', 'How measures interact and adapt to the building'],
  'm2.f12': ['A conservation area may restrict EWI, and listing may rule out IWI because of significant mouldings and details.', 'How measures interact and adapt to the building'],
  'm2.q15': ['The natural draughtiness of a historic building may be key to its ventilation; without also dealing with ventilation, new problems can arise.', 'How measures interact and adapt to the building'],
  'm2.q16': ['Reducing demand, good condition and resolving notable defects come before all other measures.', 'How measures interact and adapt to the building'],
  // CHECK: N2.42 list compiled from the D1 measure entries (pp82-93) and p112; D1 has no single list. Expert to confirm.
  'm2.q17': ['The unit lists these limits; UPVC is avoided where it is not original.', 'How measures interact and adapt to the building'],
  'm2.q18': ['A press cupboard is built into the wall thickness, so the masonry behind it is thinner and more vulnerable to condensation and decay.', 'How measures interact and adapt to the building'],
  'm2.q19': ['Their range of construction methods and materials, and their significance, mean measures should be designed to suit both fabric performance and significance.', 'How measures interact and adapt to the building'],
  'm2.q20': ['Draughtproofing, insulated curtains, shutters and secondary glazing all reduce heating demand.', 'How measures interact and adapt to the building'],
  'm2.f13': ['Damp makes fabric lose more heat because wet fabric has a higher thermal conductivity.', 'Condition, damp and repairs'],
  'm2.f14': ['Vegetation or algal growth on a wall can be a sign of excess moisture and should be investigated.', 'Condition, damp and repairs'],
  // CHECK: Early cavity date from D1 p43.
  'm2.f15': ['Early cavity walls date back to the 1820s and can cause problems in retrofit.', 'Condition, damp and repairs'],
  'm2.f16': ['Radon\'s impact on retrofit is likely to be greatest when floors are insulated; extra protection and ventilation are then needed.', 'Condition, damp and repairs'],
  // CHECK: Steps put in order by us from D1 pp33-34; D1 gives them as text, not a sequence. Expert to confirm the order.
  'm2.q21': ['Signs are looked for first, then small areas opened up, timber measured, and specialist interpretation sought to find the exact source and extent.', 'Condition, damp and repairs'],
  'm2.q22': ['If the wall is saturated at wall-head level, the joist ends in the roof may be saturated too.', 'Condition, damp and repairs'],
  // CHECK: D1 p37 gives no drying-out time. N2.07 asks about drying-out time: confirm nothing more is needed.
  'm2.q23': ['Once repairs are complete, the fabric must dry out properly before retrofit work starts.', 'Condition, damp and repairs'],
  'm2.q24': ['EWI needs damp dealt with first, permeable render and plaster may fail on a wet wall, and insulation over a slab needs the slab in good condition.', 'Condition, damp and repairs'],
  'm2.q25': ['Structural repairs come before measures, especially those that add weight, such as new services, insulation or PV panels.', 'Condition, damp and repairs'],
  'm2.q26': ['A moisture meter correctly calibrated for timber measures exposed timber; it is not effective for masonry, and salts can invalidate readings.', 'Condition, damp and repairs'],
  // CHECK: D1 p59 cites studies (resource list cut under H2). N2.12 rests on this sentence. Expert to confirm it is enough.
  'm2.f17': ['Studies show identical buildings can differ in energy use by a factor of three or more because of how occupants behave.', 'Occupants and energy use'],
  // CHECK: D1 p57 ranges (17-24°C; 40-60% humidity). Design criteria may change: confirm current.
  'm2.f18': ['A broadly acceptable range is 17 to 24°C for homes, depending on room type, with 40 to 60% humidity.', 'Occupants and energy use'],
  // CHECK: D1 p57 ranges (17-24°C; 40-60% humidity). Design criteria may change: confirm current.
  'm2.f19': ['The broadly acceptable humidity range is 40 to 60%.', 'Occupants and energy use'],
  'm2.f20': ['Tenure: an owner-occupier can carry out measures; a tenant is unlikely to be able to, affecting maintenance and energy use.', 'Occupants and energy use'],
  'm2.q27': ['The more efficient a building becomes, the larger the share of its energy use that depends on its occupants.', 'Occupants and energy use'],
  'm2.q28': ['How people feel varies with air temperature, surface temperatures, air movement, humidity, clothing and activity.', 'Occupants and energy use'],
  'm2.q29': ['Radiation is heat lost to, or gained from, surfaces not touching the person, such as a cold window.', 'Occupants and energy use'],
  'm2.q30': ['Turning up the heating or air conditioning is the main way people control their environment, and it raises energy use.', 'Occupants and energy use'],
  'm2.q31': ['Blocking ventilation routes to stop draughts reduces indoor air quality and raises the risk of damp and mould.', 'Occupants and energy use'],
  'm2.q32': ['Mass solid walls heat up and cool down slowly, buffering heat and moisture and evening out swings in temperature and humidity.', 'Occupants and energy use'],
  'm2.f21': ['In Scotland, section 6 of the Building Standards sets the minimum energy efficiency standards; England and Wales use Part L.', 'Legal and regulatory requirements'],
  // CHECK: PAS versions are time-limited (D1 2024). Confirm current.
  'm2.f22': ['PAS 2030 sets installation standards and is used with PAS 2035, the dwellings strategy document.', 'Legal and regulatory requirements'],
  'm2.f23': ['The Party Wall etc. Act 1996 applies only in England and Wales.', 'Legal and regulatory requirements'],
  'm2.f24': ['Some materials, such as woven membranes, should be avoided near bat roosts because bats can get caught and die.', 'Legal and regulatory requirements'],
  'm2.q33': ['Vapour-permeable insulation tends to have a higher thermal conductivity, so a thicker build-up is needed for the same U-value.', 'Legal and regulatory requirements'],
  'm2.q34': ['A case could be made for the lowest U-value possible within the existing constraints; impermeable insulation could cause interstitial condensation.', 'Legal and regulatory requirements'],
  // CHECK: PAS versions are time-limited (D1 2024). Confirm current.
  'm2.q35': ['Compliance with the PAS is not mandatory or legally binding unless a funding stream requires it, though it sets out good practice.', 'Legal and regulatory requirements'],
  // CHECK: Bats and birds from D1 p120; newts and badgers are covered by new items from R10.
  'm2.q36': ['It is an offence to disturb bats or block roosts, and to harm wild birds or damage nests in use or take eggs. Even minor works can disturb them.', 'Legal and regulatory requirements'],
  // CHECK: Time-limited (D1 2024): MEES rules and exemptions. Confirm current; the minimum rating is not given in D1.
  'm2.q37': ['Listed buildings may be exempt where recommendations would unacceptably alter character, but they should still be assessed and any exemption evidenced.', 'Legal and regulatory requirements'],
  'm2.q38': ['Building control is contacted first, then the submission route is chosen, then materials and specification are confirmed with the inspector.', 'Legal and regulatory requirements'],
  // CHECK: Detail from D1 p104 captions; not an installation instruction. Expert to confirm.
  'm2.f25': ['Cold roof insulation is turned up the wall at least 225 mm to prevent a cold bridge.', 'Technical risks and mitigation'],
  'm2.f26': ['Repeating bridges occur at regular intervals; non-repeating bridges occur at junctions between elements.', 'Technical risks and mitigation'],
  'm2.f27': ['Climate change makes extreme heat more frequent, and ill health from it is becoming more common than from extreme cold.', 'Technical risks and mitigation'],
  'm2.f28': ['Insulation can hide services: condensation can form on hidden pipes, and insulation round cables may increase fire risk.', 'Technical risks and mitigation'],
  'm2.q39': ['Condensation mitigation includes assessment, monitoring before and after, risk calculations, understanding new materials and avoiding vapour-resistant products.', 'Technical risks and mitigation'],
  'm2.q40': ['A slightly thinner material can allow full coverage of walls and reveals, which, detailed correctly, reduces the risk of thermal bridging.', 'Technical risks and mitigation'],
  'm2.q41': ['Thermal bridging is almost unavoidable in retrofit, especially in historic and traditional buildings, so continuity, detailing and skill are key.', 'Technical risks and mitigation'],
  'm2.q42': ['Relying on occupants is weighed against automated systems; an automated system may be best where the risk of insufficient ventilation is higher.', 'Technical risks and mitigation'],
  'm2.q43': ['The performance gap leads to higher running costs and emissions than expected, longer payback periods and dissatisfied clients.', 'Technical risks and mitigation'],
  // CHECK: D1 p105 vs glossary p134 wording on thermal bypass differs. Kept as p105; expert to confirm.
  'm2.q44': ['Thermal bypass is heat loss that bypasses the insulation layer; it comes from conductive and radiative heat loss and results in uncontrolled air movement.', 'Technical risks and mitigation'],
  // CHECK: Time-limited (D1 2024): EPC rules and validity under review. Confirm current.
  'm2.f29': ['EPCs are carried out by qualified assessors, valid for 10 years and listed on a searchable register.', 'EPCs, SAP, RdSAP and U-values'],
  'm2.f30': ['An R-value measures thermal insulance, in m²K/W; it is the opposite of thermal transmittance.', 'EPCs, SAP, RdSAP and U-values'],
  'm2.f31': ['RdSAP assumes standard occupancy and heating and average UK climate, using data from Sheffield.', 'EPCs, SAP, RdSAP and U-values'],
  // CHECK: Research figures from D1 p66 (sources in the cut resource list).
  'm2.f32': ['Research shows one in four EPCs records property size so inaccurately that the rating is significantly affected.', 'EPCs, SAP, RdSAP and U-values'],
  'm2.q45': ['The rating reflects the building\'s energy performance, not its actual energy consumption.', 'EPCs, SAP, RdSAP and U-values'],
  'm2.q46': ['The R-values of each layer are added, and 1 divided by the total gives the U-value of the assembly.', 'EPCs, SAP, RdSAP and U-values'],
  'm2.q47': ['Best is in-situ measurement; next, calculation from accurate survey information; last, default values.', 'EPCs, SAP, RdSAP and U-values'],
  // CHECK: R13: RdSAP 10 Band A is before 1900 in England and Wales, before 1919 in Scotland and Northern Ireland (BRE, read 20 Dec 2026). Time-limited.
  'm2.q48': ['Default U-values by age band, standard assumptions and limited assessment all work against traditional buildings.', 'EPCs, SAP, RdSAP and U-values'],
  'm2.q49': ['The potential rating is reached in full only if the three recommendations are completed in order, because SAP point gains are cumulative.', 'EPCs, SAP, RdSAP and U-values'],
  // CHECK: Time-limited (D1 2024): Appendix S suppression cases. Confirm current.
  'm2.q50': ['Appendix S allows recommendations such as cavity or loft insulation to be suppressed where there is documentary evidence of harm.', 'EPCs, SAP, RdSAP and U-values'],
  'm2.q51': ['More accurate payback uses energy modelling such as PHPP for annual savings, converted using current Ofgem prices or specific tariffs.', 'EPCs, SAP, RdSAP and U-values'],
  // CHECK: D1 p69 co-heating temperature, typically 25°C.
  'm2.f33': ['The co-heating test heats the unoccupied building to a set temperature, typically 25°C, for several days.', 'Modelling and testing'],
  // CHECK: D1 p68 units: Psi in W/mK, Chi in W/K. Expert to confirm.
  'm2.f34': ['A linear thermal bridge, in W/mK, is expressed as a Psi value; a point bridge, in W/K, as a Chi value.', 'Modelling and testing'],
  'm2.f35': ['Therm calculates the surface temperature factor, fRsi, to analyse condensation or mould risk on an inside surface.', 'Modelling and testing'],
  'm2.f36': ['Internal gains are heat from activities whose main purpose is not heating, such as people, lighting and cooking.', 'Modelling and testing'],
  'm2.q52': ['WUFI is dynamic and models a fuller range of moisture movement, including capillary action and storage within layers.', 'Modelling and testing'],
  'm2.q53': ['As U-values improve, poorly detailed junctions give more extreme surface temperature differences, with concentrated condensation and mould.', 'Modelling and testing'],
  'm2.q54': ['Air pressure testing is more accurate for older buildings because calculations rely on standardised, average data.', 'Modelling and testing'],
  'm2.q55': ['In an image of an external wall, thermography can show thermal bridging, missing insulation, hidden elements such as timber framing and, with an airtightness test, draught sources.', 'Modelling and testing'],
  'm2.q56': ['In winter, gains generally stay below losses, and heating makes up the difference; in some summer months gains may exceed losses.', 'Modelling and testing'],
  'm2.q57': ['Glaser is a relatively quick and simple steady state calculation of condensation risk, giving only an overall estimate.', 'Modelling and testing'],
  'm2.f37': ['The fabric first approach is scalable and rests on the principle that the greenest energy is the energy not used.', 'Fabric first, risk-based and whole life approaches'],
  'm2.f38': ['Stage 1, Knowledge: gather knowledge of the building\'s context, significance, condition and use first.', 'Fabric first, risk-based and whole life approaches'],
  'm2.f39': ['Restricted options: a measure installed too soon can rule out or limit a more suitable measure later.', 'Fabric first, risk-based and whole life approaches'],
  'm2.f40': ['Embodied carbon can be significant and, if not properly considered, can outweigh long-term operational savings.', 'Fabric first, risk-based and whole life approaches'],
  'm2.q58': ['The hierarchy runs Knowledge, Sufficiency, Efficiency, Generation, reflecting benefits, costs, risks and the three pillars.', 'Fabric first, risk-based and whole life approaches'],
  // CHECK: D1 p115 two-column layout: heat pump paragraph read as Stage 3. Expert to confirm.
  'm2.q59': ['Stage 3 reviews fabric upgrades and is also the stage to consider low- and zero-carbon heating such as heat pumps.', 'Fabric first, risk-based and whole life approaches'],
  'm2.q60': ['Embodied carbon is reduced by using no unnecessary new materials, reusing, durable low-carbon materials, local supply, avoiding over-specified services and circular economy.', 'Fabric first, risk-based and whole life approaches'],
  'm2.q61': ['The risks of doing nothing must be weighed alongside the risks of any measure.', 'Fabric first, risk-based and whole life approaches'],
  'm2.q62': ['Abortive works: poor sequencing means a measure is removed or replaced to make room for another, wasting money and time.', 'Fabric first, risk-based and whole life approaches'],
  'm2.q63': ['Reuse and retrofit is more sustainable partly because embodied carbon is saved when existing structures and materials are reused.', 'Fabric first, risk-based and whole life approaches'],
  // CHECK: R18: GOV.UK Heat and Buildings Strategy and clean heating annex, read 20 Dec 2026.
  'm2.q64': ['Heat pump emissions come from the electricity that powers them, so they are expected to fall as the grid decarbonises, until the electricity is net zero carbon.', 'Services and renewables'],
  // CHECK: R6: PAS 2035:2023 clauses 8.2.14-8.2.20, read 20 Dec 2026. Current PAS version to be confirmed.
  'm2.f41': ['The matrix sorts each pair of measures into four categories, from no interaction to incompatible.', 'How measures interact and adapt to the building'],
  // CHECK: R6: PAS 2035:2023 clauses 8.2.14-8.2.20, read 20 Dec 2026. Current PAS version to be confirmed.
  'm2.q65': ['Category 4 is incompatible: the two measures must not be combined in a design.', 'How measures interact and adapt to the building'],
  // CHECK: R7: GOV.UK statistics definition and Ofgem ECO examples, read 20 Dec 2026.
  'm2.f42': ['Hard to treat cavities include those narrower than 50 mm, as well as tall, framed, clad, partly filled and uneven stone cavities.', 'Condition, damp and repairs'],
  // CHECK: R7: GOV.UK statistics definition and Ofgem ECO examples, read 20 Dec 2026.
  'm2.q66': ['A hard to treat cavity is harder or more expensive to fill than a standard cavity; examples include narrow, tall, clad and partly filled cavities.', 'Condition, damp and repairs'],
  // CHECK: R8: GOV.UK Approved Documents, read 20 Dec 2026. England only; editions time-limited.
  'm2.f43': ['Approved Document J covers combustion appliances and fuel storage; F covers ventilation and O overheating.', 'Legal and regulatory requirements'],
  // CHECK: R11: HSE guidance, read 20 Dec 2026.
  'm2.f44': ['Under the Gas Safety (Installation and Use) Regulations 1998, work on gas appliances in homes must be done by a competent Gas Safe registered engineer.', 'Legal and regulatory requirements'],
  // CHECK: R11: HSE guidance, read 20 Dec 2026.
  'm2.q67': ['Whenever draught exclusion, extract fans, double glazing or similar are added to a room with a gas appliance, the appliance should be checked for safety. Flues must never be blocked.', 'Legal and regulatory requirements'],
  // CHECK: R10: GOV.UK badger planning advice, read 20 Dec 2026.
  'm2.q68': ['Badgers and their setts are protected by the Protection of Badgers Act 1992.', 'Legal and regulatory requirements'],
  // CHECK: R10: GOV.UK, NatureScot and NRW newt guidance, read 20 Dec 2026.
  'm2.q69': ['Great crested newts are a European protected species: deliberate killing, injuring, disturbing or capturing, destroying eggs, and damaging or destroying breeding sites or resting places are offences, even when they are absent.', 'Legal and regulatory requirements'],
  // CHECK: R8: Approved Documents F and J, read 20 Dec 2026. England only.
  'm2.q70': ['Ventilation fans can make combustion gases spill from open-flued appliances, so appliances must work safely whether or not the fans are running.', 'Legal and regulatory requirements'],
  // CHECK: R13: GOV.UK DEC guide, read 20 Dec 2026. Thresholds time-limited.
  'm2.f45': ['DECs are needed where a public authority occupies a building of over 250 m² total useful floor area that the public visit often.', 'EPCs, SAP, RdSAP and U-values'],
  // CHECK: R13: GOV.UK DEC guide, read 20 Dec 2026. Thresholds time-limited.
  'm2.q71': ['Over 1,000 m², the DEC is valid for 12 months and its advisory report for 7 years. Between 250 and 1,000 m², both are valid for 10 years.', 'EPCs, SAP, RdSAP and U-values'],
  // CHECK: R13: GOV.UK DEC guide, read 20 Dec 2026.
  'm2.q72': ['A DEC shows an operational rating from actual metered energy use, unlike an EPC, which rates energy performance.', 'EPCs, SAP, RdSAP and U-values'],
  // CHECK: R13: BRE RdSAP 10 specification, read 20 Dec 2026. Time-limited.
  'm2.q73': ['In RdSAP 10, Band A is before 1900 in England and Wales, but before 1919 in Scotland and Northern Ireland.', 'EPCs, SAP, RdSAP and U-values'],
  // CHECK: R14: Historic England consultation response (2020), read 20 Dec 2026. Time-limited.
  'm2.q74': ['EPCs and the SAP methods were devised as compliance tools but are often used as retrofit design tools; tools such as PHPP predict performance more fully.', 'Modelling and testing'],
  // ---------- Module Three: Recommendations and advice ----------
  // CHECK: D1 p72 (2024): flooding called the number one climate change risk. Expert to confirm current.
  'm3.f0': ['Flooding is called the UK\'s number one climate change risk, so measures in flood zones need specific consideration.', 'Whole building approach, performance gap and outcomes'],
  'm3.f1': ['The rebound effect is occupants increasing energy use after improvements, for example by comfort taking or spending savings on other energy use.', 'Whole building approach, performance gap and outcomes'],
  'm3.f2': ['The prebound effect means less energy is used than calculated, which is why savings from thermal upgrades are often lower than expected.', 'Whole building approach, performance gap and outcomes'],
  'm3.f3': ['When the reasons for improving energy efficiency are weighed up, doing nothing can often be a risk in itself.', 'Whole building approach, performance gap and outcomes'],
  'm3.q0': ['Flood risk needs specific consideration; it is not simply a matter of choosing waterproof insulation, because waterproof materials can trap moisture in the fabric.', 'Whole building approach, performance gap and outcomes'],
  'm3.q1': ['Better airtightness reduces air movement, so moisture builds up; a whole building ventilation strategy must be in place for it to be beneficial.', 'Whole building approach, performance gap and outcomes'],
  'm3.q2': ['Work can be phased provided each phase contributes to the wider plan, each measure is risk-assessed, and no measure harms another.', 'Whole building approach, performance gap and outcomes'],
  'm3.q3': ['The steps start with priorities and drivers, then how they fit the broader plan, then other planned works and changes, then a baseline from which improvements are measured.', 'Whole building approach, performance gap and outcomes'],
  'm3.q4': ['The 13 causes include junction detailing, installation quality, the rebound effect and poor maintenance. Post-occupancy evaluation is a step that helps minimise the gap.', 'Whole building approach, performance gap and outcomes'],
  'm3.q5': ['Effective commissioning and handover with training is one of the essential steps; post-occupancy evaluation is also given as a way to mitigate the performance gap.', 'Whole building approach, performance gap and outcomes'],
  'm3.q6': ['Both quantitative targets (carbon and energy reductions) and qualitative targets (occupant comfort and usability) should be set.', 'Whole building approach, performance gap and outcomes'],
  'm3.f4': ['Moisture risk analysis uses hygrothermal simulation to evaluate interstitial condensation, mould growth, frost and corrosion risk.', 'Reviewing information and assessing risk'],
  'm3.f5': ['A typical climate hazard and impact assessment quantifies risk from the interaction of hazard, vulnerability and exposure.', 'Reviewing information and assessing risk'],
  // CHECK: A3.01 read as Statement of Heritage Significance plus HIA (R17, our reading). Expert to confirm.
  'm3.f6': ['The HIA results in a heritage impact statement, submitted with planning and heritage consent applications.', 'Reviewing information and assessing risk'],
  'm3.f7': ['Where thermography contradicts expected insulation, opening up confirms whether it is there.', 'Reviewing information and assessing risk'],
  'm3.q7': ['BPE uses in-situ measurements rather than assumed inputs and compares actual performance with the design targets.', 'Reviewing information and assessing risk'],
  // CHECK: EPC limits example from D1 p112 (also in m2u2).
  'm3.q8': ['Location, designation, an incomplete understanding of the wall and the role of natural draughtiness can all make generic EPC advice wrong.', 'Reviewing information and assessing risk'],
  'm3.q9': ['An overheating risk assessment uses modelling, fabric, services, performance and weather data to predict internal temperatures against a standard.', 'Reviewing information and assessing risk'],
  // CHECK: Agency names and flood map sources from D1 p112 (2024): confirm current.
  'm3.q10': ['A flood risk assessment takes account of local topography and flood history, using sources such as national flood maps.', 'Reviewing information and assessing risk'],
  'm3.q11': ['They should be done early by a suitably qualified or experienced conservation professional, so designs are appropriate and impacts avoided, mitigated or justified.', 'Reviewing information and assessing risk'],
  'm3.q12': ['Opening up is invasive; where it is not allowed or permission is unclear, specialist non-invasive investigation such as thermography can be used.', 'Reviewing information and assessing risk'],
  'm3.f8': ['Under access, scaffolding should be installed so that it does not damage historic fabric.', 'Planning the works: staging, sequencing, repairs, maintenance'],
  'm3.f9': ['Repairs before measures include replacing cement mortar and render with lime-based equivalents.', 'Planning the works: staging, sequencing, repairs, maintenance'],
  // CHECK: D1 p119: LBC not required for maintenance. Consent rules are time-limited (D1 2024): confirm current.
  'm3.f10': ['LBC is not needed for maintenance, and unlikely for like-for-like repairs; the local planning authority should still be consulted.', 'Planning the works: staging, sequencing, repairs, maintenance'],
  'm3.f11': ['Repairs come first: panels on a roof that is not watertight or secure could cause further damage and abortive work.', 'Planning the works: staging, sequencing, repairs, maintenance'],
  'm3.q13': ['Quick wins include window coverings, low-flow fittings, LED bulbs, intelligent controls, pipe insulation and better use of space.', 'Planning the works: staging, sequencing, repairs, maintenance'],
  'm3.q14': ['Reducing demand early means mechanical and electrical equipment may be smaller, saving money and unnecessary disruption.', 'Planning the works: staging, sequencing, repairs, maintenance'],
  'm3.q15': ['Hazards are identified, then their effects understood, then adaptation integrated into the plan, then a Climate Hazard Impact Assessment agrees mitigation.', 'Planning the works: staging, sequencing, repairs, maintenance'],
  'm3.q16': ['Each measure should be of value now and later and should not prevent further measures, avoiding abortive work and restricted options.', 'Planning the works: staging, sequencing, repairs, maintenance'],
  'm3.q17': ['The report sets out outcomes, context and services, condition, assessment results, a prioritised list of measures and an implementation plan.', 'Planning the works: staging, sequencing, repairs, maintenance'],
  'm3.q18': ['Regular inspection and prompt action matter most for water getting in, because damp fabric loses thermal efficiency.', 'Planning the works: staging, sequencing, repairs, maintenance'],
  'm3.q19': ['Poor sequencing causes abortive work and restricted options, where a measure installed too soon rules out a more suitable one later.', 'Planning the works: staging, sequencing, repairs, maintenance'],
  'm3.f12': ['Thermal continuity takes priority over the best possible U-value in one area, reducing moisture risk and preventing thermal bridges.', 'Permissions and justifying the measures'],
  // CHECK: Building control routes from D1 p119 (England and Wales wording; Scotland uses a building warrant). Time-limited: confirm current.
  'm3.f13': ['With building control, the most suitable route is chosen: a full plans submission or a building notice.', 'Permissions and justifying the measures'],
  'm3.f14': ['Under obtaining consent, IWI may be chosen over EWI in a conservation area; IWI still needs its technical risk assessed.', 'Permissions and justifying the measures'],
  'm3.f15': ['Under significance, EWI can be used to reinstate missing details such as raised render bands.', 'Permissions and justifying the measures'],
  'm3.q20': ['Work to listed buildings, conservation area buildings and scheduled monuments need not comply where it would unacceptably alter character or appearance.', 'Permissions and justifying the measures'],
  'm3.q21': ['The three technical reasons are keeping permeability, keeping moisture risk acceptable (or not overcooling the wall), and keeping heritage features.', 'Permissions and justifying the measures'],
  'm3.q22': ['Compatibility with other measures avoids costly abortive works; a risk assessment can help.', 'Permissions and justifying the measures'],
  // CHECK: Table 2 pairs are ours (N3.17), from D1 captions and earlier chapters. Place names left out.
  'm3.q23': ['Good practice improves energy efficiency with minimal impact on character; the other options are poor practice examples.', 'Permissions and justifying the measures'],
  'm3.q24': ['Heritage evidence: an assessment of significance is carried out, and a Heritage Impact Assessment produces a heritage impact statement, submitted with the planning and LBC applications.', 'Permissions and justifying the measures'],
  // CHECK: Early checks from D1 p77; pre-application advice and works without consent have their own items (R16).
  'm3.q25': ['Consents such as LBC and planning permission may be needed, so requirements should be checked with the local planning authority at an early stage.', 'Permissions and justifying the measures'],
  // CHECK: Roles from PAS 2035 and PAS 2038 as in D1 p131 (2024). Time-limited: confirm current role names.
  'm3.f16': ['The retrofit coordinator oversees the project from inception to completion; in PAS 2038 the role is the retrofit lead professional.', 'Delivery, roles and project stages'],
  'm3.f17': ['Heritage protection example: scaffolding needs protective measures such as end caps so tubes do not rub against stone.', 'Delivery, roles and project stages'],
  'm3.f18': ['Historic buildings are particularly vulnerable to fire; fire risk must be assessed at every stage.', 'Delivery, roles and project stages'],
  // CHECK: D1 p131: BS 40101 named only. Expert to confirm wording.
  'm3.f19': ['An evaluator carrying out further monitoring under BS 40101 cannot also be the coordinator and must be fully independent.', 'Delivery, roles and project stages'],
  'm3.q26': ['The first six of the eleven stages run knowledge, risks, suitable measures, detail design, statutory approvals, then installation.', 'Delivery, roles and project stages'],
  'm3.q27': ['The retrofit assessor carries out the initial assessment, collects the data and makes basic recommendations.', 'Delivery, roles and project stages'],
  'm3.q28': ['The retrofit designer prepares the design package and considers how measures interact to reduce technical risks.', 'Delivery, roles and project stages'],
  'm3.q29': ['During the works the contractor usually takes ownership of the site and is responsible for the health and safety of everyone affected.', 'Delivery, roles and project stages'],
  // CHECK: N3.18 list compiled from D1 pp122, 126, 129-131; D1 has no single list in this order. Expert to confirm.
  'm3.q30': ['The requirements are packaging and sequencing, repairs before installation, protection works, site issues and risk assessments; quality control processes are a minimum requirement of any construction work.', 'Delivery, roles and project stages'],
  'm3.q31': ['Evaluation compares actual, monitored performance with the brief\'s targets; on small projects this might be meter readings, a review meeting or short user interviews.', 'Delivery, roles and project stages'],
  'm3.q32': ['A soft landing reduces problems in the move to occupation; ineffective handover and training are among the causes of the performance gap.', 'Delivery, roles and project stages'],
  // CHECK: R15: Ofgem and GOV.UK, read 20 Dec 2026. End date left out; time-limited.
  'm3.q33': ['ECO obliged larger energy suppliers to fund energy efficiency measures in homes; it was not a grant scheme, because the suppliers chose which projects to fund.', 'Whole building approach, performance gap and outcomes'],
  // CHECK: R16: GOV.UK prosecutions guidance and Historic England Advice Note 16, read 20 Dec 2026. England law.
  'm3.f20': ['Under section 9 of the Planning (Listed Buildings and Conservation Areas) Act 1990, such works are a criminal offence.', 'Permissions and justifying the measures'],
  // CHECK: R9: Approved Document L Volume 1, read 20 Dec 2026. England only; time-limited.
  'm3.f21': ['Approved Document L uses a simple payback of 15 years or less as the economic test; otherwise U-values should be as close to target as practicable.', 'Permissions and justifying the measures'],
  // CHECK: R16: Historic England Advice Note 16, read 20 Dec 2026. England law.
  'm3.q34': ['Consent granted afterwards does not remove the criminal liability for the unauthorised works.', 'Permissions and justifying the measures'],
  // CHECK: R16: Historic England Advice Note 16, read 20 Dec 2026. England law.
  'm3.q35': ['A Certificate of Lawfulness of Proposed Works gives certainty that the works do not need consent.', 'Permissions and justifying the measures'],
};
