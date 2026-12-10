/* Photo-first directory. Missing photos stay text-only, except specific owner-requested illustrations. */
(function(root){
  'use strict';
  const photoRows=[
    ['windmill-hill-city-farm','Neil Owen','https://www.geograph.org.uk/photo/8203058','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2025-11-08','venue','The entrance to Windmill Hill City Farm in Bristol','Geograph'],
    ["easton-community-centre", "Tadeusz Hare", "https://commons.wikimedia.org/wiki/File:Easton_Community_Centre,_Bristol_-_DSC_0663.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "2025-09-22", "venue", "Easton Community Centre exterior"],
    ["trinity-centre-bristol", "Tadeusz Hare", "https://commons.wikimedia.org/wiki/File:Trinity_Centre,_Bristol_-_DSC_2831.jpg", "CC BY-SA 4.0", "https://creativecommons.org/licenses/by-sa/4.0/", "2026-07-04", "venue", "Trinity Centre exterior"],
    ['exeter-library','David Smith','https://commons.wikimedia.org/wiki/File:Exeter_Library_after_rebuilding_-_geograph.org.uk_-_4016656.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2014-06-07','venue','Exeter Library after its 2014 refurbishment; not the current activity'],
    ['theatre-alibi','Derek Harper','https://commons.wikimedia.org/wiki/File:Former_Emmanuel_Church_Hall,_Exeter_-_geograph.org.uk_-_1070718.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2008-12-03','venue','Emmanuel Hall in Exeter, home of Theatre Alibi; not the current workshop'],
    ['bridwell-house','Lewis Clarke','https://www.geograph.org.uk/photo/7366122','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2022','venue','The front of Bridwell House in Uffculme','Geograph'],
    ['archive-books-reference','Magic Fan','https://unsplash.com/photos/open-old-books-with-handwritten-text-on-a-wooden-table-BgDf7_FFVhE','Unsplash License','https://unsplash.com/license','','activity','Open archive books with handwritten pages on a wooden table','Unsplash'],
    ['autumn-leaf-reference','Nathan J Hilton','https://www.pexels.com/photo/close-up-shot-of-hand-holding-autumn-leaf-34212863/','Pexels License','https://www.pexels.com/license/','','activity','A hand holding an orange autumn leaf','Pexels'],
    ['ice-skate-laces-reference','Pavel Danilyuk','https://www.pexels.com/photo/a-person-tying-the-lace-of-an-ice-skates-6541481/','Pexels License','https://www.pexels.com/license/','','activity','Hands tying a white ice skate beside the rink','Pexels'],
    ['cullompton-past-market','Lewis Clarke','https://commons.wikimedia.org/wiki/File:Cullompton_,_Cullompton_Farmer%27s_Market_-_geograph.org.uk_-_1581592.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2009-11-14','location','Market stalls in Cullompton in 2009; not confirmation of the current stallholders or layout'],
    ['killerton-house','Derek Harper','https://commons.wikimedia.org/wiki/File:Killerton_House_01.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2006-09-10','venue','Killerton House in Broadclyst, Devon; not the current festive decorations'],
    ['arlington-court','xlibber','https://commons.wikimedia.org/wiki/File:Arlington_Court_(7338271170).jpg','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/','2012-06-04','venue','Arlington Court in Devon; not the current Christmas activity'],
    ['greenway-house','Jason Ballard','https://commons.wikimedia.org/wiki/File:Greenway_-_Agatha_Christie%27s_holiday_home.jpg','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/','2011-09-22','venue','Greenway House in Devon; not the current Christmas activity'],
    ['nottingham-castle-west','Alan Murray-Rust','https://commons.wikimedia.org/wiki/File:Nottingham_Castle,_West_Fa%C3%A7ade_-_geograph.org.uk_-_2721614.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2011-12-04','venue','West façade of Nottingham Castle; not the 2026 Spooky Circus trail'],
    ['nottingham-castle-view','Alan Murray-Rust','https://commons.wikimedia.org/wiki/File:Nottingham_Castle_%E2%80%93_a_different_view_-_geograph.org.uk_-_7119076.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2022-03-14','venue','Nottingham Castle from a different viewpoint; not the 2026 Spooky Circus trail'],
    ['clumber-parsonage','Neil Theasby','https://commons.wikimedia.org/wiki/File:Sundial_and_The_Old_Parsonage_-_Clumber_Estate_-_geograph.org.uk_-_4276557.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2014-12-12','venue','The Old Parsonage on the Clumber Estate; not the 2026 storytelling session'],
    ['clumber-orchard','Peter Barr','https://commons.wikimedia.org/wiki/File:Orchard_in_Clumber%27s_Walled_Garden_-_geograph.org.uk_-_1310717.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2009-05-17','venue','Orchard in Clumber Park’s walled garden; not the 2026 Apple Celebrations'],
    ['clumber-lake-autumn','Andy Stephenson','https://commons.wikimedia.org/wiki/File:Autumn_on_Clumber_Lake_-_geograph.org.uk_-_3713565.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2013-10-24','venue','Clumber Lake in autumn; not the 2026 Storyteller’s Workshop'],
    ['red-lodge-museum','Rod Ward','https://commons.wikimedia.org/wiki/File:Red_Lodge_Museum,_Bristol.jpg','Public domain','https://creativecommons.org/publicdomain/mark/1.0/','2007-03-12','venue','Red Lodge Museum, Bristol; not the 2026 Spooky Week activity'],
    ['seaton-tramway','Colin Smith','https://commons.wikimedia.org/wiki/File:Seaton_Tramway_(geograph_6675542).jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2019-06-17','venue','Trams at Seaton terminus; not the 2026 Trick or Treat Tram'],
    ['wembury-beach','Lewis Clarke','https://commons.wikimedia.org/wiki/File:Wembury_,_Wembury_Beach_-_geograph.org.uk_-_3054014.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2012-07-25','location','Wembury Beach near the Marine Centre; not the 2026 cyanotype workshop'],
    ['pumpkin-field-reference','Richard Humphrey','https://commons.wikimedia.org/wiki/File:Pumpkins_ready_for_harvesting_-_geograph.org.uk_-_3128501.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2012-09-11','activity','Pumpkins growing in a field in Cambridgeshire; not Avon Valley Adventure Park or its 2026 pumpkin patch'],
    ['clumber-park-autumn','Graham Hogg','https://commons.wikimedia.org/wiki/File:Autumn_in_Clumber_Park_-_geograph.org.uk_-_7004399.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2021-10-27','venue','Autumn at Clumber Park; not the 2026 half-term activities'],
    ['blaise-castle-museum','Derek Harper','https://commons.wikimedia.org/wiki/File:Blaise_Castle_House_Museum_(geograph_3827553).jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2014-01-19','venue','Blaise Castle House Museum; not the 2026 Autumn Week activities'],
    ['national-ice-centre-club','NottinghamArena','https://commons.wikimedia.org/wiki/File:National_Ice_Centre.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/','2018-02-04','venue','Skaters on the ice at the National Ice Centre; not the 2026 Holiday Club'],
    ['mill-reservoir-club','Jonathan Clitheroe','https://commons.wikimedia.org/wiki/File:Kings_Mill_Reservoir_in_Mansfield_-_geograph.org.uk_-_7146849.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2022-04-13','location','Kings Mill Reservoir near The Mill Adventure Base; not the October Holiday Club'],
    ['mill-reservoir-teens','Sutton12','https://commons.wikimedia.org/wiki/File:Kings_Mill_Reservoir.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/','2020-08-31','location','A second view of Kings Mill Reservoir near The Mill Adventure Base; not the Teens Holiday Club'],
    ['stapleford-playing-fields','Malcolm Neal','https://commons.wikimedia.org/wiki/File:Playing_fields_-_geograph.org.uk_-_7021631.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2021-11-18','location','Playing fields in Stapleford, Nottinghamshire; not Fairfield Spencer Academy or the JAG Holiday HQ'],
    ['henleaze-infant-school','Eirian Evans','https://commons.wikimedia.org/wiki/File:Henleaze_Infant_School_-_geograph.org.uk_-_6368724.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2019-11-09','venue','Henleaze Infant School in Bristol; venue for School’s Out, not the 2026 Holiday Club session'],
    ['science-flasks-reference','newlow','https://commons.wikimedia.org/wiki/File:Coloured_Erlenmeyer_flasks.jpg','CC BY 2.0','https://creativecommons.org/licenses/by/2.0/','2013-09-23','activity','Coloured flasks in a science laboratory; an activity reference, not Fun Science Bristol or its 2026 programme'],
    ['filmmaking-camera-reference','deavmi','https://commons.wikimedia.org/wiki/File:Camera_tripod.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/','2015-07-20','activity','A video camera on a tripod; an equipment reference, not Tubers Academy or its 2026 Holiday Club'],
    ["robotics-activity","Javier Leiva","https://commons.wikimedia.org/wiki/File:Lego_Mindstorms_EV3_Robot.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0/","2020-10-29","activity","A real LEGO Mindstorms EV3 educational robot; an activity reference, not the Sidmouth workshop or its promised equipment"],
    ["sidmouth-all-saints-hall","Jaggery","https://commons.wikimedia.org/wiki/File:All_Saints_church_hall,_Sidmouth_-_geograph.org.uk_-_6430818.jpg","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","2018-05-20","venue","All Saints church hall in Sidmouth; a venue photograph, not the 2026 Robot Workshop"],
    ["topsham-matthews-hall","Roger Cornfoot","https://commons.wikimedia.org/wiki/File:Matthews_Hall,_Topsham_-_geograph.org.uk_-_958930.jpg","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","2008-09-11","venue","Matthews Hall in Topsham; a venue photograph, not the writing workshop"],
    ["norman-lockyer-observatory","Paul Lang","https://commons.wikimedia.org/wiki/File:Norman_Lockyer_Observatory_228.jpg","CC BY-SA 3.0","http://creativecommons.org/licenses/by-sa/3.0/","2007","venue","The Norman Lockyer Observatory and James Lockyer Planetarium in Sidmouth; a venue photograph, not the 2026 family event"],
    ['crediton-market-square','Lewis Clarke','https://commons.wikimedia.org/wiki/File:Crediton_,_Town_Square_-_geograph.org.uk_-_4752956.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2015','location','Crediton Town Square; not the current farmers’ market'],
    ['cullompton-walronds','Lewis Clarke','https://commons.wikimedia.org/wiki/File:Cullompton_,_The_Walronds_-_geograph.org.uk_-_7316157.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2022','location','The Walronds in Cullompton; a town reference, not confirmation of the current market site'],
    ['whiteladies-road','Bill Boaden','https://commons.wikimedia.org/wiki/File:Whiteladies_Road_-_geograph.org.uk_-_5478932.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2017','location','Whiteladies Road in Bristol; not the market stalls'],
    ['tobacco-factory','Anthony O’Neil','https://commons.wikimedia.org/wiki/File:Tobacco_Factory_theatre,_Bedminster,_Bristol_-_geograph.org.uk_-_2232001.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2010','venue','The Tobacco Factory building in Bristol; not the current Sunday market'],
    ['west-bridgford-central-avenue','John Sutton','https://commons.wikimedia.org/wiki/File:West_Bridgford,_Central_Avenue_shops_-_geograph.org.uk_-_7178826.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2022','location','Central Avenue shops in West Bridgford; not the Croquet Lawn or current market'],
    ['ruddington-green','Jonathan Thacker','https://commons.wikimedia.org/wiki/File:The_Green,_Ruddington_-_geograph.org.uk_-_7097216.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2022','location','The Village Green in Ruddington; not the current market'],
    ['beeston-square','Alan Murray-Rust','https://commons.wikimedia.org/wiki/File:Beeston_Square_-_geograph.org.uk_-_1479054.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2009','location','Beeston Square before later redevelopment; not the current market'],
    ['dartmouth-train-of-lights','Benjamin Smith','https://commons.wikimedia.org/wiki/File:Dartmouth_Steam_Railway_-_01.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/','2023','location','A Dartmouth Steam Railway locomotive at Kingswear; not the Christmas Train of Lights'],
    ['dartmouth-train-santa','Geof Sheppard','https://commons.wikimedia.org/wiki/File:Greenway_Halt_train_hauled_by_4277.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0/','2012','location','A Dartmouth Steam Railway train at Greenway Halt; not the Train of Lights+Santa service'],
    ['south-devon-polar-express','Bob Walters','https://commons.wikimedia.org/wiki/File:Train_arriving_at_Buckfastleigh_-_geograph.org.uk_-_7234581.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0/','2022','venue','A steam train arriving at Buckfastleigh Station; not THE POLAR EXPRESS train ride'],
    ["corn-exchange","David Smith","https://commons.wikimedia.org/wiki/File:Entrance_to_Exeter_Corn_Exchange_-_geograph.org.uk_-_3658813.jpg","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","2013","venue","The entrance to Exeter Corn Exchange on Market Street"],
    ["barnfield-auditorium","SamJonesTech","https://commons.wikimedia.org/wiki/File:Auditorium_Panorama.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","2025","venue","The empty auditorium at Barnfield Theatre"],
    ["christmas-tree-field","Hugh Chevallier","https://commons.wikimedia.org/wiki/File:Christmas_tree_plantation_-_geograph.org.uk_-_237550.jpg","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","2006","activity","A Christmas tree plantation in Ellisfield, Hampshire; a tree-growing reference, not Cotley Farm"],
    ["dartington","Derek Harper","https://commons.wikimedia.org/wiki/File:Dartington_Hall_at_dusk_-_geograph.org.uk_-_5223578.jpg","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","2016","venue","Dartington Hall at dusk"],
    ["plymouth-centre","Mick Lobb","https://commons.wikimedia.org/wiki/File:Plymouth_Guildhall_and_tower_of_St_Andrew%27s_Church_-_geograph.org.uk_-_1397691.jpg","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","2009","location","Plymouth city centre with the Guildhall and St Andrew’s Church; not the Christmas market"],
    ["rosemoor","Julie Munckton","https://commons.wikimedia.org/wiki/File:RHS_Rosemoor_gardens_-_geograph.org.uk_-_3041782.jpg","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","2012","venue","The gardens at RHS Rosemoor in summer; not the Glow light trail"],
    ["tavistock","Andrew Abbott","https://commons.wikimedia.org/wiki/File:Tavistock_Town_Hall_(geograph_6275904).jpg","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","2019","location","Tavistock Town Hall and Bedford Square; not the Dickensian event"],
    ["thorverton","Martin Bodman","https://commons.wikimedia.org/wiki/File:Thorverton,_Devon.jpg","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","2007","location","Thorverton village near Exe Valley Christmas Trees; not Canns Farm"],
    ["torquay-harbour","Laura H.","https://commons.wikimedia.org/wiki/File:Torquay_Harbour.JPG","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","2009","location","Torquay harbour; not the Bay of Lights installations"],
    ["totnes-christmas","Phil Gayton from Totnes, UK","https://commons.wikimedia.org/wiki/File:Totnes_Fore_Street_Christmas_lights_(23515688059).jpg","CC BY 2.0","https://creativecommons.org/licenses/by/2.0","2015","location","Christmas lights on Fore Street, Totnes in 2015; not the 2026 market"],
    ["bristol-hippodrome","Mike Hume","https://commons.wikimedia.org/wiki/File:Bristol_Hippodrome_Stage.jpg","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","2009","venue","The stage and auditorium at Bristol Hippodrome; not the 2026 pantomime"],
    ["noahs-ark","Elephantlady2017","https://commons.wikimedia.org/wiki/File:Elephant_at_Noah%27s_Ark_Zoo_Farm.jpg","CC BY-SA 4.0","https://creativecommons.org/licenses/by-sa/4.0","2015","venue","An elephant at Noah’s Ark Zoo Farm; not the Santa experience"],
    ["northcott","Smalljim","https://commons.wikimedia.org/wiki/File:Northcott_theatre.jpg","CC BY-SA 3.0","https://creativecommons.org/licenses/by-sa/3.0","2008","venue","Exeter Northcott Theatre exterior"],
    ["old-down","Steve Coffin","https://commons.wikimedia.org/wiki/File:Old_Down_Manor_-_geograph.org.uk_-_2508827.jpg","CC BY-SA 2.0","https://creativecommons.org/licenses/by-sa/2.0","2011","venue","Old Down Manor on the estate; not the festive light trail"],
    ['cathedral','Wigulf~commonswiki','https://commons.wikimedia.org/wiki/File:Exeter_Cathedral.jpg','CC BY 2.5','https://creativecommons.org/licenses/by/2.5','2005','venue','The west front of Exeter Cathedral'],
    ['ramm','Pymouss','https://commons.wikimedia.org/wiki/File:RAMM_-_Gerald_the_giraffe_02.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0','2015','venue','Gerald the giraffe inside RAMM'],
    ['wollaton','ChrisSampson87','https://commons.wikimedia.org/wiki/File:Wollaton_Hall_Nottingham.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0','2012','venue','Wollaton Hall in Nottingham'],
    ['phoenix','Derek Harper','https://commons.wikimedia.org/wiki/File:Exeter_Phoenix_-_geograph.org.uk_-_315723.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2007','venue','The Exeter Phoenix arts centre exterior'],
    ['justice','Roland Turner','https://commons.wikimedia.org/wiki/File:High_Pavement_and_the_National_Justice_Museum,_Nottingham_(cropped).jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2019','venue','The National Justice Museum on High Pavement, Nottingham'],
    ['quay','Dietmar Rabich','https://commons.wikimedia.org/wiki/File:Exeter_(Devon,_UK),_Quay_--_2013_--_4.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0','2013','location','Exeter Quay'],
    ['chess','Mikkel Houmøller','https://commons.wikimedia.org/wiki/File:Chess_set.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0','','activity','A wooden chess set'],
    ['powderham','Nilfanion','https://commons.wikimedia.org/wiki/File:Powderham%20Castle%20%287686%29.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0','2015','venue','Powderham Castle in Devon'],
    ['pennywell','AngusMurray1989','https://commons.wikimedia.org/wiki/File:Pennywell%20Farm%20is%20home%20to%20some%20beautiful%20Highland%20Cows.jpg','CC0','https://creativecommons.org/publicdomain/zero/1.0','2018','venue','Highland cattle at Pennywell Farm'],
    ['crealy','tormentor4555','https://commons.wikimedia.org/wiki/File:Water%20chute%20-%20panoramio.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0','2008','venue','A water ride at Crealy Theme Park'],
    ['canonteign','Elliott Brown','https://commons.wikimedia.org/wiki/File:Canonteign%20Falls%20-%20Waterfall%20near%20Exeter%20-%202000%20%285371099464%29.jpg','CC BY 2.0','https://creativecommons.org/licenses/by/2.0','2000','location','Canonteign Falls in Devon'],
    ['alaaronde','Markfromexeter','https://commons.wikimedia.org/wiki/File:A%20la%20Ronde%2002.JPG','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0','2013','venue','The sixteen-sided A la Ronde house in Exmouth'],
    ['donkey-sanctuary','Richard Gillin','https://commons.wikimedia.org/wiki/File:Donkey%20Sanctuary.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2010','venue','A donkey in a field at The Donkey Sanctuary in Sidmouth'],
    ['donkey-sanctuary-quest','JOHN K THORNE','https://commons.wikimedia.org/wiki/File:Sidmouth_Donkey_Sanctuary_(52345146915).jpg','CC0','https://creativecommons.org/publicdomain/zero/1.0','2022','venue','Two donkeys in a paddock at The Donkey Sanctuary in Sidmouth'],
    ['fingle-bridge','Partonez','https://commons.wikimedia.org/wiki/File:Fingle%20Bridge.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0','2016','location','The stone Fingle Bridge over the River Teign'],
    ['haldon-forest','Roger Cornfoot','https://commons.wikimedia.org/wiki/File:Walking%20trail%2C%20Haldon%20Forest%20Park%20-%20geograph.org.uk%20-%201429313.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2009','location','A walking trail through Haldon Forest Park'],
    ['poltimore','David Smith','https://commons.wikimedia.org/wiki/File:The%20front%20of%20Poltimore%20House%20-%20geograph.org.uk%20-%208126540.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2025','venue','The front of Poltimore House during restoration work'],
    ['bill-douglas','Ridiculopathy','https://commons.wikimedia.org/wiki/File:The%20Bill%20Douglas%20Cinema%20Museum%2C%20Exeter%2C%20UK%2002.jpg','CC0','https://creativecommons.org/publicdomain/zero/1.0','2023','venue','The entrance display at the Bill Douglas Cinema Museum'],
    ['northernhay','Derek Harper','https://commons.wikimedia.org/wiki/File:Northernhay%20Gardens%2C%20Exeter%20-%20geograph.org.uk%20-%20275904.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2006','location','Northernhay Gardens in Exeter'],
    ['darts-farm','Felix Russell-Saw','https://commons.wikimedia.org/wiki/File:Darts%20Farm%20Village%2C%20Exeter%2C%20United%20Kingdom%20%28Unsplash%29.jpg','CC0','https://creativecommons.org/publicdomain/zero/1.0','2016','venue','Hands brushing through crops at Darts Farm'],
    ['theatre-royal-front','Elliott Brown','https://commons.wikimedia.org/wiki/File:Theatre%20Royal%20-%20Talbot%20Street%20-%20South%20Sherwood%20Street%2C%20Nottingham%20%2815291943574%29.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2014','venue','The modern side of Theatre Royal Nottingham'],
    ['theatre-royal-classic','mattbuck','https://commons.wikimedia.org/wiki/File:Nottingham%20MMB%2073%20Theatre%20Royal.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0','2010','venue','The classical front of Theatre Royal Nottingham'],
    ['concert-hall-interior','Johnnyguitar01','https://commons.wikimedia.org/wiki/File:Nottingham%20Royal%20Concert%20Hall.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0','2017','venue','The auditorium inside Nottingham Royal Concert Hall'],
    ['concert-hall-exterior','mattbuck','https://commons.wikimedia.org/wiki/File:Nottingham%20MMB%2037%20Royal%20Concert%20Hall.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0','2008','venue','Nottingham Royal Concert Hall reflected in its glass exterior'],
    ['nottingham-contemporary','Aethonatic','https://commons.wikimedia.org/wiki/File:Nottingham%20Contemporary%20-%2031%20July%202026.jpg','CC0','https://creativecommons.org/publicdomain/zero/1.0','2026','venue','Nottingham Contemporary arts centre'],
    ['lakeside-waterfront','Andrewrabbott','https://commons.wikimedia.org/wiki/File:Lakeside%20Arts%20Centre.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0','2015','venue','Lakeside Arts Centre beside the water'],
    ['lakeside-day','Alan Murray-Rust','https://commons.wikimedia.org/wiki/File:Lakeside%20Arts%20Centre%20-%20geograph.org.uk%20-%207064347.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2022','venue','Lakeside Arts Centre and surrounding grounds'],
    ['lakeside-night','David Lally','https://commons.wikimedia.org/wiki/File:The%20Lakeside%20Arts%20Centre%20-%20geograph.org.uk%20-%20673112.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2008','venue','Lakeside Arts Centre illuminated at night'],
    ['nottingham-high-school','ClemRutter','https://commons.wikimedia.org/wiki/File:Nottingham%20High%20School%206503.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0','2017','venue','The garden and buildings at Nottingham High School'],
    ['we-the-curious','Ruth Sharville','https://commons.wikimedia.org/wiki/File:%22We_the_Curious%22_museum_from_Trinity_Street_steps,_Bristol_-_geograph.org.uk_-_8331936.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2026','venue','We The Curious in Bristol, viewed from Trinity Street steps'],
    ['m-shed','Christine Johnstone','https://commons.wikimedia.org/wiki/File:M_Shed_and_the_cranes,_Prince%27s_Wharf_-_geograph.org.uk_-_4485418.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2015','venue','M Shed and the harbour cranes on Princes Wharf, Bristol'],
    ['bristol-museum','Gareth James','https://commons.wikimedia.org/wiki/File:Bristol_Museum_%5E_Art_Gallery_-_geograph.org.uk_-_8138804.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2025','venue','Bristol Museum & Art Gallery'],
    ['kings-weston','Michael Murray','https://commons.wikimedia.org/wiki/File:Kings_Weston_Roman_Villa.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2006','venue','Kings Weston Roman Villa near Lawrence Weston, Bristol'],
    ['exeter-tennis','Pierre Terre','https://commons.wikimedia.org/wiki/File:Exeter%20Tennis%20Centre%2C%20University%20of%20Exeter%20-%20geograph.org.uk%20-%201004177.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2008','venue','Exeter Tennis Centre at the University of Exeter'],
    ['heavitree','David Smith','https://commons.wikimedia.org/wiki/File:Heavitree%20Pleasure%20Ground%2C%20Exeter%20-%20geograph.org.uk%20-%206477874.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2020','location','A wide green and path at Heavitree Pleasure Ground'],
    ['flowerpot-skatepark','Derek Harper','https://commons.wikimedia.org/wiki/File:Flowerpot%20Chill%20Zone%2C%20Exeter%20-%20geograph.org.uk%20-%201069980.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2008','location','The ramps at Flowerpot Skatepark in Exeter'],
    ['charmouth-beach','Robin Drayton','https://commons.wikimedia.org/wiki/File:Charmouth_Beach_(geograph_4669177).jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2015','location','Charmouth Beach on the Dorset coast'],
    ['st-lukes','Eugene Birchall','https://commons.wikimedia.org/wiki/File:Exeter%20University%20-%20St%20Luke%27s%20Campus.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2012','venue',"The cloister courtyard at the University of Exeter's St Luke's Campus"],
    ['ramm-ancient','Pymouss','https://commons.wikimedia.org/wiki/File:RAMM%20-%20Ancient%20worlds.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0','2015','venue','The Ancient Worlds gallery inside RAMM'],
    ['ramm-roman','Pymouss','https://commons.wikimedia.org/wiki/File:RAMM%20-%20Roman%20wall.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0','2015','venue','The Roman wall in the grounds of RAMM'],
    ['ramm-gallery','Derek Harper','https://commons.wikimedia.org/wiki/File:Royal%20Albert%20Memorial%20Museum%2C%20Exeter%20-%20geograph.org.uk%20-%203296752.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2013','venue','A gallery doorway inside RAMM'],
    ['phoenix-front','Stephen Richards','https://commons.wikimedia.org/wiki/File:Arts%20centre%2C%20Bradninch%20Place%2C%20Exeter%20-%20geograph.org.uk%20-%206332204.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2014','venue','The front of Exeter Phoenix arts centre'],
    ['phoenix-side','David Smith','https://commons.wikimedia.org/wiki/File:The%20west%20side%20of%20the%20Phoenix%20Centre%2C%20Exeter%20-%20geograph.org.uk%20-%205266527.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2017','venue','A side view of Exeter Phoenix arts centre'],
    ['phoenix-sculpture','Derek Harper','https://commons.wikimedia.org/wiki/File:Sculpture%20at%20Exeter%20Phoenix%20-%20geograph.org.uk%20-%20316461.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2007','venue','The metal phoenix sculpture outside Exeter Phoenix'],
    ['justice-courtroom','Fayerollinson','https://commons.wikimedia.org/wiki/File:Victorian%20Civil%20Courtroom%2C%20National%20Justice%20Museum%2C%20June%202010.jpg','CC BY-SA 3.0','https://creativecommons.org/licenses/by-sa/3.0','2010','venue','The Victorian civil courtroom inside the National Justice Museum'],
    ['justice-door','Alan Murray-Rust','https://commons.wikimedia.org/wiki/File:County%20Gaol%2C%20Shire%20Hall%2C%20Nottingham.%20-%20geograph.org.uk%20-%20349944.jpg','CC BY-SA 2.0','https://creativecommons.org/licenses/by-sa/2.0','2007','venue','The old County Gaol doorway at the National Justice Museum'],
    ['wollaton-garden','Enchufla Con Clave','https://commons.wikimedia.org/wiki/File:Circular%20Pond%20On%20The%20Upper%20Garden%20Terrace%20In%20Front%20Of%20Wollaton%20Hall%2C%20Nottingham%20%281%29.jpg','CC BY-SA 4.0','https://creativecommons.org/licenses/by-sa/4.0','2018','venue','The upper garden terrace and Wollaton Hall']
  ];
  const kindLabels={venue:'Venue',location:'Location',activity:'Activity reference'};
  const photos=Object.fromEntries(photoRows.map(([key,creator,source,photoLicence,photoLicenceUrl,date,imageKind,description,provider='Wikimedia Commons'])=>[key,{
    image:`assets/images/${key}.webp`,credit:`${creator} / ${provider}`,photoSource:source,photoLicence,photoLicenceUrl,
    imageReference:`${kindLabels[imageKind]} photograph${date?` (${date})`:''}; not a photograph of the current event. Cropped to fit, resized and converted to WebP. Source licence and credit are recorded on the Image credits page.`,
    imageKind,imageAlt:`${description}; ${imageKind==='activity'?'activity reference':imageKind} photograph${date?` from ${date}`:''}`
  }]));
  photos['monmouth-beach']={
    image:'assets/images/monmouth-beach.jpg',credit:'Dylan Moore / Geograph',
    photoSource:'https://www.geograph.org.uk/photo/1988808',photoLicence:'CC BY-SA 2.0',photoLicenceUrl:'https://creativecommons.org/licenses/by-sa/2.0/',
    imageKind:'location',imageAlt:'Monmouth Beach at low tide, looking towards Golden Cap; location photograph from July 2010',
    imageReference:'Location photograph (2010), not current tide or access conditions. Original JPEG, cropped only by the card layout. Source licence and credit are recorded on the Image credits page.'
  };
  photos['exeter-cathedral-christmas-market-2024']={
    image:'assets/images/exeter-cathedral-christmas-market-2024.webp',
    credit:'JThomas / Geograph',
    photoSource:'https://www.geograph.org.uk/photo/7927390',
    photoLicence:'CC BY-SA 2.0',
    photoLicenceUrl:'https://creativecommons.org/licenses/by-sa/2.0/',
    imageKind:'location',
    imageLabel:'Past event photo · 2024',
    imageAlt:'Stalls at Exeter Cathedral Christmas Market in 2024',
    imageReference:'Exeter Cathedral Christmas Market on 14 November 2024. Resized and converted to WebP, with cropping in the card layout.'
  };
  photos['big-sheep-father-christmas']={
    image:'assets/images/big-sheep-father-christmas.webp',
    credit:'The BIG Sheep',
    photoSource:'https://thebigsheep.co.uk/father-christmas-experience/',
    photoLicence:'',
    photoLicenceUrl:'',
    imageKind:'location',
    imageLabel:'Organiser photo',
    imageAlt:'Father Christmas and two elves at The BIG Sheep',
    imageReference:'Organiser photograph used to promote the Father Christmas Experience. Capture date unconfirmed. Resized and converted to WebP.'
  };
  photos['cotley-reindeer']={
    image:'assets/images/cotley-reindeer.webp',
    credit:'Cotley Farm Christmas',
    photoSource:'https://www.cotleychristmas.co.uk/reindeer/',
    photoLicence:'',
    photoLicenceUrl:'',
    imageKind:'location',
    imageLabel:'Organiser photo',
    imageAlt:'A close-up of one of the reindeer at Cotley Farm Christmas',
    imageReference:'Organiser photograph from the Cotley Farm Christmas reindeer page. Capture date unconfirmed. Resized and converted to WebP.'
  };
  const edenFatherChristmasGallery=[
    ['welcome','Father Christmas and two elves smiling for the camera'],
    ['elves','Three elves performing on the stage'],
    ['on-stage','Father Christmas waving beside an elf'],
    ['workshop','Father Christmas and elves at the Eden Project'],
  ].map(([key,alt])=>({src:`assets/images/eden-father-christmas-${key}.webp`,alt}));
  photos['eden-father-christmas']={
    image:edenFatherChristmasGallery[0].src,
    gallery:edenFatherChristmasGallery,
    credit:'Rob Donald / Eden Project',
    photoSource:'https://www.edenproject.com/whats-on/father-christmas-at-the-eden-project',
    photoLicence:'',
    photoLicenceUrl:'',
    imageKind:'location',
    imageLabel:'Photo: Rob Donald / Eden Project',
    imageAlt:edenFatherChristmasGallery[0].alt,
    imageReference:'Photographs from the organiser’s Father Christmas gallery, including previous seasons. Resized and converted to WebP.'
  };
  function photoKey(p){
    if(p.region==='Exeter'&&p.name==='Father Christmas 2026 – Eden Project')return 'eden-father-christmas';
    if(p.region==='Exeter'&&p.name==='A Magical Christmas Experience 2026 – The Big Sheep')return 'big-sheep-father-christmas';
    if(p.region==='Exeter'&&/^Exeter Cathedral Christmas Market(?: 2026)?$/.test(p.name))return 'exeter-cathedral-christmas-market-2024';
    if(p.name==='Chessed.me (Online Chess)')return 'chess';
    if(p.region==='Exeter'){
      if(p.name==='Trick or Treat Tram – Seaton Tramway')return 'seaton-tramway';
      if(p.name==='Cyanotype Crafting Workshop – Wembury Marine Centre')return 'wembury-beach';
      if(p.name==="Robot Workshop – Sidmouth Science Festival")return "robotics-activity";
      if(p.name==="Mermaids and Monsters Writing Workshop – Topsham (8–12)")return "topsham-matthews-hall";
      if(p.name==="Family Fun Day – Norman Lockyer Observatory")return "norman-lockyer-observatory";
      if(p.name==='Exeter Quayside Farmers’ Market')return 'quay';
      if(p.name==='Crediton Farmers’ Market')return 'crediton-market-square';
      if(p.name==='Cullompton Farmers’ Market')return 'cullompton-past-market';
      if(p.name==='Bridwell Christmas Makers Festival')return 'bridwell-house';
      if(p.name==='Discover, Decode, Preserve – Exeter Innovation Hub')return 'archive-books-reference';
      if(p.name==='Little Acorns – Coleton Fishacre')return 'autumn-leaf-reference';
      if(p.name==='Eden Project Ice Skating – Cornwall')return 'ice-skate-laces-reference';
      if(p.name==='Charmouth Beach – Fossil Hunting (Dorset day trip)')return 'charmouth-beach';
      if(p.name==='Monmouth Beach – Fossil Hunting (Dorset day trip)')return 'monmouth-beach';
      if(p.name==='Christmas Train of Lights – Dartmouth Steam Railway')return 'dartmouth-train-of-lights';
      if(p.name==='Train of Lights+Santa – Dartmouth Steam Railway')return 'dartmouth-train-santa';
      if(p.name==='THE POLAR EXPRESS™ Train Ride – South Devon Railway')return 'south-devon-polar-express';
      if(p.name==='Cotley Farm Christmas')return 'cotley-reindeer';
      if(/^Exe Valley Christmas Trees/.test(p.name))return 'thorverton';
      if(p.name==='RHS Glow – Rosemoor')return 'rosemoor';
      if(p.name==='Bay of Lights Christmas Illumination Trail – Torquay')return 'torquay-harbour';
      if(p.name==='Dartington Christmas Makers Fayre')return 'dartington';
      if(p.name==='Totnes Christmas Markets and Late Night Shopping')return 'totnes-christmas';
      if(p.name==='Tavistock Dickensian Christmas Evening')return 'tavistock';
      if(p.name==='Plymouth Christmas Market')return 'plymouth-centre';
      if(['Shrek the Musical Jr – Stage by Stage','Pinocchio – Exeter Corn Exchange'].includes(p.name))return 'corn-exchange';
      if(['A (little) Christmas Carol – Exeter Northcott','Cinderella – Barnfield Theatre'].includes(p.name))return 'barnfield-auditorium';
      if(['Sleeping Beauty – Exeter Northcott','The Space Explorers Academy – Exeter Northcott'].includes(p.name))return 'northcott';
      if(/Exeter Cathedral/.test(p.name))return 'cathedral';
      if(/Exeter Library/.test(p.name)&&!/Devon Libraries|Devon libraries/.test(p.name))return 'exeter-library';
      if(p.name==='Home Ed Drama Club: Pantomime! – Theatre Alibi'||/Theatre Alibi/.test(p.name)&&/Emmanuel Hall/.test(p.address||''))return 'theatre-alibi';
      if(['Christmas at Killerton','The Pikachu Art Adventure at Killerton'].includes(p.name))return 'killerton-house';
      if(p.name==="Teddy Bear's Christmas at Greenway")return 'greenway-house';
      if(['Write Your Own Story Christmas Trail – Arlington Court','Father Christmas Storytelling – Arlington Court'].includes(p.name))return 'arlington-court';
      if(p.name==='Heavitree Pleasure Grounds')return 'heavitree';
      if(p.name==='Exeter Junior Chess Club')return 'chess';
      if(p.name==='University of Exeter — Youth Tennis')return 'exeter-tennis';
      if(/Exeter Northcott/.test(p.name)&&/Barnfield Theatre/.test(p.address||''))return 'barnfield-auditorium';
      if(/RAMM|Royal Albert Memorial Museum/.test(p.name)){
        if(/^RAMM – Royal Albert/.test(p.name))return 'ramm';
        if(/Roman Exeter/.test(p.name))return 'ramm-roman';
        if(/Second World War|Musical Moments/.test(p.name))return 'ramm-gallery';
        if(/Art Club|The Mushroom Show/.test(p.name))return 'ramm-ancient';
        return 'ramm';
      }
      if(/Exeter Phoenix/.test(p.name)){
        if(/Truth About Trees/.test(p.name))return 'phoenix-front';
        if(/Brickfilm/.test(p.name))return 'phoenix-sculpture';
        if(/Young & Animated/.test(p.name))return 'phoenix-side';
        if(/Model a Monster/.test(p.name))return 'phoenix-sculpture';
        if(/Sketch A Skeleton/.test(p.name))return 'phoenix-front';
        return 'phoenix';
      }
      if(/Quayside Shanty|Custom House|Haven Banks/.test(p.name))return 'quay';
      if(/Powderham/.test(p.name))return 'powderham';
      if(/Pennywell/.test(p.name))return 'pennywell';
      if(/Crealy/.test(p.name))return 'crealy';
      if(/Canonteign Falls/.test(p.name))return 'canonteign';
      if(/A la Ronde/.test(p.name))return 'alaaronde';
      if(p.name==='Donkey Sanctuary Sidmouth – Curious Coastal Quest')return 'donkey-sanctuary-quest';
      if(/Donkey Sanctuary/.test(p.name))return 'donkey-sanctuary';
      if(/Fingle Bridge/.test(p.name))return 'fingle-bridge';
      if(/Haldon Forest/.test(p.name))return 'haldon-forest';
      if(/Poltimore House/.test(p.name))return 'poltimore';
      if(/Bill Douglas/.test(p.name))return 'bill-douglas';
      if(/Northernhay Gardens/.test(p.name))return 'northernhay';
      if(/Darts Farm/.test(p.name))return 'darts-farm';
      if(/Devon Science/.test(p.name))return 'heavitree';
      if(/Junior Tennis – Exeter Tennis Centre/.test(p.name))return 'exeter-tennis';
      if(/Park Life Fun Day/.test(p.name))return 'heavitree';
      if(/Exeter City Council Skate Parks/.test(p.name))return 'flowerpot-skatepark';
      if(/Premier Education – St Luke's Campus/.test(p.name))return 'st-lukes';
      if(p.name==='Tubers Academy Holiday Club – Exeter')return 'filmmaking-camera-reference';
    }
    if(p.region==='Nottingham'){
      if(p.name==='‘Spooky Circus’ Trail – Nottingham Castle')return 'nottingham-castle-west';
      if(p.name==='Spooky Circus Trail – Nottingham Castle')return 'nottingham-castle-view';
      if(p.name==='Half-term storytelling in the Parsonage')return 'clumber-parsonage';
      if(p.name==='Apple Celebrations – Clumber Park')return 'clumber-orchard';
      if(p.name==="Storyteller's Workshop – Clumber Park")return 'clumber-lake-autumn';
      if(p.name==='October Half Term at Clumber Park')return 'clumber-park-autumn';
      if(p.name==='National Ice Centre Holiday Club')return 'national-ice-centre-club';
      if(p.name==='The Mill Adventure Base – October Holiday Club')return 'mill-reservoir-club';
      if(p.name==='The Mill Adventure Base – Teens Holiday Club')return 'mill-reservoir-teens';
      if(p.name==='JAG Holiday HQ – Fairfield Spencer Academy')return 'stapleford-playing-fields';
      if(p.name==='West Bridgford Farmers’ Market')return 'west-bridgford-central-avenue';
      if(p.name==='Ruddington Village Market')return 'ruddington-green';
      if(p.name==='Beeston Food and Produce Market')return 'beeston-square';
      if(/National Justice Museum/.test(p.name)){
        if(/Historical Trial/.test(p.name))return 'justice-courtroom';
        if(/Laundry with Matron/.test(p.name))return 'justice-door';
        return 'justice';
      }
      if(/Wollaton/.test(p.name))return /Autumn Festival/.test(p.name)?'wollaton-garden':'wollaton';
      if(/Dear Zoo/.test(p.name))return 'theatre-royal-classic';
      if(/Northern Ballet/.test(p.name))return 'theatre-royal-front';
      if(/How To Train Your Dragon/.test(p.name))return 'concert-hall-interior';
      if(/Princess Proms/.test(p.name))return 'concert-hall-exterior';
      if(/Nottingham Contemporary/.test(p.name))return 'nottingham-contemporary';
      if(/Tim Burton Inspired Crafts/.test(p.name))return 'lakeside-waterfront';
      if(/Tim Burton Inspired Selfies/.test(p.name))return 'lakeside-night';
      if(/Magical Garden/.test(p.name))return 'lakeside-day';
      if(/Nottingham High School/.test(p.name))return 'nottingham-high-school';
    }
    if(p.region==='Bristol'){
      if(p.name==='Scribble and Sketch – Windmill Hill City Farm')return 'windmill-hill-city-farm';
      if(p.name==="Everyone Makes It – Easton Community Centre")return 'easton-community-centre';
      if(p.name==="Hide & Seek – Trinity Centre")return 'trinity-centre-bristol';
      if(p.name==='Pumpkin Patch – Avon Valley')return 'pumpkin-field-reference';
      if(p.name==='Spooky Week at The Red Lodge Museum')return 'red-lodge-museum';
      if(p.name==='Autumn Week at Blaise Museum')return 'blaise-castle-museum';
      if(p.name==='Wear your story – Adire family workshop')return 'bristol-museum';
      if(p.name==='School’s Out Henleaze – October Holiday Club')return 'henleaze-infant-school';
      if(p.name==='Fun Science Bristol – October Holiday Club')return 'science-flasks-reference';
      if(p.name==='Whiteladies Road Market')return 'whiteladies-road';
      if(p.name==='Tobacco Factory Sunday Market')return 'tobacco-factory';
      if(p.name==='Meet Santa – Noah’s Ark Zoo Farm')return 'noahs-ark';
      if(p.name==='Festive Illumination Light Trail – Old Down Estate')return 'old-down';
      if(p.name==='Sleeping Beauty – Bristol Hippodrome')return 'bristol-hippodrome';
      if(/Play The Bluey Way|Great Bristol Ball Run/.test(p.name))return 'we-the-curious';
      if(/Docks Heritage Weekend|Bristol Harbour Railway/.test(p.name))return 'm-shed';
      if(/Aardman/.test(p.name))return 'bristol-museum';
      if(/Kings Weston Roman Villa|Visit the Villa/.test(p.name))return 'kings-weston';
    }
    return null;
  }
  function theme(p){
    const title=p.name.toLowerCase(),text=[p.name,p.category,p.description].join(' ').toLowerCase();
    if(/halloween|pumpkin|autumn|trick or treat/.test(title))return 'autumn';
    if(/library|libraries|book quest|reading/.test(title))return 'reading';
    if(/cinema|film|theatre|music|ballet|proms|dance/.test(text)&&p.type!=='art'&&p.kind!=='club')return 'performance';
    if(/art|animation|animated|brickfilm|craft|meraki/.test(title)||p.type==='art')return 'making';
    if(/sensory|early years|wonderlings/.test(text))return 'play';
    if(/darts farm|food festival|café|cafe|gelato/.test(title)||['cafe','ice'].includes(p.type))return 'food';
    if(/wood|wild|forest|bridge|falls|outdoor|donkey|sanctuary|a la ronde|poltimore|haven banks/.test(title)||p.type==='outdoors')return 'woodland';
    if(/museum|heritage|cathedral|history/.test(text))return 'heritage';
    if(/sport|tennis|skate|gymnastics|david lloyd|premier|city community/.test(title))return 'sports';
    if(/tubers/.test(title))return 'making';
    if(/chess/.test(title))return 'play';
    return p.kind==='club'?'play':'making';
  }
  function decorate(p){
    // Explicit owner request, 29 October 2026: these two climbing cards only.
    if((p.region==='Exeter'&&p.name==='Clip ’n Climb Exeter')||(p.region==='Nottingham'&&p.name==='Clip ’n Climb Nottingham'))return {...p,
      image:'assets/images/children-climbing-illustration.webp',imageKind:'illustration',imageLabel:'Illustration',
      imageAlt:'Hand-drawn illustration of two children, seen from behind, climbing an indoor wall in harnesses',
      credit:'AI-generated for Globee',photoSource:'',photoLicence:'',photoLicenceUrl:'',
      imageReference:'Generic climbing activity illustration, not a photograph or a depiction of either Clip ’n Climb centre.'
    };
    const k=photoKey(p);
    const image=k?photos[k]:{image:null,imageKind:'none',imageAlt:'',credit:'',imageReference:'No suitable photograph with confirmed reuse permission is available. This listing is shown without an image.',photoSource:'',photoLicence:'',photoLicenceUrl:''};
    const clarification=k==='robotics-activity'?{imageLabel:'Robot reference photo',imageReference:'Educational robotics reference photographed in 2020, not a photograph of the current event. NOT a photograph of the Sidmouth event, and not a promise that this exact robot is available there. Resized, converted to WebP and cropped by the layout. CC BY-SA 4.0.'}:k==='christmas-tree-field'?{imageLabel:'Tree reference photo',imageReference:'Tree-growing reference photographed in Ellisfield, Hampshire in 2006; NOT Cotley Farm and not a photograph of the current event. Resized, converted to WebP and cropped by the layout. CC BY-SA 2.0.'}:k==='thorverton'?{imageLabel:'Thorverton village',imageReference:'Thorverton village photograph from 2007; NOT Canns Farm or Exe Valley Christmas Trees and not a photograph of the current event. Resized, converted to WebP and cropped by the layout. CC BY-SA 2.0.'}:['dartmouth-train-of-lights','dartmouth-train-santa','south-devon-polar-express'].includes(k)?{imageLabel:'Railway photo'}:{};
    const localLabel=['mill-reservoir-club','mill-reservoir-teens','wembury-beach'].includes(k)?'Nearby photo':k==='stapleford-playing-fields'?'Area photo':k==='cullompton-past-market'?'Past market photo':['science-flasks-reference','filmmaking-camera-reference','pumpkin-field-reference','archive-books-reference','autumn-leaf-reference','ice-skate-laces-reference'].includes(k)?'Activity reference':null;
    return {...p,...image,...clarification,...(localLabel?{imageLabel:localLabel}:{})};
  }
  const api={decorate,theme};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;else root.GlobeeImages=api;
})(typeof window!=='undefined'?window:globalThis);
