export interface AhmedabadLocation {
  slug: string;
  name: string;
  pinCode: string;
  eta: string;
  zone: "West Ahmedabad" | "Central Ahmedabad" | "East Ahmedabad" | "North Ahmedabad" | "South Ahmedabad" | "SG Highway & Outer";
  hotspots: string[];
  serviceRange: string;
}

const RAW_LOCATIONS: Array<{
  name: string;
  pinCode: string;
  eta: string;
  zone: AhmedabadLocation["zone"];
  hotspots: string[];
  serviceRange: string;
}> = [
  // West Ahmedabad & SG Highway Core
  { name: "SG Highway", pinCode: "380054", eta: "20 - 30 mins", zone: "SG Highway & Outer", hotspots: ["Iskcon Cross Road", "Pakwan Circle", "Rajpath Club", "Mondeal Square"], serviceRange: "SG Highway Corridor, Bodakdev Frontage, Thaltej Cross Road" },
  { name: "Satellite", pinCode: "380015", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Jodhpur Cross Road", "Star Bazaar", "Ramdevnagar", "Shivranjani"], serviceRange: "Satellite Road, Jodhpur Village, Prernatirth Derasar Road" },
  { name: "Prahlad Nagar", pinCode: "380015", eta: "15 - 25 mins", zone: "West Ahmedabad", hotspots: ["Prahlad Nagar Garden", "Corporate Road", "Titanium City Center", "AUDA Garden"], serviceRange: "100 Feet Anand Nagar Road, Corporate Road, Venus Atlantis" },
  { name: "Bodakdev", pinCode: "380054", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Judges Bungalow", "Rajpath Rangoli Road", "The Grand Bhagwati", "Nirma Vidyavihar"], serviceRange: "Bodakdev Ward, Judges Bungalow Road, Sindhu Bhavan Junction" },
  { name: "Vastrapur", pinCode: "380015", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Vastrapur Lake", "Ahmedabad One Mall", "IIM Ahmedabad", "Mansi Circle"], serviceRange: "Vastrapur Gam, IIM Road, Drive-In Cinema Road" },
  { name: "Sindhu Bhavan Road", pinCode: "380054", eta: "20 - 30 mins", zone: "SG Highway & Outer", hotspots: ["SBR Socials", "Taj Skyline", "Armieda", "Avalon Courtyard"], serviceRange: "Full Sindhu Bhavan Road, Shilaj Circle, PRL Colony" },
  { name: "Thaltej", pinCode: "380059", eta: "20 - 35 mins", zone: "West Ahmedabad", hotspots: ["Thaltej Cross Road", "Zydus Hospital", "Acropolis Mall", "Hebatpur Road"], serviceRange: "Thaltej Gam, Zydus Road, Palladium Mall Corridor" },
  { name: "Navrangpura", pinCode: "380009", eta: "25 - 35 mins", zone: "West Ahmedabad", hotspots: ["Swastik Cross Road", "Gujarat University", "HL Commerce", "Vijay Cross Road"], serviceRange: "Navrangpura Bus Stand, Stadium Road, Mithakhali Six Roads" },
  { name: "CG Road", pinCode: "380009", eta: "25 - 35 mins", zone: "Central Ahmedabad", hotspots: ["CG Square Mall", "Municipal Market", "Panchvati Circle", "Parimal Garden"], serviceRange: "Chimanlal Girdharlal Road, Girish Cold Drinks, Lal Bungalow" },
  { name: "Bopal", pinCode: "380058", eta: "30 - 45 mins", zone: "SG Highway & Outer", hotspots: ["Bopal Cross Road", "TRP Mall", "Ambli-Bopal Road", "Sterling City"], serviceRange: "Ghuma Road, Bopal Main Road, Kabir Enclave" },
  { name: "South Bopal", pinCode: "380058", eta: "30 - 45 mins", zone: "SG Highway & Outer", hotspots: ["Gala Gymkhana", "Aarohi Crest", "Sobha Dream", "Sobo Center"], serviceRange: "South Bopal Township, Safal Parisar, Club O7 Road" },
  { name: "Ambli", pinCode: "380058", eta: "25 - 35 mins", zone: "West Ahmedabad", hotspots: ["Ambli Cross Road", "Vikram Nagar", "BRTS Ambli", "Iskcon-Ambli"], serviceRange: "Ambli-Bopal Road, Bopal Approach, Ambli Gam" },
  { name: "Shela", pinCode: "380058", eta: "35 - 50 mins", zone: "SG Highway & Outer", hotspots: ["Club O7", "Applewoods", "Sky City", "Shantipura Circle"], serviceRange: "Shela Village, Club O7 Road, Sardar Patel Ring Road West" },
  { name: "Shilaj", pinCode: "380059", eta: "30 - 40 mins", zone: "West Ahmedabad", hotspots: ["Shilaj Circle", "Rancharda Road", "Kaveri Sangam", "SBR Extension"], serviceRange: "Shilaj Gam, SP Ring Road Shilaj, Thaltej-Shilaj Road" },
  { name: "Science City", pinCode: "380060", eta: "25 - 40 mins", zone: "West Ahmedabad", hotspots: ["Gujarat Science City", "CIMS Hospital", "Shukan Mall", "Sola Bridge"], serviceRange: "Science City Road, Bhadaj Circle, Hetarth Party Plot" },
  { name: "Sola", pinCode: "380060", eta: "25 - 35 mins", zone: "West Ahmedabad", hotspots: ["Sola Civil Hospital", "High Court", "Sola Bhagwat", "Kargil Petrol Pump"], serviceRange: "Sola Road, Gujarat High Court Campus, Sola Overbridge" },
  { name: "Gota", pinCode: "382481", eta: "30 - 45 mins", zone: "North Ahmedabad", hotspots: ["Gota Cross Road", "Vandematram", "Silver Oak University", "Ognaj Circle"], serviceRange: "Gota Gam, SG Highway Gota, Jagatpur Road" },
  { name: "Jagatpur", pinCode: "382470", eta: "35 - 45 mins", zone: "North Ahmedabad", hotspots: ["Godrej Garden City", "Jagatpur Crossing", "Nirma University", "Ganesh Genesis"], serviceRange: "Jagatpur Village, Tragad-Jagatpur Road, Vaishnodevi Approach" },
  { name: "Vaishnodevi Circle", pinCode: "382421", eta: "35 - 50 mins", zone: "North Ahmedabad", hotspots: ["Vaishnodevi Temple", "Adani Shantigram", "Khoraj", "Zundal Circle"], serviceRange: "SG Highway Vaishnodevi, SP Ring Road North-West" },
  { name: "Ghatlodia", pinCode: "380061", eta: "25 - 35 mins", zone: "West Ahmedabad", hotspots: ["Prabhat Chowk", "KK Nagar", "Sattadhar Cross Road", "Chanakyapuri"], serviceRange: "Ghatlodia Gam, Bhuyangdev, Nirnay Nagar Sector 1-4" },
  { name: "Naranpura", pinCode: "380013", eta: "25 - 35 mins", zone: "West Ahmedabad", hotspots: ["Naranpura Cross Road", "Pallav Cross Road", "Ankur", "AEC Cross Road"], serviceRange: "Sardar Patel Colony, Shastrinagar, Usmanpura Border" },
  { name: "Memnagar", pinCode: "380052", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Memnagar Fire Station", "Helmet Circle", "Sushil Nagar", "Gurukul Road"], serviceRange: "Memnagar Gam, Sterling Hospital Road, Drive-In Road" },
  { name: "Gurukul", pinCode: "380052", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Gurukul Mandir", "Himalaya Mall", "Nilmani Society", "Subhash Chowk"], serviceRange: "Gurukul Road, Drive-In Road, Manav Mandir" },
  { name: "Drive-In Road", pinCode: "380052", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Drive-In Cinema", "Himalaya Mall", "Sunrise Park", "Sal Hospital"], serviceRange: "Drive-In Road Stretch, Vijay Char Rasta to Thaltej" },
  { name: "Ambawadi", pinCode: "380006", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Nehru Nagar Circle", "CN Vidyalaya", "Polytechnic", "Panjrapole"], serviceRange: "Ambawadi Circle, Azad Society, Bhudarpura" },
  { name: "Nehru Nagar", pinCode: "380015", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Nehru Nagar Cross Road", "Jhansi Ki Rani", "Manekbaug", "Shreyas Crossing"], serviceRange: "Nehru Nagar BRTS, Manekbaug Hall, Ambawadi Link" },
  { name: "Paldi", pinCode: "380007", eta: "25 - 35 mins", zone: "Central Ahmedabad", hotspots: ["Paldi Cross Road", "NID", "Sanskar Kendra", "Tagore Hall"], serviceRange: "Paldi Gam, Mahalaxmi Cross Road, Sharda Mandir" },
  { name: "Vasna", pinCode: "380007", eta: "25 - 40 mins", zone: "South Ahmedabad", hotspots: ["Vasna Barrage", "Anjali Cross Road", "Gupta Nagar", "Pravinnagar"], serviceRange: "Vasna Gam, Sarkhej Road, Jivraj Park Border" },
  { name: "Jivraj Park", pinCode: "380051", eta: "25 - 35 mins", zone: "West Ahmedabad", hotspots: ["Jivraj Cross Road", "Malav Talav", "Jodhpur Gam", "Vejalpur Road"], serviceRange: "Jivraj Park, Shyamal-Jivraj Road, Ayojan Nagar" },
  { name: "Vejalpur", pinCode: "380051", eta: "25 - 35 mins", zone: "West Ahmedabad", hotspots: ["Vejalpur Gam", "But Bhavani", "Juhapura Cross Road", "Sonal Cinema"], serviceRange: "Vejalpur Road, Bakeri City, Shrinand Nagar" },
  { name: "Makarba", pinCode: "380051", eta: "20 - 35 mins", zone: "SG Highway & Outer", hotspots: ["Makarba Crossing", "Signature 2", "Mondeal Business Park", "YMCA Club"], serviceRange: "Makarba Gam, Sarkhej-SG Highway, Corporate Hub" },
  { name: "Sarkhej", pinCode: "382210", eta: "30 - 45 mins", zone: "SG Highway & Outer", hotspots: ["Sarkhej Roza", "Ujala Circle", "Sanathal Cross Road", "Sarkhej Chowkdi"], serviceRange: "Sarkhej Gam, NH-8A Junction, Sarkhej-Bavla Road" },
  { name: "Jodhpur", pinCode: "380015", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Jodhpur Cross Road", "ISRO", "Bimanagar", "Star Bazaar"], serviceRange: "Jodhpur Gam, Ramdevnagar, Anandnagar Road" },
  { name: "Anand Nagar", pinCode: "380015", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Anand Nagar Cross Road", "100 Ft Road", "Titanium Square", "Prahlad Nagar"], serviceRange: "Anand Nagar Road, Sachin Tower, Seema Hall" },
  { name: "Shyamal", pinCode: "380015", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Shyamal Cross Road", "Iconic Shyamal", "Shivranjani", "Manekbaug"], serviceRange: "Shyamal Char Rasta, 132 Ft Ring Road, Goyal Plaza" },
  { name: "Shivranjani", pinCode: "380015", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Shivranjani Cross Road", "BRTS Hub", "Nehru Nagar", "Jodhpur"], serviceRange: "132 Feet Ring Road, Satellite-Ambawadi Junction" },
  { name: "Gulbai Tekra", pinCode: "380006", eta: "25 - 35 mins", zone: "West Ahmedabad", hotspots: ["Hollywood Basti", "ATIRA", "LD Engineering", "Panjrapole"], serviceRange: "University Area, Gulbai Tekra Road, Passport Office" },
  { name: "Usmanpura", pinCode: "380014", eta: "25 - 35 mins", zone: "Central Ahmedabad", hotspots: ["Usmanpura Garden", "Income Tax", "Fortune Landmark", "Vidyapeeth"], serviceRange: "Ashram Road Usmanpura, Riverfront West, Gujarat Vidyapith" },
  { name: "Vadaj", pinCode: "380013", eta: "25 - 35 mins", zone: "North Ahmedabad", hotspots: ["Nava Vadaj", "Juna Vadaj", "Bhavsar Hostel", "RTO Circle"], serviceRange: "Vadaj Circle, 132 Ft Ring Road North, Akhbarnagar" },
  { name: "Nava Vadaj", pinCode: "380013", eta: "25 - 40 mins", zone: "North Ahmedabad", hotspots: ["Vyas Wadi", "Kiran Park", "Bhavsar Hostel", "Akhbarnagar"], serviceRange: "Nava Vadaj Main Road, Krishnanagar, Pragatinagar" },
  { name: "Ranip", pinCode: "382480", eta: "30 - 40 mins", zone: "North Ahmedabad", hotspots: ["Ranip Bus Terminal", "GST Crossing", "Kali Gam", "Chenpur"], serviceRange: "Ranip Cross Road, New Ranip, Sabarmati-Ranip Link" },
  { name: "New Ranip", pinCode: "382480", eta: "30 - 45 mins", zone: "North Ahmedabad", hotspots: ["Nishant High School", "Chenpur Road", "Gota-Ranip Link", "Aagman"], serviceRange: "New Ranip Townships, GST Road, Kali Village" },
  { name: "Sabarmati", pinCode: "380005", eta: "30 - 45 mins", zone: "North Ahmedabad", hotspots: ["Sabarmati Ashram", "D-Cabin", "Jawahar Chowk", "Visat Circle"], serviceRange: "Sabarmati Riverfront North, Ramnagar, Power House" },
  { name: "Motera", pinCode: "380005", eta: "35 - 50 mins", zone: "North Ahmedabad", hotspots: ["Narendra Modi Stadium", "Motera Gam", "Sabarmati Metro", "Koteshwar"], serviceRange: "Motera Stadium Road, Sangath Mall, Bhat Approach" },
  { name: "Chandkheda", pinCode: "382424", eta: "35 - 50 mins", zone: "North Ahmedabad", hotspots: ["ONGC Avani Bhavan", "Tapovan Circle", "4D Square Mall", "Vishwakarma"], serviceRange: "Chandkheda BRTS, IOC Road, Zundal-Koba Link" },
  { name: "Zundal", pinCode: "382421", eta: "40 - 55 mins", zone: "North Ahmedabad", hotspots: ["Zundal Circle", "SP Ring Road", "Tragad", "Chandkheda Border"], serviceRange: "Zundal Village, Adalaj-Zundal Corridor" },
  { name: "Tragad", pinCode: "382470", eta: "35 - 50 mins", zone: "North Ahmedabad", hotspots: ["Tragad Underpass", "SP Ring Road", "Vaishnodevi", "Malabar County"], serviceRange: "Tragad Gam, Malabar County Road, Gota-Tragad" },
  { name: "Bhadaj", pinCode: "380060", eta: "30 - 45 mins", zone: "West Ahmedabad", hotspots: ["Bhadaj Circle", "Hare Krishna Mandir", "Science City", "Ognaj"], serviceRange: "Bhadaj Gam, SP Ring Road Bhadaj, Shilaj-Bhadaj" },
  { name: "Ognaj", pinCode: "380060", eta: "35 - 50 mins", zone: "North Ahmedabad", hotspots: ["Ognaj Circle", "SP Ring Road", "Gota-Ognaj", "Lapkaaman"], serviceRange: "Ognaj Village, Sola-Ognaj Road, Ring Road Junction" },
  { name: "Hebatpur", pinCode: "380059", eta: "25 - 35 mins", zone: "West Ahmedabad", hotspots: ["Hebatpur Cross Road", "Thaltej", "Zydus", "Shilaj"], serviceRange: "Hebatpur Road, Bagban Party Plot, Gulmohar Greens" },
  // Central Ahmedabad
  { name: "Ashram Road", pinCode: "380009", eta: "25 - 35 mins", zone: "Central Ahmedabad", hotspots: ["Nehru Bridge", "Vallabh Sadan", "Income Tax", "Natraj Cinema"], serviceRange: "Full Ashram Road Stretch, Sabarmati Riverfront West" },
  { name: "Ellisbridge", pinCode: "380006", eta: "25 - 35 mins", zone: "Central Ahmedabad", hotspots: ["VS Hospital", "Town Hall", "MJ Library", "Law Garden"], serviceRange: "Ellisbridge Gymkhana, Pritamnagar, Kochrab" },
  { name: "Law Garden", pinCode: "380006", eta: "20 - 30 mins", zone: "Central Ahmedabad", hotspots: ["Law Garden Night Market", "GLS University", "Panchvati", "Ellisbridge"], serviceRange: "Netaji Road, Law Garden Perimeter, Samartheshwar" },
  { name: "Mithakhali", pinCode: "380006", eta: "20 - 30 mins", zone: "Central Ahmedabad", hotspots: ["Mithakhali Six Roads", "Navrangpura", "C.G. Road", "Sardar Patel Stadium"], serviceRange: "Mithakhali Gam, Girish Cold Drinks, Stadium Road" },
  { name: "Income Tax", pinCode: "380014", eta: "25 - 35 mins", zone: "Central Ahmedabad", hotspots: ["Income Tax Circle", "Gandhi Bridge", "Dinesh Hall", "Ashram Road"], serviceRange: "Income Tax Cross Road, Usmanpura-Navrangpura Link" },
  { name: "Lal Darwaja", pinCode: "380001", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Sidi Saiyyed Mosque", "AMTS Terminus", "Bhadra Fort", "Teen Darwaja"], serviceRange: "Lal Darwaja, Bhadra, Relief Road West" },
  { name: "Bhadra", pinCode: "380001", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Bhadra Plaza", "Teen Darwaja", "Manek Chowk", "Pankore Naka"], serviceRange: "Old City Core, Azam Khan Sarai, Victoria Garden" },
  { name: "Kalupur", pinCode: "380002", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Kalupur Railway Station", "Swaminarayan Mandir", "Sarangpur", "Relief Road"], serviceRange: "Ahmedabad Junction, Revdi Bazar, Chokha Bazar" },
  { name: "Dariyapur", pinCode: "380001", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Dariyapur Gate", "Prem Darwaja", "Delhi Chakla", "Kalupur"], serviceRange: "Dariyapur Char Rasta, Rupapari, Jordan Road" },
  { name: "Shahpur", pinCode: "380001", eta: "30 - 40 mins", zone: "Central Ahmedabad", hotspots: ["Shahpur Gate", "Halim Ni Khadki", "Khanpur", "Delhi Darwaja"], serviceRange: "Shahpur Mill Compound, Shankar Bhuvan, Riverfront East" },
  { name: "Khanpur", pinCode: "380001", eta: "25 - 40 mins", zone: "Central Ahmedabad", hotspots: ["Khanpur Gate", "Rifle Club", "Cama Hotel", "Nehru Bridge East"], serviceRange: "Khanpur Main Road, JP Chowk, Mirzapur" },
  { name: "Mirzapur", pinCode: "380001", eta: "25 - 40 mins", zone: "Central Ahmedabad", hotspots: ["Mirzapur Road", "Gheekanta", "St. Xavier's", "Relief Road"], serviceRange: "Mirzapur Auto Market, Gheekanta Metro, Lal Darwaja" },
  { name: "Gheekanta", pinCode: "380001", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Gheekanta Metro", "Ratanpole", "Relief Road", "Biscuit Gali"], serviceRange: "Gheekanta Crossing, Pitalia Bamba, Bhadra" },
  { name: "Khadia", pinCode: "380001", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Khadia Cross Road", "Raipur Gate", "Astodia", "Sarangpur"], serviceRange: "Khadia Golwad, Desai Ni Pol, Panchkuva" },
  { name: "Raipur", pinCode: "380001", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Raipur Bhajiya", "Raipur Darwaja", "Astodia Chakla", "Kankaria"], serviceRange: "Raipur Chakla, Mandvi Ni Pol, Big Bazar Road" },
  { name: "Astodia", pinCode: "380001", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Astodia Darwaja", "Rani Sipri Mosque", "Victoria Garden", "Geeta Mandir"], serviceRange: "Astodia Road, Khamasa, Jamalpur Border" },
  { name: "Jamalpur", pinCode: "380001", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Jamalpur Flower Market", "Jagannath Temple", "Sardar Bridge", "Astodia"], serviceRange: "Jamalpur Cross Road, Behrampura North, Calico Dome" },
  { name: "Shahibaug", pinCode: "380004", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Sardar Patel Memorial", "Circuit House", "Rajasthan Hospital", "Subhash Bridge"], serviceRange: "Shahibaug Road, Cantonment, Camp Hanuman" },
  { name: "Dudheshwar", pinCode: "380004", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Dudheshwar Water Works", "Delhi Darwaja", "Madhupura", "Tawadipura"], serviceRange: "Dudheshwar Road, Riverfront East, Shahibaug West" },
  { name: "Madhupura", pinCode: "380004", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Madhupura Market", "Delhi Gate", "Bardolpura", "Idgah"], serviceRange: "Madhupura Grain Market, Prem Darwaja, Asarwa West" },
  // South & East Ahmedabad
  { name: "Maninagar", pinCode: "380008", eta: "35 - 50 mins", zone: "South Ahmedabad", hotspots: ["Kankaria Lake", "Maninagar Railway Station", "Rambaug", "LG Hospital"], serviceRange: "Maninagar East & West, Jawahar Chowk, Pushpkunj" },
  { name: "Kankaria", pinCode: "380002", eta: "35 - 50 mins", zone: "South Ahmedabad", hotspots: ["Kankaria Zoo", "Balvatika", "Nagina Wadi", "Football Ground"], serviceRange: "Kankaria Lakefront, Vyayamshala, Diwan Ballubhai" },
  { name: "Khokhra", pinCode: "380008", eta: "35 - 50 mins", zone: "South Ahmedabad", hotspots: ["Khokhra Circle", "Anupam Cinema", "Hatkeshwar", "Maninagar East"], serviceRange: "Khokhra-Mehmadabad Road, Radheshyam, Amraiwadi" },
  { name: "Ghodasar", pinCode: "380050", eta: "35 - 50 mins", zone: "South Ahmedabad", hotspots: ["Ghodasar Cross Road", "Cadila Bridge", "Jasodanagar", "Isanpur"], serviceRange: "Ghodasar BRTS, Avkar Hall, Punit Nagar" },
  { name: "Isanpur", pinCode: "382443", eta: "35 - 55 mins", zone: "South Ahmedabad", hotspots: ["Isanpur Cross Road", "Jaymala", "Vatva Road", "Govindwadi"], serviceRange: "Isanpur Gam, Narol-Naroda Highway, Vishalnagar" },
  { name: "Vatva", pinCode: "382440", eta: "40 - 60 mins", zone: "South Ahmedabad", hotspots: ["Vatva GIDC", "Vinzol", "Vatva Gam", "Phase 1-4"], serviceRange: "Vatva Industrial Estate, Bibi Talav, Trikampura" },
  { name: "Narol", pinCode: "382405", eta: "40 - 55 mins", zone: "South Ahmedabad", hotspots: ["Narol Circle", "Akruti Township", "Shahwadi", "Aslali Border"], serviceRange: "Narol-Sarkhej Highway, Lambha Approach, Ranipur" },
  { name: "Behrampura", pinCode: "380022", eta: "35 - 50 mins", zone: "South Ahmedabad", hotspots: ["Danilimda", "Calico Mills", "Suez Farm", "Chhipawad"], serviceRange: "Behrampura Cross Road, Jamalpur South, Gita Mandir" },
  { name: "Danilimda", pinCode: "380028", eta: "35 - 50 mins", zone: "South Ahmedabad", hotspots: ["Danilimda Cross Road", "Chandola Lake", "Shah Alam", "Bhulabhai Park"], serviceRange: "Danilimda BRTS, Narol Road, Kankaria South" },
  { name: "Shah Alam", pinCode: "380028", eta: "35 - 50 mins", zone: "South Ahmedabad", hotspots: ["Shah Alam Roza", "Chandola", "Kankaria South", "Dani Limda"], serviceRange: "Shah Alam Tol Naka, Millat Nagar, Pushpak" },
  { name: "Juhapura", pinCode: "380055", eta: "25 - 40 mins", zone: "South Ahmedabad", hotspots: ["Sankalit Nagar", "Amber Tower", "Vishala Circle", "Sarkhej Road"], serviceRange: "Juhapura Main Road, Fatehwadi, Makarba Border" },
  { name: "Vishala", pinCode: "380055", eta: "25 - 40 mins", zone: "South Ahmedabad", hotspots: ["Vishala Circle", "APMC Market", "Vasna", "Narol-Sarkhej Hwy"], serviceRange: "Vishala Hotel Area, Juhapura East, Vasna South" },
  { name: "Hatkeshwar", pinCode: "380026", eta: "35 - 50 mins", zone: "East Ahmedabad", hotspots: ["Hatkeshwar Circle", "C.T.M.", "Bhaipura", "Amraiwadi"], serviceRange: "Hatkeshwar Mahadev, Khokhra East, Rabari Colony" },
  { name: "CTM", pinCode: "380026", eta: "40 - 55 mins", zone: "East Ahmedabad", hotspots: ["CTM Cross Road", "Expressway Start", "Ramol", "Jasodanagar"], serviceRange: "CTM Char Rasta, Ahmedabad-Vadodara Expressway" },
  { name: "Amraiwadi", pinCode: "380026", eta: "35 - 50 mins", zone: "East Ahmedabad", hotspots: ["Amraiwadi Metro", "Rabari Colony", "Apparel Park", "Surelia"], serviceRange: "Amraiwadi Main Road, Nagarvel Hanuman, Rakhial South" },
  { name: "Bapunagar", pinCode: "380024", eta: "35 - 50 mins", zone: "East Ahmedabad", hotspots: ["Lalbhadur Shastri Stadium", "Diamond Market", "Shyam Shikhar", "Dinesh Chambers"], serviceRange: "Bapunagar Char Rasta, India Colony, Tolnaka" },
  { name: "Nikol", pinCode: "382350", eta: "40 - 55 mins", zone: "East Ahmedabad", hotspots: ["Nikol Gam", "Khodiyar Mandir", "Gangotri Circle", "Devashya"], serviceRange: "Nikol-Naroda Road, Raspan Cross Road, Bhakti Circle" },
  { name: "Naroda", pinCode: "382330", eta: "40 - 55 mins", zone: "East Ahmedabad", hotspots: ["Naroda Patiya", "Galaxy Cinema", "Naroda GIDC", "Nana Chiloda"], serviceRange: "Naroda Gam, Nava Naroda, Krishnanagar East" },
  { name: "Nava Naroda", pinCode: "382330", eta: "40 - 55 mins", zone: "East Ahmedabad", hotspots: ["Haridarshan Cross Road", "Kathwada Road", "Vasant Vihar", "Nikol"], serviceRange: "Nava Naroda Townships, 108 Road, Parshwanath" },
  { name: "Krishnanagar", pinCode: "382345", eta: "35 - 50 mins", zone: "East Ahmedabad", hotspots: ["Krishnanagar Cross Road", "Sardar Chowk", "Kubernagar", "Saijpur"], serviceRange: "Krishnanagar Main Road, Naroda Road, Thakkarbapanagar" },
  { name: "Kubernagar", pinCode: "382340", eta: "35 - 50 mins", zone: "North Ahmedabad", hotspots: ["Kubernagar Market", "Sardarnagar", "Airport Road", "Noblenagar"], serviceRange: "Kubernagar Ward, G-Ward, Bangla Area" },
  { name: "Sardarnagar", pinCode: "382475", eta: "35 - 50 mins", zone: "North Ahmedabad", hotspots: ["Ahmedabad Airport", "Indira Bridge", "Hansol", "Noblenagar"], serviceRange: "Sardarnagar Township, SVPI Airport Perimeter" },
  { name: "Hansol", pinCode: "382475", eta: "35 - 50 mins", zone: "North Ahmedabad", hotspots: ["SVPI Airport", "Indira Bridge", "Bhat Circle", "Kotarpur"], serviceRange: "Airport Road, Hansol Gam, Sabarmati East" },
  { name: "Meghaninagar", pinCode: "380016", eta: "30 - 45 mins", zone: "North Ahmedabad", hotspots: ["Civil Hospital", "Meghaninagar Last Stand", "Asarwa", "Chamanpura"], serviceRange: "Meghaninagar Cross Road, New Mental Corner" },
  { name: "Asarwa", pinCode: "380016", eta: "30 - 45 mins", zone: "Central Ahmedabad", hotspots: ["Civil Hospital Campus", "Asarwa Bridge", "Kalupur North", "Chamanpura"], serviceRange: "Asarwa Chakla, Jahangir Mill, Haripura" },
  { name: "Saraspur", pinCode: "380018", eta: "35 - 50 mins", zone: "East Ahmedabad", hotspots: ["Saraspur Char Rasta", "Shardaben Hospital", "Bapunagar West", "Nutan Mill"], serviceRange: "Saraspur Gam, Potalia Talav, Kalupur East" },
  { name: "Rakhial", pinCode: "380023", eta: "35 - 50 mins", zone: "East Ahmedabad", hotspots: ["Rakhial Cross Road", "Ajit Mill", "Chakudia Mahadev", "Monogram Mill"], serviceRange: "Rakhial Industrial & Residential, Bapunagar South" },
  { name: "Gomtipur", pinCode: "380021", eta: "35 - 50 mins", zone: "East Ahmedabad", hotspots: ["Gomtipur Darwaja", "Sarangpur East", "Chartoda", "Patel Mill"], serviceRange: "Gomtipur Gam, Rajpur, Saraspur South" },
  { name: "Odhav", pinCode: "382415", eta: "40 - 55 mins", zone: "East Ahmedabad", hotspots: ["Odhav Ring Road", "Grid Station", "Odhav GIDC", "Rabari Vasahat"], serviceRange: "Odhav Gam, Soni Ni Chali, Singarva Approach" },
  { name: "Vastral", pinCode: "382418", eta: "40 - 55 mins", zone: "East Ahmedabad", hotspots: ["Vastral Metro", "Nirant Cross Road", "Mahadev Nagar", "Ratanpura"], serviceRange: "Vastral Gam, Pranami Nagar, SP Ring Road East" },
  { name: "Ramol", pinCode: "382449", eta: "40 - 60 mins", zone: "East Ahmedabad", hotspots: ["Ramol Cross Road", "Janta Nagar", "Vastral South", "Hathijan"], serviceRange: "Ramol Gam, SP Ring Road Ramol, CTM East" },
  { name: "Hathijan", pinCode: "382445", eta: "45 - 60 mins", zone: "South Ahmedabad", hotspots: ["Hathijan Circle", "Lal Gebi", "SP Ring Road", "Vinzol"], serviceRange: "Hathijan Gam, Vivekanand Nagar, Mahemdabad Road" },
  { name: "Vinzol", pinCode: "382445", eta: "45 - 60 mins", zone: "South Ahmedabad", hotspots: ["Vinzol Crossing", "Vatva East", "Hathijan", "Prarthana Upvan"], serviceRange: "Vinzol Gam, Geratpur Road, Ring Road South-East" },
  { name: "Thakkarbapanagar", pinCode: "382350", eta: "35 - 50 mins", zone: "East Ahmedabad", hotspots: ["Thakkarbapanagar Approach", "NH-8", "Bapunagar East", "Hirawadi"], serviceRange: "Hirawadi Road, Vijay Park, Nikol West" },
  { name: "Hirawadi", pinCode: "382345", eta: "35 - 50 mins", zone: "East Ahmedabad", hotspots: ["Hirawadi Char Rasta", "Diamond City", "Bapunagar", "Krishnanagar"], serviceRange: "Hirawadi BRTS, Kalyan Chowk, Saijpur South" },
  { name: "Saijpur Bogha", pinCode: "382345", eta: "35 - 50 mins", zone: "North Ahmedabad", hotspots: ["Saijpur Tower", "Naroda Road", "Memco", "Kubernagar"], serviceRange: "Saijpur Gam, Patel Wadi, Chamunda Bridge" },
  { name: "Memco", pinCode: "380025", eta: "35 - 50 mins", zone: "North Ahmedabad", hotspots: ["Memco Cross Road", "Chamunda Bridge", "Arvind Mill", "Naroda Road"], serviceRange: "Memco Junction, Asarwa East, Saijpur" },
  { name: "Kathwada", pinCode: "382430", eta: "45 - 60 mins", zone: "East Ahmedabad", hotspots: ["Kathwada GIDC", "SP Ring Road", "Nikol East", "Singarva"], serviceRange: "Kathwada Gam, Kathwada Industrial Area" },
  { name: "Singarva", pinCode: "382430", eta: "45 - 60 mins", zone: "East Ahmedabad", hotspots: ["Singarva Gam", "Odhav East", "Kathwada", "Bhuvaldi"], serviceRange: "Singarva Village, SP Ring Road East" },
  // Outer & Developing Corridors (Total 120)
  { name: "Bhat", pinCode: "382428", eta: "40 - 55 mins", zone: "North Ahmedabad", hotspots: ["Apollo Hospital Bhat", "Bhat Circle", "Indira Bridge", "Koteshwar"], serviceRange: "Bhat Village, Airport-Gandhinagar Link" },
  { name: "Koba", pinCode: "382007", eta: "45 - 60 mins", zone: "North Ahmedabad", hotspots: ["Koba Circle", "PDPU Approach", "Tapovan", "Narmada Canal"], serviceRange: "Koba-Gandhinagar Highway, Raysan Border" },
  { name: "Adalaj", pinCode: "382421", eta: "40 - 55 mins", zone: "North Ahmedabad", hotspots: ["Adalaj Stepwell", "Trimandir", "SG Highway", "Sargasan Link"], serviceRange: "Adalaj Gam, Ambapur, Vaishnodevi North" },
  { name: "Shantigram", pinCode: "382421", eta: "35 - 50 mins", zone: "SG Highway & Outer", hotspots: ["Adani Shantigram", "Belvedere Golf", "The Meadows", "Water Lily"], serviceRange: "Full Adani Shantigram Township, SG Highway" },
  { name: "Sanathal", pinCode: "382210", eta: "35 - 55 mins", zone: "SG Highway & Outer", hotspots: ["Sanathal Circle", "SP Ring Road", "Sarkhej-Bavla", "Changodar Link"], serviceRange: "Sanathal Gam, Sarkhej South-West" },
  { name: "Changodar", pinCode: "382213", eta: "45 - 60 mins", zone: "SG Highway & Outer", hotspots: ["Changodar GIDC", "Moraiya", "Sarkhej-Bavla Hwy", "Tajpur"], serviceRange: "Changodar Industrial Hub, Moraiya Cross Road" },
  { name: "Sanand", pinCode: "382110", eta: "45 - 60 mins", zone: "SG Highway & Outer", hotspots: ["Sanand Cross Road", "Sanand GIDC", "Godhavi", "Chekhla"], serviceRange: "Sanand Town, Sanand-Bopal Highway" },
  { name: "Godhavi", pinCode: "382115", eta: "40 - 55 mins", zone: "SG Highway & Outer", hotspots: ["Godhavi Gam", "Kensville Golf", "Manipur", "Sanand Road"], serviceRange: "Godhavi-Manipur Corridor, South Bopal Extension" },
  { name: "Ghuma", pinCode: "380058", eta: "30 - 45 mins", zone: "SG Highway & Outer", hotspots: ["Ghuma Gam", "Bopal BRTS", "Sankalp Grace", "Shela Link"], serviceRange: "Ghuma Village, Bopal-Ghuma Main Road" },
  { name: "Telav", pinCode: "382210", eta: "35 - 50 mins", zone: "SG Highway & Outer", hotspots: ["Telav Gam", "Club O7 South", "Shela", "Sanathal North"], serviceRange: "Telav Village, Shela-Sanathal Link Road" },
  { name: "Gota Gam", pinCode: "382481", eta: "30 - 45 mins", zone: "North Ahmedabad", hotspots: ["Gota Overbridge", "Vasant Nagar", "Sayona City", "Gota Talav"], serviceRange: "Gota Old Village, Sola-Gota Service Road" },
  { name: "Chandlodia", pinCode: "382481", eta: "25 - 40 mins", zone: "North Ahmedabad", hotspots: ["Chandlodia Bridge", "Gota-Ghatlodia", "Vishwas City", "Nirnay Nagar"], serviceRange: "Chandlodia Gam, Shayona Tilak, Sola Overbridge East" },
  { name: "Nirnay Nagar", pinCode: "382481", eta: "25 - 40 mins", zone: "North Ahmedabad", hotspots: ["Sector 1-8", "Akhbarnagar", "Ghatlodia", "Vadaj"], serviceRange: "Nirnay Nagar Housing, Ranip-Ghatlodia Link" },
  { name: "Subhash Bridge", pinCode: "380027", eta: "25 - 40 mins", zone: "Central Ahmedabad", hotspots: ["RTO Office", "Gandhi Ashram", "Collector Office", "Vadaj"], serviceRange: "Subhash Bridge Circle, Sabarmati South" },
  { name: "Paldi Bhatta", pinCode: "380007", eta: "25 - 35 mins", zone: "Central Ahmedabad", hotspots: ["Bhatta", "Dharnidhar Derasar", "Anjali", "Mahalaxmi"], serviceRange: "Bhatta Paldi, Vasna North, Riverfront South-West" },
  { name: "Ambawadi Ellisbridge", pinCode: "380006", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Parimal Underpass", "CN School", "Pritamnagar", "Law Garden"], serviceRange: "Ellisbridge-Ambawadi Core, CG Road South" },
  { name: "Vastrapur Gam", pinCode: "380015", eta: "20 - 30 mins", zone: "West Ahmedabad", hotspots: ["Sarkari Vasahat", "Premchand Nagar", "Sandesh Press", "Bodakdev"], serviceRange: "Vastrapur Old Gam, Judges Bungalow South" },
  { name: "Sindhu Bhavan Extension", pinCode: "380058", eta: "25 - 35 mins", zone: "SG Highway & Outer", hotspots: ["SBR Ring Road", "Shilaj South", "Ambli North", "Bopal North"], serviceRange: "SBR Extension to SP Ring Road, Thaltej West" },
  { name: "Nana Chiloda", pinCode: "382330", eta: "45 - 60 mins", zone: "North Ahmedabad", hotspots: ["Chiloda Circle", "SP Ring Road", "Naroda North", "Dehgam Road"], serviceRange: "Nana Chiloda, Hanspura, Mota Chiloda Approach" },
  { name: "Lambha", pinCode: "382405", eta: "45 - 60 mins", zone: "South Ahmedabad", hotspots: ["Lambha Temple", "Narol South", "Aslali", "Kamod"], serviceRange: "Lambha Village, NH-8 South Ahmedabad" },
];

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export const AHMEDABAD_LOCATIONS: AhmedabadLocation[] = RAW_LOCATIONS.map(
  (loc) => ({
    ...loc,
    slug: slugify(loc.name),
  })
);
