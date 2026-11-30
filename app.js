const districts=[
["Almora","अल्मोड़ा","Kumaon","Kumaon heritage, temples and deodar forests"],
["Bageshwar","बागेश्वर","Kumaon","Sacred confluence and Kumaon shrines"],
["Champawat","चम्पावत","Kumaon","Historic Chand-era temples and hill shrines"],
["Nainital","नैनीताल","Kumaon","Lake district, hill temples and ashrams"],
["Pithoragarh","पिथौरागढ़","Kumaon","Kumaon highlands and sacred sites"],
["Udham Singh Nagar","ऊधम सिंह नगर","Kumaon","Plains district with well-known shrines"],
["Dehradun","देहरादून","Garhwal","Valley temples and cultural landmarks"],
["Haridwar","हरिद्वार","Garhwal","Ganga ghats and major pilgrimage temples"],
["Tehri Garhwal","टिहरी गढ़वाल","Garhwal","Mountain shrines and lake landscapes"],
["Uttarkashi","उत्तरकाशी","Garhwal","Bhagirathi valley and high Himalayan temples"],
["Chamoli","चमोली","Garhwal","Himalayan pilgrimage routes and ancient shrines"],
["Pauri Garhwal","पौड़ी गढ़वाल","Garhwal","Garhwal temples and Himalayan views"],
["Rudraprayag","रुद्रप्रयाग","Garhwal","Panch Kedar region and Himalayan pilgrimage"]
];
const temples=[
{d:"Chamoli",en:"Badrinath Temple",hi:"बद्रीनाथ मंदिर",loc:"Badrinath town, Chamoli, Uttarakhand",desc:"Badrinath, also called Badrinarayan, is a Char Dham pilgrimage site dedicated to Lord Vishnu. Uttarakhand Tourism places it on the Alaknanda River between the Nar and Narayana ranges, at about 3,100 metres. The temple is traditionally associated with Adi Shankaracharya in the 8th century.",hd:"बद्रीनाथ, जिसे बद्रीनारायण भी कहा जाता है, भगवान विष्णु को समर्पित चारधाम स्थलों में से एक है। उत्तराखंड पर्यटन के अनुसार यह अलकनंदा नदी के किनारे नर और नारायण पर्वतों के बीच लगभग 3,100 मीटर की ऊँचाई पर स्थित है। मंदिर की स्थापना परंपरागत रूप से 8वीं शताब्दी के आदि शंकराचार्य से जोड़ी जाती है।",nearby:["Tapt Kund – मंदिर के पास गर्म जल का कुंड","Brahma Kapal – पितृ कर्मों से जुड़ा स्थल","Mana Village – बद्रीनाथ से लगभग 4 किमी दूर","Vyas Gufa – माना क्षेत्र की प्रसिद्ध गुफा","Vasudhara Falls – माना गाँव के आगे स्थित जलप्रपात"],type:"Char Dham · Vishnu shrine",source:"Uttarakhand Tourism – Badrinath",sourceUrl:"https://www.uttarakhandtourism.gov.in/explore/badrinath",img:""},
{d:"Rudraprayag",en:"Kedarnath Temple",hi:"केदारनाथ मंदिर",loc:"Kedarnath, Rudraprayag, Uttarakhand",desc:"Kedarnath is a high-altitude Shiva shrine and one of the Panch Kedar. Uttarakhand Tourism gives its elevation as about 3,584 metres and describes the traditional approach trek from Gaurikund as approximately 19 km.",hd:"केदारनाथ ऊँचाई पर स्थित भगवान शिव का मंदिर और पंचकेदार का प्रमुख धाम है। उत्तराखंड पर्यटन के अनुसार यह लगभग 3,584 मीटर की ऊँचाई पर है। गौरीकुंड से मंदिर तक पारंपरिक पैदल मार्ग लगभग 19 किलोमीटर बताया गया है।",nearby:["Adi Shankaracharya Samadhi – मंदिर के ठीक पीछे स्थित स्मारक","Bhairav Nath Temple – मंदिर से लगभग 500 मीटर दूर","Gaurikund – केदारनाथ पैदल मार्ग का शुरुआती स्थान","Gandhi Sarovar / Chorabari Lake – हिमालयी झील","Vasuki Tal – लगभग 8 किमी दूर ऊँचाई पर स्थित झील; कठिन ट्रेक मार्ग","Ukhimath – शीतकाल में केदारनाथ की पूजा का स्थान"],type:"Panch Kedar · Shiva shrine",source:"Uttarakhand Tourism – Kedarnath",sourceUrl:"https://www.uttarakhandtourism.gov.in/destination/kedarnath",img:""},
{d:"Rudraprayag",en:"Tungnath Temple",hi:"तुंगनाथ मंदिर",loc:"Tungnath, near Chopta, Rudraprayag, Uttarakhand",desc:"Tungnath is one of the five Panch Kedar temples dedicated to Lord Shiva. Uttarakhand Tourism describes it as one of the highest Shiva temples in the world, at about 3,680 metres, reached by an approximately 4 km trek from Chopta.",hd:"तुंगनाथ भगवान शिव को समर्पित पंचकेदार के पाँच मंदिरों में से एक है। उत्तराखंड पर्यटन इसे दुनिया के सबसे ऊँचे शिव मंदिरों में से एक बताता है। इसकी ऊँचाई लगभग 3,680 मीटर है और चोपता से करीब 4 किलोमीटर का पैदल मार्ग बताया गया है।",nearby:["Chopta – तुंगनाथ पैदल मार्ग का आरंभिक स्थान"],type:"Panch Kedar · Shiva shrine",source:"Uttarakhand Tourism – Panch Kedar Circuit",sourceUrl:"https://www.uttarakhandtourism.gov.in/tourism-circuit-details/panch-kedar-circuit",img:""},
{d:"Chamoli",en:"Rudranath Temple",hi:"रुद्रनाथ मंदिर",loc:"Rudranath, Chamoli, Uttarakhand",desc:"Rudranath is a natural rock temple in the Panch Kedar circuit where Lord Shiva is worshipped as Neelkanth. The state tourism circuit describes alpine meadows, rhododendron forests and sacred water pools around the shrine. Reaching it involves a long mountain trek.",hd:"रुद्रनाथ पंचकेदार यात्रा का प्राकृतिक चट्टान में बना मंदिर है, जहाँ भगवान शिव की नीलकंठ रूप में पूजा की जाती है। राज्य पर्यटन के अनुसार इसके आसपास ऊँचे घास के मैदान, बुरांश के जंगल और पवित्र कुंड हैं। यहाँ पहुँचने के लिए लंबा पहाड़ी पैदल मार्ग तय करना पड़ता है।",nearby:["Surya Kund – मंदिर क्षेत्र का पवित्र कुंड","Chandra Kund – मंदिर क्षेत्र का पवित्र कुंड","Tara Kund – मंदिर क्षेत्र का पवित्र कुंड","Mana Kund – मंदिर क्षेत्र का पवित्र कुंड"],type:"Panch Kedar · Shiva shrine",source:"Uttarakhand Tourism – Panch Kedar Circuit",sourceUrl:"https://www.uttarakhandtourism.gov.in/tourism-circuit-details/panch-kedar-circuit",img:""},
{d:"Chamoli",en:"Kalpeshwar Temple",hi:"कल्पेश्वर मंदिर",loc:"Urgam Valley, Chamoli, Uttarakhand",desc:"Kalpeshwar is the fifth shrine of the Panch Kedar circuit. The state tourism department notes that it is the only Panch Kedar temple that remains open throughout the year and that Lord Shiva's matted hair is worshipped here.",hd:"कल्पेश्वर पंचकेदार यात्रा का पाँचवाँ मंदिर है। उत्तराखंड पर्यटन के अनुसार पंचकेदार के मंदिरों में यही ऐसा मंदिर है जो पूरे वर्ष खुला रहता है। यहाँ भगवान शिव की जटाओं की पूजा की जाती है।",nearby:["Urgam Valley – मंदिर के आसपास की घाटी और पहुँच मार्ग"],type:"Panch Kedar · Shiva shrine",source:"Uttarakhand Tourism – Panch Kedar Circuit",sourceUrl:"https://www.uttarakhandtourism.gov.in/tourism-circuit-details/panch-kedar-circuit",img:""},
{d:"Uttarkashi",en:"Gangotri Temple",hi:"गंगोत्री मंदिर",loc:"Gangotri, Uttarkashi, Uttarakhand",desc:"Gangotri is a Char Dham shrine dedicated to Goddess Ganga. The Bhagirathi flows through the town. Uttarakhand Tourism identifies Surya Kund and Gauri Kund waterfalls close to the temple and describes Gaumukh as a 19 km trek inside Gangotri National Park.",hd:"गंगोत्री माँ गंगा को समर्पित चारधाम मंदिर है। नगर से भागीरथी नदी बहती है। उत्तराखंड पर्यटन मंदिर के पास सूर्यकुंड और गौरीकुंड जलप्रपात का उल्लेख करता है। गौमुख तक पहुँचने के लिए गंगोत्री राष्ट्रीय उद्यान के भीतर लगभग 19 किलोमीटर का ट्रेक बताया गया है।",nearby:["Surya Kund – मंदिर से लगभग 500 मीटर आगे जलप्रपात","Gauri Kund – लोहे के पुल से पहुँचा जाने वाला जलप्रपात","Harsil – गंगोत्री क्षेत्र के पास पर्यटन स्थल","Gaumukh – लगभग 19 किमी का पैदल ट्रेक"],type:"Char Dham · Ganga shrine",source:"Uttarakhand Tourism – Gangotri",sourceUrl:"https://www.uttarakhandtourism.gov.in/explore/gangotri",img:""},
{d:"Uttarkashi",en:"Yamunotri Temple",hi:"यमुनोत्री मंदिर",loc:"Yamunotri, Uttarkashi, Uttarakhand",desc:"Yamunotri is a Char Dham shrine dedicated to Goddess Yamuna, situated in a narrow Himalayan gorge near the source region of the river. Uttarakhand Tourism describes the approach from Janki Chatti as a steep trek of around 3 km.",hd:"यमुनोत्री माँ यमुना को समर्पित चारधाम मंदिर है। यह नदी के उद्गम क्षेत्र के पास एक संकरी हिमालयी घाटी में स्थित है। उत्तराखंड पर्यटन के अनुसार जानकी चट्टी से मंदिर तक लगभग 3 किलोमीटर का खड़ा पैदल मार्ग है।",nearby:["Janki Chatti – मंदिर तक पैदल यात्रा का आरंभिक स्थान"],type:"Char Dham · Yamuna shrine",source:"Uttarakhand Tourism – Yamunotri",sourceUrl:"https://www.uttarakhandtourism.gov.in/explore/Yamunotri",img:""},
{d:"Almora",en:"Jageshwar Dham",hi:"जागेश्वर धाम",loc:"Jageshwar, Almora, Uttarakhand",desc:"Jageshwar is an ASI-protected group of more than 100 stone temples, mainly dedicated to Lord Shiva. Uttarakhand Tourism reports around 125 temples and about 174 sculptures in the complex, with temples largely associated with the post-Gupta and pre-medieval periods.",hd:"जागेश्वर भारतीय पुरातत्व सर्वेक्षण (ASI) द्वारा संरक्षित 100 से अधिक पत्थर के मंदिरों का समूह है, जिनमें अधिकांश भगवान शिव को समर्पित हैं। उत्तराखंड पर्यटन के अनुसार यहाँ लगभग 125 मंदिर और करीब 174 मूर्तियाँ हैं। इस परिसर के मंदिर मुख्यतः गुप्तोत्तर और मध्यकाल-पूर्व काल से जुड़े हैं।",nearby:["ASI Archaeological Museum – मंदिर परिसर के पास","Vridh Jageshwar – पहाड़ी पर स्थित प्राचीन मंदिर","Mahamrityunjaya Temple – जागेश्वर परिसर का प्रमुख मंदिर","Dandeshwar Temple Complex – 14 मंदिरों का समूह","Kasar Devi Temple – अल्मोड़ा क्षेत्र का प्रसिद्ध मंदिर"],type:"Ancient temple complex",source:"Uttarakhand Tourism – Jageshwar",sourceUrl:"https://www.uttarakhandtourism.gov.in/explore/Jageshwar",img:""},
{d:"Bageshwar",en:"Baijnath Temple",hi:"बैजनाथ मंदिर",loc:"Baijnath, Garur Valley, Bageshwar, Uttarakhand",desc:"Baijnath was an important centre of the Katyuri dynasty. Its main temple is a 12th-century shrine dedicated to Lord Shiva, located on the banks of the Gomti River. The temple complex is protected by the Archaeological Survey of India.",hd:"बैजनाथ कत्यूरि राजवंश का एक महत्वपूर्ण केंद्र था। यहाँ का मुख्य मंदिर गोमती नदी के किनारे स्थित 12वीं शताब्दी का भगवान शिव को समर्पित मंदिर है। मंदिर परिसर भारतीय पुरातत्व सर्वेक्षण (ASI) द्वारा संरक्षित है।",nearby:["Gomti River – मंदिर परिसर के किनारे","Garur Valley – मंदिर के आसपास की घाटी","Bageshwar town – सरयू और गोमती नदियों के संगम का नगर"],type:"Heritage · Shiva temple",source:"Uttarakhand Tourism – Baijnath",sourceUrl:"https://www.uttarakhandtourism.gov.in/explore/baijnath",img:""},
{d:"Champawat",en:"Baleshwar Temple",hi:"बालेश्वर मंदिर",loc:"Champawat town, Champawat, Uttarakhand",desc:"Baleshwar Temple is dedicated to Lord Shiva and was built by Chand dynasty rulers between the 10th and 12th centuries. Uttarakhand Tourism highlights its detailed stone carvings and its importance in Kumaon temple architecture.",hd:"बालेश्वर मंदिर भगवान शिव को समर्पित है। उत्तराखंड पर्यटन के अनुसार इसका निर्माण चंद वंश के शासकों ने 10वीं से 12वीं शताब्दी के बीच कराया था। मंदिर की बारीक पत्थर की नक्काशी कुमाऊँ की मंदिर स्थापत्य कला का महत्वपूर्ण उदाहरण है।",nearby:["Nagnath Temple – चंपावत का प्राचीन शिव मंदिर","Ek Hathiya Ka Naula – लगभग 5 किमी दूर पत्थर की नक्काशीदार बावड़ी","Banasur Ka Kila – चंपावत क्षेत्र का ऐतिहासिक किला","Champawat Tea Gardens – आसपास के चाय बागान"],type:"Heritage · Shiva temple",source:"Uttarakhand Tourism – Champawat",sourceUrl:"https://www.uttarakhandtourism.gov.in/destination/champawat",img:""},
{d:"Champawat",en:"Purnagiri Temple",hi:"पूर्णागिरि मंदिर",loc:"Purnagiri, near Tanakpur, Champawat, Uttarakhand",desc:"Purnagiri Temple is a Shakti pilgrimage site near Tanakpur in Champawat district. Uttarakhand Tourism describes it as being around 20 km from Tanakpur, with the final approach including a walk on steps from Thulligard. The temple is associated with the Shakti Peetha tradition.",hd:"पूर्णागिरि मंदिर चंपावत जिले में टनकपुर के पास स्थित शक्तिपीठ तीर्थ है। उत्तराखंड पर्यटन के अनुसार यह टनकपुर से लगभग 20 किलोमीटर दूर है। ठुलीगाड़ से आगे सीढ़ियों वाला पैदल मार्ग है। यह मंदिर शक्तिपीठ परंपरा से जुड़ा है।",nearby:["Tanakpur town – मंदिर यात्रा का प्रमुख आधार नगर","Thulligard – मंदिर के अंतिम पैदल मार्ग का आरंभिक स्थान"],type:"Shakti pilgrimage",source:"Uttarakhand Tourism – Shakti Trail",sourceUrl:"https://www.uttarakhandtourism.gov.in/tourism-circuit-details/shakti-trail",img:""},
{d:"Dehradun",en:"Tapkeshwar Mahadev Temple",hi:"टपकेश्वर महादेव मंदिर",loc:"Garhi Cantt, Dehradun, Uttarakhand",desc:"Tapkeshwar Mahadev is a natural cave temple dedicated to Lord Shiva. Uttarakhand Tourism describes the cave as lying in a valley between two hills, beside a stream of the Tons River, locally known as the Tamasa.",hd:"टपकेश्वर महादेव भगवान शिव को समर्पित प्राकृतिक गुफा मंदिर है। उत्तराखंड पर्यटन के अनुसार यह दो पहाड़ियों के बीच घाटी में स्थित है और इसके पास टोंस नदी की एक धारा बहती है, जिसे स्थानीय रूप से तमसा कहा जाता है।",nearby:["Gucchupani / Robber's Cave – देहरादून का प्राकृतिक गुफा स्थल","Mindrolling Monastery – बौद्ध मठ और अध्ययन केंद्र","Forest Research Institute – देहरादून का ऐतिहासिक संस्थान"],type:"Cave · Shiva temple",source:"Uttarakhand Tourism – Tapkeshwar Temple",sourceUrl:"https://www.uttarakhandtourism.gov.in/destination/the-fri-museum",img:""},
{d:"Haridwar",en:"Mansa Devi Temple",hi:"मनसा देवी मंदिर",loc:"Bilwa Parvat, Haridwar, Uttarakhand",desc:"Mansa Devi Temple stands atop Bilwa Parvat in the Shivalik range and is dedicated to Goddess Mansa Devi. Uttarakhand Tourism notes that visitors can reach it by a walking route of about 3 km or by the Mansa Devi Udankhatola ropeway.",hd:"मनसा देवी मंदिर शिवालिक पर्वतमाला के बिल्व पर्वत पर स्थित है और माँ मनसा देवी को समर्पित है। उत्तराखंड पर्यटन के अनुसार यहाँ लगभग 3 किलोमीटर के पैदल मार्ग या मनसा देवी उड़नखटोला रोपवे से पहुँचा जा सकता है।",nearby:["Chandi Devi Temple – नील पर्वत पर स्थित मंदिर","Maya Devi Temple – हरिद्वार का प्राचीन मंदिर","Har Ki Pauri – गंगा आरती के लिए प्रसिद्ध घाट"],type:"Siddhapeeth · Devi temple",source:"Uttarakhand Tourism – Haridwar",sourceUrl:"https://uttarakhandtourism.gov.in/destination/haridwar",img:""},
{d:"Haridwar",en:"Chandi Devi Temple",hi:"चंडी देवी मंदिर",loc:"Neel Parvat, Haridwar, Uttarakhand",desc:"Chandi Devi Temple is situated on Neel Parvat in Haridwar and is dedicated to Goddess Chandi. Uttarakhand Tourism identifies it as one of Haridwar's Siddhapeeth shrines.",hd:"चंडी देवी मंदिर हरिद्वार के नील पर्वत पर स्थित है और माँ चंडी को समर्पित है। उत्तराखंड पर्यटन इसे हरिद्वार के सिद्धपीठ मंदिरों में गिनता है।",nearby:["Mansa Devi Temple – बिल्व पर्वत पर स्थित मंदिर","Maya Devi Temple – हरिद्वार का प्राचीन मंदिर","Har Ki Pauri – गंगा आरती के लिए प्रसिद्ध घाट"],type:"Siddhapeeth · Devi temple",source:"Uttarakhand Tourism – Haridwar",sourceUrl:"https://uttarakhandtourism.gov.in/destination/haridwar",img:""},
{d:"Haridwar",en:"Har Ki Pauri",hi:"हर की पौड़ी",loc:"Haridwar, Uttarakhand",desc:"Har Ki Pauri is a famous sacred ghat on the Ganga in Haridwar. Uttarakhand Tourism describes the evening Ganga Aarti here as a major attraction. It is a riverfront pilgrimage site, not a temple building.",hd:"हर की पौड़ी हरिद्वार में गंगा नदी के किनारे स्थित प्रसिद्ध पवित्र घाट है। उत्तराखंड पर्यटन के अनुसार यहाँ होने वाली शाम की गंगा आरती प्रमुख आकर्षण है। यह नदी किनारे स्थित तीर्थ घाट है, मंदिर भवन नहीं।",nearby:["Mansa Devi Temple – बिल्व पर्वत","Chandi Devi Temple – नील पर्वत","Maya Devi Temple – हरिद्वार का प्राचीन मंदिर","Bharat Mata Mandir – भारत माता को समर्पित मंदिर"],type:"Sacred Ganga ghat",source:"Uttarakhand Tourism – Haridwar",sourceUrl:"https://www.uttarakhandtourism.gov.in/explore/haridwar",img:""},
{d:"Nainital",en:"Naina Devi Temple",hi:"नैना देवी मंदिर",loc:"Mallital, near Naini Lake, Nainital, Uttarakhand",desc:"Naina Devi Temple is dedicated to Goddess Naina Devi and stands near Naini Lake. Uttarakhand Tourism describes the shrine as being on Naina Hill and identifies Naini Lake as a nearby central attraction of the town.",hd:"नैना देवी मंदिर माँ नैना देवी को समर्पित है और नैनी झील के पास नैना पहाड़ी पर स्थित है। उत्तराखंड पर्यटन नैनी झील को इस क्षेत्र का प्रमुख निकटवर्ती आकर्षण बताता है।",nearby:["Naini Lake – नैनीताल की प्रसिद्ध झील","Snow View Point – हिमालयी दृश्यों का व्यू-पॉइंट","Tiffin Top – लोकप्रिय पहाड़ी दृश्य स्थल","Eco Cave Gardens – प्राकृतिक गुफाओं का उद्यान"],type:"Devi temple",source:"Uttarakhand Tourism – Nainital",sourceUrl:"https://www.uttarakhandtourism.gov.in/explore/nainital",img:""},
{d:"Tehri Garhwal",en:"Surkanda Devi Temple",hi:"सुरकंडा देवी मंदिर",loc:"Kaddukhal, near Dhanaulti, Tehri Garhwal, Uttarakhand",desc:"Surkanda Devi Temple is a hilltop shrine reached by a trek from Kaddukhal. Uttarakhand Tourism gives the distance as about 7 km from Dhanaulti and describes the final trek as around 3 km. Local tradition associates the site with the Shakti Peetha story.",hd:"सुरकंडा देवी मंदिर पहाड़ी पर स्थित मंदिर है, जहाँ कद्दूखाल से पैदल चढ़ाई करके पहुँचा जाता है। उत्तराखंड पर्यटन के अनुसार यह धनौल्टी से लगभग 7 किलोमीटर दूर है और अंतिम पैदल मार्ग करीब 3 किलोमीटर का है। स्थानीय मान्यता इसे शक्तिपीठ की कथा से जोड़ती है।",nearby:["Dhanaulti Eco Park – देवदार और बांज के जंगलों में बने पार्क","Kanatal – पहाड़ी पर्यटन स्थल","Kaddukhal – मंदिर ट्रेक का शुरुआती गाँव"],type:"Shakti shrine",source:"Uttarakhand Tourism – Dhanaulti",sourceUrl:"https://www.uttarakhandtourism.gov.in/destination/dhanaulti",img:""},
{d:"Pauri Garhwal",en:"Neelkanth Mahadev Temple",hi:"नीलकंठ महादेव मंदिर",loc:"Neelkanth, Yamkeshwar, Pauri Garhwal, Uttarakhand",desc:"Neelkanth Mahadev is a Shiva temple in Pauri Garhwal. The district administration describes it as being about 32 km from Rishikesh via the barrage route or 22 km via Ram Jhula, at an elevation of about 926 metres. The official district account associates the place with the Samudra Manthan legend.",hd:"नीलकंठ महादेव पौड़ी गढ़वाल में स्थित भगवान शिव का मंदिर है। जिला प्रशासन के अनुसार यह ऋषिकेश से बैराज मार्ग द्वारा लगभग 32 किमी और राम झूला मार्ग से लगभग 22 किमी दूर है। इसकी ऊँचाई लगभग 926 मीटर बताई गई है। जिला प्रशासन इस स्थान को समुद्र मंथन की पौराणिक कथा से जोड़ता है।",nearby:["Rishikesh – मंदिर तक पहुँचने का प्रमुख शहर","Swargashram – जिला प्रशासन के अनुसार मंदिर से लगभग 22 किमी दूर","Madhumati और Pankaja नदियों का संगम – मंदिर क्षेत्र में"],type:"Shiva pilgrimage",source:"Pauri Garhwal District Administration",sourceUrl:"https://pauri.nic.in/tourist-place/neelkanth-mahadev-temple/",img:""},
{d:"Pithoragarh",en:"Haat Kalika Temple",hi:"हाट कालिका मंदिर",loc:"Gangolihat, Pithoragarh, Uttarakhand",desc:"Haat Kalika Temple is dedicated to Goddess Mahakali and is located in Gangolihat, Pithoragarh district. Uttarakhand Tourism describes it as a revered shrine surrounded by deodar trees and records the local tradition associating its establishment with Adi Shankaracharya.",hd:"हाट कालिका मंदिर पिथौरागढ़ जिले के गंगोलीहाट में स्थित माँ महाकाली को समर्पित मंदिर है। उत्तराखंड पर्यटन इसे देवदार के पेड़ों से घिरा श्रद्धेय मंदिर बताता है और इसकी स्थापना को आदि शंकराचार्य से जोड़ने वाली स्थानीय मान्यता का उल्लेख करता है।",nearby:["Patal Bhuvaneshwar – उत्तराखंड पर्यटन के अनुसार लगभग 13 किमी दूर","Berinag – उत्तराखंड पर्यटन के अनुसार लगभग 23 किमी दूर"],type:"Shakti shrine",source:"Uttarakhand Tourism – Shakti Trail",sourceUrl:"https://www.uttarakhandtourism.gov.in/tourism-circuit-details/shakti-trail",img:""},
{d:"Udham Singh Nagar",en:"Atariya Temple",hi:"अटरिया मंदिर",loc:"Near Rudrapur, Udham Singh Nagar, Uttarakhand",desc:"Atariya Temple is a revered shrine near Rudrapur dedicated to Goddess Atariya. Uttarakhand Tourism describes it as one of the old shrines of the district and notes that a fair is held during Navratri.",hd:"अटरिया मंदिर ऊधम सिंह नगर जिले में रुद्रपुर के पास स्थित माँ अटरिया को समर्पित श्रद्धेय मंदिर है। उत्तराखंड पर्यटन इसे जिले के पुराने मंदिरों में गिनता है और नवरात्रि के दौरान यहाँ मेले का उल्लेख करता है।",nearby:["Lake Paradise, Rudrapur – झील और मनोरंजन स्थल","Rudrapur town – मंदिर के पास का प्रमुख नगर"],type:"Devi temple",source:"Uttarakhand Tourism – Udham Singh Nagar",sourceUrl:"https://www.uttarakhandtourism.gov.in/destination/udham-singh-nagar",img:""},
{d:"Udham Singh Nagar",en:"Chaiti Devi Temple",hi:"चैती देवी मंदिर",loc:"Kashipur, Udham Singh Nagar, Uttarakhand",desc:"Chaiti Devi Temple is a revered Shakti shrine near Kashipur. Uttarakhand Tourism places it about 2.5 km from Kashipur and notes the annual Navratri fair.",hd:"चैती देवी मंदिर काशीपुर के पास स्थित श्रद्धेय शक्तिपीठ है। उत्तराखंड पर्यटन के अनुसार यह काशीपुर से लगभग 2.5 किलोमीटर दूर है और यहाँ नवरात्रि के अवसर पर मेला लगता है।",nearby:["Giri Tal – काशीपुर का लोकप्रिय तालाब","Kashipur town – मंदिर से लगभग 2.5 किमी दूर"],type:"Shakti shrine",source:"Uttarakhand Tourism – Udham Singh Nagar",sourceUrl:"https://www.uttarakhandtourism.gov.in/destination/udham-singh-nagar",img:""},
{d:"Udham Singh Nagar",en:"Gurdwara Sri Nanak Matta Sahib",hi:"गुरुद्वारा श्री नानकमत्ता साहिब",loc:"Nanakmatta, Udham Singh Nagar, Uttarakhand",desc:"Gurdwara Sri Nanak Matta Sahib is a revered Sikh shrine in Nanakmatta town. Uttarakhand Tourism associates the site with the first Sikh Guru, Guru Nanak Dev Ji, and records the local tradition of his visit in 1515. This is a gurdwara, not a Hindu temple.",hd:"गुरुद्वारा श्री नानकमत्ता साहिब नानकमत्ता नगर में स्थित श्रद्धेय सिख तीर्थ है। उत्तराखंड पर्यटन इसे प्रथम सिख गुरु, गुरु नानक देव जी से जोड़ता है और स्थानीय परंपरा के अनुसार उनकी 1515 की यात्रा का उल्लेख करता है। यह गुरुद्वारा है, हिंदू मंदिर नहीं।",nearby:["Baoli Sahib – गुरुद्वारे से लगभग 2 किमी दूर","Nanak Sagar – बाँध से बनी झील और पक्षी-दर्शन स्थल"],type:"Sikh shrine · Gurdwara",source:"Uttarakhand Tourism – Nanakmatta",sourceUrl:"https://www.uttarakhandtourism.gov.in/destination/nanakmatta",img:""}
];
// Har Ki Pauri is a sacred Ganga ghat, not a temple; keep it out of the five-temple count.
for (let i=temples.length-1;i>=0;i--) if (temples[i].d==="Haridwar" && temples[i].en==="Har Ki Pauri") temples.splice(i,1);

// Five core directory entries per district. Existing source-rich entries are retained;
// missing entries use careful neutral descriptions instead of invented history.
const fivePerDistrict={
"Almora":["Jageshwar Dham","Katarmal Sun Temple","Nanda Devi Temple","Chitai Golu Devta Temple","Kasar Devi Temple"],
"Bageshwar":["Bagnath Temple","Baijnath Temple","Gauri Udiyar Cave Temple","Chandika Temple","Kot Bhramari Temple"],
"Champawat":["Baleshwar Temple","Purnagiri Temple","Nagnath Temple","Kranteshwar Mahadev Temple","Varahi Devi Temple, Devidhura"],
"Nainital":["Naina Devi Temple","Ghorakhal Golu Devta Temple","Hanuman Garhi Temple","Mukteshwar Mahadev Temple","Kainchi Dham Hanuman Temple"],
"Pithoragarh":["Haat Kalika Temple","Kapileshwar Mahadev Temple","Thal Kedar Temple","Mostamanu Temple","Patal Bhuvaneshwar Cave Shrine"],
"Udham Singh Nagar":["Atariya Temple","Chaiti Devi Temple","Moteshwar Mahadev Temple","Panch Mandir, Rudrapur","Gurdwara Sri Nanak Matta Sahib"],
"Chamoli":["Badrinath Temple","Rudranath Temple","Kalpeshwar Temple","Narsingh Temple, Joshimath","Gopinath Temple, Gopeshwar"],
"Dehradun":["Tapkeshwar Mahadev Temple","Lakhamandal Temple","Santala Devi Temple","Bhadraj Temple","Laxman Siddh Temple"],
"Haridwar":["Mansa Devi Temple","Chandi Devi Temple","Maya Devi Temple","Daksheshwar Mahadev Temple","Bilkeshwar Mahadev Temple"],
"Pauri Garhwal":["Neelkanth Mahadev Temple","Jwalpa Devi Temple","Tarkeshwar Mahadev Temple","Kyunkaleshwar Temple","Kandoliya Temple"],
"Rudraprayag":["Kedarnath Temple","Tungnath Temple","Triyuginarayan Temple","Madhyamaheshwar Temple","Omkareshwar Temple, Ukhimath"],
"Tehri Garhwal":["Surkanda Devi Temple","Chandrabadni Temple","Kunjapuri Temple","Sem Mukhem Temple","Budha Kedar Temple"],
"Uttarkashi":["Gangotri Temple","Yamunotri Temple","Kashi Vishwanath Temple, Uttarkashi","Shakti Temple, Uttarkashi","Kuteti Devi Temple"]
};
const localArea={
"Almora":"Almora district","Bageshwar":"Bageshwar district","Champawat":"Champawat district","Nainital":"Nainital district","Pithoragarh":"Pithoragarh district","Udham Singh Nagar":"Udham Singh Nagar district","Chamoli":"Chamoli district","Dehradun":"Dehradun district","Haridwar":"Haridwar district","Pauri Garhwal":"Pauri Garhwal district","Rudraprayag":"Rudraprayag district","Tehri Garhwal":"Tehri Garhwal district","Uttarkashi":"Uttarkashi district"};
const nearbyByDistrict={
"Almora":["Binsar Wildlife Sanctuary","Almora town and Lala Bazaar","Kasar Devi area","Bright End Corner"],
"Bageshwar":["Saryu-Gomti confluence","Kausani","Baijnath temple complex","Vijaypur viewpoint"],
"Champawat":["Lohaghat","Abbott Mount","Mayawati Ashram","Pancheshwar confluence"],
"Nainital":["Naini Lake","Snow View Point","Bhimtal","Sattal"],
"Pithoragarh":["Pithoragarh Fort","Munsiyari","Askot Wildlife Sanctuary","Dharchula"],
"Udham Singh Nagar":["Giri Tal, Kashipur","Drona Sagar, Kashipur","Lake Paradise, Rudrapur","Nanak Sagar"],
"Chamoli":["Auli","Joshimath","Mana village","Valley of Flowers region"],
"Dehradun":["Robber's Cave","Sahastradhara","Forest Research Institute","Mindrolling Monastery"],
"Haridwar":["Har Ki Pauri","Bharat Mata Mandir","Shantikunj","Rajaji National Park area"],
"Pauri Garhwal":["Khirsu","Lansdowne","Kandoliya Park","Devprayag"],
"Rudraprayag":["Ukhimath","Guptkashi","Chopta","Deoria Tal"],
"Tehri Garhwal":["Tehri Lake","Dhanaulti","Kanatal","Chamba"],
"Uttarkashi":["Harsil","Gangnani","Dayara Bugyal","Maneri"]};
const officialSource={
"Almora":"https://almora.nic.in/tourist-places/","Bageshwar":"https://uttarakhandtourism.gov.in/destination/bageshwar","Champawat":"https://champawat.nic.in/tourist-places/","Nainital":"https://uttarakhandtourism.gov.in/destination/nainital","Pithoragarh":"https://uttarakhandtourism.gov.in/destination/pithoragarh","Udham Singh Nagar":"https://usnagar.nic.in/tourist-places/","Chamoli":"https://uttarakhandtourism.gov.in/destination/chamoli","Dehradun":"https://uttarakhandtourism.gov.in/destination/dehradun","Haridwar":"https://uttarakhandtourism.gov.in/destination/haridwar","Pauri Garhwal":"https://pauri.nic.in/tourist-places/","Rudraprayag":"https://uttarakhandtourism.gov.in/destination/rudraprayag","Tehri Garhwal":"https://uttarakhandtourism.gov.in/destination/tehri-garhwal","Uttarkashi":"https://uttarakhandtourism.gov.in/destination/uttarkashi"};
const knownAliases={"Gurdwara Sri Nanak Matta Sahib":"Gurudwara Sri Nanak Matta Sahib","Patal Bhuvaneshwar Cave Shrine":"Patal Bhuvaneshwar Cave Temple","Kainchi Dham Hanuman Temple":"Kainchi Dham"};
const hindiNames={
"Katarmal Sun Temple":"कटारमल सूर्य मंदिर","Nanda Devi Temple":"नंदा देवी मंदिर","Chitai Golu Devta Temple":"चितई गोलू देवता मंदिर","Kasar Devi Temple":"कसार देवी मंदिर","Bagnath Temple":"बागनाथ मंदिर","Gauri Udiyar Cave Temple":"गौरी उडियार गुफा मंदिर","Chandika Temple":"चंडिका मंदिर","Kot Bhramari Temple":"कोट भ्रामरी मंदिर","Nagnath Temple":"नागनाथ मंदिर","Kranteshwar Mahadev Temple":"क्रांतेश्वर महादेव मंदिर","Varahi Devi Temple, Devidhura":"वाराही देवी मंदिर, देवीधुरा","Ghorakhal Golu Devta Temple":"घोड़ाखाल गोलू देवता मंदिर","Hanuman Garhi Temple":"हनुमानगढ़ी मंदिर","Mukteshwar Mahadev Temple":"मुक्तेश्वर महादेव मंदिर","Kainchi Dham":"कैंची धाम","Kapileshwar Mahadev Temple":"कपिलेश्वर महादेव मंदिर","Thal Kedar Temple":"थल केदार मंदिर","Mostamanu Temple":"मोस्टामानु मंदिर","Patal Bhuvaneshwar Cave Temple":"पाताल भुवनेश्वर गुफा मंदिर","Panch Mandir, Rudrapur":"पंच मंदिर, रुद्रपुर","Gurudwara Sri Nanak Matta Sahib":"गुरुद्वारा श्री नानकमत्ता साहिब","Narsingh Temple, Joshimath":"नृसिंह मंदिर, जोशीमठ","Gopinath Temple, Gopeshwar":"गोपीनाथ मंदिर, गोपेश्वर","Lakhamandal Temple":"लाखामंडल मंदिर","Santala Devi Temple":"संतला देवी मंदिर","Bhadraj Temple":"भद्राज मंदिर","Laxman Siddh Temple":"लक्ष्मण सिद्ध मंदिर","Maya Devi Temple":"माया देवी मंदिर","Daksheshwar Mahadev Temple":"दक्षेश्वर महादेव मंदिर","Bilkeshwar Mahadev Temple":"बिल्केश्वर महादेव मंदिर","Jwalpa Devi Temple":"ज्वाल्पा देवी मंदिर","Tarkeshwar Mahadev Temple":"तारकेश्वर महादेव मंदिर","Kyunkaleshwar Temple":"क्यूंकालेश्वर मंदिर","Kandoliya Temple":"कंडोलिया मंदिर","Triyuginarayan Temple":"त्रियुगीनारायण मंदिर","Madhyamaheshwar Temple":"मध्यमहेश्वर मंदिर","Omkareshwar Temple, Ukhimath":"ओंकारेश्वर मंदिर, उखीमठ","Chandrabadni Temple":"चंद्रबदनी मंदिर","Kunjapuri Temple":"कुंजापुरी मंदिर","Sem Mukhem Temple":"सेम मुखेम मंदिर","Budha Kedar Temple":"बूढ़ा केदार मंदिर","Kashi Vishwanath Temple, Uttarkashi":"काशी विश्वनाथ मंदिर, उत्तरकाशी","Shakti Temple, Uttarkashi":"शक्ति मंदिर, उत्तरकाशी","Kuteti Devi Temple":"कुटेटी देवी मंदिर"};
for (const [district,names] of Object.entries(fivePerDistrict)) {
  for (const name of names) {
    const alias=knownAliases[name]||name;
    if (temples.some(t=>t.d===district && (t.en===name || t.en===alias))) continue;
    const isGurdwara=name.includes("Gurdwara");
    const isCave=name.includes("Cave");
    const label=isGurdwara?"Sikh shrine · Gurdwara":isCave?"Cave shrine":"Temple / sacred shrine";
    const desc=isGurdwara
      ? "A Sikh place of worship in Udham Singh Nagar. It is a gurdwara, not a Hindu temple; it is included as a sacred-site listing and is labelled accurately."
      : isCave
        ? "A recognised cave-based sacred site in the district. This entry avoids assigning an unverified construction date or legend; consult the official source and local authorities for current access details."
        : `${name} is listed as a religious place in ${district}. This directory provides its name and district context; a construction date or detailed origin story is not added unless confirmed by the linked official source.`;
    const hi=isGurdwara?"यह सिख धर्म का गुरुद्वारा है, हिंदू मंदिर नहीं। इसे धार्मिक स्थल के रूप में सही पहचान के साथ सूचीबद्ध किया गया है।":`${name} ${district} जिले का धार्मिक स्थल है। इस सूची में अपुष्ट निर्माण-वर्ष या लोककथा नहीं जोड़ी गई है।`;
    temples.push({d:district,en:name,hi:hindiNames[name]||name,loc:`${localArea[district]}, Uttarakhand`,desc,hd:hi,nearby:(nearbyByDistrict[district]||[]).slice(0,4),type:label,source:"Official tourism / district reference",sourceUrl:officialSource[district],img:""});
  }
}

let selected=null,mode="login",user=null;
// Community-submitted temples accepted by the admin are stored in this browser.
try { temples.push(...JSON.parse(localStorage.getItem("uttarakhandApprovedTemples")||"[]")); } catch(e) {}

function getUsers(){try{return JSON.parse(localStorage.getItem("uttarakhandPortalUsers")||"[]")}catch{return []}}
function setAuthMode(m){mode=m;document.getElementById("loginTab").classList.toggle("active",m==="login");document.getElementById("registerTab").classList.toggle("active",m==="register");document.getElementById("nameField").classList.toggle("hidden",m==="login");document.getElementById("authTitle").textContent=m==="login"?"Login / लॉगिन":"Register / पंजीकरण";document.getElementById("authSubmit").textContent=m==="login"?"Login / लॉगिन करें":"Create account / खाता बनाएँ";document.getElementById("authStatus").textContent=""}
function openAuth(m){document.getElementById("authModal").classList.add("show");setAuthMode(m)}
function closeAuth(){if(!user){document.getElementById("authStatus").textContent="Home page देखने के लिए पहले login या register करें।";return}document.getElementById("authModal").classList.remove("show")}
document.getElementById("authForm").addEventListener("submit",e=>{e.preventDefault();let email=document.getElementById("email").value.trim().toLowerCase(),password=document.getElementById("password").value,name=document.getElementById("fullName").value.trim(),users=getUsers(),status=document.getElementById("authStatus");if(mode==="register"){if(!name){status.textContent="Please enter your name.";return}if(users.some(u=>u.email===email)){status.textContent="This email is registered. Please log in.";return}users.push({name,email,password});localStorage.setItem("uttarakhandPortalUsers",JSON.stringify(users));user={name,email};localStorage.setItem("uttarakhandPortalSession",JSON.stringify(user));status.textContent="Registration successful!";setTimeout(()=>{closeAuth();updateNav()},500)}else{let found=users.find(u=>u.email===email&&u.password===password);if(!found){status.textContent="Account not found or password incorrect. Register first.";return}user={name:found.name,email:found.email};localStorage.setItem("uttarakhandPortalSession",JSON.stringify(user));status.textContent="Login successful!";setTimeout(()=>{closeAuth();updateNav()},400)}});
function updateNav(){
 try{user=JSON.parse(localStorage.getItem("uttarakhandPortalSession")||"null")}catch{user=null}
 let nav=document.getElementById("mainNav");
 document.body.classList.toggle("auth-locked",!user);
 if(user){
  nav.innerHTML=`<button onclick="go('home')">Home / मुख्य पृष्ठ</button><button onclick="go('culture')">Culture / संस्कृति</button><button onclick="go('districts')">Districts / जिले</button><button onclick="openSubmission()" class="gold" style="color:#39200e">＋ Add Temple</button><button onclick="logout()" class="gold" style="color:#39200e">Logout</button>`;
  document.getElementById("authModal").classList.remove("show");
 }else{
  nav.innerHTML='<button class="auth-entry" onclick="openAuth(\'login\')">Login / लॉगिन</button><button class="auth-entry gold" onclick="openAuth(\'register\')" style="color:#39200e">Register / पंजीकरण</button>';
  document.getElementById("authModal").classList.add("show");
 }
}
function logout(){localStorage.removeItem("uttarakhandPortalSession");user=null;location.reload()}
function escapeHtml(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const districtCodes={"Almora":"UK01","Bageshwar":"UK02","Champawat":"UK03","Nainital":"UK04","Pithoragarh":"UK05","Udham Singh Nagar":"UK06","Dehradun":"UK07","Haridwar":"UK08","Tehri Garhwal":"UK09","Uttarkashi":"UK10","Chamoli":"UK11","Pauri Garhwal":"UK12","Rudraprayag":"UK13"};
function renderDistricts(){
 const q=document.getElementById("districtSearch").value.toLowerCase();
 document.getElementById("districtGrid").innerHTML=districts.filter(d=>(d[0]+" "+d[1]+" "+d[2]+" "+d[3]).toLowerCase().includes(q)).map(d=>{
  const count=temples.filter(t=>t.d===d[0]).length;
  return `<button class="district" onclick="selectDistrict('${d[0]}')"><span class="num">${districtCodes[d[0]]} · ${d[2].toUpperCase()}</span><strong>${d[0]}</strong><div>${d[1]}</div><small>${d[3]}</small><span class="district-count">${count} sacred-site listings</span></button>`;
 }).join("");
}
function selectDistrict(d){selected=d;document.getElementById("templeSection").classList.remove("hidden");document.getElementById("selectedDistrict").textContent=d+" · "+(districts.find(x=>x[0]===d)||["",""])[1];document.getElementById("districtDescription").textContent="इस जिले के पाँच धार्मिक स्थलों की जानकारी, उसी जिले के दर्शनीय स्थान और नक्शा देखें। / Five sacred-site listings, district attractions and maps.";document.getElementById("templeSearch").value="";renderTemples();document.getElementById("templeSection").scrollIntoView({behavior:"smooth",block:"start"})}
function templePlaceholder(title){
 const safe=String(title||"Temple photo").replace(/[&<>"']/g," ").slice(0,42);
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="900" height="500" viewBox="0 0 900 500"><rect width="900" height="500" fill="#eadfcf"/><path d="M0 390 Q180 270 360 390 T720 390 T1080 390 V500 H0Z" fill="#c9b394"/><path d="M390 310 L450 220 L510 310Z" fill="#8b3f19"/><rect x="410" y="310" width="80" height="100" rx="5" fill="#8b3f19"/><text x="450" y="455" text-anchor="middle" font-family="Arial" font-size="25" fill="#553016">${safe}</text><text x="450" y="70" text-anchor="middle" font-family="Arial" font-size="22" fill="#765b43">Photo not available yet</text></svg>`;
 return "data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg);
}
function renderTemples(){
 if(!selected||!user)return;
 const q=document.getElementById("templeSearch").value.toLowerCase(),lang=document.getElementById("lang").value;
 const list=temples.filter(t=>t.d===selected&&(t.en+" "+t.hi+" "+t.loc+" "+t.type).toLowerCase().includes(q));
 document.getElementById("templeGrid").innerHTML=list.length?list.map(t=>{
  const idx=temples.indexOf(t),initial=t.userPhoto||t.img?t.img:templePlaceholder(t.en);
  return `<article class="temple"><div class="temple-photo-wrap"><img data-temple-photo="${idx}" src="${escapeHtml(initial)}" alt="${escapeHtml(t.en)} temple photograph" loading="lazy"><span class="photo-credit" data-photo-credit="${idx}">${t.img&&!t.userPhoto?"Photo":"Temple photograph"}</span></div><div class="temple-content"><span class="tag">${escapeHtml(t.type)}</span><h3>${lang==="hi"?escapeHtml(t.hi):lang==="en"?escapeHtml(t.en):escapeHtml(t.hi+" · "+t.en)}</h3><p>📍 ${escapeHtml(t.loc)}</p><p>${escapeHtml(lang==="hi"?t.hd:lang==="en"?t.desc:t.desc+" "+t.hd)}</p><div class="actions"><button class="primary" onclick="showDetail(${idx})">Full details / पूरी जानकारी</button><button class="outline" onclick="window.open('https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(${JSON.stringify(t.loc)}),'_blank')">Map / नक्शा ↗</button></div></div></article>`;
 }).join(""):`<div class="empty">इस जिले के लिए कोई परिणाम नहीं मिला। / No matching entries found.</div>`;
 document.querySelectorAll("[data-temple-photo]").forEach(img=>loadTemplePhoto(img,Number(img.dataset.templePhoto)));
}
function imageTokens(value){return String(value||"").toLowerCase().replace(/[^a-z0-9 ]/g," ").split(/\s+/).filter(w=>w.length>2&&!['temple','mandir','shrine','uttarakhand','district','india','the','and','of','mahadev','devi'].includes(w));}
function titleMatchScore(templeName,candidate){
 const wanted=imageTokens(templeName),found=new Set(imageTokens(candidate));
 if(!wanted.length)return 0;
 return wanted.filter(w=>found.has(w)).length/wanted.length;
}
async function wikipediaTempleImage(t){
 const query=`"${t.en}" ${t.d} Uttarakhand`;
 const searchUrl="https://en.wikipedia.org/w/api.php?"+new URLSearchParams({action:"query",list:"search",srsearch:query,srlimit:"6",format:"json",origin:"*"});
 const searchResponse=await fetch(searchUrl);if(!searchResponse.ok)throw new Error("Wikipedia search failed");
 const searchData=await searchResponse.json();
 const candidates=(searchData.query?.search||[]).filter(x=>titleMatchScore(t.en,x.title)>=0.5).sort((a,b)=>titleMatchScore(t.en,b.title)-titleMatchScore(t.en,a.title));
 if(!candidates.length)return null;
 const pageUrl="https://en.wikipedia.org/w/api.php?"+new URLSearchParams({action:"query",pageids:candidates.slice(0,4).map(x=>x.pageid).join("|"),prop:"pageimages",piprop:"thumbnail",pithumbsize:"900",format:"json",origin:"*"});
 const pageResponse=await fetch(pageUrl);if(!pageResponse.ok)throw new Error("Wikipedia image request failed");
 const pageData=await pageResponse.json();
 for(const page of Object.values(pageData.query?.pages||{})){
  if(page.thumbnail?.source&&titleMatchScore(t.en,page.title)>=0.5)return {url:page.thumbnail.source,credit:"Wikipedia · "+page.title,source:"https://en.wikipedia.org/wiki/"+encodeURIComponent(page.title.replace(/ /g,"_"))};
 }
 return null;
}
async function commonsTempleImage(t){
 const query=`"${t.en}" ${t.d} Uttarakhand`;
 const api="https://commons.wikimedia.org/w/api.php?"+new URLSearchParams({action:"query",generator:"search",gsrsearch:query,gsrnamespace:"6",gsrlimit:"12",prop:"imageinfo",iiprop:"url",iiurlwidth:"900",format:"json",origin:"*"});
 const response=await fetch(api);if(!response.ok)throw new Error("Commons search failed");
 const data=await response.json();
 const files=Object.values(data.query?.pages||[]).map(p=>({title:p.title,info:p.imageinfo?.[0]})).filter(x=>x.info?.thumburl||x.info?.url).map(x=>({...x,score:titleMatchScore(t.en,x.title)})).filter(x=>x.score>=0.5).sort((a,b)=>b.score-a.score);
 if(!files.length)return null;
 const best=files[0];return {url:best.info.thumburl||best.info.url,credit:"Wikimedia Commons · "+best.title.replace(/^File:/,""),source:best.info.descriptionurl||"https://commons.wikimedia.org/wiki/"+encodeURIComponent(best.title.replace(/ /g,"_"))};
}
const templePhotoJobs=new Map();
async function loadTemplePhoto(img,index){
 const t=temples[index];if(!t||!img||!img.isConnected)return;
 if(t.userPhoto&&t.img){img.src=t.img;img.dataset.photoLookupDone="1";return;}
 if(t.img){img.src=t.img;img.dataset.photoLookupDone="1";return;}
 if(templePhotoJobs.has(index)){
  const found=await templePhotoJobs.get(index);if(found&&img.isConnected)img.src=found.url;return;
 }
 img.dataset.photoLookupDone="1";
 const job=(async()=>{
  try{return await wikipediaTempleImage(t)||await commonsTempleImage(t);}catch(e){
   try{return await commonsTempleImage(t);}catch{return null;}
  }
 })();
 templePhotoJobs.set(index,job);
 const found=await job;
 if(found){t.img=found.url;t.photoSource=found.source;t.photoCredit=found.credit;const detailCredit=document.getElementById("detailPhotoSource");if(detailCredit&&document.getElementById("detailTemplePhoto"))detailCredit.innerHTML=`<a href="${escapeHtml(found.source)}" target="_blank" rel="noopener">${escapeHtml(found.credit)}</a>`;if(img.isConnected){img.src=found.url;img.alt=t.en+" photograph";}document.querySelectorAll(`[data-temple-photo="${index}"]`).forEach(el=>{el.src=found.url;el.alt=t.en+" photograph";});document.querySelectorAll(`[data-photo-credit="${index}"]`).forEach(el=>{el.textContent=found.credit;});}
 else if(img.isConnected){img.src=templePlaceholder(t.en);img.alt=t.en+" photo unavailable";const credit=document.querySelector(`[data-photo-credit="${index}"]`);if(credit)credit.textContent="Photo not found in Wikimedia sources";}
}

function showDetail(i){if(!user){openAuth("login");return}let t=temples[i],lang=document.getElementById("lang").value,mapQuery=encodeURIComponent(t.loc);document.getElementById("detailBody").innerHTML=`<img id="detailTemplePhoto" data-temple-photo="${i}" src="${t.img||templePlaceholder(t.en)}" alt="${t.en}" style="width:100%;height:180px;object-fit:cover;border-radius:12px"><span class="tag">${t.type}</span><p class="photo-source" id="detailPhotoSource">${t.photoCredit?escapeHtml(t.photoCredit):"Temple photograph"}</p><h2>${lang==="hi"?t.hi:lang==="en"?t.en:t.hi+" · "+t.en}</h2><p><b>District / जिला:</b> ${t.d}</p><p><b>Location / स्थान:</b><br>${t.loc}</p><p><b>About / विवरण:</b><br>${t.desc}</p><p>${t.hd}</p><h3>Nearby attractions in this district / इसी जिले के दर्शनीय स्थल</h3><ul>${(t.nearby||[]).map(place=>`<li>${escapeHtml(place)}</li>`).join("")||"<li>इस मंदिर के लिए आसपास की जगहों की पुष्टि की जा रही है।</li>"}</ul><p class="source-line"><b>Information source / स्रोत:</b> <a href="${t.sourceUrl||"#"}" target="_blank" rel="noopener">${escapeHtml(t.source||"Source not provided")}</a></p><h3>Map / नक्शा</h3><iframe title="Map for ${t.en}" src="https://maps.google.com/maps?q=${mapQuery}&output=embed" width="100%" height="240" style="border:0;border-radius:12px" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><p class="notice">Exact coordinates, opening hours, contact details and route should be verified before travel. यात्रा से पहले सही स्थान, समय और मार्ग की पुष्टि करें।</p><button class="primary" onclick="window.open('https://www.google.com/maps/search/?api=1&query=${mapQuery}','_blank')">Open in Google Maps ↗</button>`;document.getElementById("detailModal").classList.add("show");loadTemplePhoto(document.getElementById("detailTemplePhoto"),i)}
function closeDetail(){document.getElementById("detailModal").classList.remove("show")}
function backToDistricts(){document.getElementById("templeSection").classList.add("hidden");document.getElementById("districts").scrollIntoView({behavior:"smooth"})}
function go(id){if(!user){openAuth("login");return}document.getElementById(id).scrollIntoView({behavior:"smooth",block:"start"})}
renderDistricts();updateNav();if(!user)openAuth("register");
console.info("Temple directory counts by district:",Object.fromEntries(districts.map(d=>[d[0],temples.filter(t=>t.d===d[0]).length])));
// Demo accounts are local to this browser; production authentication requires a secure backend.

// ---- Community Add Temple + Admin Accept/Reject ----
function openSubmission(){
 if(!user){openAuth("login");return;}
 const modal=document.getElementById("submissionModal");
 document.getElementById("submitDistrict").innerHTML=districts.map(d=>`<option value="${d[0]}">${d[0]} / ${d[1]}</option>`).join("");
 document.getElementById("submissionStatus").textContent="";
 modal.classList.add("show");
}
function closeSubmission(){document.getElementById("submissionModal").classList.remove("show")}
function getPending(){try{return JSON.parse(localStorage.getItem("uttarakhandPendingTemples")||"[]")}catch{return []}}
function savePending(v){localStorage.setItem("uttarakhandPendingTemples",JSON.stringify(v))}
document.getElementById("templeSubmissionForm").addEventListener("submit",async function(e){
 e.preventDefault();
 const file=document.getElementById("submitPhoto").files[0];
 if(file && file.size>1500000){document.getElementById("submissionStatus").textContent="Photo 1.5 MB से छोटी रखें।";return;}
 let photo=document.getElementById("submitPhotoUrl").value.trim();
 if(file){photo=await new Promise((resolve,reject)=>{const r=new FileReader();r.onload=()=>resolve(r.result);r.onerror=reject;r.readAsDataURL(file)})}
 const item={
  id:"community_"+Date.now(),
  d:document.getElementById("submitDistrict").value,
  en:document.getElementById("submitName").value.trim(),
  hi:document.getElementById("submitHindi").value.trim()||document.getElementById("submitName").value.trim(),
  loc:document.getElementById("submitLocation").value.trim(),
  desc:document.getElementById("submitHistory").value.trim(),
  hd:document.getElementById("submitHistoryHi").value.trim()||document.getElementById("submitHistory").value.trim(),
  nearby:document.getElementById("submitNearby").value.split(",").map(x=>x.trim()).filter(Boolean),
  type:"Community submission",
  img:photo||"https://placehold.co/900x500/e9ddc9/553016?text=Temple+photo+not+provided",
  userPhoto:!!photo,
  contributor:user.email,
  source:document.getElementById("submitSource").value.trim()
 };
 const pending=getPending();pending.push(item);savePending(pending);
 document.getElementById("submissionStatus").textContent="आपकी जानकारी admin के पास review के लिए भेज दी गई है।";
 this.reset();setTimeout(closeSubmission,1300);
});
