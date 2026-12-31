export const PLACES={home:['Your small home',-140,-140,0xa0764f],bakery:['Bakery (first job)',-100,-100,0xd98c3f],
market:['Main Bazaar',-20,-20,0xc8332b],showroom:['Vehicle showroom',60,-60,0x2f6db5],property:['Property dealer',20,60,0x7b4fa0],
garage:['Garage',-60,60,0x555555],hospital:['Hospital',100,20,0xeeeeee],school:['School',-100,100,0xe0c36a],
police:['Police station',100,100,0x1f3d7a],mosque:['Mosque',20,-100,0xf4f4e8],petrol:['Petrol station',-60,-20,0x1a8a4a],
hotel:['Shinkiari Dhaba',60,140,0xb5652f],park:['Jinnah Park',-20,100,0x3d8b40]};
// name, class, price, top speed (m/s), colour
export const CARS=[['Honda CG 125','bike',8000,24,0xc8332b],['Yamaha YBR','bike',15000,27,0x1f4fa0],['Suzuki GS 150','bike',20000,30,0x222222],
['Rickshaw','rick',25000,18,0x1a8a4a],['Suzuki Mehran','car',60000,26,0xeeeeee],['Suzuki Alto','car',90000,30,0x9aa7b0],['Suzuki Cultus','car',120000,32,0x777f88],
['Toyota Corolla','car',220000,40,0xdddddd],['Honda Civic','car',300000,44,0x111111],['Toyota Vigo','suv',450000,40,0x8a1c1c],['Toyota Fortuner','suv',600000,42,0xf5f5f5],
['City bus','bus',350000,22,0xf2a900],['Art truck','truck',300000,22,0xc8332b],['Ambulance','suv',250000,36,0xffffff],['Police van','suv',250000,38,0x1f3d7a]];
// id, name, price, income per minute, type
export const ASSETS=[['stall','Chai stall',12000,600,'biz'],['shop','General store',40000,2000,'biz'],['firm','Transport company',150000,8000,'biz'],
['house','Family house',80000,0,'home'],['villa','Hillside villa',500000,0,'home']];
// title, story, destination, requirement, reward
export const MISSIONS=[
['First job','Ammi says the bakery needs help. Go there.','bakery','any',1500],
['Warm naan','Deliver naan to the bazaar.','market','any',2000],
['Lost bag','Return a citizen’s bag to the school.','school','any',2500],
['First motorcycle','Buy a bike at the showroom, then ride home.','home','own:bike',3000],
['Express parcel','Ride to the hotel.','hotel','drive',4000],
['Rescue run','Take an injured neighbour to hospital by vehicle.','hospital','drive',5000],
['Your own business','Buy a business from the property dealer. Visit the bazaar.','market','own:biz',6000],
['Police help','Carry lost documents to the police station.','police','any',5000],
['Risky parcel','Fictional illegal job: reach the petrol station. Police will chase.','petrol','drive',15000],
['Driving test','Drive from the petrol station to the park within 40 seconds.','park','time',9000],
['A roof of our own','Buy a house, then go to the mosque to give thanks.','mosque','own:home',15000],
['The big rally','Fictional scene: Chairman Kamran (invented) asks you to drive supplies to the park.','park','drive',20000],
['The industrialist','Fictional scene: Mian Rafiq (invented) offers a contract. Meet at the dhaba.','hotel','any',40000],
['Luxury ride','Own a Civic, Vigo or Fortuner and show it at home.','home','own:lux',30000],
['Give back','Visit the school as a successful businessman.','school','own:firm',100000]];
export const CITIES={'Khyber Pakhtunkhwa':['Abbottabad','Haripur','Peshawar','Swat'],'Islamabad Capital Territory':['Islamabad'],
Punjab:['Rawalpindi','Murree','Lahore','Multan','Faisalabad'],Sindh:['Karachi'],Balochistan:['Quetta'],'Gilgit-Baltistan':['Gilgit','Skardu'],'Azad Kashmir':['Muzaffarabad']};
