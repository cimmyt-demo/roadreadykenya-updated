export interface QuizSeed { prompt:string; answer:string; distractors:string[]; explanation:string; type?:'scenario'|'true-false'|'multiple-choice' }
export interface Lesson { id:string; chapter:number; title:string; objective:string; points:string[]; example:string; questions:QuizSeed[] }
export interface Chapter { id:number; title:string; short:string; icon:string; pages:string; description:string; lessons:Lesson[]; review?:string }
const q=(prompt:string,answer:string,distractors:string[],explanation:string,type:QuizSeed['type']='multiple-choice'):QuizSeed=>({prompt,answer,distractors,explanation,type})
const tf=(prompt:string,correct:boolean,explanation:string)=>q(prompt,correct?'True':'False',[correct?'False':'True'],explanation,'true-false')
function lesson(chapter:number,number:number,title:string,objective:string,points:string[],example:string,questions:QuizSeed[]):Lesson{return{id:`${chapter}-${number}`,chapter,title,objective,points,example,questions}}
export const chapters:Chapter[]=[
{ id:1,title:'NTSA examination testing',short:'Getting started',icon:'clipboard',pages:'3',description:'Understand the two parts of the examination and how theory prepares you for practical driving.',review:'The handbook contains historical theory/practical percentages and an incomplete sentence about progression. Confirm current examination format with your instructor or NTSA; practice thresholds in this app are not official.',lessons:[
lesson(1,1,'The theory examination','Identify the topics covered in the handbook’s theory examination.',[
'The handbook divides NTSA testing into theory and practical assessment.','Theory covers road signs, general knowledge questions and the Model Town Board.','Use the theory topics as a study checklist; the current official format may differ.'
],'A learner reviews traffic signs before beginning Model Town Board exercises.',[
q('Which topic belongs to theory testing in the handbook?','Road signs',['Hill start','Reverse driving','Parking manoeuvres'],'The theory topics are road signs, general knowledge and Model Town Board.'),
q('What does the Model Town Board help you study?','Road layout and traffic rules',['Engine oil levels','Vehicle insurance paperwork','Tyre pressure'],'The Model Town Board represents roads and their rules.'),
tf('The handbook identifies theory and practicals as two distinct parts of testing.',true,'Both theory and practicals are listed on page 3.')
]),
lesson(1,2,'Preparing for practicals','Recognise the practical skills listed by the handbook.',[
'The practical topics listed are forward driving, reversing, hill start and parking.','Theory knowledge supports safe practical decisions.','Rehearse manoeuvres with a qualified driving instructor; this app cannot assess physical driving.'
],'After studying a parking rule, practise the manoeuvre with your instructor.',[
q('Which is listed as a practical skill?','Hill start',['Road sign classification','General knowledge','Definition of highway code'],'Hill start is one of the four listed practical skills.'),
q('The practical list includes forward and reverse driving plus hill start and what?','Parking',['Maps','Traffic-light repair','Fuel accounting'],'Parking is another practical topic.'),
tf('This study app can replace supervised practical driving lessons.',false,'The app helps theory revision; practical skills require supervised practice.')
])]},
{ id:2,title:'Introduction to driving',short:'Driving foundations',icon:'car',pages:'4–5',description:'Learn the fundamental concepts, road documents and terminology.',lessons:[
lesson(2,1,'Driving, vehicles and drivers','Define core concepts used in the course.',[
'Driving involves moving a vehicle from one place to another safely, avoiding accidents.','A vehicle is described as an automobile power-driven machine.','A driver should have the skills and qualification to operate a vehicle safely.','An engine produces power.'
],'A trainee learns to move a vehicle under supervision without endangering road users.',[
q('Which definition best describes driving in the handbook?','Moving a vehicle safely',['Repairing a vehicle','Owning an automobile','Purchasing fuel'],'Safe movement is central to the handbook’s definition.'),
q('What produces power in a motor vehicle?','Engine',['Mirror','Seatbelt','Steering wheel'],'The handbook defines the engine as a power-generating machine.'),
tf('Safe driving requires skill and ability, not just vehicle ownership.',true,'The handbook defines a driver as qualified and skilled.')
]),
lesson(2,2,'Road rules and documents','Distinguish the Highway Code, Traffic Act and provisional licence.',[
'The Highway Code contains rules and guidance for Kenyan road users.','The Traffic Act outlines road rules and penalties for offences.','A provisional driving licence is described as a student driver’s road licence.','The handbook uses IDL for interim driving licence.'
],'A learner uses the handbook to revise terminology and asks the instructor about the current licensing process.',[
q('What does a provisional driving licence refer to?','A learner driver’s licence',['A vehicle registration number','A parking permit','A fuel receipt'],'The handbook describes it as a student driver’s licence.'),
q('Which document outlines road rules and penalties?','Traffic Act',['Vehicle repair manual','Fuel log','Parking receipt'],'Traffic Act is the term used for rules and penalties.'),
q('What does the Highway Code contain?','Rules for road users',['Only car manufacturers','Only fuel prices','Only road maps'],'The Highway Code provides guidance and rules for road users.')
])]},
{ id:3,title:'Components of a vehicle',short:'Vehicle controls',icon:'settings',pages:'5–6',description:'Become familiar with the steering wheel, pedals, gears, brakes and mirrors.',review:'The handbook oversimplifies gearbox types and gives ambiguous hand-position advice. Learn the actual vehicle controls from your instructor.',lessons:[
lesson(3,1,'Steering and pedals','Know the function of each main control.',[
'The steering wheel controls the position and direction of the vehicle.','The accelerator increases speed or motion.','The brake pedal slows or stops the vehicle.','The clutch on a manual vehicle connects and disconnects the engine from the gearbox.'
],'A learner identifies accelerator, brake and clutch before moving a manual vehicle.',[
q('Which pedal slows or stops a vehicle?','Brake',['Accelerator','Clutch','Footrest'],'The brake controls slowing and stopping.'),
q('Which pedal connects and disconnects the gearbox from the engine?','Clutch',['Accelerator','Brake','Parking brake'],'That is the clutch function on a manual vehicle.'),
q('What is the steering wheel used for?','Controlling vehicle direction',['Selecting gears','Checking behind','Increasing engine power'],'The steering wheel controls direction.')
]),
lesson(3,2,'Gears, parking brake and mirrors','Describe the remaining primary controls.',[
'The gear lever selects the vehicle’s gears.','Forward and reverse are directions of travel; actual gearbox configurations vary.','The parking brake secures a parked vehicle.','Mirrors help a driver observe vehicles behind or passing.'
],'Before changing direction or preparing to move, the learner uses the mirrors to observe surrounding traffic.',[
q('What is the gear lever used for?','Selecting gears',['Turning the headlights on','Cleaning windows','Measuring tyre pressure'],'The gear lever is the gear-selection control.'),
q('Which control secures a parked vehicle?','Parking brake',['Accelerator','Windscreen wiper','Indicator'],'The parking brake is used to keep the vehicle stationary.'),
q('What do mirrors assist a driver with?','Observing traffic behind or passing',['Measuring speed','Checking engine oil','Changing gear'],'Mirrors provide a view of traffic around and behind the vehicle.')
])]},
{id:4,title:'Model Town Board',short:'Road layouts',icon:'route',pages:'7–10',description:'Study roundabouts, parking, road markings and routes on the theory board.',review:'Board-specific lane codes and parking rules may not translate directly to real roads. The scanned handbook contains an inconsistent minor-road table. Review it with your instructor.',lessons:[
lesson(4,1,'Roundabouts and parking','Recognise the Model Town Board’s road features.',[
'The Model Town Board represents roads in towns in Kenya and East Africa.','A roundabout is a meeting point of roads; the handbook lists a traffic island and lanes.','The handbook’s roundabout rules include yielding to vehicles on the right and travelling clockwise.','Controlled or angle parking and uncontrolled or straight parking are described as two board layouts.'
],'On a board exercise, identify your lane before entering a roundabout and avoid stopping to park on it.',[
q('What does the Model Town Board represent?','A simplified road layout',['The engine cooling system','A vehicle dashboard','A tyre design'],'It models roads found in towns.'),
q('According to the board lesson, which way does traffic move around a roundabout?','Clockwise',['Anticlockwise','Both ways at once','In reverse'],'Clockwise travel is specified in the handbook.'),
q('Which is a board parking layout?','Controlled angle parking',['Roundabout centre parking','Zebra-crossing parking','Traffic-light parking'],'The handbook describes controlled/angle and uncontrolled/straight parking.')
]),
lesson(4,2,'Road markings and route planning','Identify crossings, road reserves and directional markings.',[
'Road reserves provide space for future road expansion.','Pedestrian or zebra crossings are designated places for people to cross.','Arrow markings indicate direction.','The handbook differentiates continuous and broken road markings, and board route exercises use correct routes without unnecessary parking.'
],'A model route should follow the board’s directional markings and recognise the crossing.',[
q('Why are road reserves provided?','Space for future road expansion',['To serve as crossing lines','To indicate fuel prices','To mark a stop sign'],'The handbook gives future road expansion as their purpose.'),
q('What is the purpose of a zebra crossing?','A designated pedestrian crossing',['A vehicle loading bay','A parking entrance','A railway track'],'It identifies a place for pedestrians to cross.'),
q('What do arrow markings tell a driver?','The direction of the road or route',['The price of fuel','The vehicle weight','The time of day'],'Arrow markings show direction.')
])]},
{id:5,title:'Traffic signs and road signs',short:'Signs & signals',icon:'signpost',pages:'10–12',description:'Understand priority, mandatory, prohibitory, warning and informatory signs.',review:'The chart contains additional panels and no individual informatory signs. The handbook has a mistaken word in its warning-class description; the category is warning, not compulsory.',lessons:[
lesson(5,1,'Regulatory and priority signs','Distinguish Class A signs and their subgroups.',[
'Traffic signs guide, warn and inform road users.','Class A regulatory signs include priority, mandatory and prohibitory signs.','Priority signs include Stop and Give Way.','Mandatory signs on the supplied chart are blue circles; prohibitory signs generally show red-bordered restrictions.'
],'The octagonal STOP sign is a priority sign; a blue arrow sign directs traffic.',[
q('Which class is regulatory?','Class A',['Class B','Class C','Class D'],'Class A is the regulatory class.'),
q('Which of these is a priority sign?','Give way',['Slippery road','Road works','Low-flying aircraft'],'Stop and Give Way are priority signs.'),
q('What is the typical colour of the mandatory circles in the chart?','Blue',['Yellow','Purple','Black'],'Mandatory signs in the handbook are described as blue circles.')
]),
lesson(5,2,'Warnings and information','Recognise Class B and Class C signs and their roles.',[
'Class B warning signs warn drivers of potential hazards. The chart typically shows red triangles with the apex upwards.','Class C informatory signs give directions, route confirmation or facility information.','The handbook describes directional information as rectangular or square; facility signs direct people to services.','Open the sign centre to study individual chart examples.'
],'A triangular road-works sign tells you to anticipate work on the road, not a compulsory turn.',[
q('What do Class B signs generally do?','Warn of hazards',['Show fuel levels','Issue licences','Designate exam scores'],'Class B is the warning category.'),
q('What does Class C primarily provide?','Information and directions',['Engine braking','Only priority orders','Only prohibitions'],'Class C signs are informatory.'),
tf('A road-works warning sign and a mandatory direction sign serve the same purpose.',false,'Warning signs alert; mandatory signs give instructions.')
])]},
{id:6,title:'Eco-driving',short:'Efficient driving',icon:'leaf',pages:'12–14',description:'Explore the handbook’s fuel-saving and environmental techniques.',review:'The handbook has unclear statements about high gears and overspeeding; use instructor guidance, not speed or gear shortcuts.',lessons:[
lesson(6,1,'Fuel-efficient techniques','Recognise habits that reduce unnecessary fuel consumption.',[
'Eco-driving aims to use less fuel and reduce environmental impact.','Avoid abrupt acceleration and braking when possible.','Use smooth acceleration and maintain an appropriate steady speed.','Unnecessary weight and drag can increase fuel consumption.'
],'Plan ahead so that you are less likely to brake suddenly or accelerate sharply.',[
q('What is the aim of eco-driving?','Reduce fuel use and environmental impact',['Drive as fast as possible','Use heavy loads','Increase braking frequency'],'The handbook defines eco-driving by fuel use and environmental impact.'),
q('Which approach supports eco-driving?','Gentle acceleration',['Repeated hard acceleration','Unnecessary heavy loads','Extra drag'],'Smooth acceleration is listed.'),
tf('Reducing unnecessary vehicle weight can help save fuel.',true,'The handbook links excess weight with higher consumption.')
]),
lesson(6,2,'Planning and benefits','Explain how planning and maintenance support eco-driving.',[
'Plan routes before departure and combine trips where appropriate.','Avoid heavily congested roads where an alternative is practical.','Routine vehicle service keeps the vehicle operating smoothly.','Benefits described include saving fuel and money and reducing emissions.'
],'Combine errands and plan a suitable route rather than repeating the same journey.',[
q('Which habit can reduce avoidable travel?','Combining trips',['Repeated detours','Deliberately taking longer routes','Ignoring route planning'],'The handbook lists route optimisation.'),
q('Why service the vehicle regularly?','To support smooth operation',['To increase drag','To wear brake pads faster','To add unnecessary weight'],'Maintenance helps the vehicle run smoothly.'),
q('Which is a listed benefit of eco-driving?','Reduced emissions',['Higher fuel cost','More congestion','More unnecessary wear'],'Eco-driving can reduce environmental impact.')
])]},
{id:7,title:'Driving errors',short:'Avoiding errors',icon:'alert',pages:'14–16',description:'Identify traffic violations, vehicle abuse, poor planning and discourtesy.',review:'The source lists numerical speed limits. These may depend on law, vehicle class and posted limits; verify with current official guidance. They are not graded here.',lessons:[
lesson(7,1,'Traffic violations and vehicle abuse','Identify major categories of driving errors.',[
'Driving errors are mistakes that can lead to accidents.','Traffic violations include disobeying signs and rules, such as jumping a red light.','Vehicle abuse means misuse beyond the vehicle’s limits.','The handbook lists speeding, overloading and reckless driving as examples.'
],'A driver ignores a red signal: the handbook classifies this as a traffic violation.',[
q('Jumping a red traffic light is an example of what?','Traffic violation',['Eco-driving','Vehicle maintenance','Route planning'],'It means disregarding traffic rules.','scenario'),
q('What is overloading?','Carrying more than the vehicle’s load limit',['Maintaining tyres','Driving below a limit','Using a mirror'],'Overloading exceeds the allowable load.'),
tf('Disregarding a road sign can be a driving error.',true,'Traffic violations include disregard of signs.')
]),
lesson(7,2,'Planning and courtesy','Understand how preparation and respect reduce errors.',[
'Poor planning includes failing to organise time, route, safety equipment and finances.','Discourtesy refers to a lack of respect toward other road users.','Planning ahead supports safe travel.','Courtesy and patience help avoid conflict.'
],'Prepare your route and equipment before departure; be considerate to other road users.',[
q('Which belongs in journey planning?','Route and safety equipment',['Ignoring the route','Skipping checks','Rushing without a plan'],'These are two listed planning areas.'),
q('What is discourtesy?','Lack of respect for others',['Regular servicing','Good trip preparation','Safe following distance'],'The handbook defines it in terms of respect.'),
tf('Planning your travel in advance is part of avoiding driving errors.',true,'Poor planning is one of the handbook’s categories.')
])]},
{id:8,title:'Distractions',short:'Stay focused',icon:'eye',pages:'16–17',description:'Learn to distinguish cognitive, visual, manual and auditory distractions.',lessons:[
lesson(8,1,'Mind and eyes','Identify cognitive and visual distractions.',[
'A distraction interferes with a driver’s ability to respond.','Cognitive distractions take the mind off driving; examples include stress and fatigue.','Visual distractions take the eyes off the driving task, such as looking at an incident.','Stay focused on driving.'
],'Looking away to watch a roadside incident is a visual distraction.',[
q('Stress taking your mind off the road is what type of distraction?','Cognitive',['Visual','Manual','Auditory'],'Cognitive distractions affect attention and thought.','scenario'),
q('Looking away from the road to watch an incident is what type?','Visual',['Auditory','Mechanical','Manual'],'Visual distractions take your eyes away.','scenario'),
tf('Fatigue can distract a driver cognitively.',true,'Fatigue is listed as an example.')
]),
lesson(8,2,'Hands and sound','Distinguish manual and auditory distractions.',[
'Manual distractions involve actions that interfere with driving, such as handling a device or eating.','Auditory distractions result from sound, such as loud music or outside noise.','The handbook advises avoiding distractions.'
],'Put away handheld devices and avoid loud music that distracts you from the driving task.',[
q('Handling a device while driving is an example of what?','Manual distraction',['Road reserve','Vehicle maintenance','Road marking'],'Manual distractions involve competing actions.'),
q('Loud music can cause which distraction?','Auditory',['Cognitive only','Road-surface','Direction'],'Auditory distractions come from sound.'),
tf('The handbook recommends avoiding distractions while driving.',true,'It explicitly advises drivers to avoid them.')
])]},
{id:9,title:'General highway rules',short:'Highway safety',icon:'road',pages:'18',description:'Revise trip preparation, seat belts, spacing, lane discipline and awareness.',lessons:[
lesson(9,1,'Preparing for highway travel','Recall the handbook’s basic precautions.',[
'Wear a safety belt and encourage passengers to do likewise.','Plan the trip in advance and know your route.','Check speed and fuel supply.','Be prepared for merging traffic.'
],'Before a trip, check your route and fuel and ensure everyone is wearing their seat belt.',[
q('What should you encourage passengers to do?','Fasten their seat belts',['Ignore traffic','Remove safety belts','Block mirrors'],'Fastening seat belts is the first listed highway precaution.'),
q('Which should be checked on the highway?','Speed and fuel supply',['Only the radio volume','Only the seat colour','Nothing until arrival'],'The handbook lists monitoring speed and fuel.'),
tf('Planning the route before a journey is recommended.',true,'It is listed as a highway precaution.')
]),
lesson(9,2,'Space and lane discipline','Understand the handbook’s recommended awareness habits.',[
'Do not follow vehicles too closely. Leave yourself space in case of an emergency.','Use mirrors to observe traffic behind and stay aware of blind spots.','The handbook says drive in the left lane and pass on the right, allowing enough space when passing.','Be ready for merging traffic.'
],'A driver leaves room between their vehicle and the vehicle ahead and checks mirrors before a manoeuvre.',[
q('Why leave space behind a vehicle ahead?','To allow time and room to respond',['To encourage tailgating','To block merging traffic','To avoid checking mirrors'],'Space provides room for emergencies.'),
q('Which device helps observe traffic behind?','Rear-view mirrors',['Accelerator','Fuel cap','Clutch'],'Mirrors support awareness of traffic behind.'),
tf('The handbook advises staying out of other drivers’ blind spots.',true,'Blind-spot awareness is a listed rule.')
])]},
{id:10,title:'Space caution technique',short:'Space awareness',icon:'scan',pages:'18–20',description:'Study five key principles of space management and observation.',review:'The handbook provides example time and distance figures. Adjust following distance to conditions and confirm instructor guidance rather than treating every figure as fixed.',lessons:[
lesson(10,1,'Look ahead and see the big picture','Explain high aim, broader observation and scanning.',[
'Aim high in steering: look far ahead and anticipate what is coming.','Get the big picture: see more than the immediate area in front of you.','Maintain a safe following distance.','Keep your eyes moving; glance at mirrors and avoid a fixed stare.'
],'Instead of focusing only on the bumper ahead, scan further along the road and around your vehicle.',[
q('What does aiming high in steering mean?','Look far ahead',['Stare at the bonnet','Ignore other vehicles','Focus on the pedals'],'The handbook describes looking far ahead.'),
q('What does getting the big picture include?','Awareness beyond the vehicle immediately ahead',['Looking only at one object','Closing the gap','Ignoring hazards'],'Broader observation helps anticipate danger.'),
tf('A fixed stare is recommended by the space-caution technique.',false,'The handbook advises keeping eyes moving and avoiding a fixed stare.')
]),
lesson(10,2,'Leave yourself an out','Recall the principles of escape space and visibility.',[
'Leave yourself an out: keep space around the vehicle and an available escape path.','Make sure others see you through appropriate lights and signals.','Communicate intentions so other drivers understand what you plan to do.'
],'Maintain space and communicate your intended manoeuvre rather than trapping your vehicle.',[
q('What does leaving yourself an out mean?','Keeping an escape path available',['Blocking every open space','Driving bumper to bumper','Ignoring exits'],'The handbook recommends an escape path for emergencies.'),
q('Why communicate your intentions?','So others know what you plan to do',['To confuse other drivers','To avoid observation','To replace mirrors'],'Communication helps others understand your manoeuvre.'),
tf('Visibility is one of the five key space-caution principles.',true,'Make sure others see you is a named principle.')
])]},
{id:11,title:'Communication on the road',short:'Road communication',icon:'traffic',pages:'20–23',description:'Study vehicle lights, traffic signals, hand signals and priority vehicles.',review:'The original notes contain incomplete or questionable statements on amber lights, horn patterns, emergency priority and stopping locations. Confirm specific legal requirements and police signals with an instructor; these are not graded.',lessons:[
lesson(11,1,'Mechanical and road signals','Identify ways road users communicate.',[
'Communication on roads helps avoid misunderstandings.','Vehicle lights listed include headlights, indicators, brake lights, reversing lights, hazard lights and fog lights.','The handbook lists dipping headlights when approaching oncoming traffic or following another vehicle at night.','Traffic lights control traffic at junctions: red means stop; green means proceed only when clear.'
],'Use the appropriate signal to communicate your intention while observing other road users.',[
q('Which vehicle signal indicates a planned change of direction?','Indicator',['Seatbelt','Tyre valve','Spare wheel'],'Indicators are mechanical signals for direction.'),
q('What does a red traffic signal mean?','Stop',['Proceed regardless','Accelerate','Turn off mirrors'],'Red means stop.'),
q('What condition accompanies proceeding on green?','The road must be clear',['The road must be blocked','No observation is needed','The driver must reverse'],'The supplied handbook says proceed if the road is clear.')
]),
lesson(11,2,'Hand signals and horns','Recognise communication from people and warning sounds.',[
'Hand signals are conveyed by people, including traffic officers and drivers.','A horn produces a sound to alert road users.','Priority vehicles listed include emergency services using sirens; specific obligations must follow current rules.','The handbook refers learners to the Highway Code for illustrated hand signals.'
],'For hand-signal practice, use an instructor-led demonstration alongside the source material.',[
q('What is the function of a horn in the handbook?','Alert road users',['Measure fuel','Indicate engine oil level','Stop the vehicle mechanically'],'A horn produces a warning sound.'),
q('Who may communicate through hand signals?','Traffic police officers and drivers',['Only mechanics','Only fuel attendants','Only passengers'],'Both officers and drivers are named.'),
tf('Road communication helps reduce confusion and misunderstanding.',true,'This is the purpose stated in the unit.')
])]},
{id:12,title:'Driving at night',short:'Night driving',icon:'moon',pages:'23–24',description:'Review defensive driving and reduced visibility at night.',review:'The handbook lists several fatigue workarounds. These do not replace rest; the lesson focuses on stopping safely to rest when tired.',lessons:[
lesson(12,1,'Defensive driving','Recall the three steps in defensive driving.',[
'Reduced night vision requires extra care and alertness.','See potential danger before it happens.','Know what to do when a dangerous situation arises.','Take corrective action in time.'
],'A defensive driver looks out for potential danger and plans how to respond.',[
q('What is the first defensive-driving step?','See danger before it happens',['Act without looking','Ignore potential danger','Wait for a collision'],'The source starts with anticipating danger.'),
q('What follows knowing what to do?','Take corrective action in time',['Assume others will act','Stop observing','Drive faster'],'The third step is timely corrective action.'),
tf('Defensive driving includes anticipating potential hazards.',true,'It is a central step.')
]),
lesson(12,2,'Visibility and tiredness','Identify selected safe night-driving habits from the handbook.',[
'Turn on the appropriate lights when driving at night.','Dip lights when approaching oncoming traffic.','Reduce speed for night conditions.','If fatigued, stop in a safe place and rest.'
],'If tired during a night trip, plan to stop safely rather than continue while fatigued.',[
q('What should you do when tired at night?','Stop somewhere safe to rest',['Ignore fatigue','Increase speed','Turn off all lights'],'Stopping safely to rest appears in the handbook.','scenario'),
q('What does the handbook recommend when approaching oncoming traffic at night?','Dip the lights',['Turn off all vehicle lights','Keep full beam indefinitely','Use the parking brake'],'Dipping lights avoids dazzling oncoming traffic.'),
tf('Reduced vision at night calls for extra caution.',true,'The source explicitly highlights reduced vision.')
])]},
{id:13,title:'Driving in rain and fog',short:'Poor visibility',icon:'cloud-rain',pages:'24–25',description:'Learn about smooth control, visibility and additional spacing in poor weather.',review:'The source’s statement about emergency flashes while moving is unclear. Check current guidance and use only the appropriate lights for conditions.',lessons:[
lesson(13,1,'Control on slippery roads','Describe selected techniques for driving in rain or fog.',[
'Reduce speed to suit poor visibility and road conditions.','Steer, brake and accelerate smoothly to reduce skidding risk.','Use windscreen wipers when needed.','Minimise distractions and remain alert for stopped vehicles.'
],'When the road is wet, practise smooth control rather than abrupt inputs.',[
q('Which is recommended in rain?','Smooth steering and braking',['Sharp braking whenever possible','Sudden steering','Ignoring visibility'],'Smooth vehicle control is listed.'),
q('What helps clear rain from the windscreen?','Windscreen wipers',['Gear lever','Horn','Parking brake'],'Use wipers to maintain visibility.'),
tf('The handbook recommends reducing speed in rain or fog.',true,'Lower speed is the first listed tip.')
]),
lesson(13,2,'Spacing and observation','Recognise the need for more space in poor conditions.',[
'Leave more space between your vehicle and the vehicle ahead.','Avoid unnecessary lane changes and overtaking.','Watch for pedestrians, animals and stopped vehicles.','Be aware of strong crosswinds and make sure you are visible.'
],'A wet-road journey calls for extra spacing and careful observation.',[
q('What should happen to following space in rain?','Increase it',['Reduce it','Remove it completely','Ignore it'],'The handbook advises more space between vehicles.'),
q('Which action should be avoided when unnecessary in poor weather?','Changing lanes or overtaking',['Observing pedestrians','Using wipers','Monitoring traffic'],'The source advises avoiding unnecessary changes and overtaking.'),
tf('Pedestrians and animals still require attention in poor weather.',true,'The lesson explicitly says to watch for them.')
])]},
{id:14,title:'Safety equipment',short:'Emergency readiness',icon:'shield',pages:'25–26',description:'Identify emergency equipment and its purpose.',review:'Placement distances, rescue tools, towing and fuel transport need current, situation-specific guidance. Do not treat the original list as operational instructions.',lessons:[
lesson(14,1,'Warning and first-aid equipment','Name basic equipment carried for emergencies.',[
'A reflector triangle is a portable warning sign for vehicle emergencies.','A regularly inspected fire extinguisher can assist in a fire emergency.','A first-aid kit contains items for responding to minor injuries.','A tool box and suitable spare wheel help prepare for mechanical problems.'
],'During a pre-trip inspection, confirm that the first-aid kit and warning equipment are present and usable.',[
q('What is a reflector triangle for?','Warning traffic of a breakdown or emergency',['Increasing fuel','Parking permanently','Checking engine oil'],'The handbook describes it as a portable warning sign.'),
q('Which item assists with minor injuries?','First-aid kit',['Gear lever','Tow rope','Wipers'],'A first-aid kit is listed for first aid.'),
q('Which item should be regularly inspected for fire preparedness?','Fire extinguisher',['Speedometer','Clutch','Rear-view mirror'],'The handbook emphasises regular inspection.')
]),
lesson(14,2,'Tools and preparedness','Identify equipment listed for mechanical or adverse conditions.',[
'The handbook lists a spare wheel, tow rope and jump-start cables.','Tool boxes may include a jack and spanners.','Survival supplies listed include water, food, blanket and spotlight.','Learn safe procedures and limitations from a qualified instructor or mechanic.'
],'Inspect equipment condition before a long trip and seek qualified help when unfamiliar with its safe use.',[
q('Which item is intended to assist with restarting an engine?','Jump-start cables',['Reflector triangle','Blanket','First-aid dressing'],'The handbook identifies jump-start cables for reigniting the engine.'),
q('Which item is listed as a survival supply?','Water',['Traffic signal','Road marking','Gear lever'],'Water is among the listed survival supplies.'),
tf('A spare wheel should be in good condition.',true,'The source specifically advises checking it.')
])]},
{id:15,title:'Terminologies in driving',short:'Driving vocabulary',icon:'book',pages:'27–28',description:'Revise selected definitions and road features.',review:'Coasting, freewheeling, level crossing, railway line and other definitions in the source are potentially incorrect or imprecise. They remain available in the original reference, not graded here.',lessons:[
lesson(15,1,'Vehicle movement terms','Understand tailgating, skidding and aquaplaning.',[
'Tailgating is following a vehicle too closely.','Skidding refers to a loss of normal rolling grip or control.','Aquaplaning involves loss of effective tyre contact with a wet road.','A lane is a path used by vehicles.'
],'Keeping an appropriate distance reduces tailgating.',[
q('What is tailgating?','Following another vehicle too closely',['Driving at night','Checking tyre pressure','Planning a route'],'The source defines tailgating as close following.'),
q('Which term describes loss of effective tyre contact on a wet road?','Aquaplaning',['Parking','Merging','Signposting'],'Aquaplaning is associated with a slippery or wet surface.'),
tf('A lane is a path followed by vehicles.',true,'That is the definition given.')
]),
lesson(15,2,'Road features','Identify selected road-related vocabulary.',[
'A climbing lane is an additional lane for slower-moving vehicles, especially uphill.','A road lane defines a path vehicles can follow.','Road-feature terminology helps drivers understand layout and instructions.'
],'On a hill, a climbing lane may accommodate slower-moving vehicles.',[
q('Which lane is designed for slow-moving vehicles especially on hills?','Climbing lane',['Zebra crossing','Road reserve','Parking bay'],'The handbook defines a climbing lane this way.'),
q('Which is the word for a path a vehicle follows?','Lane',['Horn','Clutch','Gearbox'],'The source identifies a lane as a vehicle path.'),
tf('A climbing lane and a pedestrian crossing have the same purpose.',false,'A climbing lane accommodates slow traffic; a crossing is for pedestrians.')
])]},
{id:16,title:'Preventive maintenance',short:'Vehicle checks',icon:'wrench',pages:'29–30',description:'Study exterior self-inspection, interior checks and documents.',lessons:[
lesson(16,1,'Exterior inspection','Recall pre-journey exterior vehicle checks.',[
'Self-inspection checks that the vehicle is in good working condition.','Inspect tyre condition, pressure, tread and wheel security.','Check wipers, windows, mirrors, seats and seat belts for usability.','Inspect cleanliness, damage, safety equipment and relevant documents.'
],'Before departure, inspect tyres and make sure mirrors and belts are functional.',[
q('Which belongs to tyre inspection?','Checking pressure and condition',['Checking radio stations','Changing route signs','Measuring fuel price'],'The handbook lists pressure, condition and wheel security.'),
q('What should be checked on mirrors and wipers?','They are present and functional',['Their paint matches the car','Their price is high','They are removed'],'Functionality is central to inspection.'),
tf('Exterior checks should occur before starting a journey.',true,'The source describes these as pre-trip preparations.')
]),
lesson(16,2,'Interior inspection and documents','Identify controls, fluids and relevant documents.',[
'Interior checks include steering, brakes and transmission.','Fluids listed are engine oil, coolant, brake fluid and washer fluid.','The source lists valid driving licence, valid inspection certificate and insurance certificate as paperwork; requirements may vary.','Seek qualified support for defects.'
],'If brakes are defective, do not rely on a theory app for repair; have the vehicle inspected.',[
q('Which fluid is included in the handbook’s inspection list?','Brake fluid',['Perfume','Cooking oil','Drinking water'],'Brake fluid is one of the four vehicle fluids listed.'),
q('Which component is an interior control check?','Steering wheel',['Road reserve','Traffic light','Roundabout island'],'Steering is listed under interior inspection.'),
tf('The handbook includes checking relevant documents in self-inspection.',true,'Paperwork is part of the checklist.')
])]},
{id:17,title:'Types of accidents',short:'Collision prevention',icon:'shield-alert',pages:'31–32',description:'Recognise collision types and prevention principles.',review:'The source includes obvious contradictions such as “roadworthy vehicle” and “don’t overtake if the road is clear.” The curated lesson excludes these errors and retains the source for manual review.',lessons:[
lesson(17,1,'Collision types','Identify the major collision types listed.',[
'An accident is described as an unexpected occurrence on the road.','Collision examples include head-on, rear-end and side-impact collisions.','The handbook also identifies intersection and highway/construction collisions.','Driving errors and adverse conditions can contribute to accidents.'
],'A vehicle striking another vehicle from behind is a rear-end collision.',[
q('A collision involving the rear of a vehicle is called what?','Rear-end collision',['Head-on collision','Parking exercise','Climbing lane'],'Rear-end is a named collision type.'),
q('Which is a listed cause of accidents?','Driving errors',['Route planning','Mirror observation','Safe maintenance'],'Driving errors are a stated cause.'),
tf('Side-impact is one of the handbook’s collision types.',true,'It is included in the list.')
]),
lesson(17,2,'Preventing collisions','Recall safe-spacing and awareness principles.',[
'Maintain distance from traffic ahead and avoid tailgating.','Communicate in advance and allow room when passing.','At intersections, observe signs and traffic rules and avoid assumptions.','Be patient and do not jump red lights.'
],'Observe a junction, communicate clearly and wait when necessary rather than assuming it is safe.',[
q('What can help prevent a rear-end collision?','Maintain following distance',['Tailgate','Ignore traffic ahead','Avoid observation'],'Spacing is listed for vehicles ahead.'),
q('What should you do at an intersection?','Observe junction rules and priority signs',['Assume everyone will stop','Ignore red lights','Always speed up'],'The handbook advises observing junction rules.'),
tf('Minimising distractions can help prevent collisions.',true,'It is part of the listed prevention advice.')
])]},
{id:18,title:'Adverse driving conditions',short:'Changing conditions',icon:'cloud',pages:'32–33',description:'Identify the six condition categories that influence driving.',lessons:[
lesson(18,1,'Driver, vehicle and road conditions','Recognise condition-related hazards.',[
'Driver condition includes physical, mental and emotional state.','Vehicle condition affects the ability to control the vehicle.','Mechanical defects should be addressed by a qualified mechanic.','Road conditions such as potholes and slippery surfaces affect steering and control.'
],'An unfavourable mechanical condition, such as faulty brakes, needs attention before driving.',[
q('Which category concerns a driver’s physical and mental state?','Driver condition',['Traffic condition','Light condition','Road condition'],'The source defines driver condition this way.'),
q('Faulty brakes relate to which condition?','Vehicle condition',['Weather condition','Traffic condition','Light condition'],'Mechanical controls are part of vehicle condition.'),
q('Potholes relate to which condition?','Road condition',['Driver condition','Light condition','Fuel condition'],'Road surface affects control.')
]),
lesson(18,2,'Traffic, light and weather','Explain how external conditions affect decisions.',[
'Dense traffic changes the risks and demands on observation.','Light conditions affect the ability to see and be seen.','Rain and storms are adverse weather conditions.','Reduce speed and adapt to unfavourable conditions.'
],'A storm or reduced visibility calls for a suitable reduction in speed and increased attention.',[
q('Which condition affects your ability to see and be seen?','Light condition',['Vehicle registration','Parking layout','Engine design'],'Light directly affects visibility.'),
q('Rain and storms are examples of what?','Weather conditions',['Manual distractions','Vehicle paperwork','Parking types'],'These are listed under weather condition.'),
tf('The handbook advises adapting speed during bad weather.',true,'The unit concludes with slowing down in bad weather.')
])]}
]
export const lessons=chapters.flatMap(c=>c.lessons)
