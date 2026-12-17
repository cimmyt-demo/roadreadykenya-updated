from PIL import Image
from pathlib import Path
import json,re,subprocess
root=Path(__file__).resolve().parents[1]
source=root/'public/assets'
img=Image.open(source/'road-signs.webp').convert('RGB')
cols=[54,210,366,522,678,834,990,1146,1302,1458,1614,1770]
rows=[54,219,384,549,714,879,1044]
entries=[
['W1','W2','W3','W4','W5','W6','W7'],
['W8','W9','W10','W11','W12','W13a','W13b'],
['W14','W15','W16','W17','W18','W19','W20'],
['W21','W22','W23','W24','W25','W26','W27'],
['W28a','W28b','W29','W30','W31','W32','R1'],
['R2','M1','M2',None,None,'M3','M4'],
['M5','M7','M8',None,None,'M9','M10'],
['M11','P1','P2','P3','P4','P5','P7'],
['P8','P9','P10','P11','P12','P13','P14'],
['P15','P16','P17','P18','P19','P20','P21'],
['P22','P23','P24','P25','P26','P27a','P27b'],
['P28','P29','P30','P32','P33','P39',None]
]
data={
'W1':('Bend left','A left bend is ahead.'),'W2':('Bend right','A right bend is ahead.'),'W3':('Successive bends to the left','Several bends ahead, starting to the left.'),'W4':('Successive bends to the right','Several bends ahead, starting to the right.'),
'W5':('Steep descent ahead','The road descends steeply ahead.'),'W6':('Steep ascent ahead','The road climbs steeply ahead.'),'W7':('Road narrows ahead','The road becomes narrower ahead.'),'W8':('Road narrows from right','The road becomes narrower on the right.'),'W9':('Road narrows from left','The road becomes narrower on the left.'),
'W10':('River bank or quayside','A river bank or quayside is ahead.'),'W11':('Uneven road surface ahead','The road surface ahead is uneven.'),'W12':('Severe bump ahead','A prominent bump is ahead.'),'W13a':('Severe dip ahead','A significant dip in the road is ahead.'),'W13b':('River-bed crossing ahead','A river-bed or drift crossing is ahead.'),
'W14':('Slippery road','The road surface may be slippery.'),'W15':('Loose surface road','Loose stones or material may be present.'),'W16':('Danger of falling rocks','Falling or fallen rocks may be ahead.'),'W17':('Pedestrian crossing','Pedestrians may cross ahead.'),'W18':('Children crossing ahead','Children may cross the road ahead.'),'W19':('Cyclists','Cyclists may be present.'),'W20':('Cattle crossing ahead','Cattle may cross the road.'),'W21':('Wild animals','Wild animals may be on or near the road.'),'W22':('Road works ahead','Road works are ahead.'),'W23':('Traffic light signals ahead','Traffic signals are ahead.'),'W24':('Low-flying aircraft crossing','Low-flying aircraft may cross overhead.'),'W25':('Two-way traffic ahead','Traffic will travel in both directions.'),'W26':('Hazard ahead','An unspecified hazard is ahead.'),'W27':('Road junction ahead','A road junction is ahead.'),'W28a':('Junction ahead — stop or give way','A junction with stop or give-way control is ahead.'),'W28b':('Junction with road entering from right','A road joins from the right.'),'W29':('Junction with acceleration lane from right','An acceleration lane joins from the right.'),'W30':('Roundabout ahead','A roundabout is ahead.'),'W31':('Rail crossing with barrier','A railway crossing with a barrier is ahead.'),'W32':('Rail crossing without barrier','A railway crossing without a barrier is ahead.'),
'R1':('Stop','Come to a complete stop and proceed only when safe.'),'R2':('Give way','Yield to traffic with priority.'),
'M1':('Direction to be followed','Follow the direction shown.'),'M2':('Vehicles travel straight','Proceed straight ahead.'),'M3':('Turn right at junction','Turn right at the junction.'),'M4':('Travel straight or turn right','Proceed straight or turn right.'),'M5':('Pass to the left','Pass on the left of the obstruction.'),'M7':('Compulsory cycle track','The track is designated for cycles.'),'M8':('Compulsory pedestrian footpath','The path is designated for pedestrians.'),'M9':('Compulsory track for cattle','The track is designated for cattle.'),'M10':('Compulsory minimum speed','The sign shows a minimum speed of 30.'),'M11':('End of compulsory minimum speed','The indicated compulsory minimum speed ends.'),
'P1':('No entry','Do not enter from this direction.'),'P2':('Road closed','The road is closed to traffic.'),'P3':('No entry to vehicles with more than two wheels','Vehicles with more than two wheels may not enter.'),'P4':('Entry forbidden to motorcycles','Motorcycles may not enter.'),'P5':('Entry forbidden to bicycles','Bicycles may not enter.'),'P7':('No entry for pedestrians','Pedestrians may not enter.'),'P8':('No entry for animal-drawn vehicles','Animal-drawn vehicles may not enter.'),'P9':('No entry for hand carts','Hand carts may not enter.'),'P10':('No entry for farm vehicles','Farm vehicles may not enter.'),'P11':('No entry for heavy commercial vehicles','Heavy commercial vehicles may not enter.'),'P12':('No entry for powered vehicles','Powered vehicles may not enter.'),'P13':('No entry for powered or animal vehicles','Powered or animal vehicles may not enter.'),'P14':('Vehicle width limit','Vehicles exceeding the indicated 2 m width may not enter.'),'P15':('Vehicle height limit','Vehicles exceeding the indicated 3.5 m height may not enter.'),'P16':('Vehicle weight limit','Vehicles exceeding the indicated 5 t weight may not enter.'),'P17':('Axle weight limit','Vehicles exceeding the indicated 2 t on one axle may not enter.'),'P18':('Vehicle length limit','Vehicles exceeding the indicated 10 m length may not enter.'),'P19':('Minimum distance between vehicles','Driving with less than the indicated 70 m spacing is prohibited.'),'P20':('No left turn','Do not turn left.'),'P21':('No right turn','Do not turn right.'),'P22':('No U-turn','Do not make a U-turn.'),'P23':('Overtaking of four-wheeled vehicles prohibited','Do not overtake four-wheeled vehicles.'),'P24':('Overtaking of goods vehicles prohibited','The chart indicates an overtaking restriction involving goods vehicles.'),'P25':('Speed limit','Do not exceed the indicated speed limit of 50.'),'P26':('Sounding of horns or sirens prohibited','Sounding horns or sirens is prohibited.'),'P27a':('Stop at control post','Stop at the control post.'),'P27b':('Stop — children crossing','Stop for children crossing.'),'P28':('Priority for oncoming traffic','Give priority to oncoming traffic.'),'P29':('End of all prohibitions','The signed prohibitions end.'),'P30':('End of speed limit','The indicated speed limit restriction ends.'),'P32':('Parking prohibited','Do not park.'),'P33':('Parking or waiting prohibited','Do not park or wait.'),'P39':('Controlled parking zone','A controlled parking zone begins.'),
'A1':('Right direction panel','Additional panel indicating right.'),'A2':('Both directions panel','Additional panel indicating both directions.'),'A3':('Left direction panel','Additional panel indicating left.'),'A1b':('Right direction and distance panel','Additional panel indicating 15 m to the right.')
}
out=[]
path=root/'public/assets/traffic-signs'
def add(code,box):
    title,meaning=data[code]
    cat={'W':'Warning','R':'Priority','M':'Mandatory','P':'Prohibitory','A':'Additional panel'}[code[0]]
    im=img.crop(box)
    im.save(path/(code+'.webp'),quality=94)
    purpose={'Warning':'Warns about a potential road hazard.','Priority':'Defines which road users have priority.','Mandatory':'Specifies a required direction or use.','Prohibitory':'Communicates a restriction or its end.','Additional panel':'Adds directional or distance information to a main sign.'}[cat]
    action='Approach cautiously and be prepared for the indicated condition.' if cat=='Warning' else meaning
    if cat=='Additional panel': action='Read the panel together with its associated main sign.'
    note='The chart label is ambiguous; confirm the precise application with an instructor before relying on it on the road.' if code in ['P24','M10','P25','P29','P30','A1','A2','A3','A1b'] else ''
    out.append(dict(id=code,name=title,category=cat,meaning=meaning,purpose=purpose,action=action,note=note,image='assets/traffic-signs/'+code+'.webp',source='Supplied road signs chart · '+code))
for c,column in enumerate(entries):
    for r,code in enumerate(column):
        if code: add(code,(cols[c]+4,rows[r]+24,cols[c]+144,rows[r]+153))
for code,box in [('A1',(1796,1064,1882,1097)),('A2',(1796,1098,1882,1130)),('A3',(1796,1131,1882,1163)),('A1b',(1796,1164,1882,1194))]: add(code,box)
(root/'src/data/trafficSigns.json').write_text(json.dumps(out,indent=2))
print('Extracted',len(out),'signs')
text=subprocess.check_output(['pdftotext','-layout',str(source/'handbook.pdf'),'-'],text=True)
start=text.index('UNIT 1: NTSA')
text=text[start:]
# remove standalone printed page numbers and split at unit headings
text=re.sub(r'^\s*\d+\s*$', '',text, flags=re.M)
matches=list(re.finditer(r'UNIT\s*[:;]?\s*(\d+)\s*[:;]?\s*[^\n]*',text,re.I))
units={}
for i,m in enumerate(matches):
    num=int(m.group(1)); content=text[m.end():matches[i+1].start() if i+1<len(matches) else len(text)]
    units[num]=re.sub(r'\n{3,}','\n\n',content.strip().replace('\f','\n'))
(root/'src/data/sourceText.json').write_text(json.dumps(units,indent=2))
print('Extracted units:',list(units))
