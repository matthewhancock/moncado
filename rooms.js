// The first group in each room forms the main photo strip.
// Each entry has a relative asset path, a caption, and an optional vertical focal point.
const items = (folder, text) => text.trim().split('\n').map(row => {
  const [file, title, y] = row.trim().split('|');
  return { path: folder + '/' + file, title, y: Number(y || 48) };
});

const rooms = {
  kitchen: {
    name:'Kitchen & galley', palette:'Walnut & green', duration:'1:13',
    heading:'From the kitchen to the landing',
    text:'Green stone runs from the island to the window wall. Across the room, a tea cabinet sits beside the ovens. The arch opens onto the indigo dining room, while the galley leads to the stairs and the laundry.',
    detail:'The raised laundry pair has pull-out basket shelves. A full-height cabinet separates the folding counter from the dog wash. The 22″ opening covers half the basin width, leaving the other half high to catch spray.',
    specs:[['Induction','36″'],['Island','48″ × 72″'],['Ceiling','9′']],
    views:items('kitchen',`
      north-photoreal|Kitchen|37
      west-photoreal|Tea station|45
      east-photoreal|Window wall|44
      south-photoreal|Pantry|45
      dining-photoreal|Dining room
      laundry-photoreal|Laundry
      galley-photoreal|Galley
      landing-photoreal|Landing`),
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
    plans:[
      ['Kitchen plan & elevations','kitchen/elevations.html','Switch between the plan and four walls to try cabinet widths and opening directions. This early study includes a pull-out spice rack. The later model uses a hinged cupboard.'],
      ['Galley & landing','kitchen/galley-plan.svg','This wider option leaves about 48″ between closed pulls and 33″ with a basket shelf out. The suite plan uses the more compact 42″ option.']
    ]
  },
  suite: {
    name:'Primary suite', palette:'Red limewash & cane', duration:'1:17', tour:true,
    heading:'Behind the woven screen',
    text:'A purpleheart frame holds the cane screen between the bed and the dressing room. On the closet side, a rose stone makeup counter faces the corner wardrobe. Two desks flank the dresser on the south wall.',
    detail:'The 5′6″ extension study leaves a 40″ dressing aisle and about 42″ through the galley with the cabinets shut. The bathroom shown at the end of this tour predates the wet room. See the wet room for the current layout.',
    specs:[['Rear extension','5′6″'],['Dressing aisle','40″'],['Galley','≈ 42″']],
    views:items('bedroom',`
      red-ceiling|Bedroom|47
      wardrobe-red|Wardrobe
      vanity-red|Makeup station
      desks-red|Desk wall`).concat(items('suite',`
      02-cane-and-walnut|Cane screen
      05-closet-aisle|Closet aisle
      07-dressing-room|Dressing room
      08-from-the-bath|Return view`)),
    model:items('suite',`
      01-bedroom|Red limewash ceiling
      02-cane-and-walnut|Cane screen
      03-corner-wardrobe|Corner wardrobe
      04-desk-wall|Two desks
      05-closet-aisle|Closet aisle
      06-makeup-station|Arched mirror
      07-dressing-room|Closet return
      08-from-the-bath|View from the bath`),
    chapters:[[0,'Landing'],[8,'Bedroom'],[18,'Wardrobe'],[27,'Desks'],[38,'Dressing aisle'],[53,'Makeup station'],[68,'Bathroom'],[75,'Looking back']],
    plans:[
      ['Suite overhead','bedroom/measured-overhead.webp','The corner wardrobe turns 5′ into the bedroom. The earlier bath outline provides context.'],
      ['Wardrobe & stair landing','suite/corner-and-landing.svg','The return ends 6″ before the 34″ bedroom opening. The shallow cabinets start 64″ from the bedroom wall to leave space at the stairs.']
    ]
  },
  bath:{
    name:'Wet room', palette:'Blush tile & rose quartzite', duration:'0:39', tour:true,
    heading:'One continuous ledge',
    text:'A pink stone cap runs along the north wall from the west bench to the soaking tub. The clerestory lines up with the open arch, with a showerhead 16″ to either side. Opposite the arch, two recessed basins share a floating vanity.',
    detail:'The 6″ ledge and 54″ tub share the original 60″ bay. A straight 5″ partition leaves a 39″ aisle at the vanity and 34″ in front of the toilet. The walnut cabinet meets the stone trim above the flush plate.',
    specs:[['Room','9′6″ × 10′8″'],['Arch','52″'],['Built-in tub','54″ × 32″']],
    views:items('bath',`
      finish|Shower arch|30
      east-finish|East window|50
      shower|Rain showers|26
      inside|West bench
      across|Stone ledge
      tub|Soaking tub
      vanity|Double vanity
      toilet|Cabinetry|63`),
    model:items('bath',`
      entry|From the closet
      wall|Flush partition
      arch|View from the vanity
      shower|Shower window
      north|Full north wall
      inside|West bench
      across|Ledge and tub
      tub|Built-in tub
      window|East window
      east-wall|Toilet clearance
      toilet|Walnut cabinet
      vanity|Twin basins`),
    chapters:[[0,'Closet'],[3,'Entry'],[7,'Arch'],[16,'Bench'],[20,'Ledge'],[25,'Tub'],[29,'Vanity'],[36,'East wall']],
    plans:[
      ['Wet room & east elevation','bath/plan.svg','The 52″ window shares a centerline with the arch. The east window leaves 17″ to both the partition and the cabinet.'],
      ['Overhead cutaway','bath/overhead.webp','The shower and bath sit behind one continuous wall. A 36″ pocket opening connects to the dressing room.'],
      ['Window alignment','bath/window-alignment.webp','Straight-on views of the shower window and the east window.']
    ]
  }
};

// Keep previous iterations separate from the selected designs.
const studies = [
  {name:'Bedroom finishes',id:'bedroom',note:'Compare the red ceiling, ivory ceiling and accent-only schemes. The cane backing screens the makeup counter from the bed.',views:items('bedroom',`
    red-ceiling|Red ceiling
    ivory-ceiling|Ivory ceiling
    accents|Maroon accents
    wardrobe|Wardrobe
    vanity|Vanity
    desks|Desk wall`)},
  {name:'Rear extension options',id:'corner',note:'Each depth is measured from the original rear wall. The 5′6″ scheme adds the wardrobe return. The earlier 4′ and 6′ options show alternatives without the return.',views:items('corner',`
    four-feet|4′ · Compact
    measured-overhead|5′6″ · Corner wardrobe
    six-feet|6′ · Wider hall
    overhead|Cutaway
    from-the-bed|Bed to bath
    south-wall|South wall
    vanity|Vanity`)},
  {name:'First suite layouts',id:'early',note:'The early plan tested a 48″ vanity bay and a 25″ linen tower. The later corridor study explored a longer hanging rail.',views:items('early',`
    01-bedroom|Bedroom
    02-vanity|Vanity
    03-closet|Dressing room
    04-south-wall|Desks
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
