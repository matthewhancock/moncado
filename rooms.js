// Use only views exported from the dimensioned models in the carousel and gallery.
// Each entry has a relative asset path, a caption, and an optional vertical focal point.
// A room without a duration has no walkthrough. Set blend:false when there is no Blender download.
const items = (folder, text) => text.trim().split('\n').map(row => {
  const [file, title, y] = row.trim().split('|');
  return { path: folder + '/' + file, title, y: Number(y || 48) };
});

const rooms = {
  house: {
    name:'House', palette:'White stucco & clay tile', planLabel:'Deck plan', blend:false,
    heading:'Three arches behind the original front',
    text:'From the street the house keeps its tile roofs, stucco window and one-story shape. Behind it, a 5′6″ addition gives the primary suite its full plan and opens onto a covered deck level with the floors inside. Three equal arches frame the deck, with a planter along the top.',
    detail:'A slatted door at one end of the deck hides the outdoor shower. At the other end, a stair drops to the side yard inside the end wall. A second stair leads down to a basement with 8′ of headroom. Solar panels sit on the flat roof, below the tops of the side walls. Doors, windows and trim are moss green.',
    specs:[['Rear addition','5′6″'],['Covered deck','8′ deep'],['Each arch','7′10″']],
    views:items('house',`
      front|From the street
      arches|Rear arches
      deck|Covered deck
      outdoor-shower|Outdoor shower|40
      above-street|Above the street
      above-yard|Above the yard
      basement-stair|Basement stair
      yard-stair|Yard stair`),
    model:items('house',`
      front|From the street
      arches|Rear arches
      deck|Covered deck
      outdoor-shower|Outdoor shower
      above-street|Above the street
      above-yard|Above the yard
      basement-stair|Stair to the basement
      yard-stair|Yard stair from the garden
      yard-stair-top|Yard stair from the deck
      glazed-arches|Option with two glazed arches`),
    plans:[
      ['Covered deck & shower','house/deck-plan.svg','The bedroom opens onto the deck through 5′ double doors. The shower takes the space beside the basement stair, about 5′ × 3′, behind a 7′2″ stucco wall.'],
      ['Basement','house/basement-plan.svg','Storage, workspace and mechanical space run from under the deck to the front rooms. The outside stair is 4′ wide, and the inside stair sits under the future flight upstairs.']
    ]
  },
  kitchen: {
    name:'Kitchen & galley', palette:'Walnut & green', duration:'1:47',
    heading:'From the kitchen to the landing',
    text:'Green stone runs from the island to the window wall. Across the room, a tea cabinet sits beside the ovens. The arch opens onto the indigo dining room, while the galley leads to the stairs and the laundry. A 24″ bump-out, about 8′ long, gives the sink wall its depth and ends flush with the entry wing.',
    detail:'The island is now 64″ long instead of 72″, which opens the two tight aisles to about 42″. Its seating overhang grows to 15″. The raised laundry pair has pull-out basket shelves. A full-height cabinet separates the folding counter from the dog wash. The 22″ opening covers half the basin width, leaving the other half high to catch spray.',
    note:'The walkthrough and Blender model still show the 72″ island and a wider galley. The suite plan has the current galley.',
    specs:[['Induction','36″'],['Island','51″ × 64″'],['Ceiling','9′']],
    views:items('kitchen',`
      01-kitchen|Kitchen
      02-tea-and-ovens|Tea station
      05-window-wall|Window wall
      07-pantry|Pantry
      11-dining|Dining room
      09-laundry|Laundry
      15-galley|Galley
      14-landing|Landing`),
    model:items('kitchen',`
      01-kitchen|Kitchen entrance
      02-tea-and-ovens|Tea cabinet and ovens
      03-spice-cabinet|Corner spice cupboard
      04-induction|Induction wall
      05-window-wall|Iron casements
      06-sinks-and-sill|Sinks and sill
      07-pantry|Pantry and toaster
      08-dining-arch|Dining arch
      09-laundry|Raised laundry pair
      10-hall|Hall and bathroom door
      11-dining|Indigo dining room
      12-dutch-door|Metal Dutch door
      13-linen-wall|Shallow storage
      14-landing|Bedroom landing
      15-galley|Full galley
      16-stair-detail|Stairs to the second floor
      17-wash-detail|Dog wash and splash wall`),
    chapters:[[0,'Dining room'],[7,'Kitchen'],[17,'Ovens'],[23,'Cooktop'],[31,'Sinks'],[38,'Pantry'],[45,'Island'],[65,'Galley'],[71,'Dog wash'],[78,'Dutch door'],[88,'Laundry'],[101,'Landing']],
    plans:[
      ['Kitchen plan & elevations','kitchen/elevations.html','Switch between the plan and four walls to try cabinet widths and opening directions. This early study includes a pull-out spice rack. The later model uses a hinged cupboard. The island is drawn at its current size.'],
      ['Galley & landing','kitchen/galley-plan.svg','An earlier, wider option with about 48″ between closed pulls. The suite plan has the current galley, 45″ before handles and about 42″ with them.']
    ]
  },
  suite: {
    name:'Primary suite', palette:'Red limewash & cane', duration:'1:30', tour:true,
    heading:'Behind the woven screen',
    text:'A purpleheart frame holds the cane screen between the bed and the dressing room. On the closet side, a rose stone makeup counter faces the corner wardrobe. Two desks flank the dresser on the south wall, and 5′ double doors beside the bed open onto the covered deck.',
    detail:'The 5′6″ addition makes the bedroom 18′4″ deep, with 9′1″ from the foot of the bed to the desks. It leaves a 40″ dressing aisle and about 42″ through the galley with the cabinets shut. Red limewash covers the walls, and the ceiling is a paler shade. Follow the dressing aisle into the wet room to see the double vanity, west bench and soaking tub.',
    note:'The walkthrough, 3D tour and Blender model show the same layout with the earlier colors and a large window where the deck doors now go.',
    specs:[['Bedroom depth','18′4″'],['Dressing aisle','40″'],['Galley','≈ 42″']],
    views:items('suite',`
      bedroom|Bedroom
      bed-and-screen|Cane screen
      wardrobe|Corner wardrobe
      desk-wall|Desk wall
      closet-aisle|Closet aisle
      makeup-station|Makeup station
      dressing-room|Dressing room`),
    model:items('suite',`
      bedroom|Bed and deck doors
      bed-and-screen|Cane screen
      wardrobe|Corner wardrobe
      desk-wall|Two desks
      closet-aisle|Closet aisle
      makeup-station|Arched mirror
      dressing-room|Closet return`),
    chapters:[[0,'Entry'],[6,'Bedroom'],[17,'Wardrobe'],[25,'Desks'],[36,'Dressing aisle'],[51,'Makeup station'],[64,'Bathroom'],[70,'Shower arch'],[79,'Tub'],[85,'Double vanity']],
    plans:[
      ['Suite, wet room & galley','suite/plan.svg','The green band is the 5′6″ addition and the red dashes mark the old rear wall. The bed, makeup station, shower and tub all use the new depth.'],
      ['Wardrobe & stair landing','suite/corner-and-landing.svg','The return ends 6″ before the 34″ bedroom opening. The shallow cabinets start 64″ from the bedroom wall to leave space at the stairs.']
    ]
  },
  bath:{
    name:'Wet room', palette:'Coral tile & rose quartzite', duration:'0:39', tour:true,
    heading:'One continuous ledge',
    text:'Glazed coral tile fills the wet zone and stops at the arch, so one strong color leads. The walls beyond it are chalk plaster over a pale terrazzo floor. A rose quartzite cap runs along the north wall from the west bench to the soaking tub. The clerestory lines up with the open arch, with a showerhead 16″ to either side. Opposite the arch, two recessed basins share a floating vanity.',
    detail:'The 6″ ledge and 54″ tub share the original 60″ bay. A straight 5″ partition leaves a 39″ aisle at the vanity and 34″ in front of the toilet. The shower controls sit on the return of the arch, within reach before you step in. Quartzite lines the arch and forms the vanity and tub deck.',
    note:'The walkthrough, 3D tour and Blender model show the same layout in the earlier pink finish.',
    specs:[['Room','9′6″ × 10′8″'],['Arch','52″'],['Built-in tub','54″ × 32″']],
    views:items('bath',`
      entry|Wet room
      arch|Shower arch|42
      tub|Soaking tub
      bench|West bench
      ledge|Stone ledge
      vanity|Double vanity
      east-wall|East wall`),
    model:items('bath',`
      entry|From the closet
      arch|View from the vanity
      tub|Built-in tub
      bench|West bench
      ledge|Ledge and tub
      vanity|Twin basins
      east-wall|East window and toilet`),
    chapters:[[0,'Closet'],[3,'Entry'],[7,'Arch'],[16,'Bench'],[20,'Ledge'],[25,'Tub'],[29,'Vanity'],[36,'East wall']],
    plans:[
      ['Wet room & east elevation','pink/plan.svg','The 52″ window shares a centerline with the arch. The dimensions are current. The drawing keeps the earlier pink colors and shower controls.']
    ]
  },
  upstairs: {
    name:'Second floor', palette:'Optional second phase', blend:false,
    heading:'A second floor that leaves the front alone',
    text:'The new floor stands behind the original tile roof, so the front of the house stays as it is. It has its own shallow roof in matching barrel tile with exposed rafter tails. A covered balcony with turned wood posts looks over the street.',
    detail:'Three bedrooms, two baths and a family room share the floor, and a skylight lights the stair. The rear wall steps back about 10′6″ from the arches, so the planter stays. This phase is optional and stands on the frame built in the first.',
    specs:[['Floor area','≈ 1,284 sq ft'],['Bedrooms','3'],['Balcony','3′8″ deep']],
    views:items('upstairs',`
      front|From the street
      above-street|Above the street
      balcony|Front balcony
      side|Driveway side
      garden-side|Garden side
      rear|Rear arches`),
    model:items('upstairs',`
      front|From the street
      above-street|Stepped tile roofs
      balcony|Turned posts and brackets
      side|Driveway side
      garden-side|Original stucco window
      rear|Set back behind the planter`),
    plans:[
      ['Second-floor plan','upstairs/floor-plan.svg','Bedrooms sit at the corners for light on two sides. The landing wall moves out to the dashed line so the stair fits, which shortens the balcony to about 16′.']
    ]
  }
};

// Keep previous iterations separate from the selected designs.
const studies = [
  {name:'Smaller suites',id:'smaller',blend:false,note:'A 3′ addition keeps the same rooms with a tighter bedroom and bath. The other plan fits the suite inside the current walls, with a separate tub room. These views show that second plan.',views:items('smaller',`
    bath-entry|Bath with no addition
    tub|Tub and windows
    vanity|Double vanity
    bedroom|Bedroom with no addition`),plans:[['3′ addition','smaller/three-foot-plan.svg'],['No addition','smaller/no-addition-plan.svg']]},
  {name:'Pink wet room',id:'pink',blend:false,note:'The current wet room layout in its first finish, with close pinks on the walls, tile, stone and floor.',views:items('pink',`
    entry|From the closet
    wall|Flush partition
    arch|View from the vanity|26
    shower|Shower window
    north|Full north wall
    inside|West bench
    across|Ledge and tub
    tub|Built-in tub
    window|East window
    east-wall|Toilet clearance
    toilet|Walnut cabinet
    vanity|Twin basins
    overhead|Overhead
    window-alignment|Window alignment`)},
  {name:'First suite finish',id:'red',blend:false,note:'The current suite layout with a red ceiling and a rear window in place of the deck doors.',views:items('red',`
    bedroom|Red limewash ceiling
    cane-and-walnut|Cane screen
    corner-wardrobe|Corner wardrobe
    desk-wall|Two desks
    closet-aisle|Closet aisle
    makeup-station|Arched mirror
    dressing-room|Closet return
    from-the-bath|View from the bath`)},
  {name:'Rear extension options',id:'corner',note:'Each depth is measured from the original rear wall. The 5′6″ scheme adds the wardrobe return. The earlier 4′ and 6′ options show alternatives without the return.',views:items('corner',`
    four-feet|4′ · Compact
    measured-overhead|5′6″ · Corner wardrobe
    six-feet|6′ · Wider hall
    overhead|Cutaway`)},
  {name:'First suite layouts',id:'early',note:'The early plan tested a 48″ vanity bay and a 25″ linen tower. The later corridor study explored a longer hanging rail.',views:items('early',`
    05-overhead|Overhead
    06-original-depth|Original depth
    07-angled|Cutaway`).concat(items('corridor','01-corridor-plan|Corridor study')),plans:[['Original fit study','early/fit-plan.svg']]},
  {name:'Glass shower',id:'blush',note:'The first bath study tested a glass screen and a 60″ tub. Compare the original 112″ depth with the 128″ proposal.',tour:true,views:items('blush',`
    entry|Entry
    wet-area|Glass shower
    tub|Tub
    stone-basins|Stone basins
    overhead|Overhead`),plans:[['Original depth','blush/original-depth.svg'],['Revised depth','blush/revised.svg']]},
  {name:'Shower bench',id:'bench',note:'A bench and a separate approach to the tub preceded the shared enclosure.',tour:true,views:items('bench',`
    overhead|Overhead
    access|Access
    entry|Entry
    wet-area|Shower
    east-wall|East wall
    stone-basins|Basins
    tub|Tub`),plans:[['Bench layout','bench/plan.svg']]},
  {name:'First arch',id:'arch',note:'The first arch framed the shower alone. The selected wet room brings the tub inside the partition.',tour:true,views:items('arch',`
    arch|Shower arch
    overhead|Overhead
    entry|Entry
    inside|Shower
    east-wall|East wall
    vanity|Basins
    tub|Tub`),plans:[['Arch layout','arch/plan.svg']]}
];
