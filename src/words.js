// One row per card: Amharic word | English word | Amharic hint | English hint.
const decks=[
 ['ምግብ','Food',`እንጀራ|Injera|ብዙ ጣዕሞችን በአንድ ላይ ያጅባል|It accompanies many flavors at once.
ዶሮ ወጥ|Doro wat|በበዓል ዋዜማ ዝግጅቱ ይጀምራል|Preparations can start on a holiday eve.
ክትፎ|Kitfo|ሙቀቱን መምረጥ የልምድ ጉዳይ ነው|How much heat to use is a personal choice.
ሽሮ|Shiro|ውፍረቱ ከቤት ቤት ይለያያል|Its thickness varies from home to home.
ጥብስ|Tibs|ድምፁ ሳይቀር ያስርባል|Even the sound can make you hungry.
በያይነት|Beyaynetu|ከእያንዳንዱ ትንሽ ትንሽ|A little of each goes a long way.
ጎመን|Collard greens|ሲበስል መጠኑ በጣም ይቀንሳል|It shrinks dramatically as it cooks.
ምስር ወጥ|Lentil stew|ትንንሽ ፍሬዎች ሲበስሉ ይለሰልሳሉ|Small seeds soften as they simmer.
ፍርፍር|Firfir|የትናንቱ ለዛሬ ቁርስ ይሆናል|Yesterday’s leftovers become breakfast.
ጨጨብሳ|Chechebsa|በእጅ መቆራረስ የዝግጅቱ አካል ነው|Tearing by hand is part of preparing it.
ቆጮ|Kocho|ጊዜ ሲያልፍ ጣዕሙ ይለወጣል|Its flavor develops over time.
ገንፎ|Genfo|ብዙውን ጊዜ መሃሉን ለየት ያደርጉታል|The center often gets special attention.
አይብ|Fresh cheese|የሚያቃጥለውን ያበርዳል|It offers relief from a spicy bite.
በርበሬ|Berbere|ትንሽ ቢጨመርም ቀለሙ ይታያል|Even a pinch changes the color.
ቅቤ|Butter|ሙቀት ሲያገኝ ቅርጹን ያጣል|A little warmth changes its shape.
ዳቦ|Bread|መዓዛው በማለዳ ይስባል|Its aroma draws people in early.
አምባሻ|Ambasha|ከመቁረስ በፊት ጌጡን ያያሉ|Admire the design before sharing.
ሳምቡሳ|Sambusa|ከውስጥ ያለው ሊያቃጥል ይችላል|The inside may be hotter than it looks.
ቆሎ|Roasted barley|ወሬ ሲጣፍጥ በእፍኝ ይታለፋል|Passed by the handful as stories flow.
ስልስ|Sils|ከዋናው ምግብ ጎን ጣዕም ይጨምራል|Served on the side for extra flavor.
ጥሕሎ|Tihlo|አንድ በአንድ እየነከሩ ይበላሉ|Dip each bite separately.
ቡላ|Bulla|ትንሽ ዱቄት ብዙ ፈሳሽ ያወፍራል|A little powder thickens a lot of liquid.
ፉል|Ful|ጠዋት ላይ ትኩስ ዳቦ ይጣፍጥበታል|Fresh bread goes well with it at dawn.
ዱለት|Dulet|በጥቃቅን የተከተፉ ክፍሎች ይቀላቀላሉ|Finely chopped pieces come together.
ድፎ ዳቦ|Difo dabo|ቅጠሉም የራሱን መዓዛ ይተዋል|The wrapping leaves a scent of its own.
ቡና|Coffee|አንድ ዙር በቂ አይሆንም|One serving often turns into a visit.
ጠጅ|Tej|ጣፋጭነቱ ጥንካሬውን ይደብቃል|Sweetness can disguise its strength.
ስፕሪስ|Layered fruit juice|ከመቀላቀሉ በፊት ቀለሙ ይማርካል|The colors stand out before you stir.
በሶ|Beso|ለመንገድ ስንቅ ይመቻል|It travels well on long journeys.
ማር|Honey|ከተለያዩ አበቦች የተለያየ ጣዕም|Different blossoms give different flavors.`],
 ['ባህል','Culture',`የቡና ሥነ ሥርዓት|Coffee ceremony|ለጎረቤት ጊዜ የሚሰጥበት አጋጣሚ|An occasion to make time for neighbors.
እስክስታ|Eskista|እግር ሳይንቀሳቀስም ዜማው ይታያል|You can see the beat even with still feet.
ጥምቀት|Timket|ማለዳ ላይ ውሃ ልዩ ትርጉም አለው|Water has a special meaning at dawn.
መስቀል|Meskel|የመስከረም ምሽት በብርሃን ይደምቃል|Light fills a September evening.
እንቁጣጣሽ|Enkutatash|ዝናቡ ሲያባራ አበባ ይዘው ይዞራሉ|Flowers go door to door after the rains.
ፋሲካ|Fasika|ከረጅም ጥበቃ በኋላ ማዕድ ይጋራሉ|A shared feast follows a long wait.
ገና|Genna|በብርድ ወቅት ሌሊቱን ሲዘምሩ ያድራሉ|Singing through a chilly night.
አሸንዳ|Ashenda|የልጃገረዶች ድምፅ መንደሩን ያደምቃል|Girls’ voices enliven the neighborhood.
ኢሬቻ|Irreecha|እርጥብ ሣር ይዘው ለምስጋና ይሰበሰባሉ|Fresh grass accompanies thanksgiving.
ፊቼ ጫምባላላ|Fichee-Chambalaalla|በደቡብ የዘመን መለወጫ ድባብ|A new beginning celebrated in the south.
ደመራ|Demera|ብዙ እጆች በአደባባይ ይከምሩታል|Many hands build it up in the square.
በገና|Begena|ዝቅ ያለ ድምፁ ለተመስጦ ይጋብዛል|A deep, low sound invites reflection.
ክራር|Krar|ጣቶች ለዘፈኑ አጃቢ ይሆናሉ|Fingertips accompany a singing voice.
ማሲንቆ|Masenqo|ወዲያና ወዲህ ሲሉት እንደ ሰው ይመልሳል|A back-and-forth motion answers a voice.
ዋሽንት|Flute|የእረኛ ትዝታ ይቀሰቅሳል|It brings a shepherd’s tune to mind.
ከበሮ|Drum|ሁለት እጆች ለብዙ ሰዎች ምት ይሰጣሉ|Two hands keep time for a crowd.
ጥበብ|Tibeb embroidery|ዳርቻው ላይ የሚደጋገም ውበት|Beauty repeats along an edge.
ነጠላ|Netela|ትከሻ ላይ የሚያርፍ ቀላል ነገር|A light layer rests on the shoulders.
ሸማ|Shemma|ጥጥ በትዕግሥት ቅርጽ ይይዛል|Cotton takes shape with patience.
ካባ|Kaba cloak|ለክብር በልብስ ላይ ይደረባል|An extra layer for a moment of honor.
ሐበሻ ቀሚስ|Habesha dress|በበዓል ቀን ከጌጥ ጋር ይዋባል|Jewelry completes this festive look.
እድር|Idir|በሐዘን ጊዜ ጎረቤት ከጎን ይቆማል|Neighbors stand together in loss.
እቁብ|Equb|ዛሬ ለአንዱ ነገ ለሌላው ይደርሳል|Everyone contributes and waits a turn.
አዝማሪ|Azmari|የተመልካች ስም በድንገት ዜማ ይሆናል|A guest’s name slips into a live verse.
ጉርሻ|Gursha|በማዕድ ላይ ፍቅርን የማሳያ መንገድ|A gesture of affection at the table.
ሰርግ|Wedding|ሁለት ቤተሰቦች ደስታን ይጋራሉ|Two families share a celebration.
ሽምግልና|Shimgilina|የተከበሩ ሰዎች ቃል ይዘው ይሄዳሉ|Respected guests speak for others.
ገበጣ|Gebeta|ተራ ሲደርስ ፍሬዎችን ያከፋፍላሉ|Small pieces move in handfuls on a turn.`],
 ['ከተሞች','Cities',`አዲስ አበባ|Addis Ababa|ብዙዎች ለስብሰባ ወደዚህ ይጓዛሉ|Delegates gather here from far away.
ድሬዳዋ|Dire Dawa|በሐሩር ውስጥ የባቡር ትዝታ|Memories of the railway in the heat.
ጎንደር|Gondar|የነገሥታት ዘመን በድንጋይ ይነበባል|Royal history is written in stone.
ባሕር ዳር|Bahir Dar|በዘንባባ ጥላ ሥር ታንኳ ይታያል|Watch boats drift past the palms.
ሐረር|Harar|በጠባብ መንገድ ባለቀለም በሮች|Colorful doors line narrow lanes.
ሐዋሳ|Hawassa|የጠዋት ዓሣ ገበያ ያስታውሳል|Think of a morning fish market.
መቀሌ|Mekelle|ከጨው ነጋዴዎች ጉዞ ጋር ይያያዛል|A meeting place for salt traders.
ጅማ|Jimma|የደን ጥላና የቡና መዓዛ|Forest shade and the scent of coffee.
አዳማ|Adama|ወደ ምሥራቅ ሲጓዙ የእረፍት ቦታ|A break on an eastbound journey.
አክሱም|Aksum|የጥንት መንግሥት አሻራ ይታይበታል|Traces of an ancient kingdom remain.
ላሊበላ|Lalibela|አንዳንድ ጣሪያዎችን ከላይ ያያሉ|Some rooftops are below your feet.
አርባ ምንጭ|Arba Minch|ከከፍታ ላይ ሁለት ሐይቆች ይታያሉ|Two lakes share a view from above.
ደሴ|Dessie|በተራሮች መካከል የተጠማዘዘ መንገድ|Winding roads between mountain slopes.
ደብረ ብርሃን|Debre Birhan|የጠዋቱ ብርድ ጋቢ ያስፈልገዋል|Cold mornings call for an extra layer.
ቢሾፍቱ|Bishoftu|ቅዳሜና እሁድ ውሃ ዳር ለማረፍ|A weekend retreat by the water.
ሻሸመኔ|Shashamane|የሩቅ ደሴት ሙዚቃ ይታወስበታል|Music from a distant island echoes here.
ጅግጅጋ|Jigjiga|ወደ ምሥራቅ የእንስሳት ንግድ|Livestock trading in the east.
አዋሽ|Awash|ድልድይ አጠገብ የዱር እንስሳት ግዛት|A crossing near wildlife country.
አሶሳ|Asosa|ወደ ምዕራብ የቀርከሃ ደን ጉዞ|A journey west toward bamboo forests.
ጋምቤላ|Gambella|በሞቃታማው ምዕራብ የወንዝ ዳር ኑሮ|Riverside life in the warm west.
ሰመራ|Semera|በረሃማ መንገድ ላይ ዘመናዊ ሕንፃዎች|Modern buildings along a desert road.
አድዋ|Adwa|ተራሮቹ የነፃነት ታሪክ ያስታውሳሉ|Its hills recall a fight for freedom.
ሆሳዕና|Hosaena|በደቡብ ደጋ የገበያ ቀን ግርግር|Market day in the southern highlands.
ነቀምቴ|Nekemte|ወደ ወለጋ የቡና አገር መግቢያ|A gateway to western coffee country.
ወላይታ ሶዶ|Wolaita Sodo|በአረንጓዴ ኮረብቶች መካከል የእንሰት አትክልት|Enset gardens among green hills.
ኮምቦልቻ|Kombolcha|በሰሜን የፋብሪካ ፈረቃ ያስታውሳል|Think of factory shifts in the north.`],
 ['እንስሳት','Animals',`ጭላዳ ዝንጀሮ|Gelada|በደጋ ሣር ላይ ተቀምጦ ይመገባል|It grazes sitting down in the highlands.
ዋልያ|Walia ibex|ገደላማ ቦታ ላይ እርምጃው የተረጋጋ ነው|Steady footing on steep cliffs.
ቀይ ቀበሮ|Ethiopian wolf|በቀዝቃዛ ደጋ ብቻውን ያድናል|A solitary hunter on cold plateaus.
አንበሳ|Lion|የኃይልና የክብር ምልክት|A symbol of strength and dignity.
ጅብ|Hyena|ከጨለመ በኋላ ድምፁ ከሩቅ ይሰማል|Its call carries far after dark.
ዝሆን|Elephant|ቤተሰቡ ሲጓዝ ሰፊ ዱካ ይቀራል|A traveling family leaves broad tracks.
ቀጭኔ|Giraffe|ሌሎች የማይደርሱበት ቅጠል ይመርጣል|It feeds where others can’t reach.
ነብር|Leopard|ምርኮውን ከመሬት ከፍ አድርጎ ይደብቃል|It hides a catch above the ground.
አዞ|Crocodile|ከውሃው በላይ ጥቂቱ ብቻ ይታያል|Very little shows above the water.
ጎሽ|Buffalo|መንጋው ሲነሳ አቧራ ይጨሳል|Dust rises when the herd moves.
የሜዳ አህያ|Zebra|በመንጋ ሲሮጡ ዓይንን ያደናግራሉ|The running herd plays tricks on the eye.
ጉማሬ|Hippo|ቀኑን በውሃ ሌሊቱን በሣር ላይ|Days in water, nights on grass.
ድኩላ|Antelope|ትንሽ ኮሽታ ሲሰማ ዘሎ ይርቃል|A rustle sends it bounding away.
ፈረስ|Horse|የእርምጃው ምት ከሩቅ ይለያል|Its rhythmic steps are easy to recognize.
አህያ|Donkey|በገበያ ቀን ሸክሙ ይበዛል|Market day brings a heavy load.
ግመል|Camel|በደረቅ ምድር ረጅም ጉዞ ይችላል|It endures long, dry journeys.
በሬ|Ox|በጥንድ ሲሠሩ መሬቱ ይገለበጣል|A pair at work turns the soil.
በግ|Sheep|በመንጋ ሲሄድ ከቡድኑ አይርቅም|It stays close to its flock.
ፍየል|Goat|አጥር ቢኖርም ቅጠል ፍለጋ ይወጣል|A fence won’t keep it from fresh leaves.
ዶሮ|Chicken|ገና ሳይነጋ ግቢው ይነቃል|The yard wakes up before sunrise.
ድመት|Cat|ፀሐይ ያረፈበትን ቦታ ትወዳለች|A sunny patch makes a fine bed.
ውሻ|Dog|የቤተሰብን ኮቴ ከሩቅ ይለያል|It knows familiar footsteps from afar.
ንስር|Eagle|ከከፍታ ሆኖ ትንሽ እንቅስቃሴ ያያል|It spots tiny movements from above.
ሰጎን|Ostrich|በሜዳ ላይ ረጅም እርምጃ ይራመዳል|Long strides cover open ground.
ንብ|Bee|በአበቦች መካከል ሥራ ይበዛበታል|Busy days among the blossoms.
ጉንዳን|Ant|ፍርፋሪ ሲገኝ ረድፍ ይፈጠራል|A crumb can start a procession.
እባብ|Snake|በአሸዋ ላይ ጠመዝማዛ ዱካ ይተዋል|A winding trail across the sand.
ዔሊ|Tortoise|ሲሰጋ ወደ ውስጥ ይሸሻል|It retreats inward when startled.
በቀቀን|Parrot|የሰማውን በራሱ ድምፅ ይመልሳል|It echoes sounds in its own voice.
ጥንቸል|Rabbit|ሲደነግጥ አቅጣጫ ቶሎ ይቀይራል|It changes direction quickly in a chase.`],
 ['ታዋቂ ሰዎች','Celebrities',`ኃይሌ ገብረ ሥላሴ|Haile Gebrselassie|ከረጅም ሩጫ በኋላ የማይጠፋ ፈገግታ|A familiar smile after a long race.
አበበ ቢቂላ|Abebe Bikila|በአውሮፓ ጎዳናዎች ላይ ታሪክ ተሠራ|History made on European streets.
ጥሩነሽ ዲባባ|Tirunesh Dibaba|በቤተሰብ ውስጥ የሚጋሩት የሩጫ ተሰጥኦ|A gift for distance runs in the family.
ቀነኒሳ በቀለ|Kenenisa Bekele|በሜዳና በስታዲየም የታየ ጽናት|Endurance on grass and track alike.
ደራርቱ ቱሉ|Derartu Tulu|በድል በኋላ ከተፎካካሪ ጋር የጋራ ዙር|A victory lap shared with a rival.
ሌተሰንበት ግደይ|Letesenbet Gidey|ረጅም ርቀትን በተመጣጠነ ፍጥነት|A steady pace over many laps.
ጉዳፍ ፀጋይ|Gudaf Tsegay|ደወሉ ሲደወል ፍጥነት ይጨምራል|A burst of speed at the final bell.
ሉሲ|Lucy (Dinknesh)|በመሬት ውስጥ የተገኘ የሩቅ ዘመድ|A distant relative found underground.
ጥላሁን ገሠሠ|Tilahun Gessesse|ትውልድ ያሻገረ ኃይለኛ ድምፅ|A powerful voice spanning generations.
ማሕሙድ አሕመድ|Mahmoud Ahmed|የአዲስ አበባ የድሮ ምሽቶች ዜማ|The sound of old Addis nightlife.
አስቴር አወቀ|Aster Aweke|በባሕር ማዶም የሚናፈቅ የሴት ድምፅ|A voice that brings home closer abroad.
ጂጂ|Gigi|የአገር ዜማ ከዓለም ቅኝት ጋር ይገናኛል|Local melodies meet sounds from abroad.
ቴዲ አፍሮ|Teddy Afro|ሕዝብ በአንድ ድምፅ የሚያጅበው የአገር ዘፈን|A crowd sings along about home.
ዓሊ ቢራ|Ali Birra|በብዙ ቋንቋዎች የተሰማ የምሥራቅ ድምፅ|An eastern voice in many languages.
ሙላቱ አስታጥቄ|Mulatu Astatke|የአገር ቅኝት ከነሐስ መሣሪያዎች ጋር|Ethiopian scales meet a brass section.
ዓለማየሁ እሸቴ|Alemayehu Eshete|በመድረክ ላይ የሚያስደንስ የድሮ ምት|A vintage rhythm made for dancing.
ነዋይ ደበበ|Neway Debebe|በካሴት ዘመን የተሰማ የፍቅር ዜማ|Love songs from the cassette era.
ባህሩ ቀኜ|Bahru Kegne|ወቅታዊ ቀልድ በባሕላዊ ዜማ|Quick wit set to a traditional tune.
ነፃነት ወርቅነህ|Netsanet Workneh|ከቤተሰብ ጋር በማያ ገጽ ፊት የሚያስቅ|Family laughter in front of a screen.
ሊያ ከበደ|Liya Kebede|በዓለም መድረክ የልብስ ውበት|Style on an international stage.
ሳላዲን ሰይድ|Saladin Said|በቅጣት ክልል ውስጥ የአገር ተስፋ|A nation’s hopes in the penalty area.
ሎሬት ፀጋዬ ገብረ መድኅን|Tsegaye Gebre-Medhin|ግጥምና የመድረክ ንግግር ይገናኛሉ|Poetry meets dialogue on stage.
አፈወርቅ ተክሌ|Afewerk Tekle|በብርጭቆ ላይ ቀለምና ብርሃን|Color and light come together in glass.
ሐዲስ ዓለማየሁ|Haddis Alemayehu|የፍቅር ታሪክ በረጅም ድርሰት|A love story told over many pages.`],
 ['ዕቃዎች','Objects',`ጀበና|Jebena|ሙቀት ሲያገኝ መዓዛ ይሰራጫል|Warmth brings out a familiar aroma.
ስኒ|Coffee cup|ትንሽ ቢሆንም ብዙ ጊዜ ይሞላል|Small enough to refill several times.
ረከቦት|Coffee tray|ለእንግዳ ብዙ ነገር በሥርዓት ይደረደርበታል|A neat arrangement for guests.
መሶብ|Mesob|ሰዎች ዙሪያውን ከበው ይቀመጣሉ|People sit in a circle around it.
ድስት|Cooking pot|ክዳኑ ሲነሳ እንፋሎት ይወጣል|Steam escapes when the lid lifts.
ማጎጎ|Injera griddle|በሰፊው ገጽ ላይ ሊጥ ይዘረጋል|A hot surface for spreading batter.
ሰፌድ|Woven tray|በሁለት እጅ ይዘው እህል ይለዩበታል|Two hands use it to sort grain.
ወንፊት|Sieve|ትንሹ ያልፋል፣ ትልቁ ይቀራል|Small things pass, large ones stay.
ቅል|Gourd|ውስጡ ሲደርቅ ዕቃ ይሆናል|Once dry, it can serve as a container.
ማድጋ|Clay pot|በእሳት ጠንክሮ ውሃ ይይዛል|Fire makes it ready to hold water.
ሙቀጫ|Mortar|ተደጋጋሚ ምት ጠጣሩን ያደቃል|A steady pounding breaks things down.
ጋቢ|Gabi blanket|በቀዝቃዛ ጠዋት ብዙ ድርብ ይጠቅማል|Extra layers help on a cold morning.
ዣንጥላ|Umbrella|አየሩ ሲለወጥ በእጅ ይያዛል|Keep it handy when the weather turns.
መስታወት|Mirror|ከቤት ከመውጣት በፊት የመጨረሻ እይታ|One last look before heading out.
መቀስ|Scissors|ሁለት ክፍሎች በአንድ ነጥብ ይገናኛሉ|Two parts pivot at one point.
መነጽር|Glasses|ትናንሽ ፊደላትን ለመለየት ይረዳል|Small print becomes easier to read.
ሰዓት|Watch|ቀጠሮ ሲቃረብ ብዙ ጊዜ ያዩታል|Checked often before a meeting.
ስልክ|Phone|ኪስ ውስጥ ሆኖ ዝምታን ይሰብራል|It can break the silence from a pocket.
ጀርባ ቦርሳ|Backpack|ሁለቱም ትከሻዎች ሸክሙን ይጋራሉ|Both shoulders share the weight.
መጽሐፍ|Book|ያቆሙበትን ቦታ ምልክት ያደርጋሉ|You can mark where you left off.
ቁልፍ|Key|ትንሽ ቢሆንም ሲጠፋ ያስቆማል|Losing this tiny thing can delay a trip.
ሳሙና|Soap|በውሃ ሲታሽ ይንሸራተታል|It slips away when wet.
ሬዲዮ|Radio|በትንሽ ዙር ሌላ ድምፅ ይሰማል|A slight turn brings another voice.
ብስክሌት|Bicycle|ሚዛን ለመጠበቅ መንቀሳቀስ ይረዳል|Moving helps you keep your balance.
ባጃጅ|Bajaj|በሰፈር መንገድ አጭር ጉዞ ያቀላል|A quick ride down a neighborhood lane.
ኳስ|Ball|አንድ ንክኪ አቅጣጫውን ይቀይራል|One touch changes its direction.
ጫማ|Shoe|ከረጅም ጉዞ በኋላ አቧራ ይይዛል|It collects dust on a long walk.
ሻማ|Candle|ሲያገለግል ቁመቱ ያጥራል|It gets shorter as it works.`],
 ['ሙያዎች','Professions',`መምህር|Teacher|አንድን ሐሳብ በብዙ መንገድ ማብራራት|Finding several ways to explain one idea.
ሐኪም|Doctor|መልስ ከመስጠት በፊት ምልክቶችን ማገናዘብ|Putting symptoms together for an answer.
ነርስ|Nurse|በፈረቃ ከአልጋ ወደ አልጋ መዘዋወር|Bedside rounds through a long shift.
ሹፌር|Driver|ከፊትም ከኋላም ያለውን መከታተል|Keeping an eye on what’s behind and ahead.
ገበሬ|Farmer|የዝናብ ጊዜ የሥራውን ዕቅድ ይወስናል|Work is planned around the rains.
ነጋዴ|Merchant|ትርፉ በዋጋ ልዩነት ላይ ይመሠረታል|The difference between two prices matters.
ሸማኔ|Weaver|ተሻጋሪ ክሮችን በምት ማስተባበር|Threads cross to a steady rhythm.
ስፌት ባለሙያ|Tailor|ትክክለኛ ልኬት ለምቾት ይጠቅማል|A good fit starts with measurements.
አናጢ|Carpenter|ከመጋዝ በፊት ሁለት ጊዜ መለካት|Measure twice before the first cut.
ሠዓሊ|Painter|በነጭ ላይ ብርሃንና ጥላ መፍጠር|Creating light and shadow on a blank surface.
ዘፋኝ|Singer|ትንፋሽን ከዜማ ጋር ማስተካከል|A breath must last through a phrase.
ተዋናይ|Actor|የሌላ ሰው ቃል የራስ እንዲመስል ማድረግ|Making someone else’s lines sound natural.
አትሌት|Athlete|ለጥቂት ሰከንዶች የወራት ልምምድ|Months of training for a few seconds.
ዳኛ|Judge|ከውሳኔ በፊት ሁለቱንም ወገኖች ማዳመጥ|Both sides get a hearing before a decision.
ጠበቃ|Lawyer|የአንድን ወገን ሐሳብ በማስረጃ መደገፍ|Making a case for one side with evidence.
ጋዜጠኛ|Journalist|ከብዙ ምንጮች እውነቱን ማጣራት|Checking a story against several sources.
አብራሪ|Pilot|ከጉዞ በፊት የነፋስ አቅጣጫ ያሳስባል|Wind direction matters before departure.
መሐንዲስ|Engineer|ሐሳብን በስሌትና በንድፍ መፈተሽ|Testing an idea with figures and plans.
ፎቶ አንሺ|Photographer|አንድ አፍታ ለመያዝ ብርሃን መጠበቅ|Waiting for the light to catch a moment.
ወጥ ቤት ሠራተኛ|Cook|ለብዙ ሰው ከማቅረብ በፊት ትንሽ መቅመስ|A small taste before serving many.
አስተናጋጅ|Waiter|የብዙ ጠረጴዛዎችን ትዕዛዝ ማስታወስ|Remembering what each table asked for.
የፀጉር ባለሙያ|Hairdresser|ደንበኛው ውጤቱን በመስታወት ያያል|The client checks the result in a mirror.
ፖሊስ|Police officer|በሕዝብ መካከል ሥርዓት ማስጠበቅ|Keeping order in a crowd.
ደራሲ|Author|ገጸ ባሕርያትን በቃላት ሕያው ማድረግ|Bringing characters to life with words.
ጫማ ሰፊ|Cobbler|ያረጀውን ቆዳ ለሌላ ጉዞ ማዘጋጀት|Giving worn leather a few more miles.
አንጥረኛ|Blacksmith|ብረት ሳይቀዘቅዝ ቅርጽ መስጠት|Shaping metal before it cools.`],
].map(([am,en,list])=>({am,en,words:list.split('\n').map(line=>line.split('|'))}));

// Custom entries belong only to their own deal. All always reflects the standard decks.
const customCategory={am:'የራስዎ ቃላት',en:'Custom words',words:[]};
decks.push(customCategory);
const allDeck={
  am:'ሁሉም',en:'All',
  get words(){return decks.filter(d=>d!==customCategory).flatMap(d=>d.words)}
};
